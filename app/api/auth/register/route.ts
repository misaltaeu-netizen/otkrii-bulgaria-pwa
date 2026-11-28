import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || '').toLowerCase().trim();
    const password = String(body.password || '');
    const displayName =
      typeof body.displayName === 'string' ? body.displayName.trim().slice(0, 40) : null;

    if (!email || !password || password.length < 6) {
      return NextResponse.json(
        { error: 'Невалидни данни (имейл и парола мин. 6 символа)' },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'Имейлът вече е регистриран' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        displayName: displayName || null,
      },
    });

    await createSession(user.id);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Register error:', err);
    return NextResponse.json({ error: err?.message || 'Сървърна грешка' }, { status: 500 });
  }
}
