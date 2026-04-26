'use client'

import { useState, useMemo, useEffect } from 'react'
import { ThreadsPost } from '@/types'

type IntentTag = 'reach' | 'engagement' | 'virality' | 'conversion'
type TierTab = 'all' | 'viral' | 'good' | 'poor'
type IntentFilter = 'all' | IntentTag | 'none'
type Tier = 'viral' | 'good' | 'average' | 'poor'
type SortKey = 'recent' | 'views' | 'reposts' | 'quotes' | 'saves' | 'follows'

const INTENT_CONFIG: Record<IntentTag, { label: string; icon: string }> = {
  reach:      { label: '도달', icon: '📡' },
  engagement: { label: '반응', icon: '💬' },
  virality:   { label: '확산', icon: '🔁' },
  conversion: { label: '전환', icon: '🎯' },
}

const TIER_CONFIG = {
  viral:   { icon: '🔥', label: '바이럴', bg: 'bg-orange-500/15', text: 'text-orange-400', border: 'border-orange-500/30' },
  good:    { icon: '✨', label: '좋음',   bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  average: { icon: '—',  label: '보통',   bg: 'bg-zinc-700/40',   text: 'text-zinc-400',   border: 'border-zinc-600/30' },
  poor:    { icon: '📉', label: '저조',   bg: 'bg-red-500/10',    text: 'text-red-400',    border: 'border-red-500/20' },
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토']

interface Avgs { views: number; engRate: number; reposts: number; follows: number }

function calcEngRate(post: ThreadsPost) {
  if (!post.views) return 0
  return ((post.likes + post.replies + post.reposts) / post.views) * 100
}

function getTierByScore(score: number): Tier {
  if (score >= 2) return 'viral'
  if (score >= 1.2) return 'good'
  if (score >= 0.5) return 'average'
  return 'poor'
}

function getEffectiveTier(post: ThreadsPost, intent: IntentTag | undefined, avgs: Avgs): Tier {
  if (!intent) return getTierByScore(avgs.engRate > 0 ? calcEngRate(post) / avgs.engRate : 0)
  switch (intent) {
    case 'reach':      return getTierByScore(avgs.views > 0 ? post.views / avgs.views : 0)
    case 'engagement': return getTierByScore(avgs.engRate > 0 ? calcEngRate(post) / avgs.engRate : 0)
    case 'virality':   return getTierByScore(avgs.reposts > 0 ? post.reposts / avgs.reposts : 0)
    case 'conversion': return getTierByScore(avgs.follows > 0 ? post.follows / avgs.follows : 0)
  }
}

function getScore(post: ThreadsPost, intent: IntentTag | undefined, avgs: Avgs): number {
  if (!intent) return avgs.engRate > 0 ? calcEngRate(post) / avgs.engRate : 0
  switch (intent) {
    case 'reach':      return avgs.views > 0 ? post.views / avgs.views : 0
    case 'engagement': return avgs.engRate > 0 ? calcEngRate(post) / avgs.engRate : 0
    case 'virality':   return avgs.reposts > 0 ? post.reposts / avgs.reposts : 0
    case 'conversion': return avgs.follows > 0 ? post.follows / avgs.follows : 0
  }
}

interface PostCardProps {
  post: ThreadsPost
  avgs: Avgs
  intent: IntentTag | undefined
  onSetIntent: (intent: IntentTag | null) => void
}

function PostCard({ post, avgs, intent, onSetIntent }: PostCardProps) {
  const tier = getEffectiveTier(post, intent, avgs)
  const cfg = TIER_CONFIG[tier]
  const engRate = calcEngRate(post)
  const score = getScore(post, intent, avgs)

  const date = new Date(post.timestamp)
  const h = date.getHours()
  const timeStr = `${DAYS[date.getDay()]}요일 ${h < 12 ? '오전' : '오후'} ${h <= 12 ? h : h - 12}시`
  const dateStr = date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })
  const charCount = post.text.length
  const lengthLabel = charCount <= 50 ? '짧음' : charCount <= 150 ? '중간' : '긺'

  const badgeLabel = intent
    ? `${INTENT_CONFIG[intent].icon} ${INTENT_CONFIG[intent].label} ${cfg.icon}`
    : `${cfg.icon} ${cfg.label}`

  return (
    <div className="bg-zinc-900 rounded-2xl p-5 space-y-3 hover:bg-zinc-800/80 transition">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-zinc-200 leading-relaxed flex-1">{post.text}</p>
        <span className={`shrink-0 px-2.5 py-1 rounded-lg border text-xs font-semibold ${cfg.bg} ${cfg.text} ${cfg.border}`}>
          {badgeLabel}
        </span>
      </div>

      <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
        <span>❤️ {(post.likes ?? 0).toLocaleString()}</span>
        <span>💬 {(post.replies ?? 0).toLocaleString()}</span>
        <span>🔁 {(post.reposts ?? 0).toLocaleString()}</span>
        <span>💬↗ {(post.quotes ?? 0).toLocaleString()}</span>
        <span>🔖 {(post.saves ?? 0).toLocaleString()}</span>
        <span>➕ {(post.follows ?? 0).toLocaleString()}</span>
        <span>👁 {(post.views ?? 0).toLocaleString()}</span>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-xs text-zinc-600">기획 목표:</span>
        {(Object.keys(INTENT_CONFIG) as IntentTag[]).map(key => {
          const ic = INTENT_CONFIG[key]
          const selected = intent === key
          return (
            <button
              key={key}
              onClick={() => onSetIntent(selected ? null : key)}
              className={`text-xs px-2.5 py-1 rounded-lg transition border ${
                selected
                  ? 'bg-zinc-700 text-white border-zinc-500 font-medium'
                  : 'bg-zinc-800/50 text-zinc-500 border-zinc-700 hover:text-zinc-300 hover:border-zinc-600'
              }`}
            >
              {ic.icon} {ic.label}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
        <span className={`font-bold text-sm ${cfg.text}`}>{engRate.toFixed(1)}%</span>
        {score > 0 && (
          <span className="text-zinc-600">
            {intent ? `${INTENT_CONFIG[intent].label} 기준 ` : ''}평균의 {score.toFixed(1)}배
          </span>
        )}
        <span className="text-zinc-700">·</span>
        <span>{dateStr} {timeStr}</span>
        <span className="text-zinc-700">·</span>
        <span>{charCount}자 ({lengthLabel})</span>
        {post.permalink && (
          <>
            <span className="text-zinc-700">·</span>
            <a href={post.permalink} target="_blank" rel="noopener noreferrer"
              className="text-zinc-600 hover:text-zinc-300 transition underline underline-offset-2">
              원문
            </a>
          </>
        )}
      </div>
    </div>
  )
}

const TIER_TABS: { key: TierTab; label: string }[] = [
  { key: 'all',   label: '전체' },
  { key: 'viral', label: '🔥 바이럴' },
  { key: 'good',  label: '✨ 좋음' },
  { key: 'poor',  label: '📉 저조' },
]

const INTENT_FILTER_TABS: { key: IntentFilter; label: string }[] = [
  { key: 'all',        label: '전체 목표' },
  { key: 'reach',      label: '📡 도달' },
  { key: 'engagement', label: '💬 반응' },
  { key: 'virality',   label: '🔁 확산' },
  { key: 'conversion', label: '🎯 전환' },
  { key: 'none',       label: '미설정' },
]

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'recent',  label: '최근순' },
  { key: 'views',   label: '조회수순' },
  { key: 'reposts', label: '리포스트순' },
  { key: 'quotes',  label: '공유순' },
  { key: 'saves',   label: '저장순' },
  { key: 'follows', label: '팔로우순' },
]

interface Props {
  posts: ThreadsPost[]
  avgEngagementRate: number
}

export default function PostAnalysis({ posts, avgEngagementRate }: Props) {
  const [tierTab, setTierTab] = useState<TierTab>('all')
  const [intentFilter, setIntentFilter] = useState<IntentFilter>('all')
  const [sortBy, setSortBy] = useState<SortKey>('recent')
  const [tags, setTags] = useState<Record<string, IntentTag>>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem('post-intent-tags')
      if (saved) setTags(JSON.parse(saved))
    } catch {}
  }, [])

  const avgs = useMemo<Avgs>(() => {
    const n = posts.length
    if (n === 0) return { views: 0, engRate: avgEngagementRate, reposts: 0, follows: 0 }
    return {
      views:   posts.reduce((s, p) => s + p.views, 0) / n,
      engRate: avgEngagementRate,
      reposts: posts.reduce((s, p) => s + p.reposts, 0) / n,
      follows: posts.reduce((s, p) => s + p.follows, 0) / n,
    }
  }, [posts, avgEngagementRate])

  const setTag = (postId: string, intent: IntentTag | null) => {
    setTags(prev => {
      const next = { ...prev }
      if (intent === null) delete next[postId]
      else next[postId] = intent
      localStorage.setItem('post-intent-tags', JSON.stringify(next))
      return next
    })
  }

  const filtered = [...posts]
    .filter(p => {
      const intent = tags[p.id]
      if (intentFilter === 'none') return !intent
      if (intentFilter !== 'all') return intent === intentFilter
      return true
    })
    .filter(p => {
      if (tierTab === 'all') return true
      const tier = getEffectiveTier(p, tags[p.id], avgs)
      return tier === tierTab
    })
    .sort((a, b) => {
      if (sortBy === 'recent')  return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      if (sortBy === 'views')   return b.views - a.views
      if (sortBy === 'reposts') return b.reposts - a.reposts
      if (sortBy === 'quotes')  return b.quotes - a.quotes
      if (sortBy === 'saves')   return b.saves - a.saves
      if (sortBy === 'follows') return b.follows - a.follows
      return 0
    })

  const tierCounts = {
    viral: posts.filter(p => getEffectiveTier(p, tags[p.id], avgs) === 'viral').length,
    good:  posts.filter(p => getEffectiveTier(p, tags[p.id], avgs) === 'good').length,
    poor:  posts.filter(p => getEffectiveTier(p, tags[p.id], avgs) === 'poor').length,
  }

  const intentCounts: Record<IntentTag | 'none', number> = {
    reach:      posts.filter(p => tags[p.id] === 'reach').length,
    engagement: posts.filter(p => tags[p.id] === 'engagement').length,
    virality:   posts.filter(p => tags[p.id] === 'virality').length,
    conversion: posts.filter(p => tags[p.id] === 'conversion').length,
    none:       posts.filter(p => !tags[p.id]).length,
  }

  return (
    <div className="space-y-4">
      {/* Tier tabs */}
      <div className="flex gap-2 flex-wrap">
        {TIER_TABS.map(t => (
          <button key={t.key} onClick={() => setTierTab(t.key)}
            className={`text-sm px-4 py-2 rounded-xl transition font-medium ${
              tierTab === t.key
                ? 'bg-white text-black'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
            }`}>
            {t.label}
            {t.key !== 'all' && (
              <span className="ml-1.5 text-xs opacity-60">{tierCounts[t.key as keyof typeof tierCounts]}</span>
            )}
          </button>
        ))}
        <span className="ml-auto text-sm text-zinc-600 self-center">{filtered.length}개</span>
      </div>

      {/* Intent filter */}
      <div className="flex gap-2 flex-wrap">
        {INTENT_FILTER_TABS.map(t => (
          <button key={t.key} onClick={() => setIntentFilter(t.key)}
            className={`text-xs px-3 py-1.5 rounded-lg transition border ${
              intentFilter === t.key
                ? 'bg-zinc-700 text-white border-zinc-500 font-semibold'
                : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:text-zinc-300'
            }`}>
            {t.label}
            {t.key !== 'all' && (
              <span className="ml-1 opacity-60">
                {t.key === 'none' ? intentCounts.none : intentCounts[t.key as IntentTag]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Sort */}
      <div className="flex gap-2 flex-wrap">
        {SORT_OPTIONS.map(o => (
          <button key={o.key} onClick={() => setSortBy(o.key)}
            className={`text-xs px-3 py-1.5 rounded-lg transition ${
              sortBy === o.key
                ? 'bg-zinc-700 text-white font-semibold'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}>
            {o.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-3">
        {filtered.map(post => (
          <PostCard
            key={post.id}
            post={post}
            avgs={avgs}
            intent={tags[post.id]}
            onSetIntent={(intent) => setTag(post.id, intent)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-zinc-600">해당하는 게시글이 없어요</div>
        )}
      </div>
    </div>
  )
}
