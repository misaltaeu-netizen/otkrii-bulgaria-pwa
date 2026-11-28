import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Маглиж', description: 'Град в Южна България.', lat: 41.3833, lng: 26.1333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Maglizh.jpg/1280px-Maglizh.jpg', category: 'city' },
  { name: 'Николаево', description: 'Град в Средна Гора.', lat: 42.6167, lng: 25.7833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Nikolaevo.jpg/1280px-Nikolaevo.jpg', category: 'city' },
  { name: 'Гърмен', description: 'Град в Средна Гора.', lat: 42.6167, lng: 25.2, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Gurmen.jpg/1280px-Gurmen.jpg', category: 'city' },
  { name: 'Кричим', description: 'Град в Южна България.', lat: 41.6833, lng: 25.45, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Krichim.jpg/1280px-Krichim.jpg', category: 'city' },
  { name: 'Съединение', description: 'Град в Южна България.', lat: 42.2667, lng: 25.3167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Saedinenie.jpg/1280px-Saedinenie.jpg', category: 'city' },
  { name: 'Раковски', description: 'Град в Южна България.', lat: 42.2833, lng: 24.95, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Rakovski.jpg/1280px-Rakovski.jpg', category: 'city' },
  { name: 'Брезово', description: 'Град в Южна България.', lat: 42.35, lng: 25.0833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Brezovo.jpg/1280px-Brezovo.jpg', category: 'city' },
  { name: 'Калояново', description: 'Град в Южна България.', lat: 42.2333, lng: 24.7333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Kaloyanovo.jpg/1280px-Kaloyanovo.jpg', category: 'city' },
  { name: 'Марица', description: 'Град в Южна България.', lat: 42.1333, lng: 24.8833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Maritsa.jpg/1280px-Maritsa.jpg', category: 'city' },
  { name: 'Садово', description: 'Град в Южна България.', lat: 42.1333, lng: 24.9333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Sadovo.jpg/1280px-Sadovo.jpg', category: 'city' },
  { name: 'Асеновград', description: 'Град в Южна България с Асенова крепост.', lat: 42.0167, lng: 24.8667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Asenovgrad.jpg/1280px-Asenovgrad.jpg', category: 'historical' },
  { name: 'Куклен', description: 'Град в Южна България.', lat: 41.9833, lng: 25.1833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Kuklen.jpg/1280px-Kuklen.jpg', category: 'city' },
];

function authorize(req: Request) {
  if (process.env.NODE_ENV !== 'production') return true;
  const secret = process.env.SEED_SECRET;
  if (!secret) return false;
  const url = new URL(req.url);
  return url.searchParams.get('secret') === secret;
}

export async function GET(req: Request) {
  if (!authorize(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const prisma = new PrismaClient();
  try {
    for (const place of places) {
      await prisma.place.upsert({
        where: { name: place.name },
        update: { imageUrl: place.imageUrl, description: place.description },
        create: place,
      });
    }
    return NextResponse.json({ success: true, count: places.length });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
