type ScoreGaugeProps = {
  score: number
  size?: number
}

export function ScoreGauge({ score, size = 148 }: ScoreGaugeProps) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const clamped = Math.max(0, Math.min(100, score))
  const offset = circumference - (clamped / 100) * circumference
  const tone = clamped >= 90 ? 'var(--teal)' : clamped >= 75 ? 'var(--amber)' : 'var(--coral)'

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 128 128" width={size} height={size} aria-hidden="true">
        <circle cx="64" cy="64" r={radius} fill="none" stroke="var(--line)" strokeWidth="10" />
        <circle
          cx="64"
          cy="64"
          r={radius}
          fill="none"
          stroke={tone}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 64 64)"
        />
      </svg>
      <div className="absolute text-center">
        <p className="display tabular text-[1.65rem] font-bold leading-none text-ink">{clamped}</p>
        <p className="tabular mt-1 text-[0.7rem] font-semibold text-muted">/100</p>
      </div>
    </div>
  )
}
