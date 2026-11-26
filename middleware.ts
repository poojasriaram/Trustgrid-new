import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getEnterpriseSecurityHeaders, handleCors } from '@/lib/auth/security-controller'
import { resolveSessionFromRequest, buildSessionCookieHeaders } from '@/lib/auth/session-controller'
import { verifyToken } from '@/lib/auth/token-controller'

// Paths that bypass middleware processing (static assets, images, etc.)
const STATIC_PATH_PREFIXES = ['/_next', '/images', '/favicon.ico', '/icon.svg', '/apple-icon.png', '/robots.txt', '/sitemap.xml']

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // 1. Bypass static assets for maximum edge performance
  for (const prefix of STATIC_PATH_PREFIXES) {
    if (pathname.startsWith(prefix)) {
      return NextResponse.next()
    }
  }

  // 2. Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    const corsHeaders = handleCors(req)
    return new NextResponse(null, {
      status: 204,
      headers: {
        ...corsHeaders,
        ...getEnterpriseSecurityHeaders()
      }
    })
  }

  // 3. VERCEL SESSION MANAGEMENT: Resolve or establish visitor & session IDs
  const sessionInfo = resolveSessionFromRequest(req)
  const isHttps = req.nextUrl.protocol === 'https:'

  // 4. VERCEL SECURITY CONTROLLER: RBAC Protected Route Gate (/admin/*)
  if (pathname.startsWith('/admin')) {
    let isAuthenticated = false

    if (sessionInfo.authToken) {
      const verifyRes = await verifyToken(sessionInfo.authToken)
      if (verifyRes.valid && (verifyRes.payload?.role === 'admin' || verifyRes.payload?.role === 'architect')) {
        isAuthenticated = true
      }
    }

    if (!isAuthenticated) {
      const loginUrl = new URL('/auth/login', req.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // 5. Build edge response with correlation and enterprise security headers
  const requestHeaders = new Headers(req.headers)
  requestHeaders.set('x-tg-session-id', sessionInfo.sessionId)
  requestHeaders.set('x-tg-visitor-id', sessionInfo.visitorId)
  requestHeaders.set('x-tg-edge-gateway', 'Vercel-Edge-Security-Engine')

  const response = NextResponse.next({
    request: {
      headers: requestHeaders
    }
  })

  // 6. Inject Enterprise Security Headers (CSP, HSTS, X-Frame-Options, nosniff)
  const securityHeaders = getEnterpriseSecurityHeaders()
  for (const [key, value] of Object.entries(securityHeaders)) {
    response.headers.set(key, value)
  }

  // 7. Inject Session Cookies if newly created
  if (sessionInfo.isNewSession || sessionInfo.isNewVisitor) {
    const cookieHeaders = buildSessionCookieHeaders(sessionInfo.sessionId, sessionInfo.visitorId, isHttps)
    for (const cookie of cookieHeaders) {
      response.headers.append('Set-Cookie', cookie)
    }
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
