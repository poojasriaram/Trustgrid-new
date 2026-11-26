import { NextResponse } from 'next/server'

export async function POST() {
  const res = NextResponse.json({ success: true, message: 'Logged out successfully' })
  // Expire the auth cookie immediately
  res.headers.set('Set-Cookie', 'tg_auth_token=; Path=/; Max-Age=0; SameSite=Lax; HttpOnly')
  return res
}
