import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  const error = request.nextUrl.searchParams.get('error')

  const base = process.env.NEXTAUTH_URL!

  if (error || !code) {
    return NextResponse.redirect(new URL('/?error=auth_failed', base))
  }

  // Exchange code for access token
  const tokenRes = await fetch('https://graph.threads.net/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.THREADS_APP_ID!,
      client_secret: process.env.THREADS_APP_SECRET!,
      grant_type: 'authorization_code',
      redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback`,
      code,
    }),
  })

  const tokenData = await tokenRes.json()

  if (!tokenData.access_token) {
    return NextResponse.redirect(new URL('/?error=token_failed', base))
  }

  // Get long-lived token
  const longTokenRes = await fetch(
    `https://graph.threads.net/access_token?grant_type=th_exchange_token&client_secret=${process.env.THREADS_APP_SECRET}&access_token=${tokenData.access_token}`
  )
  const longToken = await longTokenRes.json()

  const accessToken = longToken.access_token || tokenData.access_token

  // Redirect to dashboard with token in cookie
  const response = NextResponse.redirect(new URL('/dashboard', base))
  response.cookies.set('threads_token', accessToken, {
    httpOnly: true,
    secure: false, // localhost
    maxAge: 60 * 60 * 24 * 60, // 60 days
    path: '/',
  })

  return response
}
