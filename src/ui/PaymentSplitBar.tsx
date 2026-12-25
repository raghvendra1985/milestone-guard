import type { Milestone } from '../domain/types'

type PaymentSplitBarProps = {
  milestones: Milestone[]
  paymentTotal: number
}

const SEGMENT_COLORS = [
  'var(--accent)',
  'var(--teal)',
  'var(--amber)',
  'var(--coral)',
  'var(--muted)',
  '#6D7CFF',
]

export function PaymentSplitBar({ milestones, paymentTotal }: PaymentSplitBarProps) {
  const firstHeavy = (milestones[0]?.paymentShare ?? 0) > 30
  const unbalanced = Math.abs(paymentTotal - 100) > 0.001
  const warning = firstHeavy || unbalanced

  return (
    <section className={`card p-5 ${warning ? 'border-[var(--coral)]' : ''}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">Payment split</p>
          <h2 className="mt-2 text-xl font-bold">How the contract is allocated</h2>
        </div>
        <p className={`tabular text-sm font-semibold ${unbalanced ? 'text-[var(--risk-text)]' : 'text-muted'}`}>
          {paymentTotal}% of 100%
        </p>
      </div>
      <div className="mt-4 flex h-4 overflow-hidden rounded-full bg-elevated">
        {milestones.map((milestone, index) => (
          <div
            key={milestone.id}
            title={`${milestone.title}: ${milestone.paymentShare}%`}
            style={{
              width: `${Math.max(milestone.paymentShare, 0)}%`,
              background: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
            }}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {milestones.map((milestone, index) => (
          <li key={milestone.id} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-muted">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: SEGMENT_COLORS[index % SEGMENT_COLORS.length] }}
              />
              {milestone.title || `Milestone ${index + 1}`}
            </span>
            <span className="tabular font-semibold text-ink">{milestone.paymentShare}%</span>
          </li>
        ))}
      </ul>
      {warning ? (
        <p className="mt-4 text-sm leading-6 text-[var(--risk-text)]">
          {unbalanced
            ? 'Payment shares must total 100% before this plan is safe to send.'
            : 'Milestone 1 is above 30% upfront. Rebalance before sharing with a client.'}
        </p>
      ) : null}
    </section>
  )
}
