import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Шумен', description: 'Град в Североизточна България с богата история.', lat: 43.2667, lng: 26.9333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Shumen.jpg/1280px-Shumen.jpg', category: 'city' },
  { name: 'Търговище', description: 'Град с крепост и възрожденска архитектура.', lat: 43.25, lng: 26.5667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Targovishte.jpg/1280px-Targovishte.jpg', category: 'city' },
  { name: 'Разград', description: 'Град в Североизточна България.', lat: 43.5333, lng: 26.5333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Razgrad.jpg/1280px-Razgrad.jpg', category: 'city' },
  { name: 'Исперих', description: 'Град близо до Свещари гробница.', lat: 43.7167, lng: 26.8167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Isperih.jpg/1280px-Isperih.jpg', category: 'city' },
  { name: 'Плевен', description: 'Град в централна Северна България.', lat: 43.4167, lng: 24.6167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Pleven.jpg/1280px-Pleven.jpg', category: 'city' },
  { name: 'Враца', description: 'Град в Северозападна България.', lat: 43.2, lng: 23.55, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Vratsa.jpg/1280px-Vratsa.jpg', category: 'city' },
  { name: 'Монтана', description: 'Град в Северозападна България.', lat: 43.4167, lng: 23.2167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Montana_Bulgaria.jpg/1280px-Montana_Bulgaria.jpg', category: 'city' },
  { name: 'Лом', description: 'Град в Северозападна България.', lat: 43.8167, lng: 23.2333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Lom_Bulgaria.jpg/1280px-Lom_Bulgaria.jpg', category: 'city' },
  { name: 'Кюстендил', description: 'Град в Югозападна България.', lat: 42.2833, lng: 22.6833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Kyustendil.jpg/1280px-Kyustendil.jpg', category: 'city' },
  { name: 'Дупница', description: 'Град в Югозападна България.', lat: 42.2667, lng: 23.1167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Dupnitsa.jpg/1280px-Dupnitsa.jpg', category: 'city' },
  { name: 'Благоевград', description: 'Град в Югозападна България.', lat: 42.0167, lng: 23.1, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Blagoevgrad_city.jpg/1280px-Blagoevgrad_city.jpg', category: 'city' },
  { name: 'Петрич', description: 'Град в Южна България.', lat: 41.4, lng: 23.2167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Petrich.jpg/1280px-Petrich.jpg', category: 'city' },
  { name: 'Хасково', description: 'Град в Южна България.', lat: 41.9333, lng: 25.55, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Haskovo.jpg/1280px-Haskovo.jpg', category: 'city' },
  { name: 'Кърджали', description: 'Град в Южна България.', lat: 41.65, lng: 25.3667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Kardzhali.jpg/1280px-Kardzhali.jpg', category: 'city' },
  { name: 'Смолян', description: 'Град в сърцето на Родопите.', lat: 41.5775, lng: 24.7011, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Smolyan_city.jpg/1280px-Smolyan_city.jpg', category: 'city' },
  { name: 'Девин', description: 'Курортен град в Родопите с минерални извори.', lat: 41.7431, lng: 24.4, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Devin.jpg/1280px-Devin.jpg', category: 'nature' },
  { name: 'Боровец', description: 'Град в подножието на Витоша.', lat: 42.7, lng: 23.6667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Borovets.jpg/1280px-Borovets.jpg', category: 'nature' },
  { name: 'Самоков', description: 'Град в Рила с красива природа.', lat: 42.3333, lng: 23.55, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Samokov.jpg/1280px-Samokov.jpg', category: 'city' },
  { name: 'Елена', description: 'Град в Средна Гора.', lat: 42.9333, lng: 25.8833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Elena_Bulgaria.jpg/1280px-Elena_Bulgaria.jpg', category: 'city' },
  { name: 'Дряново', description: 'Град в Средна Стара планина.', lat: 42.9833, lng: 25.4833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Dryanovo.jpg/1280px-Dryanovo.jpg', category: 'city' },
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
