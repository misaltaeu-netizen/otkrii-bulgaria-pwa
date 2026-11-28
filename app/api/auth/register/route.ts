import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'Невалидно запитване' }, { status: 400 });
    }
    const email = String(body.email || '').toLowerCase().trim();
    const password = String(body.password || '');
    const displayName =
      typeof body.displayName === 'string' ? body.displayName.trim().slice(0, 40) : null;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!email || !emailOk || !password || password.length < 6) {
      return NextResponse.json(
        { error: 'Невалидни данни (валиден имейл и парола мин. 6 символа)' },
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
  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json({ error: 'Сървърна грешка. Опитай отново.' }, { status: 500 });
  }
}
