import { NextResponse } from 'next/server';

/**
 * Protects seed/setup API routes.
 * In production: requires ?secret=<SEED_SECRET> (or header x-seed-secret).
 * In development: open if SEED_SECRET is empty; otherwise still checks.
 */
export function authorizeSeed(req: Request): NextResponse | null {
  const secret = process.env.SEED_SECRET?.trim();

  // If no secret configured, allow only outside production
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Seed endpoints са заключени. Задай SEED_SECRET в env.' },
        { status: 403 }
      );
    }
    return null; // open in development
  }

  const url = new URL(req.url);
  const querySecret = url.searchParams.get('secret');
  const headerSecret = req.headers.get('x-seed-secret');

  if (querySecret === secret || headerSecret === secret) {
    return null; // authorized
  }

  return NextResponse.json(
    { error: 'Невалиден или липсващ secret. Използвай ?secret=... или header x-seed-secret.' },
    { status: 403 }
  );
}
