import { NextResponse } from 'next/server';

// Изтрива невалидна или изтекла бисквитка и праща към входа.
// Без това middleware и страниците се препращат една към друга безкрайно.
export async function GET(req: Request) {
  const res = NextResponse.redirect(new URL('/login', req.url));
  res.cookies.delete('session');
  return res;
}
