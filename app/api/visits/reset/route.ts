import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST() {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: 'Влез в профила си' }, { status: 401 });
  }

  try {
    const deleted = await prisma.visit.deleteMany({
      where: { userId: user.id },
    });

    return NextResponse.json({
      success: true,
      removed: deleted.count,
    });
  } catch {
    return NextResponse.json({ error: 'Грешка при нулиране' }, { status: 500 });
  }
}
