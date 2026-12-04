import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { resolvePlace } from '@/lib/places';

export async function POST(request: Request) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: 'Трябва да влезеш в акаунта си' }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const placeId = typeof body.placeId === 'string' ? body.placeId : null;
  if (!placeId) {
    return NextResponse.json({ error: 'Липсва placeId' }, { status: 400 });
  }

  try {
    const place = await resolvePlace(placeId);
    if (!place) {
      return NextResponse.json({ error: 'Мястото не съществува' }, { status: 404 });
    }

    const existing = await prisma.favorite.findUnique({
      where: { userId_placeId: { userId: user.id, placeId: place.id } },
    });

    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
      return NextResponse.json({ favorited: false });
    }

    await prisma.favorite.create({
      data: { userId: user.id, placeId: place.id },
    });
    return NextResponse.json({ favorited: true });
  } catch (e) {
    console.error('Favorite error:', e);
    return NextResponse.json({ error: 'Грешка при запазване' }, { status: 500 });
  }
}

export async function GET() {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ favorites: [] });
  }

  const favorites = await prisma.favorite.findMany({
    where: { userId: user.id },
    select: { placeId: true },
  });

  return NextResponse.json({ favorites: favorites.map((f) => f.placeId) });
}
