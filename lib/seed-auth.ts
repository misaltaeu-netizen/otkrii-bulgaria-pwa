import { NextResponse } from 'next/server';

/**
 * Protects seed/setup API routes.
 * - In development: always allowed.
 * - In production: requires ?secret=<SEED_SECRET> when SEED_SECRET is set.
 *   If SEED_SECRET is empty in production, requests are rejected (safe default).
 */
export function authorizeSeed(req: Request): NextResponse | null {
  if (process.env.NODE_ENV !== 'production') return null;

  const secret = process.env.SEED_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: 'Seed endpoints са заключени. Задай SEED_SECRET и подай ?secret=...' },
      { status: 403 }
    );
  }

  const url = new URL(req.url);
  if (url.searchParams.get('secret') !== secret) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return null;
}
