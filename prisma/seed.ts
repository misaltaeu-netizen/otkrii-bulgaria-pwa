import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const places = [
  {
    name: 'Рилски манастир',
    description: 'Най-големият и най-известен манастир в България, обект на ЮНЕСКО.',
    lat: 42.1333,
    lng: 23.3403,
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800',
  },
  {
    name: 'Александър Невски',
    description: 'Катедрален храм-паметник в центъра на София.',
    lat: 42.6956,
    lng: 23.3328,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
  {
    name: 'Несебър',
    description: 'Стар град на полуостров, богат на история и архитектура.',
    lat: 42.6592,
    lng: 27.7361,
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
  },
  {
    name: 'Пловдивски стар град',
    description: 'Архитектурен резерват с античен театър и възрожденски къщи.',
    lat: 42.1478,
    lng: 24.7514,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
  {
    name: 'Белоградчишки скали',
    description: 'Впечатляващи скални образувания в Северозападна България.',
    lat: 43.6275,
    lng: 22.6831,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    name: 'Варненски морски градини',
    description: 'Красив парк покрай Черно море.',
    lat: 43.2141,
    lng: 27.9147,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  },
  {
    name: 'Шипка - паметник',
    description: 'Паметник на свободата на връх Шипка.',
    lat: 42.7489,
    lng: 25.3211,
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
  {
    name: 'Созопол',
    description: 'Живописен крайбрежен град с дървени къщи и остров.',
    lat: 42.4178,
    lng: 27.6950,
    imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
  },
];

async function main() {
  const existing = await prisma.place.count();
  if (existing > 0) {
    console.log('Places already seeded');
    return;
  }
  await prisma.place.createMany({ data: places });
  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
