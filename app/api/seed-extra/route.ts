import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Мусала', description: 'Най-високият връх на Балканите (2925 м).', lat: 42.1794, lng: 23.5856, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Musala_peak.jpg/1280px-Musala_peak.jpg', category: 'nature' },
  { name: 'Вихрен', description: 'Най-високият връх в Пирин (2914 м).', lat: 41.7672, lng: 23.3992, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Vihren_peak.jpg/1280px-Vihren_peak.jpg', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град-музей с красиви къщи.', lat: 42.6417, lng: 24.3583, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Koprivshtitsa_old_town.jpg/1280px-Koprivshtitsa_old_town.jpg', category: 'city' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България.', lat: 41.9425, lng: 24.8492, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Bachkovo_Monastery.jpg/1280px-Bachkovo_Monastery.jpg', category: 'monastery' },
  { name: 'Мадарски конник', description: 'Скален релеф от ранното средновековие. Обект на ЮНЕСКО.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Madara_Rider.jpg/1280px-Madara_Rider.jpg', category: 'historical' },
  { name: 'Казанлъшка тракийска гробница', description: 'Тракийска гробница с уникални стенописи. Обект на ЮНЕСКО.', lat: 42.6258, lng: 25.3992, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Kazanlak_tomb.jpg/1280px-Kazanlak_tomb.jpg', category: 'historical' },
  { name: 'Ивановски скални църкви', description: 'Скални църкви край река Русенски Лом. Обект на ЮНЕСКО.', lat: 43.7167, lng: 25.9667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Ivanovo_rock_churches.jpg/1280px-Ivanovo_rock_churches.jpg', category: 'church' },
  { name: 'Свещари гробница', description: 'Тракийска гробница с кариатиди. Обект на ЮНЕСКО.', lat: 43.745, lng: 26.7667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sveshtari_tomb.jpg/1280px-Sveshtari_tomb.jpg', category: 'historical' },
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
