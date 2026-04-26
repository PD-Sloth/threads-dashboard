interface StatCardProps {
  label: string
  value: string | number
  unit: string
}

export default function StatCard({ label, value, unit }: StatCardProps) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-5">
      <div className="text-zinc-400 text-xs mb-2">{label}</div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-zinc-500 text-sm">{unit}</span>
      </div>
    </div>
  )
}
