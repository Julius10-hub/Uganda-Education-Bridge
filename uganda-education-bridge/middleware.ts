import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname

  // Allow access to login and register pages without auth
  if (pathname === '/admin/login' || pathname === '/admin/register') {
    return NextResponse.next()
  }

  // Check if the route is an admin route
  if (pathname.startsWith('/admin')) {
    // Check for session token in cookies
    const token = req.cookies.get('sb-access-token')?.value

    // If no token and trying to access admin, redirect to login
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
