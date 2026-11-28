import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const morePlaces = [
  { name: 'Мусала', description: 'Най-високият връх на Балканите (2925 м). Походът е за опитни планинари.', lat: 42.1794, lng: 23.5856, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Аладжа манастир', description: 'Скален манастир край Варна с клетки и църква, издълбани в скалата.', lat: 43.2775, lng: 28.0167, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80', category: 'monastery' },
  { name: 'Калиакра', description: 'Нос с крепост, легенди и красиви скали на северното Черноморие.', lat: 43.3689, lng: 28.465, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Деветашка пещера', description: 'Огромна пещера с отворен таван и богата история от праисторически времена.', lat: 43.2333, lng: 24.8833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Балчик', description: 'Дворец с ботаническа градина на черноморския бряг. Идеален за разходка.', lat: 43.4042, lng: 28.1675, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Русе', description: 'Красив дунавски град с неокласическа архитектура, наричан „Малък Виена“.', lat: 43.8564, lng: 25.9708, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Видин - Баба Вида', description: 'Средновековна крепост на брега на Дунав, символ на Видин.', lat: 43.9917, lng: 22.8833, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Смолян', description: 'Град в сърцето на Родопите с уникална архитектура и природа.', lat: 41.5775, lng: 24.7011, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Девин', description: 'Курортен град в Родопите с минерални извори и красива природа.', lat: 41.7431, lng: 24.4, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Трявна', description: 'Възрожденски град с дърворезба, часовникова кула и музеи.', lat: 42.8667, lng: 25.5, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Карлово', description: 'Роден град на Васил Левски с музей и красива природа.', lat: 42.6333, lng: 24.8, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Габрово', description: 'Столица на хумора и сатирата с къща на хумора и възрожденски къщи.', lat: 42.8747, lng: 25.3342, imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Ловеч', description: 'Град с покрит мост, крепост Хисаря и възрожденска архитектура.', lat: 43.1333, lng: 24.7167, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Силистра', description: 'Дунавски град с римска крепост Дуросторум и богата история.', lat: 44.1167, lng: 27.2667, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Ивановски скални църкви', description: 'Скални църкви и манастири край река Русенски Лом. Обект на ЮНЕСКО.', lat: 43.7167, lng: 25.9667, imageUrl: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80', category: 'church' },
  { name: 'Свещари гробница', description: 'Тракийска гробница с кариатиди край Исперих. Обект на ЮНЕСКО.', lat: 43.745, lng: 26.7667, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Роженски манастир', description: 'Най-големият манастир в Пиринския край с красиви стенописи и панорама.', lat: 41.5267, lng: 23.425, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80', category: 'monastery' },
  { name: 'Плиска', description: 'Първата столица на Първото българско царство с Голямата базилика.', lat: 43.3667, lng: 27.1167, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Преслав', description: 'Втората столица на Първото българско царство, център на Златния век.', lat: 43.1667, lng: 26.8167, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Дяволското гърло', description: 'Пещера в Родопите с подземен водопад и легенди за Орфей.', lat: 41.6167, lng: 24.3833, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Асенова крепост', description: 'Средновековна крепост над Асеновград с панорамна гледка.', lat: 41.9861, lng: 24.875, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', category: 'historical' },
  { name: 'Троянски манастир', description: 'Един от най-големите манастири в България, известен с чудотворната икона.', lat: 42.8667, lng: 24.7833, imageUrl: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80', category: 'monastery' },
  { name: 'Етрополе', description: 'Исторически град в Стара планина с манастир и възрожденска атмосфера.', lat: 42.8333, lng: 24.0, imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80', category: 'city' },
  { name: 'Сребърна', description: 'Биосферен резерват с езеро и колонии от редки птици. Обект на ЮНЕСКО.', lat: 44.1147, lng: 27.0731, imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
  { name: 'Национален парк Пирин', description: 'Планински парк с върхове, езера и ендемична флора. Обект на ЮНЕСКО.', lat: 41.7667, lng: 23.4, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', category: 'nature' },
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
    for (const place of morePlaces) {
      await prisma.place.upsert({
        where: { name: place.name },
        update: {},
        create: place,
      });
    }
    return NextResponse.json({ success: true, count: morePlaces.length });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
