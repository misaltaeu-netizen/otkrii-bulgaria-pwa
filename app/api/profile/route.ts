import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PATCH(req: Request) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'Влез в профила си, за да продължиш' }, { status: 401 });

  try {
    const { displayName } = await req.json();
    const name = typeof displayName === 'string' ? displayName.trim().slice(0, 40) : null;

    await prisma.user.update({
      where: { id: user.id },
      data: { displayName: name || null },
    });

    return NextResponse.json({ success: true, displayName: name || null });
  } catch {
    return NextResponse.json({ error: 'Грешка при запазване' }, { status: 500 });
  }
}
