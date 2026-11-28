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
  { name: 'Мадарски конник', description: 'Скален релеф от ранното средновековие, обект на ЮНЕСКО.', lat: 43.2778, lng: 27.1189, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'historical' },
  { name: 'Казанлъшка тракийска гробница', description: 'Тракийска гробница с уникални стенописи.', lat: 42.6258, lng: 25.3992, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'historical' },
  { name: 'Бачковски манастир', description: 'Вторият по големина манастир в България.', lat: 41.9425, lng: 24.8492, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Побитите камъни', description: 'Уникални каменни колони край Варна.', lat: 43.2333, lng: 27.7, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Копривщица', description: 'Възрожденски град-музей с атмосфера от Априлското въстание.', lat: 42.6417, lng: 24.3583, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Мелник', description: 'Най-малкият град в България, известен с виното и пирамидите.', lat: 41.5236, lng: 23.3944, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Банско', description: 'Популярен ски курорт в Пирин.', lat: 41.8369, lng: 23.4883, imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800', category: 'nature' },
  { name: 'Велико Търново', description: 'Средновековна столица на България.', lat: 43.0812, lng: 25.629, imageUrl: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800', category: 'historical' },
  { name: 'Шипка', description: 'Паметник на свободата на връх Шипка.', lat: 42.7489, lng: 25.3211, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'historical' },
  { name: 'Витоша', description: 'Планина над София с Черни връх.', lat: 42.5667, lng: 23.2833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Мусала', description: 'Най-високият връх на Балканите.', lat: 42.1794, lng: 23.5856, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Аладжа манастир', description: 'Скален манастир край Варна.', lat: 43.2775, lng: 28.0167, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'monastery' },
  { name: 'Калиакра', description: 'Нос с крепост и легенди на северното Черноморие.', lat: 43.3689, lng: 28.465, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'historical' },
  { name: 'Деветашка пещера', description: 'Огромна пещера с отворен таван.', lat: 43.2333, lng: 24.8833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Балчик', description: 'Дворец с ботаническа градина на брега.', lat: 43.4042, lng: 28.1675, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'historical' },
  { name: 'Русе', description: 'Красив дунавски град с неокласическа архитектура.', lat: 43.8564, lng: 25.9708, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'Видин - Баба Вида', description: 'Средновековна крепост на брега на Дунав.', lat: 43.9917, lng: 22.8833, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Смолян', description: 'Град в сърцето на Родопите.', lat: 41.5775, lng: 24.7011, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'city' },
  { name: 'Девин', description: 'Курорт с минерални извори в Родопите.', lat: 41.7431, lng: 24.4, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Трявна', description: 'Възрожденски град с дърворезба и часовникова кула.', lat: 42.8667, lng: 25.5, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Карлово', description: 'Роден град на Васил Левски.', lat: 42.6333, lng: 24.8, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'historical' },
  { name: 'Габрово', description: 'Столица на хумора и сатирата.', lat: 42.8747, lng: 25.3342, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', category: 'city' },
  { name: 'Ловеч', description: 'Град с покрит мост и крепост Хисаря.', lat: 43.1333, lng: 24.7167, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'city' },
  { name: 'Силистра', description: 'Дунавски град с римска крепост.', lat: 44.1167, lng: 27.2667, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Ивановски скални църкви', description: 'Скални църкви край Русенски Лом, обект на ЮНЕСКО.', lat: 43.7167, lng: 25.9667, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'church' },
  { name: 'Свещари гробница', description: 'Тракийска гробница с кариатиди, обект на ЮНЕСКО.', lat: 43.745, lng: 26.7667, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', category: 'historical' },
  { name: 'Роженски манастир', description: 'Най-големият манастир в Пиринския край.', lat: 41.5267, lng: 23.425, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Плиска', description: 'Първата столица на Първото българско царство.', lat: 43.3667, lng: 27.1167, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'historical' },
  { name: 'Преслав', description: 'Втората столица на Първото българско царство.', lat: 43.1667, lng: 26.8167, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'historical' },
  { name: 'Дяволското гърло', description: 'Пещера в Родопите с подземен водопад.', lat: 41.6167, lng: 24.3833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'nature' },
  { name: 'Асенова крепост', description: 'Средновековна крепост над Асеновград.', lat: 41.9861, lng: 24.875, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'historical' },
  { name: 'Троянски манастир', description: 'Един от най-големите манастири в България.', lat: 42.8667, lng: 24.7833, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800', category: 'monastery' },
  { name: 'Етрополе', description: 'Исторически град в Стара планина.', lat: 42.8333, lng: 24.0, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', category: 'city' },
  { name: 'Сребърна', description: 'Биосферен резерват с езеро и редки птици.', lat: 44.1147, lng: 27.0731, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'nature' },
  { name: 'Национален парк Пирин', description: 'Планински парк с върхове и езера.', lat: 41.7667, lng: 23.4, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'nature' },
  { name: 'Варненски морски градини', description: 'Красив парк покрай Черно море.', lat: 43.2141, lng: 27.9147, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', category: 'park' },
  { name: 'Южен парк София', description: 'Голям градски парк в София.', lat: 42.666, lng: 23.31, imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', category: 'park' },
  { name: 'НДК София', description: 'Национален дворец на културата.', lat: 42.685, lng: 23.3189, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800', category: 'city' },
  { name: 'Казанлък', description: 'Град на розите.', lat: 42.6167, lng: 25.4, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'city' },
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
