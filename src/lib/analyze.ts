import { ThreadsPost, KeywordStat, PostPattern, AnalysisResult } from '@/types'

export function normalizePost(raw: Record<string, unknown>): ThreadsPost {
  return {
    id: raw.id as string,
    text: (raw.text as string) || '',
    timestamp: raw.timestamp as string,
    likes: (raw.like_count as number) || 0,
    replies: (raw.replies_count as number) || 0,
    reposts: (raw.repost_count as number) || 0,
    views: (raw.views as number) || 0,
    mediaType: (raw.media_type as ThreadsPost['mediaType']) || 'TEXT',
    permalink: (raw.permalink as string) || '',
  }
}

function avg(nums: number[]): number {
  if (!nums.length) return 0
  return nums.reduce((s, n) => s + n, 0) / nums.length
}

function engRate(post: ThreadsPost): number {
  if (!post.views) return 0
  return ((post.likes + post.replies + post.reposts) / post.views) * 100
}

function extractHashtags(text: string): string[] {
  return text.match(/#[\w가-힣]+/g) || []
}

function timeSlotLabel(hour: number): string {
  if (hour >= 7 && hour < 9) return '오전 7-9시'
  if (hour >= 9 && hour < 11) return '오전 9-11시'
  if (hour >= 11 && hour < 13) return '오전 11-13시'
  if (hour >= 13 && hour < 15) return '오후 13-15시'
  if (hour >= 15 && hour < 17) return '오후 15-17시'
  if (hour >= 17 && hour < 19) return '오후 17-19시'
  if (hour >= 19 && hour < 21) return '저녁 19-21시'
  return '기타'
}

const TIME_SLOT_ORDER = [
  '오전 7-9시', '오전 9-11시', '오전 11-13시',
  '오후 13-15시', '오후 15-17시', '오후 17-19시',
  '저녁 19-21시', '기타',
]

function lengthLabel(text: string): string {
  const len = text.length
  if (len <= 50) return '짧음 (50자 이하)'
  if (len <= 150) return '중간 (50-150자)'
  return '긺 (150자 이상)'
}

const LENGTH_LABELS = ['짧음 (50자 이하)', '중간 (50-150자)', '긺 (150자 이상)']

export function analyzePosts(posts: ThreadsPost[]): AnalysisResult {
  const total = posts.length
  if (total === 0) {
    return {
      totalPosts: 0,
      avgLikes: 0,
      avgReplies: 0,
      avgReposts: 0,
      avgEngagementRate: 0,
      topKeywords: [],
      worstKeywords: [],
      bestTimeSlots: [],
      lengthPatterns: [],
      posts: [],
    }
  }

  const avgLikes = Math.round(avg(posts.map(p => p.likes)))
  const avgReplies = Math.round(avg(posts.map(p => p.replies)))
  const avgReposts = Math.round(avg(posts.map(p => p.reposts)))

  // Keyword analysis via hashtags
  const keywordMap = new Map<string, ThreadsPost[]>()
  for (const post of posts) {
    const tags = extractHashtags(post.text)
    const keys = tags.length > 0 ? tags : ['일상글']
    for (const key of keys) {
      const group = keywordMap.get(key) ?? []
      group.push(post)
      keywordMap.set(key, group)
    }
  }

  const keywordStats: KeywordStat[] = []
  for (const [keyword, kPosts] of keywordMap) {
    keywordStats.push({
      keyword,
      count: kPosts.length,
      avgLikes: Math.round(avg(kPosts.map(p => p.likes))),
      avgReplies: Math.round(avg(kPosts.map(p => p.replies))),
      avgReposts: Math.round(avg(kPosts.map(p => p.reposts))),
      avgViews: Math.round(avg(kPosts.map(p => p.views))),
      engagementRate: parseFloat(avg(kPosts.map(p => engRate(p))).toFixed(2)),
    })
  }

  keywordStats.sort((a, b) => b.engagementRate - a.engagementRate)
  const topKeywords = keywordStats.slice(0, 5)
  const worstKeywords = [...keywordStats]
    .sort((a, b) => a.engagementRate - b.engagementRate)
    .slice(0, 3)

  // Time slot analysis
  const timeSlotMap = new Map<string, ThreadsPost[]>()
  for (const slot of TIME_SLOT_ORDER) timeSlotMap.set(slot, [])
  for (const post of posts) {
    const hour = new Date(post.timestamp).getHours()
    const label = timeSlotLabel(hour)
    timeSlotMap.get(label)!.push(post)
  }

  const bestTimeSlots: PostPattern[] = []
  for (const label of TIME_SLOT_ORDER) {
    const slotPosts = timeSlotMap.get(label)!
    if (slotPosts.length === 0) continue
    bestTimeSlots.push({
      label,
      avgEngagement: parseFloat(avg(slotPosts.map(p => engRate(p))).toFixed(2)),
      count: slotPosts.length,
    })
  }
  bestTimeSlots.sort((a, b) => b.avgEngagement - a.avgEngagement)

  // Length pattern analysis
  const lengthMap = new Map<string, ThreadsPost[]>()
  for (const label of LENGTH_LABELS) lengthMap.set(label, [])
  for (const post of posts) {
    lengthMap.get(lengthLabel(post.text))!.push(post)
  }

  const lengthPatterns: PostPattern[] = LENGTH_LABELS.map(label => {
    const lPosts = lengthMap.get(label)!
    return {
      label,
      avgEngagement: lPosts.length
        ? parseFloat(avg(lPosts.map(p => engRate(p))).toFixed(2))
        : 0,
      count: lPosts.length,
    }
  })

  const avgEngagementRate = parseFloat(avg(posts.map(p => engRate(p))).toFixed(2))

  return {
    totalPosts: total,
    avgLikes,
    avgReplies,
    avgReposts,
    avgEngagementRate,
    topKeywords,
    worstKeywords,
    bestTimeSlots,
    lengthPatterns,
    posts,
  }
}
