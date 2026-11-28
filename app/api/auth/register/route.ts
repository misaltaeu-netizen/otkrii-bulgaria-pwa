import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password, displayName } = await req.json();
    if (!email || !password || password.length < 6) {
      return NextResponse.json({ error: 'Невалидни данни' }, { status: 400 });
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
        displayName: displayName?.trim() || null,
      },
    });

    await createSession(user.id);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Register error:', err);
    return NextResponse.json({ error: err?.message || 'Сървърна грешка' }, { status: 500 });
  }
}
