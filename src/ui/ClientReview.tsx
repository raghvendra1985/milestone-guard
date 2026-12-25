import type { Project, ScoreResult } from '../domain/types'
import { isSafeHttpUrl } from '../domain/urls'
import { STATUS_STYLES } from './status'

type ClientReviewProps = {
  project: Project
  score: ScoreResult
}

export function ClientReview({ project, score }: ClientReviewProps) {
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-6 md:px-8 md:py-8">
      <p className="text-sm font-medium text-brass">Client review</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-[-0.03em]">{project.name}</h1>
          <p className="mt-2 text-ink-soft">
            {project.freelancerName || 'Freelancer'} → {project.clientName || 'Client'}
          </p>
        </div>
        <div className="rounded-[24px] border border-line bg-panel px-5 py-4 text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Accountability
          </p>
          <p className="text-4xl font-semibold tracking-[-0.04em]">{score.score}</p>
          <p className="text-sm text-ink-soft">{score.band}</p>
        </div>
      </div>

      {score.findings.length > 0 ? (
        <section className="mt-6 rounded-[24px] border border-line bg-panel p-5">
          <h2 className="text-lg font-semibold">Open risks before approval</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
            {score.findings.map((finding) => (
              <li key={finding.id}>
                {finding.title}: {finding.detail}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mt-6 rounded-[24px] bg-ok-soft px-5 py-4 text-sm text-ok">
          This plan currently scores 100. Payment shares, proof, and acceptance criteria are complete.
        </p>
      )}

      <ol className="mt-8 space-y-4">
        {project.milestones.map((milestone, index) => (
          <li key={milestone.id} className="rounded-[28px] border border-line bg-panel p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  Step {index + 1}
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{milestone.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-brass">{milestone.paymentShare}%</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[milestone.status]}`}>
                  {milestone.status}
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              {milestone.duration || 'Duration not set'}
              {milestone.dueDate ? ` · due ${milestone.dueDate}` : ''}
            </p>
            <p className="mt-4 text-sm leading-6">
              <span className="font-semibold">Acceptance: </span>
              {milestone.acceptanceCriteria || 'No acceptance criteria provided.'}
            </p>
            <ul className="mt-3 space-y-1 text-sm">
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
                  className="font-semibold text-seal underline-offset-2 hover:underline"
                >
                  Open proof of work
                </a>
              ) : (
                <span className="text-ink-soft">No proof link attached yet.</span>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
