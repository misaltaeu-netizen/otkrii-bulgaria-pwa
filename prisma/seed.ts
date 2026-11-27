import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const places = [
  {
    name: 'Рилски манастир',
    description: 'Най-големият и най-известен манастир в България, обект на ЮНЕСКО. Основан през X век.',
    lat: 42.1333,
    lng: 23.3403,
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800',
  },
  {
    name: 'Александър Невски',
    description: 'Катедрален храм-паметник „Св. Александър Невски“ в центъра на София.',
    lat: 42.6956,
    lng: 23.3328,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
  {
    name: 'Несебър',
    description: 'Стар град на полуостров, богат на история, църкви и архитектура. Обект на ЮНЕСКО.',
    lat: 42.6592,
    lng: 27.7361,
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
  },
  {
    name: 'Пловдивски стар град',
    description: 'Архитектурен резерват с античен театър, възрожденски къщи и капана.',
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
    description: 'Красив парк покрай Черно море с алеи, фонтани и морски аквариум.',
    lat: 43.2141,
    lng: 27.9147,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  },
  {
    name: 'Паметник на Шипка',
    description: 'Паметник на свободата на връх Шипка, посветен на героите от Руско-турската война.',
    lat: 42.7489,
    lng: 25.3211,
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
  {
    name: 'Созопол',
    description: 'Живописен крайбрежен град с дървени къщи, остров Св. Иван и старинен град.',
    lat: 42.4178,
    lng: 27.6950,
    imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
  },
  {
    name: 'Седемте рилски езера',
    description: 'Група от седем ледникови езера в Рила планина, една от най-красивите природни забележителности.',
    lat: 42.2036,
    lng: 23.3189,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    name: 'Царевец',
    description: 'Средновековна крепост в Търново, символ на Второто българско царство.',
    lat: 43.0833,
    lng: 25.6528,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
  },
  {
    name: 'Мадарски конник',
    description: 'Скален релеф от ранното средновековие, обект на ЮНЕСКО.',
    lat: 43.2778,
    lng: 27.1189,
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800',
  },
  {
    name: 'Боянска църква',
    description: 'Средновековна църква със стенописи от XIII век, обект на ЮНЕСКО.',
    lat: 42.6444,
    lng: 23.2667,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
  {
    name: 'Казанлъшка тракийска гробница',
    description: 'Уникална тракийска гробница с стенописи, обект на ЮНЕСКО.',
    lat: 42.6256,
    lng: 25.3997,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
  {
    name: 'Вишеград',
    description: 'Средновековна крепост край Кърджали с красива гледка.',
    lat: 41.6333,
    lng: 25.3667,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
  },
  {
    name: 'Дяволското гърло',
    description: 'Пещера в Родопите с подземен водопад и легенди.',
    lat: 41.6167,
    lng: 24.3667,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    name: 'Перперикон',
    description: 'Древен скален град в Родопите, светилище от хилядолетия.',
    lat: 41.7167,
    lng: 25.4667,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
  },
  {
    name: 'Бачковски манастир',
    description: 'Вторият по големина манастир в България, основан през XI век.',
    lat: 41.9417,
    lng: 24.8500,
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800',
  },
  {
    name: 'Свещари гробница',
    description: 'Тракийска гробница с кариатиди, обект на ЮНЕСКО.',
    lat: 43.7333,
    lng: 26.7667,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
  {
    name: 'Ивановски скални църкви',
    description: 'Средновековни скални църкви край Русе, обект на ЮНЕСКО.',
    lat: 43.7167,
    lng: 25.9667,
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800',
  },
  {
    name: 'Побитите камъни',
    description: 'Уникални скални колони край Варна.',
    lat: 43.2167,
    lng: 27.7000,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    name: 'Резерват Сребърна',
    description: 'Биосферен резерват с езеро и богата орнитофауна, обект на ЮНЕСКО.',
    lat: 44.1167,
    lng: 27.0667,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  },
  {
    name: 'Национален парк Пирин',
    description: 'Планински национален парк с езера, върхове и биоразнообразие, обект на ЮНЕСКО.',
    lat: 41.7667,
    lng: 23.4000,
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
  {
    name: 'Копривщица',
    description: 'Възрожденски град с красиви къщи и музеи.',
    lat: 42.6333,
    lng: 24.3500,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
  {
    name: 'Мелник',
    description: 'Най-малкият град в България, известен с виното и пирамидите.',
    lat: 41.5233,
    lng: 23.3917,
    imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800',
  },
  {
    name: 'Банско',
    description: 'Ски курорт и възрожденски град в подножието на Пирин.',
    lat: 41.8333,
    lng: 23.4833,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
  },
  {
    name: 'Велико Търново',
    description: 'Старата столица на България с крепостта Царевец и възрожденски къщи.',
    lat: 43.0812,
    lng: 25.6290,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
  {
    name: 'София - НДК',
    description: 'Национален дворец на културата, символ на съвременна София.',
    lat: 42.6858,
    lng: 23.3189,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
  {
    name: 'Плиска',
    description: 'Първата столица на България с археологически резерват.',
    lat: 43.3833,
    lng: 27.1333,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
  },
  {
    name: 'Преслав',
    description: 'Втората столица на Първото българско царство.',
    lat: 43.1667,
    lng: 26.8167,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
  {
    name: 'Роженски манастир',
    description: 'Най-големият манастир в Родопите, основан през XIII век.',
    lat: 41.5333,
    lng: 24.9333,
    imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800',
  },
  {
    name: 'Девин',
    description: 'Курортен град в Родопите с минерални извори и красива природа.',
    lat: 41.7431,
    lng: 24.4000,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
  },
  {
    name: 'Смолян',
    description: 'Град в сърцето на Родопите с уникална архитектура и природа.',
    lat: 41.5775,
    lng: 24.7011,
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
  },
  {
    name: 'Трявна',
    description: 'Възрожденски град с дърворезба, часовникова кула и музеи.',
    lat: 42.8667,
    lng: 25.5000,
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
  },
  {
    name: 'Етрополе',
    description: 'Исторически град в Стара планина с манастир и възрожденска атмосфера.',
    lat: 42.8333,
    lng: 24.0000,
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
  },
  {
    name: 'Карлово',
    description: 'Роден град на Васил Левски, с музей и красива природа около Средна гора.',
    lat: 42.6333,
    lng: 24.8000,
    imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
  },
];

async function main() {
  const existing = await prisma.place.count();
  if (existing > 0) {
    console.log(`Places already seeded (${existing}). Skipping.`);
    return;
  }
  await prisma.place.createMany({ data: places });
  console.log(`Seed completed: ${places.length} places`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
