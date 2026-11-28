import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Рилски манастир', description: 'Духовното сърце на България, скрито сред планината.', lat: 42.1333, lng: 23.3406, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Белоградчишки скали', description: 'Варовикови великани, обагрени в червено от залеза.', lat: 43.6250, lng: 22.6817, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Царевец', description: 'Хълмът на царете и вечерното светлинно шоу.', lat: 43.0817, lng: 25.6550, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Перперикон', description: 'Древен град, изсечен в самата скала.', lat: 41.7217, lng: 25.4722, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'historical' },
  { name: 'Седемте рилски езера', description: 'Седем огледала на небето сред планината.', lat: 42.1950, lng: 23.3300, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Боянска църква', description: 'Стенописи, изпреварили времето си със столетия.', lat: 42.6447, lng: 23.2650, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Несебър', description: 'Стар град на полуостров, залят от морето и историята.', lat: 42.6590, lng: 27.7360, imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', category: 'city' },
  { name: 'Созопол', description: 'Калдъръм, рибарски лодки и залези над морето.', lat: 42.4190, lng: 27.6950, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Александър Невски', description: 'Катедралата в сърцето на София.', lat: 42.6956, lng: 23.3328, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Пловдивски стар град', description: 'Античен театър, възрожденски къщи и Капана.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
];

export async function GET() {
  const prisma = new PrismaClient();
  try {
    for (const place of places) {
      await prisma.place.upsert({
        where: { name: place.name },
        update: {},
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
