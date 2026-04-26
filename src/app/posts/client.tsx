'use client'

import { useState } from 'react'
import { ThreadsPost } from '@/types'
import Link from 'next/link'

type SortKey = 'likes' | 'replies' | 'reposts' | 'views' | 'engagement'

function engagementRate(post: ThreadsPost) {
  if (!post.views) return 0
  return ((post.likes + post.replies + post.reposts) / post.views) * 100
}

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'engagement', label: '인게이지먼트' },
  { key: 'likes', label: '좋아요' },
  { key: 'replies', label: '댓글' },
  { key: 'reposts', label: '리포스트' },
  { key: 'views', label: '조회수' },
]

export default function PostsClient({ posts }: { posts: ThreadsPost[] }) {
  const [sort, setSort] = useState<SortKey>('engagement')
  const [search, setSearch] = useState('')

  const sorted = [...posts]
    .filter((p) => p.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'engagement') return engagementRate(b) - engagementRate(a)
      return b[sort] - a[sort]
    })

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-zinc-400 hover:text-white transition text-sm">
          ← 대시보드
        </Link>
        <div className="font-semibold">전체 게시글</div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="게시글 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
          />
          <div className="flex gap-2 flex-wrap">
            {sortOptions.map((o) => (
              <button
                key={o.key}
                onClick={() => setSort(o.key)}
                className={`text-xs px-3 py-2 rounded-lg transition ${
                  sort === o.key
                    ? 'bg-white text-black font-semibold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-700'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-zinc-500 text-sm">{sorted.length}개의 게시글</div>

        <div className="space-y-3">
          {sorted.map((post, i) => (
            <div key={post.id} className="bg-zinc-900 rounded-2xl p-5 hover:bg-zinc-800 transition">
              <div className="flex gap-4">
                <div className="text-zinc-600 font-mono text-sm w-5 pt-0.5 shrink-0">{i + 1}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-200 mb-3 leading-relaxed">{post.text}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
                    <span>❤️ {post.likes.toLocaleString()}</span>
                    <span>💬 {post.replies.toLocaleString()}</span>
                    <span>🔁 {post.reposts.toLocaleString()}</span>
                    <span>👁 {post.views.toLocaleString()}</span>
                    <span className="text-zinc-600">
                      {new Date(post.timestamp).toLocaleDateString('ko-KR')}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <div
                    className={`text-sm font-bold ${
                      engagementRate(post) >= 3
                        ? 'text-emerald-400'
                        : engagementRate(post) >= 1
                        ? 'text-yellow-400'
                        : 'text-zinc-500'
                    }`}
                  >
                    {engagementRate(post).toFixed(1)}%
                  </div>
                  <div className="text-xs text-zinc-600">인게이지먼트</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
