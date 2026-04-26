export interface ThreadsPost {
  id: string
  text: string
  timestamp: string
  likes: number
  replies: number
  reposts: number
  quotes: number
  saves: number
  follows: number
  views: number
  mediaType: 'TEXT' | 'IMAGE' | 'VIDEO' | 'CAROUSEL'
  permalink: string
}

export interface KeywordStat {
  keyword: string
  count: number
  avgLikes: number
  avgReplies: number
  avgReposts: number
  avgViews: number
  engagementRate: number
}

export interface PostPattern {
  label: string
  avgEngagement: number
  count: number
}

export interface AnalysisResult {
  totalPosts: number
  avgLikes: number
  avgReplies: number
  avgReposts: number
  avgEngagementRate: number
  topKeywords: KeywordStat[]
  worstKeywords: KeywordStat[]
  bestTimeSlots: PostPattern[]
  lengthPatterns: PostPattern[]
  posts: ThreadsPost[]
}
