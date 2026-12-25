import { ExternalLink } from 'lucide-react'
import type { Project, ScoreResult } from '../domain/types'
import { isSafeHttpUrl } from '../domain/urls'
import { PaymentSplitBar } from './PaymentSplitBar'
import { ScoreGauge } from './ScoreGauge'
import { STATUS_STYLES } from './status'

type ClientReviewProps = {
  project: Project
  score: ScoreResult
}

export function ClientReview({ project, score }: ClientReviewProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-6 md:px-8 md:py-8">
      <p className="kicker">Client review brief</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-[-0.04em] md:text-5xl">{project.name}</h1>
          <p className="mt-3 text-muted">
            {project.freelancerName || 'Freelancer'} → {project.clientName || 'Client'}
          </p>
        </div>
        <div className="card flex items-center gap-4 px-5 py-4">
          <ScoreGauge score={score.score} size={108} />
          <div>
            <p className="kicker">Accountability</p>
            <p className="mt-2 text-sm text-muted">{score.band}</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <PaymentSplitBar milestones={project.milestones} paymentTotal={score.paymentTotal} />
      </div>

      {score.findings.length > 0 ? (
        <section className="card mt-6 p-5">
          <h2 className="text-lg font-bold">Open risks before approval</h2>
          <ul className="mt-3 space-y-3">
            {score.findings.map((finding) => (
              <li key={finding.id} className="text-sm leading-6 text-muted">
                <span className="font-semibold text-ink">{finding.title}</span>
                <span className="tabular text-[var(--risk-text)]"> · -{finding.deduction} pts. </span>
                {finding.detail}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mt-6 rounded-[20px] bg-[color-mix(in_srgb,var(--teal)_14%,transparent)] px-5 py-4 text-sm text-[var(--ok-text)]">
          This plan currently scores 100. Payment shares, proof, and acceptance criteria are complete.
        </p>
      )}

      <ol className="relative mt-8 space-y-4 border-l border-line pl-6">
        {project.milestones.map((milestone, index) => (
          <li key={milestone.id} className="card relative p-5">
            <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-accent" />
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="kicker">Step {index + 1}</p>
                <h2 className="mt-2 text-2xl font-bold">{milestone.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="tabular text-sm font-bold text-ink">{milestone.paymentShare}%</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLES[milestone.status]}`}>
                  {milestone.status}
                </span>
              </div>
            </div>
            <p className="tabular mt-3 text-sm text-muted">
              {milestone.duration || 'Duration not set'}
              {milestone.dueDate ? ` · due ${milestone.dueDate}` : ''}
            </p>
            <p className="mt-4 text-sm leading-6">
              <span className="font-semibold">Acceptance: </span>
              {milestone.acceptanceCriteria || 'No acceptance criteria provided.'}
            </p>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              {milestone.deliverables
                .filter((item) => item.text.trim())
                .map((item) => (
                  <li key={item.id}>
                    {item.done ? '☑' : '☐'} {item.text}
                  </li>
                ))}
            </ul>
            <p className="mt-4 text-sm">
              {isSafeHttpUrl(milestone.proofUrl) ? (
                <a
                  href={milestone.proofUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-elevated px-3 py-1.5 font-semibold text-ink"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Verified proof link
                </a>
              ) : (
                <span className="text-muted">No proof link attached yet.</span>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
