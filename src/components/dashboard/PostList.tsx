import { ThreadsPost } from '@/types'

interface PostListProps {
  posts: ThreadsPost[]
}

function engagementRate(post: ThreadsPost) {
  if (!post.views) return 0
  return (((post.likes + post.replies + post.reposts) / post.views) * 100).toFixed(1)
}

function score(post: ThreadsPost) {
  return post.likes + post.replies * 2 + post.reposts * 3
}

export default function PostList({ posts }: PostListProps) {
  const sorted = [...posts].sort((a, b) => score(b) - score(a))

  return (
    <div className="space-y-3">
      {sorted.map((post, i) => (
        <div key={post.id} className="flex gap-4 p-4 bg-zinc-800 rounded-xl hover:bg-zinc-750 transition">
          <div className="text-zinc-600 font-mono text-sm w-5 pt-0.5">{i + 1}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-zinc-200 line-clamp-2 mb-2">{post.text}</p>
            <div className="flex gap-4 text-xs text-zinc-500">
              <span>❤️ {post.likes.toLocaleString()}</span>
              <span>💬 {post.replies.toLocaleString()}</span>
              <span>🔁 {post.reposts.toLocaleString()}</span>
              <span>👁 {post.views.toLocaleString()}</span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-sm font-semibold text-emerald-400">{engagementRate(post)}%</div>
            <div className="text-xs text-zinc-600">인게이지먼트</div>
          </div>
        </div>
      ))}
    </div>
  )
}
