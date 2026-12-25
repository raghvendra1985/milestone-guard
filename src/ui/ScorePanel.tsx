import type { ScoreResult } from '../domain/types'
import { ScoreGauge } from './ScoreGauge'

type ScorePanelProps = {
  result: ScoreResult
  onFocusFinding?: (milestoneId?: string) => void
}

export function ScorePanel({ result, onFocusFinding }: ScorePanelProps) {
  const pill =
    result.score >= 90
      ? 'bg-[color-mix(in_srgb,var(--teal)_18%,transparent)] text-[var(--ok-text)]'
      : result.score >= 75
        ? 'bg-[color-mix(in_srgb,var(--amber)_18%,transparent)] text-[var(--warn-text)]'
        : 'bg-[color-mix(in_srgb,var(--coral)_18%,transparent)] text-[var(--risk-text)]'

  return (
    <section className="card p-5">
      <p className="kicker">Accountability score</p>
      <div className="mt-4 flex items-center gap-4">
        <ScoreGauge score={result.score} />
        <div>
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${pill}`}>{result.band}</span>
          <p className="mt-3 text-sm leading-6 text-muted">
            Live deductions update as you edit shares, proof, deliverables, and acceptance criteria.
          </p>
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {result.findings.length === 0 ? (
          <p className="text-sm leading-6 text-[var(--ok-text)]">
            No deductions. Shares, proof, deliverables, and acceptance criteria are in good shape.
          </p>
        ) : (
          result.findings.map((finding) => (
            <article
              key={finding.id}
              className="rounded-2xl border border-line bg-elevated p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-ink">{finding.title}</p>
                <span className="tabular shrink-0 text-xs font-bold text-[var(--risk-text)]">
                  -{finding.deduction} pts
                </span>
              </div>
              <p className="mt-1 text-sm leading-6 text-muted">{finding.detail}</p>
              {finding.milestoneId && onFocusFinding ? (
                <button
                  type="button"
                  onClick={() => onFocusFinding(finding.milestoneId)}
                  className="mt-2 text-sm font-semibold text-ink underline-offset-2 hover:underline"
                >
                  Jump to milestone
                </button>
              ) : null}
            </article>
          ))
        )}
      </div>
    </section>
  )
}
