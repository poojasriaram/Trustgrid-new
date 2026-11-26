import { NextRequest, NextResponse } from 'next/server'
import { authenticateCredentials } from '@/lib/auth/auth-controller'
import { issueToken } from '@/lib/auth/token-controller'
import { resolveSessionFromRequest } from '@/lib/auth/session-controller'
import { checkRateLimit } from '@/lib/services/rate-limiter'

export async function POST(req: NextRequest) {
  // Strict rate limit on login attempts (5 attempts per minute per IP)
  const rateLimit = checkRateLimit(req, { limit: 5, windowMs: 60000, identifier: 'auth-login-attempts' })
  if (!rateLimit.success) {
    return NextResponse.json(
      { success: false, error: 'Too many authentication attempts. Please wait 60 seconds.' },
      { status: 429 }
    )
  }

  try {
    const body = await req.json().catch(() => ({}))
    const { email, password, secret } = body
    const credential = password || secret

    const authRes = await authenticateCredentials(email || '', credential || '')
    if (!authRes.success || !authRes.user) {
      return NextResponse.json(
        { success: false, error: authRes.error || 'Invalid credentials' },
        { status: 401 }
      )
    }

    const sessionInfo = resolveSessionFromRequest(req)

    // Issue JWT token
    const tokenResult = await issueToken({
      sub: authRes.user.id,
      email: authRes.user.email,
      name: authRes.user.name,
      role: authRes.user.role,
      sessionId: sessionInfo.sessionId,
      scope: ['read:all', 'write:all', 'admin:access'],
      expiresInSeconds: 86400 * 7 // 7 days
    })

    const isHttps = req.nextUrl.protocol === 'https:'
    const secureFlag = isHttps ? 'Secure; ' : ''

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful',
      token: tokenResult.token,
      expiresAt: new Date(tokenResult.exp * 1000).toISOString(),
      user: authRes.user
    })

    // Set HTTP-only secure authentication cookie
    response.headers.set(
      'Set-Cookie',
      `tg_auth_token=${encodeURIComponent(tokenResult.token)}; Path=/; Max-Age=${86400 * 7}; ${secureFlag}SameSite=Lax; HttpOnly`
    )

    return response
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Server login error' }, { status: 500 })
  }
}
