import { NextRequest, NextResponse } from 'next/server'
import {
  resolveSessionFromRequest,
  buildSessionCookieHeaders,
  maskIpAddress,
  generateRandomId
} from '@/lib/auth/session-controller'
import { resolveAuthenticatedUser } from '@/lib/auth/auth-controller'

export async function GET(req: NextRequest) {
  const sessionInfo = resolveSessionFromRequest(req)
  const authUser = await resolveAuthenticatedUser(req)

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || req.headers.get('x-real-ip') || '127.0.0.1'
  const country = req.headers.get('x-vercel-ip-country') || 'Unknown'
  const city = req.headers.get('x-vercel-ip-city') || 'Unknown'

  return NextResponse.json({
    success: true,
    session: {
      sessionId: sessionInfo.sessionId,
      visitorId: sessionInfo.visitorId,
      isNewSession: sessionInfo.isNewSession,
      isNewVisitor: sessionInfo.isNewVisitor,
      ipMasked: maskIpAddress(ip),
      geo: { country, city },
      isAuthenticated: authUser.isAuthenticated,
      role: authUser.role,
      user: authUser.user || null
    }
  })
}

export async function POST(req: NextRequest) {
  // Regenerates / refreshes the session
  const newSessionId = generateRandomId('ses')
  const sessionInfo = resolveSessionFromRequest(req)
  const isHttps = req.nextUrl.protocol === 'https:'

  const res = NextResponse.json({
    success: true,
    message: 'Session initialized/renewed',
    sessionId: newSessionId,
    visitorId: sessionInfo.visitorId
  })

  const cookieHeaders = buildSessionCookieHeaders(newSessionId, sessionInfo.visitorId, isHttps)
  for (const c of cookieHeaders) {
    res.headers.append('Set-Cookie', c)
  }

  return res
}

export async function DELETE() {
  const res = NextResponse.json({ success: true, message: 'Session cleared' })
  res.headers.set('Set-Cookie', 'tg_session_id=; Path=/; Max-Age=0; SameSite=Lax')
  return res
}
