import { AnalysisResult, ThreadsPost } from '@/types'
import { analyzePosts } from './analyze'

function parseInsights(data: Record<string, unknown>[]): {
  likes: number
  replies: number
  reposts: number
  quotes: number
  saves: number
  follows: number
  views: number
} {
  const getValue = (name: string) => {
    const item = data?.find((d) => d.name === name) as any
    if (!item) return 0
    // total_value 형식 (newer API)
    if (item.total_value?.value !== undefined) return item.total_value.value
    // values[] 형식 (older API)
    return item.values?.[0]?.value ?? 0
  }
  return {
    likes: getValue('likes'),
    replies: getValue('replies'),
    reposts: getValue('reposts'),
    quotes: getValue('quotes'),
    saves: getValue('saves'),
    follows: getValue('follows'),
    views: getValue('views'),
  }
}

function mapMediaType(raw: string): ThreadsPost['mediaType'] {
  if (raw === 'TEXT_POST') return 'TEXT'
  if (raw === 'IMAGE') return 'IMAGE'
  if (raw === 'VIDEO') return 'VIDEO'
  if (raw === 'CAROUSEL_ALBUM') return 'CAROUSEL'
  return 'TEXT'
}

export async function fetchThreadsData(
  token: string
): Promise<{ username: string; followersCount: number; analysis: AnalysisResult }> {
  const profileRes = await fetch(
    `https://graph.threads.net/v1.0/me?fields=id,username&access_token=${token}`,
    { cache: 'no-store' }
  )
  const profile = await profileRes.json()
  console.log('profile response:', JSON.stringify(profile))
  if (!profile.id) throw new Error('Failed to fetch profile')

  const postsRes = await fetch(
    `https://graph.threads.net/v1.0/${profile.id}/threads?fields=id,text,timestamp,media_type,permalink&limit=100&access_token=${token}`,
    { cache: 'no-store' }
  )
  const postsData = await postsRes.json()
  const rawPosts: Record<string, unknown>[] = (postsData.data ?? []).filter(
    (p: Record<string, unknown>) => p.media_type !== 'REPOST_FACADE'
  )

  if (rawPosts[0]) console.log('first post raw:', JSON.stringify(rawPosts[0]))

  const posts: ThreadsPost[] = await Promise.all(
    rawPosts.map(async (raw, i) => {
      let metrics = { likes: 0, replies: 0, reposts: 0, quotes: 0, saves: 0, follows: 0, views: 0 }
      try {
        const insRes = await fetch(
          `https://graph.threads.net/v1.0/${raw.id}/insights?metric=views,likes,replies,reposts,quotes&access_token=${token}`,
          { cache: 'no-store' }
        )
        const insData = await insRes.json()
        if (i === 0) console.log('first post insights:', JSON.stringify(insData))
        metrics = parseInsights(insData.data ?? [])
      } catch (e) {
        if (i === 0) console.log('insights error:', e)
      }

      return {
        id: raw.id as string,
        text: (raw.text as string) || '',
        timestamp: raw.timestamp as string,
        mediaType: mapMediaType(raw.media_type as string),
        permalink: (raw.permalink as string) || '',
        ...metrics,
      }
    })
  )

  const analysis = analyzePosts(posts)
  return { username: profile.username, followersCount: profile.followers_count ?? 0, analysis }
}
