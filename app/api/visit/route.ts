import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'Неоторизиран' }, { status: 401 });

  const { placeId } = await req.json();
  if (!placeId) return NextResponse.json({ error: 'Липсва placeId' }, { status: 400 });

  try {
    await prisma.visit.create({
      data: { userId: user.id, placeId },
    });
    return NextResponse.json({ success: true });
  } catch (e: any) {
    if (e.code === 'P2002') {
      return NextResponse.json({ error: 'Вече си бил тук' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Грешка' }, { status: 500 });
  }
}
