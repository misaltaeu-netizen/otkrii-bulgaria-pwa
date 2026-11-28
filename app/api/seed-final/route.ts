import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const places = [
  { name: 'Арбанаси', description: 'Град в Южна България близо до Гърция.', lat: 41.3833, lng: 26.1333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Arbanasi.jpg/1280px-Arbanasi.jpg', category: 'city' },
  { name: 'Горна Оряховица', description: 'Град в Северна България.', lat: 43.1167, lng: 25.6833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Gorna_Oryahovitsa.jpg/1280px-Gorna_Oryahovitsa.jpg', category: 'city' },
  { name: 'Лясковец', description: 'Град в Северна България.', lat: 43.1, lng: 25.7167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Lyaskovets.jpg/1280px-Lyaskovets.jpg', category: 'city' },
  { name: 'Павликени', description: 'Град в Северна България.', lat: 43.2333, lng: 25.3167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Pavlikeni.jpg/1280px-Pavlikeni.jpg', category: 'city' },
  { name: 'Свищов', description: 'Град на река Росица.', lat: 43.6167, lng: 25.35, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Svishtov.jpg/1280px-Svishtov.jpg', category: 'city' },
  { name: 'Белене', description: 'Град в Северна България.', lat: 43.65, lng: 25.1333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Belene.jpg/1280px-Belene.jpg', category: 'city' },
  { name: 'Никопол', description: 'Град в Северна България.', lat: 43.7, lng: 24.9, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Nikopol.jpg/1280px-Nikopol.jpg', category: 'city' },
  { name: 'Гулянци', description: 'Град в Северна България.', lat: 43.6333, lng: 24.7, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Gulyantsi.jpg/1280px-Gulyantsi.jpg', category: 'city' },
  { name: 'Левски', description: 'Град в Северна България.', lat: 43.3667, lng: 25.1333, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Levski.jpg/1280px-Levski.jpg', category: 'city' },
  { name: 'Пордим', description: 'Град в Северна България.', lat: 43.3833, lng: 24.9, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Pordim.jpg/1280px-Pordim.jpg', category: 'city' },
  { name: 'Долна Митрополия', description: 'Град в Северна България.', lat: 43.4667, lng: 23.6667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Dolna_Mitropolia.jpg/1280px-Dolna_Mitropolia.jpg', category: 'city' },
  { name: 'Искър', description: 'Град в Северна България.', lat: 43.45, lng: 24.2667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Iskar.jpg/1280px-Iskar.jpg', category: 'city' },
  { name: 'Кнежа', description: 'Град в Северна България.', lat: 43.5, lng: 24.0833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Knezha.jpg/1280px-Knezha.jpg', category: 'city' },
  { name: 'Червен бряг', description: 'Град в Северна България.', lat: 43.2667, lng: 24.0833, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Cherven_Bryag.jpg/1280px-Cherven_Bryag.jpg', category: 'city' },
  { name: 'Луковит', description: 'Град в Северна България.', lat: 43.2, lng: 24.1667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Lukovit.jpg/1280px-Lukovit.jpg', category: 'city' },
  { name: 'Ябланица', description: 'Град в Северна България.', lat: 43.1167, lng: 24.1167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Yablanitsa.jpg/1280px-Yablanitsa.jpg', category: 'city' },
  { name: 'Тетевен', description: 'Град в Северна България.', lat: 43.0167, lng: 24.2667, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Teteven.jpg/1280px-Teteven.jpg', category: 'city' },
  { name: 'Троян', description: 'Град в Средна Стара планина.', lat: 42.8833, lng: 24.7167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Troyan.jpg/1280px-Troyan.jpg', category: 'city' },
  { name: 'Априлци', description: 'Град в Средна Стара планина.', lat: 42.8333, lng: 24.9167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Apriltsi.jpg/1280px-Apriltsi.jpg', category: 'city' },
  { name: 'Павел Баня', description: 'Град в Средна Гора.', lat: 42.6, lng: 25.2167, imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Pavel_Banya.jpg/1280px-Pavel_Banya.jpg', category: 'city' },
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
