'use client'

import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { PostPattern } from '@/types'

interface Props {
  data: PostPattern[]
}

export default function TimeSlotChart({ data }: Props) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="h-[200px]" />
  const max = Math.max(...data.map((d) => d.avgEngagement))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ left: -10, right: 10 }}>
        <XAxis dataKey="label" tick={{ fill: '#a1a1aa', fontSize: 11 }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fill: '#71717a', fontSize: 11 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ background: '#18181b', border: '1px solid #27272a', borderRadius: 8 }}
          labelStyle={{ color: '#fff' }}
          formatter={(value) => [`${value}%`, '인게이지먼트율']}
        />
        <Bar dataKey="avgEngagement" radius={4}>
          {data.map((d, i) => (
            <Cell key={i} fill={d.avgEngagement === max ? '#f59e0b' : '#3f3f46'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
