import { auth } from '@/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const session = await auth();
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith('/admin');
  const isApiAdminRoute = pathname.startsWith('/api/content') || pathname.startsWith('/api/upload');
  const isLoginPage = pathname === '/admin/login';

  // 🔒 SECURITY: Allow login page access when unauthenticated
  if (isLoginPage) {
    if (session?.user) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.next();
  }

  // 🔒 SECURITY: RBAC — Protect admin UI routes
  if (isAdminRoute) {
    if (!session?.user) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
    // 🔒 SECURITY: Enforce ADMIN role for admin routes
    if ((session.user as any).role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // 🔒 SECURITY: Protect state-changing API routes — require valid session
  if (isApiAdminRoute && request.method !== 'GET') {
    if (!session?.user || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/content/:path*',
    '/api/upload/:path*',
  ],
};
