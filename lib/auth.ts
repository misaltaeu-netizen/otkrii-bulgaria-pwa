import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    if (!secret || secret.length < 32) {
      throw new Error('JWT_SECRET must be at least 32 characters in production');
    }
    return secret;
  }
  if (secret && secret.length >= 16) return secret;
  return 'dev-secret-change-me';
}

export type SessionUser = {
  id: string;
  email: string;
  displayName: string | null;
};

export async function createSession(userId: string) {
  const token = jwt.sign({ userId }, getJwtSecret(), { expiresIn: '30d' });
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: { token, userId, expiresAt },
  });

  const cookieStore = await cookies();
  cookieStore.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60,
    path: '/',
  });

  return token;
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;
  if (!token) return null;

  try {
    jwt.verify(token, getJwtSecret()) as { userId: string };
    const session = await prisma.session.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!session || session.expiresAt < new Date()) {
      // Изтриваме изтеклата сесия и бисквитката, за да няма „зомби“ cookie
      await prisma.session.deleteMany({ where: { token } }).catch(() => {});
      cookieStore.delete('session');
      return null;
    }

    return { id: session.user.id, email: session.user.email, displayName: session.user.displayName };
  } catch {
    // Невалиден JWT — чистим cookie и DB ред ако има
    await prisma.session.deleteMany({ where: { token } }).catch(() => {});
    cookieStore.delete('session');
    return null;
  }
}

export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { token } });
  }
  cookieStore.delete('session');
}
