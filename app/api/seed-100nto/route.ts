import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authorizeSeed } from '@/lib/seed-auth';

const places = [
  { name: 'Рилски манастир', description: 'Духовното сърце на България. Основан през X век, обект на ЮНЕСКО.', lat: 42.1333, lng: 23.3406, imageUrl: 'https://images.unsplash.com/photo-1754404716672-de9c750f3c07?w=800&q=80', category: 'monastery' },
  { name: 'Царевец', description: 'Средновековна крепост във Велико Търново.', lat: 43.0836, lng: 25.6505, imageUrl: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80', category: 'historical' },
  { name: 'Александър Невски', description: 'Катедрален храм-паметник в центъра на София.', lat: 42.6958, lng: 23.3328, imageUrl: 'https://images.unsplash.com/photo-1753529179550-c6aff1b76e6e?w=800&q=80', category: 'church' },
  { name: 'Боянска църква', description: 'Средновековна църква със стенописи от XIII век. Обект на ЮНЕСКО.', lat: 42.6447, lng: 23.2650, imageUrl: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=800&q=80', category: 'church' },
  { name: 'Несебър', description: 'Стар град на полуостров с църкви и дървени къщи. Обект на ЮНЕСКО.', lat: 42.6590, lng: 27.7360, imageUrl: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80', category: 'city' },
  { name: 'Белоградчишки скали', description: 'Впечатляващи скални образувания в Северозападна България.', lat: 43.6250, lng: 22.6817, imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', category: 'nature' },
  { name: 'Седемте рилски езера', description: 'Седем ледникови езера в Рила.', lat: 42.1950, lng: 23.3300, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', category: 'nature' },
  { name: 'Перперикон', description: 'Древен скален град в Родопите.', lat: 41.7217, lng: 25.4722, imageUrl: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&q=80', category: 'historical' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България.', lat: 41.9425, lng: 24.8614, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80', category: 'monastery' },
  { name: 'Нос Калиакра', description: 'Древна крепост на нос в Черно море.', lat: 43.3617, lng: 28.4633, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', category: 'historical' },
  { name: 'Мадарски конник', description: 'Скален релеф от VIII век. Обект на ЮНЕСКО.', lat: 43.2772, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80', category: 'historical' },
  { name: 'Античен театър Пловдив', description: 'Римски театър в стария град на Пловдив.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80', category: 'historical' },
  { name: 'Баба Вида', description: 'Средновековна крепост във Видин.', lat: 43.9931, lng: 22.8864, imageUrl: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=800&q=80', category: 'historical' },
  { name: 'Черни връх', description: 'Най-високият връх на Витоша.', lat: 42.5639, lng: 23.2781, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80', category: 'nature' },
  { name: 'Троянски манастир', description: 'Манастир в Стара планина край Орешак.', lat: 42.8667, lng: 24.7667, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80', category: 'monastery' },
  { name: 'Деветашка пещера', description: 'Една от най-красивите пещери в България.', lat: 43.2333, lng: 24.9667, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', category: 'nature' },
  { name: 'Пещера Магура', description: 'Пещера край с. Рабиша с праисторически рисунки.', lat: 43.7333, lng: 22.5833, imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град с уникална архитектура.', lat: 42.6333, lng: 24.3500, imageUrl: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80', category: 'city' },
  { name: 'Рупите', description: 'Местност край Петрич с храм Света Петка.', lat: 41.4500, lng: 23.2667, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', category: 'historical' },
  { name: 'Стобски пирамиди', description: 'Пирамиди от пясък край с. Стоб.', lat: 42.0833, lng: 23.1167, imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80', category: 'nature' },
];

export async function GET(req: Request) {
  const denied = authorizeSeed(req);
  if (denied) return denied;
  const prisma = new PrismaClient();
  try {
    for (const place of places) {
      await prisma.place.upsert({
        where: { name: place.name },
        update: { imageUrl: place.imageUrl, description: place.description, lat: place.lat, lng: place.lng },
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
