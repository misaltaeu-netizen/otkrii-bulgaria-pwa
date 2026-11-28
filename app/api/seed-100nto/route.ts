import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authorizeSeed } from '@/lib/seed-auth';

const places = [
  { name: 'Рилски манастир', description: 'Духовното сърце на България. Основан през X век, обект на ЮНЕСКО.', lat: 42.1333, lng: 23.3406, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Rila_Monastery%2C_August_2013.jpg/1280px-Rila_Monastery%2C_August_2013.jpg', category: 'monastery' },
  { name: 'Царевец', description: 'Средновековна крепост във Велико Търново. Вечерното светлинно шоу е задължително.', lat: 43.0817, lng: 25.6550, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Veliko_Tarnovo_%28%D0%92%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE_%D0%A2%D1%8A%D1%80%D0%BD%D0%BE%D0%B2%D0%BE%29_-_Tsarevets.JPG/1280px-Veliko_Tarnovo_%28%D0%92%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE_%D0%A2%D1%8A%D1%80%D0%BD%D0%BE%D0%B2%D0%BE%29_-_Tsarevets.JPG', category: 'historical' },
  { name: 'Александър Невски', description: 'Катедрален храм-паметник в центъра на София.', lat: 42.6956, lng: 23.3328, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Alexander_Nevsky_Cathedral%2C_Sofia.jpg/1280px-Alexander_Nevsky_Cathedral%2C_Sofia.jpg', category: 'church' },
  { name: 'Боянска църква', description: 'Средновековна църква със стенописи от XIII век. Обект на ЮНЕСКО.', lat: 42.6447, lng: 23.2650, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Boyana_Church.jpg/1280px-Boyana_Church.jpg', category: 'church' },
  { name: 'Несебър', description: 'Стар град на полуостров с църкви и дървени къщи. Обект на ЮНЕСКО.', lat: 42.6590, lng: 27.7360, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Church_of_Christ_Pantocrator_Nesebar.jpg/1280px-Church_of_Christ_Pantocrator_Nesebar.jpg', category: 'city' },
  { name: 'Белоградчишки скали', description: 'Впечатляващи скални образувания в Северозападна България.', lat: 43.6250, lng: 22.6817, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Belogradchik_rocks_and_fortress.jpg/1280px-Belogradchik_rocks_and_fortress.jpg', category: 'nature' },
  { name: 'Седемте рилски езера', description: 'Седем ледникови езера в Рила – едно от най-красивите места в България.', lat: 42.1950, lng: 23.3300, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Seven_Rila_Lakes.jpg/1280px-Seven_Rila_Lakes.jpg', category: 'nature' },
  { name: 'Перперикон', description: 'Древен скален град в Родопите с тракийски храмове.', lat: 41.7217, lng: 25.4722, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Perperikon.jpg/1280px-Perperikon.jpg', category: 'historical' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България, основан през XI век.', lat: 41.9425, lng: 24.8614, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Bachkovo_Monastery.jpg/1280px-Bachkovo_Monastery.jpg', category: 'monastery' },
  { name: 'Нос Калиакра', description: 'Древна крепост на нос в Черно море. Красиви залези.', lat: 43.3617, lng: 28.4633, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Kaliakra.jpg/1280px-Kaliakra.jpg', category: 'historical' },
  { name: 'Мадарски конник', description: 'Скален релеф от VIII век. Обект на ЮНЕСКО.', lat: 43.2772, lng: 27.1189, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Madara_Rider.jpg/1280px-Madara_Rider.jpg', category: 'historical' },
  { name: 'Античен театър Пловдив', description: 'Римски театър в стария град на Пловдив.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Plovdiv_old_town.jpg/1280px-Plovdiv_old_town.jpg', category: 'historical' },
  { name: 'Баба Вида', description: 'Средновековна крепост във Видин.', lat: 43.9917, lng: 22.8833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Baba_Vida_Fortress_%282006%29.jpg/1280px-Baba_Vida_Fortress_%282006%29.jpg', category: 'historical' },
  { name: 'Черни връх', description: 'Най-високият връх на Витоша. Красива гледка към София.', lat: 42.5639, lng: 23.2781, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Cherni_Vrah.jpg/1280px-Cherni_Vrah.jpg', category: 'nature' },
  { name: 'Троянски манастир', description: 'Манастир в Стара планина край Орешак.', lat: 42.8667, lng: 24.7667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Troyan_Monastery.jpg/1280px-Troyan_Monastery.jpg', category: 'monastery' },
  { name: 'Деветашка пещера', description: 'Една от най-красивите пещери в България.', lat: 43.2333, lng: 24.9667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Devetashka_cave.jpg/1280px-Devetashka_cave.jpg', category: 'nature' },
  { name: 'Пещера Магура', description: 'Пещера край с. Рабиша с праисторически рисунки.', lat: 43.7333, lng: 22.5833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Magura_cave.jpg/1280px-Magura_cave.jpg', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град с уникална архитектура.', lat: 42.6333, lng: 24.3500, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Koprivshtitsa.jpg/1280px-Koprivshtitsa.jpg', category: 'city' },
  { name: 'Рупите', description: 'Местност край Петрич с храм Света Петка.', lat: 41.4500, lng: 23.2667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Rupite.jpg/1280px-Rupite.jpg', category: 'historical' },
  { name: 'Стобски пирамиди', description: 'Пирамиди от пясък край с. Стоб.', lat: 42.0833, lng: 23.1167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Stob_Pyramids.jpg/1280px-Stob_Pyramids.jpg', category: 'nature' },
];

export async function GET(req: Request) {
  const denied = authorizeSeed(req);
  if (denied) return denied;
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
