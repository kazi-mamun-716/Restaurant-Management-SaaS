import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Admin-only routes
    const adminRoutes = [
      '/dashboard/orders',
      '/dashboard/menu',
      '/dashboard/reservations',
      '/dashboard/analytics',
      '/dashboard/settings',
    ];

    const isAdminRoute = adminRoutes.some((route) =>
      pathname.startsWith(route)
    );

    // If user is not admin and trying to access admin routes, redirect to user dashboard
    if (isAdminRoute && token?.role !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Regular users get redirected to their my-reservations if they hit the main dashboard
    if (pathname === '/dashboard' && token?.role === 'user') {
      return NextResponse.redirect(new URL('/dashboard/my-reservations', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ['/dashboard/:path*'],
};
