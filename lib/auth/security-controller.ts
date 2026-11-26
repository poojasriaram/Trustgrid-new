/**
 * ============================================================================
 * TRUSTGRID.AI — VERCEL SECURITY CONTROLLER
 * ============================================================================
 * Controls edge request security, enterprise headers, rate limiting,
 * honeypot spam gates, and malicious traffic rejection across Vercel Edge.
 * ============================================================================
 */

export interface SecurityPolicyOptions {
  enableCsp?: boolean
  enableHsts?: boolean
  corsAllowedOrigins?: string[]
}

const DEFAULT_CORS_ORIGINS = [
  'https://trustgrid.ai',
  'https://www.trustgrid.ai',
  'https://trustgridnew.vercel.app',
  'https://trustgrid-ai.vercel.app',
  'http://localhost:3000'
]

/**
 * Standard enterprise HTTP security headers
 */
export function getEnterpriseSecurityHeaders(options: SecurityPolicyOptions = {}): Record<string, string> {
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.clarity.ms https://*.clarity.ms https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://va.vercel-scripts.com https://vitals.vercel-insights.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https: https://hebbkx1anhila5yf.public.blob.vercel-storage.com https://*.clarity.ms https://c.clarity.ms https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com https://stats.g.doubleclick.net",
    "font-src 'self' data: https://fonts.gstatic.com",
    "media-src 'self' data: blob: https: https://*.supabase.co",
    "worker-src 'self' blob:",
    "connect-src 'self' https://*.supabase.co https://*.clarity.ms https://c.clarity.ms https://va.vercel-scripts.com https://vitals.vercel-insights.com https://script.google.com https://script.googleusercontent.com https://ipapi.co https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://region1.google-analytics.com https://region2.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com https://stats.g.doubleclick.net",
    "frame-src 'self' https://www.googletagmanager.com",
    "frame-ancestors 'self'"
  ].join('; ')

  const headers: Record<string, string> = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Permissions-Policy': 'camera=(self), microphone=(self), geolocation=(self)',
    'X-Security-Controller': 'Vercel-Edge-Security-Engine/v2.4'
  }

  if (options.enableHsts !== false) {
    headers['Strict-Transport-Security'] = 'max-age=63072000; includeSubDomains; preload'
  }

  if (options.enableCsp !== false) {
    headers['Content-Security-Policy'] = cspDirectives
  }

  return headers
}

/**
 * Validates CORS origins and returns response headers
 */
export function handleCors(req: Request, allowedOrigins: string[] = DEFAULT_CORS_ORIGINS): Record<string, string> {
  const origin = req.headers.get('origin')
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, apikey, x-client-info',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Max-Age': '86400'
  }

  if (origin && (allowedOrigins.includes(origin) || origin.endsWith('.vercel.app'))) {
    headers['Access-Control-Allow-Origin'] = origin
  } else {
    headers['Access-Control-Allow-Origin'] = allowedOrigins[0]
  }

  return headers
}

/**
 * Honeypot Anti-Spam Gate
 * Checks whether hidden honeypot fields were filled by automated form scrapers.
 */
export function inspectHoneypot(payload: Record<string, any>): { isSpam: boolean; reason?: string } {
  const honeypotFields = ['website_url_hp', 'fax_number', 'comment_body_blank', '_gotcha', 'hp_trap']

  for (const field of honeypotFields) {
    if (payload[field] && String(payload[field]).trim().length > 0) {
      return { isSpam: true, reason: `Honeypot trigger on field "${field}"` }
    }
  }

  // Quick sanity checks on unrealistic spam inputs
  if (payload.email && typeof payload.email === 'string') {
    const email = payload.email.toLowerCase()
    if (email.includes('test@test.com') || email.includes('spam') || email.endsWith('.ru.ru')) {
      return { isSpam: true, reason: 'Known spam email signature' }
    }
  }

  return { isSpam: false }
}

/**
 * Checks for known malicious crawler and vulnerability scanner user-agents
 */
export function inspectUserAgent(ua?: string | null): { isSuspicious: boolean; threatLevel: 'LOW' | 'MEDIUM' | 'HIGH' } {
  if (!ua) return { isSuspicious: true, threatLevel: 'MEDIUM' }

  const lowerUa = ua.toLowerCase()
  const maliciousKeywords = ['sqlmap', 'nikto', 'acunetix', 'havij', 'masscan', 'zgrab', 'nmap', 'dirbuster']

  for (const kw of maliciousKeywords) {
    if (lowerUa.includes(kw)) {
      return { isSuspicious: true, threatLevel: 'HIGH' }
    }
  }

  return { isSuspicious: false, threatLevel: 'LOW' }
}
