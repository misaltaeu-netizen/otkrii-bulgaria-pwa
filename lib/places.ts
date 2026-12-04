import { getCatalog, getCatalogPlace, type CatalogPlace } from './catalog';
import { prisma } from './prisma';

export type AppPlace = {
  id: string;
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
  stamp: string;
  visited: boolean;
  favorited: boolean;
  persisted: boolean;
};

type DbPlace = {
  id: string;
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
  visits?: { id: string }[];
  favorites?: { id: string }[];
};

/** Стабилен публичен ID по номер на печат (nto-1 … nto-100). */
export function ntoId(stamp: string) {
  return `nto-${stamp}`;
}

function visitedOf(db: DbPlace | undefined, userId?: string) {
  return Boolean(userId && (db?.visits?.length ?? 0) > 0);
}

function favoritedOf(db: DbPlace | undefined, userId?: string) {
  return Boolean(userId && (db?.favorites?.length ?? 0) > 0);
}

/**
 * Публичният id винаги е nto-{stamp}, когато има печат.
 * Така линковете в книжката, картата и списъка са стабилни и не зависят
 * от cuid в базата (преди се смесваха nto-* и cuid).
 */
function fromCatalog(cat: CatalogPlace, db?: DbPlace, userId?: string): AppPlace {
  const publicId = cat.stamp ? ntoId(cat.stamp) : db?.id ?? '';
  return {
    id: publicId,
    name: cat.name,
    description: cat.description,
    lat: cat.lat,
    lng: cat.lng,
    imageUrl: cat.imageUrl,
    category: cat.category,
    region: cat.region,
    practical: cat.practical,
    imageAuthor: cat.imageAuthor,
    imageLicense: cat.imageLicense,
    imageSourceUrl: cat.imageSourceUrl,
    imageIsAi: cat.imageIsAi,
    wikiUrl: cat.wikiUrl,
    stamp: cat.stamp || '',
    visited: visitedOf(db, userId),
    favorited: favoritedOf(db, userId),
    persisted: Boolean(db),
  };
}

export function catalogNames(): string[] {
  return getCatalog().map((p) => p.name);
}

function userInclude(userId?: string) {
  if (!userId) return undefined;
  return {
    visits: { where: { userId }, select: { id: true } },
    favorites: { where: { userId }, select: { id: true } },
  };
}

export async function listAppPlaces(userId?: string): Promise<AppPlace[]> {
  const catalog = getCatalog();
  let dbPlaces: DbPlace[] = [];
  try {
    dbPlaces = (await prisma.place.findMany({
      where: { name: { in: catalog.map((p) => p.name) } },
      include: userInclude(userId),
    })) as DbPlace[];
  } catch (err) {
    console.error('Неуспешно четене на местата от базата:', err);
  }

  const byName = new Map(dbPlaces.map((p) => [p.name, p]));
  return catalog
    .map((cat) => fromCatalog(cat, byName.get(cat.name), userId))
    .sort((a, b) => Number(a.stamp) - Number(b.stamp));
}

export async function getAppPlace(id: string, userId?: string): Promise<AppPlace | null> {
  const nto = /^nto-(\d+)$/.exec(id);
  if (nto) {
    const cat = getCatalog().find((p) => p.stamp === nto[1]);
    if (!cat) return null;
    try {
      const db = (await prisma.place.findUnique({
        where: { name: cat.name },
        include: userInclude(userId),
      })) as DbPlace | null;
      return fromCatalog(cat, db ?? undefined, userId);
    } catch (err) {
      console.error('Неуспешно четене на место:', err);
      return fromCatalog(cat, undefined, userId);
    }
  }

  try {
    const db = (await prisma.place.findUnique({
      where: { id },
      include: userInclude(userId),
    })) as DbPlace | null;
    if (!db) return null;
    const cat = getCatalogPlace(db.name);
    if (cat) return fromCatalog(cat, db, userId);
    return {
      id: db.id,
      name: db.name,
      description: db.description,
      lat: db.lat,
      lng: db.lng,
      imageUrl: db.imageUrl,
      category: db.category,
      region: db.region,
      practical: db.practical,
      imageAuthor: db.imageAuthor,
      imageLicense: db.imageLicense,
      imageSourceUrl: db.imageSourceUrl,
      imageIsAi: db.imageIsAi,
      wikiUrl: db.wikiUrl,
      stamp: '',
      visited: visitedOf(db, userId),
      favorited: favoritedOf(db, userId),
      persisted: true,
    };
  } catch (err) {
    console.error('Неуспешно четене на место:', err);
    return null;
  }
}

export function catalogWriteData(cat: CatalogPlace) {
  return {
    name: cat.name,
    description: cat.description,
    lat: cat.lat,
    lng: cat.lng,
    imageUrl: cat.imageUrl || '',
    category: cat.category,
    region: cat.region,
    practical: cat.practical,
    imageAuthor: cat.imageAuthor,
    imageLicense: cat.imageLicense,
    imageSourceUrl: cat.imageSourceUrl,
    imageIsAi: cat.imageIsAi,
    wikiUrl: cat.wikiUrl,
  };
}

/**
 * Резолва публичен id (nto-N или cuid) към ред в Place.
 * При nto-* създава реда, ако още го няма (lazy seed).
 */
export async function resolvePlace(placeId: string) {
  const nto = /^nto-(\d+)$/.exec(placeId);
  if (!nto) {
    return prisma.place.findUnique({ where: { id: placeId } });
  }
  const cat = getCatalog().find((p) => p.stamp === nto[1]);
  if (!cat) return null;
  const existing = await prisma.place.findUnique({ where: { name: cat.name } });
  if (existing) return existing;
  return prisma.place.create({ data: catalogWriteData(cat) });
}
