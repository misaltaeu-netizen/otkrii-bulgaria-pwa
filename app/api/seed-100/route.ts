import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Мелник', description: 'Възрожденски град с даракски къщи и музеи.', lat: 41.5233, lng: 23.3967, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Melnik_town.jpg/1280px-Melnik_town.jpg', category: 'city' },
  { name: 'Банско', description: 'Град в подножието на Пирин с минерални бани.', lat: 41.8381, lng: 23.4886, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Bansko.jpg/1280px-Bansko.jpg', category: 'city' },
  { name: 'Сандански', description: 'Град в Югозападна България с минерални извори.', lat: 41.5667, lng: 23.2833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sandanski.jpg/1280px-Sandanski.jpg', category: 'city' },
  { name: 'Гоце Делчев', description: 'Град в Пирин с красива природа и манастир.', lat: 41.5667, lng: 23.7333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gotse_Delchev.jpg/1280px-Gotse_Delchev.jpg', category: 'city' },
  { name: 'Благоевград', description: 'Старо градче в Родопите с възрожденска архитектура.', lat: 41.5333, lng: 24.3667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Blagoevgrad.jpg/1280px-Blagoevgrad.jpg', category: 'city' },
  { name: 'Чепеларе', description: 'Най-високо разположеният град в България.', lat: 41.7244, lng: 24.6856, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Chepelare.jpg/1280px-Chepelare.jpg', category: 'city' },
  { name: 'Пампорово', description: 'Град в Родопите с традиции и красива природа.', lat: 41.5667, lng: 24.6833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Pamporovo.jpg/1280px-Pamporovo.jpg', category: 'nature' },
  { name: 'Доспат', description: 'Град в Западните Родопи.', lat: 41.65, lng: 24.15, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Dospat.jpg/1280px-Dospat.jpg', category: 'city' },
  { name: 'Велинград', description: 'Град в Северозападна България с пещери и природа.', lat: 43.9917, lng: 22.8833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Velingrad.jpg/1280px-Velingrad.jpg', category: 'city' },
  { name: 'Хисаря', description: 'Град с минерални бани и римска крепост.', lat: 42.5, lng: 24.7, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Hisarya.jpg/1280px-Hisarya.jpg', category: 'historical' },
  { name: 'Карлово', description: 'Роден град на Васил Левски.', lat: 42.6333, lng: 24.8, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Karlovo.jpg/1280px-Karlovo.jpg', category: 'historical' },
  { name: 'Сопот', description: 'Град в подножието на Стара планина.', lat: 42.65, lng: 24.75, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Sopot.jpg/1280px-Sopot.jpg', category: 'city' },
  { name: 'Казанлък', description: 'Град на розите с тракийска гробница.', lat: 42.6167, lng: 25.4, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Kazanlak.jpg/1280px-Kazanlak.jpg', category: 'city' },
  { name: 'Шипка', description: 'Град в Средна Стара планина.', lat: 42.7, lng: 25.3167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Shipka.jpg/1280px-Shipka.jpg', category: 'historical' },
  { name: 'Стара Загора', description: 'Град с възрожденска архитектура.', lat: 42.4333, lng: 25.6333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Stara_Zagora.jpg/1280px-Stara_Zagora.jpg', category: 'city' },
  { name: 'Сливен', description: 'Град в Средна Гора.', lat: 42.6833, lng: 26.3167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sliven.jpg/1280px-Sliven.jpg', category: 'city' },
  { name: 'Ямбол', description: 'Град в Североизточна България.', lat: 42.4833, lng: 26.5, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Yambol.jpg/1280px-Yambol.jpg', category: 'city' },
  { name: 'Бургас', description: 'Град на черноморския бряг.', lat: 42.5, lng: 27.4667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Burgas.jpg/1280px-Burgas.jpg', category: 'city' },
  { name: 'Варна', description: 'Морска столица на България.', lat: 43.2167, lng: 27.9167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Varna.jpg/1280px-Varna.jpg', category: 'city' },
  { name: 'Добрич', description: 'Град в Североизточна България.', lat: 43.5667, lng: 27.8333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Dobrich.jpg/1280px-Dobrich.jpg', category: 'city' },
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
