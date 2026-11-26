import { NextRequest, NextResponse } from 'next/server'
import { resolveAuthenticatedUser } from '@/lib/auth/auth-controller'

export async function GET(req: NextRequest) {
  const authUser = await resolveAuthenticatedUser(req)

  if (!authUser.isAuthenticated || !authUser.user) {
    return NextResponse.json(
      {
        authenticated: false,
        role: 'viewer',
        user: null
      },
      { status: 401 }
    )
  }

  return NextResponse.json({
    authenticated: true,
    role: authUser.role,
    user: authUser.user
  })
}
