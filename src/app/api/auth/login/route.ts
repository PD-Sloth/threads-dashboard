import { redirect } from 'next/navigation'

export async function GET() {
  const params = new URLSearchParams({
    client_id: process.env.THREADS_APP_ID!,
    redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback`,
    scope: 'threads_basic,threads_manage_insights',
    response_type: 'code',
  })

  redirect(`https://threads.net/oauth/authorize?${params.toString()}`)
}
