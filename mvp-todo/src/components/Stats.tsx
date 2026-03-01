interface StatsProps {
  total: number
  active: number
  done: number
}

export function Stats({ total, active, done }: StatsProps) {
  return (
    <p className="stats">
      共 {total} 项，未完成 {active}，已完成 {done}
    </p>
  )
}
