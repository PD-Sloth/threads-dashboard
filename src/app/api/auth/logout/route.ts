import { NextResponse } from 'next/server'

export async function GET() {
  const response = NextResponse.redirect(new URL('/', process.env.NEXTAUTH_URL!))
  response.cookies.delete('threads_token')
  return response
}
