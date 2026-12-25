import type { ScoreResult } from '../domain/types'

type ScorePanelProps = {
  result: ScoreResult
}

export function ScorePanel({ result }: ScorePanelProps) {
  const tone =
    result.score >= 90 ? 'text-ok' : result.score >= 75 ? 'text-brass' : 'text-risk'

  return (
    <section className="rounded-[28px] border border-line bg-panel p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
        Accountability score
      </p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className={`text-5xl font-semibold tracking-[-0.04em] ${tone}`}>{result.score}</p>
        <span className="rounded-full bg-[#eef4f5] px-3 py-1 text-xs font-semibold text-ink">
          {result.band}
        </span>
      </div>
      <p className="mt-2 text-sm text-ink-soft">
        Payment allocation: {result.paymentTotal}% of 100%
      </p>
      <div className="ledger-rule my-4" />
      {result.findings.length === 0 ? (
        <p className="text-sm leading-6 text-ok">
          No deductions. Shares, proof, deliverables, and acceptance criteria are in good shape.
        </p>
      ) : (
        <ul className="space-y-3">
          {result.findings.map((finding) => (
            <li key={finding.id} className="rounded-2xl bg-[#f6f1ea] px-3 py-3">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-ink">{finding.title}</p>
                <span className="shrink-0 text-xs font-semibold text-risk">−{finding.deduction}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-ink-soft">{finding.detail}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
