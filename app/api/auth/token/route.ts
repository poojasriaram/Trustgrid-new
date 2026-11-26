import { NextRequest, NextResponse } from 'next/server'
import { issueToken, verifyToken, extractBearerToken } from '@/lib/auth/token-controller'
import { resolveSessionFromRequest } from '@/lib/auth/session-controller'
import { checkRateLimit } from '@/lib/services/rate-limiter'

export async function POST(req: NextRequest) {
  const rateLimit = checkRateLimit(req, { limit: 60, identifier: 'auth-token-issue' })
  if (!rateLimit.success) {
    return NextResponse.json({ success: false, error: 'Rate limit exceeded. Please wait.' }, { status: 429 })
  }

  try {
    const body = await req.json().catch(() => ({}))
    const sessionInfo = resolveSessionFromRequest(req)

    // Issue client session token or service token
    const sub = body.sub || sessionInfo.visitorId || 'anonymous_client'
    const role = body.role || 'viewer'
    const scope = body.scope || ['read:public', 'write:telemetry']

    const { token, exp, payload } = await issueToken({
      sub,
      email: body.email,
      name: body.name,
      role,
      sessionId: sessionInfo.sessionId,
      scope,
      expiresInSeconds: body.expiresInSeconds || 86400 // 24 Hours default
    })

    return NextResponse.json({
      success: true,
      token,
      tokenType: 'Bearer',
      expiresIn: exp - Math.floor(Date.now() / 1000),
      expiresAt: new Date(exp * 1000).toISOString(),
      claims: payload
    })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Token generation failed' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const token = extractBearerToken(req.headers.get('authorization'), req.headers.get('cookie'))
  if (!token) {
    return NextResponse.json({ success: false, error: 'No authorization token provided' }, { status: 401 })
  }

  const result = await verifyToken(token)
  if (!result.valid || !result.payload) {
    return NextResponse.json({ success: false, error: result.error || 'Invalid or expired token' }, { status: 401 })
  }

  return NextResponse.json({
    success: true,
    valid: true,
    claims: result.payload,
    remainingSeconds: result.payload.exp - Math.floor(Date.now() / 1000)
  })
}
