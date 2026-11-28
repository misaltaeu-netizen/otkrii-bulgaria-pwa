import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Full places list is also available via /api/seed and /api/seed-more after deploy.
// This seed uses upsert so it is safe to run multiple times.
const places = [
  { name: 'Рилски манастир', description: 'Най-големият и най-известен манастир в България, обект на ЮНЕСКО. Основан през X век.', lat: 42.1333, lng: 23.3403, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Александър Невски', description: 'Катедрален храм-паметник „Св. Александър Невски“ в центъра на София.', lat: 42.6956, lng: 23.3328, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Несебър', description: 'Стар град на полуостров, богат на история, църкви и архитектура. Обект на ЮНЕСКО.', lat: 42.6592, lng: 27.7361, imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800', category: 'city' },
  { name: 'Пловдивски стар град', description: 'Архитектурен резерват с античен театър, възрожденски къщи и Капана.', lat: 42.1478, lng: 24.7514, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Белоградчишки скали', description: 'Впечатляващи скални образувания в Северозападна България.', lat: 43.6275, lng: 22.6831, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Варненски морски градини', description: 'Красив парк покрай Черно море с алеи, фонтани и морски аквариум.', lat: 43.2141, lng: 27.9147, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'park' },
  { name: 'Паметник на Шипка', description: 'Паметник на свободата на връх Шипка, посветен на героите от Руско-турската война.', lat: 42.7489, lng: 25.3211, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'historical' },
  { name: 'Созопол', description: 'Живописен крайбрежен град с дървени къщи, остров Св. Иван и старинен град.', lat: 42.4178, lng: 27.695, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Седемте рилски езера', description: 'Група от седем ледникови езера в Рила планина, една от най-красивите природни забележителности.', lat: 42.2036, lng: 23.3189, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Царевец', description: 'Средновековна крепост във Велико Търново, символ на Второто българско царство.', lat: 43.0833, lng: 25.6528, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Мадарски конник', description: 'Скален релеф от ранното средновековие, обект на ЮНЕСКО.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'historical' },
  { name: 'Боянска църква', description: 'Средновековна църква със стенописи от XIII век, обект на ЮНЕСКО.', lat: 42.6444, lng: 23.2667, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България, основан през XI век.', lat: 41.9425, lng: 24.8492, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Копривщица', description: 'Възрожденски град-музей с къщи, музеи и атмосфера от Априлското въстание.', lat: 42.6417, lng: 24.3583, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Мелник', description: 'Най-малкият град в България, известен с виното и пирамидите край него.', lat: 41.5236, lng: 23.3944, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Витоша', description: 'Планина над София с Черни връх, каменни реки и лесни маршрути.', lat: 42.5667, lng: 23.2833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Мусала', description: 'Най-високият връх на Балканите (2925 м) в Рила планина.', lat: 42.1794, lng: 23.5856, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Русе', description: 'Красив дунавски град с неокласическа архитектура и „Малък Виена“.', lat: 43.8564, lng: 25.9708, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'Калиакра', description: 'Нос на северното Черноморие с крепост, легенди и красиви скали.', lat: 43.3689, lng: 28.465, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'historical' },
  { name: 'Роженски манастир', description: 'Най-големият манастир в Пиринския край с красиви стенописи и панорама.', lat: 41.5267, lng: 23.425, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
];

async function main() {
  console.log('Seeding places (upsert)...');
  let created = 0;
  let updated = 0;
  for (const place of places) {
    const existing = await prisma.place.findUnique({ where: { name: place.name } });
    if (existing) {
      await prisma.place.update({
        where: { name: place.name },
        data: {
          description: place.description,
          lat: place.lat,
          lng: place.lng,
          imageUrl: place.imageUrl,
          category: place.category,
        },
      });
      updated++;
    } else {
      await prisma.place.create({ data: place });
      created++;
    }
  }
  console.log(`Seed completed: ${created} created, ${updated} updated (total in list: ${places.length})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
