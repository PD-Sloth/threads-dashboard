import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token')
  if (!token) return NextResponse.json({ error: 'No token' }, { status: 400 })

  const origin = request.nextUrl.origin
  const response = NextResponse.redirect(new URL('/dashboard', origin))
  response.cookies.set('threads_token', token, {
    httpOnly: true,
    secure: false,
    maxAge: 60 * 60 * 24 * 60,
    path: '/',
  })
  return response
}
