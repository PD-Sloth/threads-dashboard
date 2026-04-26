'use client'

import { KeywordStat, PostPattern } from '@/types'
import KeywordChart from './KeywordChart'
import TimeSlotChart from './TimeSlotChart'
import LengthChart from './LengthChart'

interface Props {
  topKeywords: KeywordStat[]
  bestTimeSlots: PostPattern[]
  lengthPatterns: PostPattern[]
}

export default function ChartSection({ topKeywords, bestTimeSlots, lengthPatterns }: Props) {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-2xl p-6">
          <h2 className="font-semibold mb-1">키워드 성과</h2>
          <p className="text-zinc-500 text-xs mb-4">키워드별 평균 인게이지먼트율</p>
          <KeywordChart data={topKeywords} />
        </div>
        <div className="bg-zinc-900 rounded-2xl p-6">
          <h2 className="font-semibold mb-1">최적 게시 시간대</h2>
          <p className="text-zinc-500 text-xs mb-4">시간대별 평균 인게이지먼트율</p>
          <TimeSlotChart data={bestTimeSlots} />
        </div>
      </div>
      <div className="bg-zinc-900 rounded-2xl p-6">
        <h2 className="font-semibold mb-1">게시글 길이 패턴</h2>
        <p className="text-zinc-500 text-xs mb-4">글 길이별 평균 성과</p>
        <LengthChart data={lengthPatterns} />
      </div>
    </>
  )
}
