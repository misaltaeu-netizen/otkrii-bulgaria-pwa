import { NextResponse } from 'next/server';

export function authorizeSeed(req: Request): NextResponse | null {
  const secret = process.env.SEED_SECRET;
  if (!secret) {
    // In development, allow without secret if not set
    if (process.env.NODE_ENV !== 'production') return null;
    return NextResponse.json({ error: 'SEED_SECRET not configured' }, { status: 403 });
  }

  const url = new URL(req.url);
  const provided = url.searchParams.get('secret');
  if (provided !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return null;
}
