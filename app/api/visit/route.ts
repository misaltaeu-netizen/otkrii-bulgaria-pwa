import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'Неоторизиран' }, { status: 401 });

  let body: { placeId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Невалиден запитване' }, { status: 400 });
  }

  const { placeId } = body;
  if (!placeId || typeof placeId !== 'string') {
    return NextResponse.json({ error: 'Липсва placeId' }, { status: 400 });
  }

  try {
    // Verify place exists
    const place = await prisma.place.findUnique({ where: { id: placeId } });
    if (!place) {
      return NextResponse.json({ error: 'Мястото не съществува' }, { status: 404 });
    }

    await prisma.visit.create({
      data: { userId: user.id, placeId },
    });
    return NextResponse.json({ success: true });
  } catch (e: any) {
    if (e.code === 'P2002') {
      return NextResponse.json({ error: 'Вече си бил тук' }, { status: 400 });
    }
    console.error('Visit error:', e);
    return NextResponse.json({ error: 'Грешка при записване' }, { status: 500 });
  }
}
