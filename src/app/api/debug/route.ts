import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const token = request.cookies.get('threads_token')?.value
  if (!token) return NextResponse.json({ error: 'No token' }, { status: 401 })

  const profileRes = await fetch(
    `https://graph.threads.net/v1.0/me?fields=id,username&access_token=${token}`
  )
  const profile = await profileRes.json()

  const postsRes = await fetch(
    `https://graph.threads.net/v1.0/${profile.id}/threads?fields=id,text,timestamp,media_type,permalink&limit=3&access_token=${token}`
  )
  const raw = await postsRes.json()

  // Test insights on first post
  const firstId = raw.data?.[0]?.id
  let insights = null
  if (firstId) {
    const insRes = await fetch(
      `https://graph.threads.net/v1.0/${firstId}/insights?metric=views,likes,replies,reposts,quotes&access_token=${token}`
    )
    insights = await insRes.json()
  }

  return NextResponse.json({ profile, raw, insights })
}
