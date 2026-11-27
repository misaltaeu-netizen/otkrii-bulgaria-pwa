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
    name: 'Стария град на Пловдив',
    description: 'Древен град с римски театър и възрожденски къщи.',
    lat: 42.1478,
    lng: 24.7514,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
  {
    name: 'Несебър',
    description: 'Стар град на полуостров, обект на ЮНЕСКО с дървени къщи и църкви.',
    lat: 42.6592,
    lng: 27.7356,
    imageUrl: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=800',
  },
  {
    name: 'Белоградчишки скали',
    description: 'Впечатляващи скални образувания в Северозападна България.',
    lat: 43.6275,
    lng: 22.6831,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    name: 'Царевец – Велико Търново',
    description: 'Средновековна крепост, бивша столица на Втората българска държава.',
    lat: 43.0858,
    lng: 25.6525,
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
  {
    name: 'Александър Невски',
    description: 'Катедрален храм-паметник в центъра на София.',
    lat: 42.6961,
    lng: 23.3328,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
];

async function main() {
  for (const place of places) {
    await prisma.place.upsert({
      where: { name: place.name },
      update: place,
      create: place,
    });
  }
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
