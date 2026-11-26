/**
 * ============================================================================
 * TRUSTGRID.AI — VERCEL TOKEN ISSUING CONTROLLER
 * ============================================================================
 * Edge-compatible cryptographic token generation and verification system.
 * Uses Web Crypto HMAC-SHA256 to sign and verify JSON Web Tokens without
 * external heavy binary dependencies, running with zero latency on Vercel Edge.
 * ============================================================================
 */

const DEFAULT_SECRET = process.env.AUTH_SECRET || process.env.ANALYTICS_DASHBOARD_SECRET || 'trustgrid-enterprise-secret-key-2026'

export type UserRole = 'admin' | 'architect' | 'sales_engineer' | 'ops' | 'viewer'

export interface TokenPayload {
  sub: string               // User ID or Session ID
  email?: string
  name?: string
  role: UserRole
  iss: 'trustgrid.ai'
  iat: number               // Issued at (unix seconds)
  exp: number               // Expires at (unix seconds)
  sessionId?: string
  scope?: string[]
}

function base64UrlEncode(str: string): string {
  if (typeof btoa !== 'undefined') {
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }
  return Buffer.from(str, 'utf8').toString('base64url')
}

function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/')
  while (base64.length % 4) {
    base64 += '='
  }
  if (typeof atob !== 'undefined') {
    return atob(base64)
  }
  return Buffer.from(base64, 'base64').toString('utf8')
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder()
  return crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}

/**
 * Issues a cryptographically signed HMAC-SHA256 JWT
 */
export async function issueToken(
  params: {
    sub: string
    email?: string
    name?: string
    role?: UserRole
    sessionId?: string
    scope?: string[]
    expiresInSeconds?: number
  },
  customSecret?: string
): Promise<{ token: string; exp: number; payload: TokenPayload }> {
  const secret = customSecret || DEFAULT_SECRET
  const now = Math.floor(Date.now() / 1000)
  const expiresIn = params.expiresInSeconds || (params.role === 'admin' ? 86400 * 7 : 86400) // 7 days for admin, 24h default
  const exp = now + expiresIn

  const header = {
    alg: 'HS256',
    typ: 'JWT'
  }

  const payload: TokenPayload = {
    sub: params.sub,
    email: params.email,
    name: params.name,
    role: params.role || 'viewer',
    iss: 'trustgrid.ai',
    iat: now,
    exp,
    sessionId: params.sessionId,
    scope: params.scope || ['read:public']
  }

  const encodedHeader = base64UrlEncode(JSON.stringify(header))
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const message = `${encodedHeader}.${encodedPayload}`

  const key = await getHmacKey(secret)
  const signatureBuffer = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(message)
  )

  let signatureBase64 = ''
  if (typeof btoa !== 'undefined') {
    const bytes = new Uint8Array(signatureBuffer)
    let binary = ''
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    signatureBase64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  } else {
    signatureBase64 = Buffer.from(signatureBuffer).toString('base64url')
  }

  const token = `${message}.${signatureBase64}`
  return { token, exp, payload }
}

/**
 * Verifies an HMAC-SHA256 JWT and returns the parsed payload
 */
export async function verifyToken(
  token: string,
  customSecret?: string
): Promise<{ valid: boolean; payload?: TokenPayload; error?: string }> {
  if (!token || typeof token !== 'string') {
    return { valid: false, error: 'Token missing or invalid format' }
  }

  const parts = token.trim().split('.')
  if (parts.length !== 3) {
    return { valid: false, error: 'Malformed JWT structure' }
  }

  const [encodedHeader, encodedPayload, signature] = parts
  const message = `${encodedHeader}.${encodedPayload}`
  const secret = customSecret || DEFAULT_SECRET

  try {
    const key = await getHmacKey(secret)
    let sigBytes: Uint8Array
    if (typeof atob !== 'undefined') {
      const decodedSig = base64UrlDecode(signature)
      sigBytes = new Uint8Array(decodedSig.length)
      for (let i = 0; i < decodedSig.length; i++) {
        sigBytes[i] = decodedSig.charCodeAt(i)
      }
    } else {
      sigBytes = new Uint8Array(Buffer.from(signature, 'base64url'))
    }

    const isValidSig = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      new TextEncoder().encode(message)
    )

    if (!isValidSig) {
      return { valid: false, error: 'Invalid cryptographic signature' }
    }

    const payload: TokenPayload = JSON.parse(base64UrlDecode(encodedPayload))
    const now = Math.floor(Date.now() / 1000)

    if (payload.exp && payload.exp < now) {
      return { valid: false, error: 'Token expired' }
    }

    if (payload.iss !== 'trustgrid.ai') {
      return { valid: false, error: 'Invalid token issuer' }
    }

    return { valid: true, payload }
  } catch (err: any) {
    return { valid: false, error: err?.message || 'Token verification failed' }
  }
}

/**
 * Extracts bearer token from Authorization header or cookie string
 */
export function extractBearerToken(authHeader?: string | null, cookieHeader?: string | null): string | null {
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim()
  }
  if (cookieHeader) {
    const match = cookieHeader.match(/tg_auth_token=([^;]+)/)
    if (match) return decodeURIComponent(match[1])
  }
  return null
}
