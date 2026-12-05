import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Публични: вход/регистрация, offline и разглеждане без акаунт (карта, списък, детайли, класация)
const publicExact = ['/', '/offline', '/about', '/regions', '/privacy', '/leaderboard'];
const publicPrefixes = ['/login', '/register', '/places'];

// Само профилът изисква вход
const protectedPrefixes = ['/profile'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('session')?.value;
  const { pathname } = request.nextUrl;

  // Skip all API routes and static assets (APIs handle their own auth)
  if (pathname.startsWith('/api') || pathname.startsWith('/_next') || pathname.includes('.')) {
    return NextResponse.next();
  }

  const isPublic =
    publicExact.includes(pathname) ||
    publicPrefixes.some((p) => pathname === p || pathname.startsWith(p + '/'));

  const isProtected = protectedPrefixes.some(
    (p) => pathname === p || pathname.startsWith(p + '/')
  );

  // Защитени страници без токен → вход
  if (!token && isProtected) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Влезли потребители на /login или /register → начало (offline остава достъпен)
  if (token && (pathname.startsWith('/login') || pathname.startsWith('/register'))) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Гостите могат да разглеждат публичните страници; останалото без токен се пуска
  // само ако не е protected (вече обработено по-горе)
  void isPublic;

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon-|manifest|sw\\.js|service-worker\\.js|robots\\.txt|sitemap\\.xml|markers|offline\\.html).*)',
  ],
};
