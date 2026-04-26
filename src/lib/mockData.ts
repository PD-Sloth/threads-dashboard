import { ThreadsPost, AnalysisResult } from '@/types'

export const mockPosts: ThreadsPost[] = [
  {
    id: '1',
    text: '마케팅 전략을 바꿨더니 매출이 3배 올랐습니다. 핵심은 타겟 고객을 좁히는 것이었어요. #마케팅 #스타트업',
    timestamp: '2024-01-15T09:00:00Z',
    likes: 1240, replies: 89, reposts: 203, quotes: 45, saves: 312, follows: 28, views: 28400,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/1',
  },
  {
    id: '2',
    text: '오늘 날씨 진짜 좋다',
    timestamp: '2024-01-16T14:00:00Z',
    likes: 12, replies: 2, reposts: 0, quotes: 0, saves: 3, follows: 0, views: 340,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/2',
  },
  {
    id: '3',
    text: 'AI 도구 5가지를 매일 쓰는데 생산성이 10배 올랐어요. 진짜로요. 여러분도 써보세요. #AI #생산성 #업무효율',
    timestamp: '2024-01-17T08:30:00Z',
    likes: 2100, replies: 156, reposts: 445, quotes: 89, saves: 621, follows: 54, views: 52000,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/3',
  },
  {
    id: '4',
    text: '스타트업 창업 3년 후기. 망할 뻔 했던 순간들과 어떻게 살아남았는지 솔직하게 써봅니다. #스타트업 #창업',
    timestamp: '2024-01-18T10:00:00Z',
    likes: 3400, replies: 287, reposts: 612, quotes: 134, saves: 890, follows: 102, views: 78000,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/4',
  },
  {
    id: '5',
    text: '점심 뭐 먹지',
    timestamp: '2024-01-19T12:00:00Z',
    likes: 8, replies: 5, reposts: 0, quotes: 0, saves: 1, follows: 0, views: 220,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/5',
  },
  {
    id: '6',
    text: '성공한 사람들의 아침 루틴 공통점 7가지. 저도 6개월째 따라하고 있는데 삶이 달라졌어요. #루틴 #자기계발',
    timestamp: '2024-01-20T07:00:00Z',
    likes: 1890, replies: 134, reposts: 378, quotes: 67, saves: 534, follows: 41, views: 44000,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/6',
  },
  {
    id: '7',
    text: '협상에서 절대 먼저 가격 말하지 마세요. 이 한 가지만 바꿔도 계약 성사율이 달라집니다. #비즈니스 #협상',
    timestamp: '2024-01-21T11:00:00Z',
    likes: 2780, replies: 201, reposts: 534, quotes: 112, saves: 743, follows: 89, views: 61000,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/7',
  },
  {
    id: '8',
    text: '주말에 뭐하셨나요?',
    timestamp: '2024-01-22T16:00:00Z',
    likes: 45, replies: 23, reposts: 1, quotes: 0, saves: 8, follows: 1, views: 890,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/8',
  },
  {
    id: '9',
    text: '콘텐츠 마케팅으로 월 1억 매출 달성한 방법. 광고비 0원으로요. #마케팅 #콘텐츠 #성장',
    timestamp: '2024-01-23T09:30:00Z',
    likes: 4200, replies: 312, reposts: 780, quotes: 201, saves: 1120, follows: 167, views: 95000,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/9',
  },
  {
    id: '10',
    text: 'AI가 내 일자리를 빼앗을까요? 솔직한 생각 공유합니다. #AI #미래 #일자리',
    timestamp: '2024-01-24T10:00:00Z',
    likes: 1650, replies: 245, reposts: 290, quotes: 58, saves: 423, follows: 35, views: 38000,
    mediaType: 'TEXT', permalink: 'https://threads.net/@user/post/10',
  },
]

export const mockAnalysis: AnalysisResult = {
  totalPosts: 10,
  avgLikes: 1732,
  avgReplies: 155,
  avgReposts: 324,
  avgEngagementRate: 4.3,
  topKeywords: [
    { keyword: '#마케팅', count: 3, avgLikes: 2480, avgReplies: 194, avgReposts: 506, avgViews: 61333, engagementRate: 4.8 },
    { keyword: '#스타트업', count: 2, avgLikes: 2320, avgReplies: 188, avgReposts: 408, avgViews: 53000, engagementRate: 4.6 },
    { keyword: '#AI', count: 2, avgLikes: 1875, avgReplies: 201, avgReposts: 368, avgViews: 45000, engagementRate: 4.2 },
    { keyword: '#자기계발', count: 1, avgLikes: 1890, avgReplies: 134, avgReposts: 378, avgViews: 44000, engagementRate: 4.1 },
    { keyword: '#생산성', count: 1, avgLikes: 2100, avgReplies: 156, avgReposts: 445, avgViews: 52000, engagementRate: 4.0 },
  ],
  worstKeywords: [
    { keyword: '일상글', count: 3, avgLikes: 22, avgReplies: 10, avgReposts: 0, avgViews: 483, engagementRate: 0.2 },
  ],
  bestTimeSlots: [
    { label: '오전 7-9시', avgEngagement: 4.4, count: 3 },
    { label: '오전 9-11시', avgEngagement: 4.1, count: 4 },
    { label: '오후 12-14시', avgEngagement: 0.3, count: 2 },
    { label: '오후 14-16시', avgEngagement: 0.5, count: 1 },
  ],
  lengthPatterns: [
    { label: '짧음 (50자 이하)', avgEngagement: 0.2, count: 3 },
    { label: '중간 (50-100자)', avgEngagement: 3.8, count: 4 },
    { label: '긺 (100자 이상)', avgEngagement: 4.6, count: 3 },
  ],
  posts: mockPosts,
}
