import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Рилски манастир', description: 'Духовното сърце на България. Основан през X век, обект на ЮНЕСКО.', lat: 42.1333, lng: 23.3406, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Rila_Monastery%2C_August_2013.jpg/1280px-Rila_Monastery%2C_August_2013.jpg', category: 'monastery' },
  { name: 'Белоградчишки скали', description: 'Впечатляващи скални образувания в Северозападна България. Най-красиви при залез.', lat: 43.6250, lng: 22.6817, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Belogradchik_rocks_and_fortress.jpg/1280px-Belogradchik_rocks_and_fortress.jpg', category: 'nature' },
  { name: 'Царевец', description: 'Средновековна крепост във Велико Търново. Вечерното светлинно шоу е задължително.', lat: 43.0817, lng: 25.6550, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Veliko_Tarnovo_%28%D0%92%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE_%D0%A2%D1%8A%D1%80%D0%BD%D0%BE%D0%B2%D0%BE%29_-_Tsarevets.JPG/1280px-Veliko_Tarnovo_%28%D0%92%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE_%D0%A2%D1%8A%D1%80%D0%BD%D0%BE%D0%B2%D0%BE%29_-_Tsarevets.JPG', category: 'historical' },
  { name: 'Несебър', description: 'Стар град на полуостров с църкви и дървени къщи. Обект на ЮНЕСКО.', lat: 42.6590, lng: 27.7360, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Church_of_Christ_Pantocrator_Nesebar.jpg/1280px-Church_of_Christ_Pantocrator_Nesebar.jpg', category: 'city' },
  { name: 'Созопол', description: 'Живописен крайбрежен град с дървени къщи и красиви залези.', lat: 42.4190, lng: 27.6950, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sozopol_old_town.jpg/1280px-Sozopol_old_town.jpg', category: 'city' },
  { name: 'Александър Невски', description: 'Катедрален храм-паметник в центъра на София.', lat: 42.6956, lng: 23.3328, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Alexander_Nevsky_Cathedral%2C_Sofia.jpg/1280px-Alexander_Nevsky_Cathedral%2C_Sofia.jpg', category: 'church' },
  { name: 'Пловдивски стар град', description: 'Архитектурен резерват с античен театър и възрожденски къщи.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Plovdiv_old_town.jpg/1280px-Plovdiv_old_town.jpg', category: 'city' },
  { name: 'Боянска църква', description: 'Средновековна църква със стенописи от XIII век. Обект на ЮНЕСКО.', lat: 42.6447, lng: 23.2650, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Boyana_Church.jpg/1280px-Boyana_Church.jpg', category: 'church' },
  { name: 'Перперикон', description: 'Древен скален град в Родопите с тракийски храмове.', lat: 41.7217, lng: 25.4722, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Perperikon.jpg/1280px-Perperikon.jpg', category: 'historical' },
  { name: 'Седемте рилски езера', description: 'Седем ледникови езера в Рила – едно от най-красивите места в България.', lat: 42.1950, lng: 23.3300, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Seven_Rila_Lakes.jpg/1280px-Seven_Rila_Lakes.jpg', category: 'nature' },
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
