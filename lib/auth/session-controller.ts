/**
 * ============================================================================
 * TRUSTGRID.AI — VERCEL SESSION MANAGEMENT CONTROLLER
 * ============================================================================
 * Manages visitor sessions, anonymous tracking tokens, attribution cookies,
 * and authenticated session renewal across the Vercel Edge Network.
 * ============================================================================
 */

export interface SessionContextData {
  sessionId: string
  visitorId: string
  startedAt: string
  lastActiveAt: string
  pageViews: number
  ipMasked: string
  country: string
  city: string
  deviceType: string
  source: string
  utmCampaign?: string
  utmSource?: string
  utmMedium?: string
  isAuthenticated: boolean
  userRole: string
  userId?: string
}

export const SESSION_COOKIE_NAME = 'tg_session_id'
export const VISITOR_COOKIE_NAME = 'tg_visitor_id'
export const AUTH_COOKIE_NAME = 'tg_auth_token'

/**
 * Generates an opaque, cryptographically random ID
 */
export function generateRandomId(prefix: string = 'tg'): string {
  const ts = Date.now().toString(36)
  const randArr = new Uint8Array(8)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randArr)
  }
  const hex = Array.from(randArr).map((b) => b.toString(16).padStart(2, '0')).join('')
  return `${prefix}_${ts}_${hex}`
}

/**
 * Parses cookies from Cookie header string
 */
export function parseCookies(cookieHeader?: string | null): Record<string, string> {
  const list: Record<string, string> = {}
  if (!cookieHeader) return list

  cookieHeader.split(';').forEach((cookie) => {
    const parts = cookie.split('=')
    if (parts.length >= 2) {
      const name = parts[0].trim()
      const val = parts.slice(1).join('=').trim()
      list[name] = decodeURIComponent(val)
    }
  })
  return list
}

/**
 * Extracts or initializes visitor and session identifiers from an incoming Request
 */
export function resolveSessionFromRequest(req: Request): {
  sessionId: string
  visitorId: string
  isNewSession: boolean
  isNewVisitor: boolean
  authToken: string | null
} {
  const cookieHeader = req.headers.get('cookie')
  const cookies = parseCookies(cookieHeader)

  let visitorId = cookies[VISITOR_COOKIE_NAME]
  let isNewVisitor = false
  if (!visitorId || visitorId.length < 8) {
    visitorId = generateRandomId('vst')
    isNewVisitor = true
  }

  let sessionId = cookies[SESSION_COOKIE_NAME]
  let isNewSession = false
  if (!sessionId || sessionId.length < 8) {
    sessionId = generateRandomId('ses')
    isNewSession = true
  }

  const authHeader = req.headers.get('authorization')
  let authToken = null
  if (authHeader && authHeader.startsWith('Bearer ')) {
    authToken = authHeader.substring(7).trim()
  } else if (cookies[AUTH_COOKIE_NAME]) {
    authToken = cookies[AUTH_COOKIE_NAME]
  }

  return {
    sessionId,
    visitorId,
    isNewSession,
    isNewVisitor,
    authToken
  }
}

/**
 * Generates Set-Cookie headers for session persistence
 */
export function buildSessionCookieHeaders(
  sessionId: string,
  visitorId: string,
  isSecure: boolean = true
): string[] {
  const maxAgeSession = 86400 * 2 // 48 hours for active session
  const maxAgeVisitor = 86400 * 365 // 1 year for returning visitor
  const secureFlag = isSecure ? 'Secure; ' : ''

  return [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(sessionId)}; Path=/; Max-Age=${maxAgeSession}; ${secureFlag}SameSite=Lax; HttpOnly`,
    `${VISITOR_COOKIE_NAME}=${encodeURIComponent(visitorId)}; Path=/; Max-Age=${maxAgeVisitor}; ${secureFlag}SameSite=Lax`
  ]
}

/**
 * Masks an IP address for GDPR/SOC2 compliance (e.g. 192.168.1.100 -> 192.168.***.***)
 */
export function maskIpAddress(ip?: string | null): string {
  if (!ip || ip === '127.0.0.1' || ip === '::1') return '127.0.***.***'
  const v4Parts = ip.split('.')
  if (v4Parts.length === 4) {
    return `${v4Parts[0]}.${v4Parts[1]}.***.***`
  }
  const v6Parts = ip.split(':')
  if (v6Parts.length >= 2) {
    return `${v6Parts[0]}:${v6Parts[1]}:****:****`
  }
  return '0.0.***.***'
}
