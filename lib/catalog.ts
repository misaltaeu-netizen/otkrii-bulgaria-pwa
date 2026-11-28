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
  /** Вътрешно: Commons файлът, ползван като образец за AI илюстрацията. Не се записва в базата. */
  sourceRef?: string;
};

export function getCatalog(): CatalogPlace[] {
  return places as CatalogPlace[];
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

  const names = catalog.map((p) => p.name);
  const pruned = await prisma.place.deleteMany({
    where: { name: { notIn: names } },
  });

  return { created, updated, pruned: pruned.count, total: catalog.length };
}
