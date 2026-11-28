import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const morePlaces = [
  { name: 'Мусала', description: 'Най-високият връх на Балканите (2925 м). Походът е за опитни планинари.', lat: 42.1794, lng: 23.5856, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Musala_from_Yastrebets.jpg/1280px-Musala_from_Yastrebets.jpg', category: 'nature' },
  { name: 'Аладжа манастир', description: 'Скален манастир край Варна с клетки и църква, издълбани в скалата.', lat: 43.2775, lng: 28.0167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Aladzha_Monastery_Varna.jpg/1280px-Aladzha_Monastery_Varna.jpg', category: 'monastery' },
  { name: 'Калиакра', description: 'Нос с крепост, легенди и красиви скали на северното Черноморие.', lat: 43.3689, lng: 28.465, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Cape_Kaliakra.jpg/1280px-Cape_Kaliakra.jpg', category: 'historical' },
  { name: 'Деветашка пещера', description: 'Огромна пещера с отворен таван и богата история от праисторически времена.', lat: 43.2333, lng: 24.8833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Devetashka_cave.jpg/1280px-Devetashka_cave.jpg', category: 'nature' },
  { name: 'Балчик', description: 'Дворец с ботаническа градина на черноморския бряг.', lat: 43.4042, lng: 28.1675, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Balchik_palace.jpg/1280px-Balchik_palace.jpg', category: 'historical' },
  { name: 'Русе', description: 'Красив дунавски град с неокласическа архитектура.', lat: 43.8564, lng: 25.9708, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Ruse_Bulgaria.jpg/1280px-Ruse_Bulgaria.jpg', category: 'city' },
  { name: 'Видин - Баба Вида', description: 'Средновековна крепост на брега на Дунав.', lat: 43.9917, lng: 22.8833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Baba_Vida_Fortress.jpg/1280px-Baba_Vida_Fortress.jpg', category: 'historical' },
  { name: 'Трявна', description: 'Възрожденски град с дърворезба и часовникова кула.', lat: 42.8667, lng: 25.5, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Tryavna.jpg/1280px-Tryavna.jpg', category: 'city' },
  { name: 'Габрово', description: 'Столица на хумора с къща на хумора.', lat: 42.8747, lng: 25.3342, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Gabrovo.jpg/1280px-Gabrovo.jpg', category: 'city' },
  { name: 'Ловеч', description: 'Град с покрит мост и крепост Хисаря.', lat: 43.1333, lng: 24.7167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Lovech_covered_bridge.jpg/1280px-Lovech_covered_bridge.jpg', category: 'city' },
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
        update: { imageUrl: place.imageUrl, description: place.description },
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
