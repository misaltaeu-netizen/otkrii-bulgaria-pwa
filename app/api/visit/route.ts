import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { getCatalog, getCatalogPlace } from '@/lib/catalog';
import { catalogWriteData } from '@/lib/places';
import { MAX_VISIT_DISTANCE_KM, distanceKm, formatDistanceKm } from '@/lib/geo';
import { BADGES } from '@/lib/badges';

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'Влез в профила си, за да продължиш' }, { status: 401 });

  let body: { placeId?: string; lat?: number; lng?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Невалидно запитване' }, { status: 400 });
  }

  const { placeId, lat, lng } = body;
  if (!placeId || typeof placeId !== 'string') {
    return NextResponse.json({ error: 'Липсва placeId' }, { status: 400 });
  }
  if (typeof lat !== 'number' || typeof lng !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json(
      { error: 'За да отбележиш посещение, трябва да разрешиш достъп до местоположението си.' },
      { status: 400 }
    );
  }

  try {
    const place = await resolvePlace(placeId);
    if (!place) {
      return NextResponse.json({ error: 'Мястото не съществува' }, { status: 404 });
    }

    const cat = getCatalogPlace(place.name);
    const targetLat = cat?.lat ?? place.lat;
    const targetLng = cat?.lng ?? place.lng;
    const km = distanceKm(lat, lng, targetLat, targetLng);
    if (km > MAX_VISIT_DISTANCE_KM) {
      return NextResponse.json(
        {
          error: `Трябва да си на по-малко от ${MAX_VISIT_DISTANCE_KM} км от мястото, за да го отбележиш. Сега си на ${formatDistanceKm(km)}.`,
          distanceKm: km,
        },
        { status: 403 }
      );
    }

    const previousCount = await prisma.visit.count({ where: { userId: user.id } });

    await prisma.visit.create({
      data: { userId: user.id, placeId: place.id },
    });

    const newCount = previousCount + 1;
    const unlockedBadge = BADGES.find((b) => b.threshold === newCount) ?? null;

    return NextResponse.json({
      success: true,
      distanceKm: km,
      visitedCount: newCount,
      points: newCount * 10,
      unlockedBadge: unlockedBadge
        ? {
            name: unlockedBadge.name,
            emoji: unlockedBadge.emoji,
            description: unlockedBadge.description,
            threshold: unlockedBadge.threshold,
          }
        : null,
    });
  } catch (e: unknown) {
    const code = typeof e === 'object' && e && 'code' in e ? (e as { code: string }).code : undefined;
    if (code === 'P2002') {
      return NextResponse.json({ error: 'Вече си бил тук' }, { status: 400 });
    }
    console.error('Visit error:', e);
    return NextResponse.json({ error: 'Грешка при записване' }, { status: 500 });
  }
}

async function resolvePlace(placeId: string) {
  const nto = /^nto-(\d+)$/.exec(placeId);
  if (!nto) {
    return prisma.place.findUnique({ where: { id: placeId } });
  }
  const cat = getCatalog().find((p) => p.stamp === nto[1]);
  if (!cat) return null;
  const existing = await prisma.place.findUnique({ where: { name: cat.name } });
  if (existing) return existing;
  return prisma.place.create({ data: catalogWriteData(cat) });
}
