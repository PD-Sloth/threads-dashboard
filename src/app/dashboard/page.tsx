import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { mockAnalysis } from '@/lib/mockData'
import { fetchThreadsData } from '@/lib/fetchThreadsData'
import { AnalysisResult, ThreadsPost } from '@/types'
import StatCard from '@/components/dashboard/StatCard'
import PostAnalysis from '@/components/dashboard/PostAnalysis'

function engRate(post: ThreadsPost) {
  if (!post.views) return 0
  return ((post.likes + post.replies + post.reposts) / post.views) * 100
}

function generateInsights(data: AnalysisResult): string[] {
  const insights: string[] = []
  const { posts, avgEngagementRate, bestTimeSlots, lengthPatterns } = data

  const sorted = [...posts].sort((a, b) => engRate(b) - engRate(a))
  const best = sorted[0]
  if (best && avgEngagementRate > 0) {
    const m = (engRate(best) / avgEngagementRate).toFixed(1)
    const preview = best.text.slice(0, 30) + (best.text.length > 30 ? '...' : '')
    insights.push(`가장 잘 된 글은 "${preview}" — 평균의 ${m}배 성과`)
  }

  const viralCount = posts.filter(p => avgEngagementRate > 0 && engRate(p) / avgEngagementRate >= 2).length
  if (viralCount > 0) {
    insights.push(`${viralCount}개의 게시글이 평균의 2배 이상 성과를 냈어요`)
  }

  if (bestTimeSlots.length >= 2) {
    const best = bestTimeSlots[0]
    const worst = bestTimeSlots[bestTimeSlots.length - 1]
    if (best.avgEngagement > worst.avgEngagement * 1.3) {
      insights.push(`${best.label} 게시글이 가장 높은 참여율 (${best.avgEngagement.toFixed(1)}%)`)
    }
  }

  const validLengths = lengthPatterns.filter(p => p.count > 0)
  if (validLengths.length >= 2) {
    const bestLen = [...validLengths].sort((a, b) => b.avgEngagement - a.avgEngagement)[0]
    const worstLen = [...validLengths].sort((a, b) => a.avgEngagement - b.avgEngagement)[0]
    if (bestLen.label !== worstLen.label && bestLen.avgEngagement > worstLen.avgEngagement * 1.3) {
      insights.push(`${bestLen.label} 글이 ${worstLen.label} 글보다 성과가 좋아요`)
    }
  }

  return insights
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { demo } = await searchParams
  const isDemo = demo === 'true'

  let data: AnalysisResult
  let username: string

  if (isDemo) {
    data = mockAnalysis
    username = 'demo_user'
  } else {
    const cookieStore = await cookies()
    const token = cookieStore.get('threads_token')?.value
    if (!token) redirect('/')

    try {
      const result = await fetchThreadsData(token)
      data = result.analysis
      username = result.username
    } catch (e) {
      console.error('fetchThreadsData failed:', e)
      redirect('/?error=fetch_failed')
    }
  }

  const insights = generateInsights(data)

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div>
          <div className="font-bold text-lg">@nalysis</div>
          <div className="text-zinc-400 text-sm">@{username} · 최근 30일</div>
        </div>
        <div className="flex gap-2">
          {isDemo ? (
            <a href="/api/auth/login"
              className="text-sm bg-white text-black font-medium px-4 py-2 rounded-lg hover:bg-zinc-200 transition">
              로그인하기
            </a>
          ) : (
            <a href="/dashboard"
              className="text-sm bg-white text-black font-medium px-4 py-2 rounded-lg hover:bg-zinc-200 transition">
              새로고침
            </a>
          )}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="전체 게시글" value={data.totalPosts} unit="개" />
          <StatCard label="평균 좋아요" value={data.avgLikes.toLocaleString()} unit="개" />
          <StatCard label="평균 인게이지먼트" value={data.avgEngagementRate.toFixed(1)} unit="%" />
        </div>

        {/* Auto insights */}
        {insights.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">핵심 인사이트</h2>
            <div className="grid gap-2">
              {insights.map((insight, i) => (
                <div key={i} className="bg-zinc-900 rounded-xl px-4 py-3 text-sm text-zinc-200">
                  {insight}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Post analysis */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">게시글 심층 분석</h2>
          <PostAnalysis posts={data.posts} avgEngagementRate={data.avgEngagementRate} />
        </div>
      </div>
    </div>
  )
}
