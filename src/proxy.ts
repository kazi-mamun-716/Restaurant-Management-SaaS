import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, getCookieName } from '@/lib/auth-jwt';

// Admin-only dashboard routes
const adminRoutes = [
  '/dashboard/orders',
  '/dashboard/menu',
  '/dashboard/reservations',
  '/dashboard/analytics',
  '/dashboard/settings',
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes and API auth routes
  if (
    pathname === '/login' ||
    pathname === '/register' ||
    pathname.startsWith('/api/auth/')
  ) {
    return NextResponse.next();
  }

  // Only protect /dashboard routes
  if (!pathname.startsWith('/dashboard')) {
    return NextResponse.next();
  }

  // Check for JWT token in cookie
  const token = request.cookies.get(getCookieName())?.value;

  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  const user = await verifyToken(token);

  if (!user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Check admin-only routes
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));
  if (isAdminRoute && user.role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Regular users get redirected to my-reservations if they hit the main dashboard
  if (pathname === '/dashboard' && user.role === 'user') {
    return NextResponse.redirect(new URL('/dashboard/my-reservations', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
