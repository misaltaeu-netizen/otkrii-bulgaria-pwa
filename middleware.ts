import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const authOnlyPaths = ['/login', '/register'];
const publicPaths = ['/offline', '/places'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('session')?.value;
  const { pathname } = request.nextUrl;

  const isHome = pathname === '/';
  const isAuthOnly = authOnlyPaths.some((p) => pathname.startsWith(p));
  const isPublicContent = isHome || publicPaths.some((p) => pathname.startsWith(p));

  // Skip all API routes and static assets (APIs handle their own auth)
  if (pathname.startsWith('/api') || pathname.startsWith('/_next') || pathname.includes('.')) {
    return NextResponse.next();
  }

  // Logged-in users should not stay on login/register
  if (token && isAuthOnly) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Guests can see home, places, offline, login, register
  if (!token && !isPublicContent && !isAuthOnly) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon-|manifest|sw\\.js|service-worker\\.js|robots\\.txt|sitemap\\.xml).*)'],
};
