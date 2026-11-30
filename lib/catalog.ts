import { PrismaClient } from '@prisma/client';
import places from '../data/places.json';

export type CatalogPlace = {
  name: string;
  description: string;
  lat: number;
  lng: number;
  imageUrl: string;
  category: string;
  region: string;
  practical: string;
  imageAuthor: string;
  imageLicense: string;
  imageSourceUrl: string;
  imageIsAi: boolean;
  wikiUrl: string;
  /** Номер на печата в „100 национални туристически обекта“ (1–100). */
  stamp?: string;
  /** Подробности за посетителя (по раздели). Четат се директно от каталога, не от базата. */
  details?: PlaceDetails;
  /** Вътрешно: източниците, на които се базират подробностите. */
  sources?: string[];
  /** Вътрешно: Commons файлът, ползван като образец за AI илюстрацията. Не се записва в базата. */
  sourceRef?: string;
};

export type PlaceDetails = {
  history?: string[];
  significance?: string[];
  legends?: string[];
  miracles?: string[];
  facts?: string[];
  tips?: string[];
};

export function getCatalog(): CatalogPlace[] {
  return places as CatalogPlace[];
}

let byName: Map<string, CatalogPlace> | null = null;

export function getCatalogPlace(name: string): CatalogPlace | undefined {
  if (!byName) byName = new Map(getCatalog().map((p) => [p.name, p]));
  return byName.get(name);
}

export async function upsertCatalog(prisma: PrismaClient) {
  const catalog = getCatalog();
  let created = 0;
  let updated = 0;

  for (const place of catalog) {
    const data = {
      description: place.description,
      lat: place.lat,
      lng: place.lng,
      imageUrl: place.imageUrl,
      category: place.category,
      region: place.region,
      practical: place.practical,
      imageAuthor: place.imageAuthor,
      imageLicense: place.imageLicense,
      imageSourceUrl: place.imageSourceUrl,
      imageIsAi: place.imageIsAi,
      wikiUrl: place.wikiUrl,
    };

    const existing = await prisma.place.findUnique({ where: { name: place.name } });
    if (existing) {
      await prisma.place.update({ where: { name: place.name }, data });
      updated += 1;
    } else {
      await prisma.place.create({ data: { name: place.name, ...data } });
      created += 1;
    }
  }

  // Премахва места, които вече не са в каталога (стари имена и дубликати).
  // Посещенията към тях се трият изрично, за да няма „сираци“ и при база без foreign keys.
  // Това е единствената разрушителна стъпка на seed-а и е описана в README.
  const names = catalog.map((p) => p.name);
  const stale = await prisma.place.findMany({
    where: { name: { notIn: names } },
    select: { id: true, name: true },
  });
  const staleIds = stale.map((p) => p.id);
  let removedVisits = 0;
  if (staleIds.length > 0) {
    const [visits] = await prisma.$transaction([
      prisma.visit.deleteMany({ where: { placeId: { in: staleIds } } }),
      prisma.place.deleteMany({ where: { id: { in: staleIds } } }),
    ]);
    removedVisits = visits.count;
  }

  return {
    created,
    updated,
    pruned: stale.length,
    prunedNames: stale.map((p) => p.name),
    removedVisits,
    total: catalog.length,
  };
}
