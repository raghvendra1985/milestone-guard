import { ExternalLink, Plus, Trash2 } from 'lucide-react'
import { createDeliverable } from '../domain/project'
import { MILESTONE_STATUSES, type Milestone } from '../domain/types'
import { isSafeHttpUrl } from '../domain/urls'
import { STATUS_STYLES } from './status'

type MilestoneEditorProps = {
  milestone: Milestone
  index: number
  canRemove: boolean
  onChange: (milestone: Milestone) => void
  onRemove: () => void
}

export function MilestoneEditor({
  milestone,
  index,
  canRemove,
  onChange,
  onRemove,
}: MilestoneEditorProps) {
  return (
    <article id={`milestone-${milestone.id}`} className="card scroll-mt-28 p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="kicker">Milestone {index + 1}</p>
          <input
            value={milestone.title}
            onChange={(event) => onChange({ ...milestone, title: event.target.value })}
            className="display mt-2 w-full border-0 bg-transparent p-0 text-2xl font-bold tracking-[-0.035em] text-ink outline-none"
            aria-label={`Milestone ${index + 1} title`}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLES[milestone.status]}`}>
            {milestone.status}
          </span>
          {canRemove ? (
            <button
              type="button"
              onClick={onRemove}
              className="rounded-full border border-line p-2 text-muted hover:border-[var(--coral)] hover:text-[var(--risk-text)]"
              aria-label={`Remove milestone ${index + 1}`}
            >
              <Trash2 size={16} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm">
          <span className="mb-1.5 block text-muted">Payment share %</span>
          <input
            type="number"
            min={0}
            max={100}
            value={milestone.paymentShare}
            onChange={(event) =>
              onChange({ ...milestone, paymentShare: Number(event.target.value) || 0 })
            }
            className="field tabular"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1.5 block text-muted">Status</span>
          <select
            value={milestone.status}
            onChange={(event) =>
              onChange({ ...milestone, status: event.target.value as Milestone['status'] })
            }
            className="field"
          >
            {MILESTONE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1.5 block text-muted">Due date</span>
          <input
            type="date"
            value={milestone.dueDate}
            onChange={(event) => onChange({ ...milestone, dueDate: event.target.value })}
            className="field tabular"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1.5 block text-muted">Duration</span>
          <input
            value={milestone.duration}
            onChange={(event) => onChange({ ...milestone, duration: event.target.value })}
            placeholder="2 weeks"
            className="field"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block text-muted">Proof-of-work URL</span>
        <input
          value={milestone.proofUrl}
          onChange={(event) => onChange({ ...milestone, proofUrl: event.target.value })}
          placeholder="https://figma.com/... or GitHub, Loom, live link"
          className="field"
        />
      </label>
      {isSafeHttpUrl(milestone.proofUrl) ? (
        <a
          href={milestone.proofUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-elevated px-3 py-1.5 text-sm font-semibold text-ink"
        >
          <ExternalLink size={14} aria-hidden="true" />
          Open proof link
        </a>
      ) : null}

      <label className="mt-4 block text-sm">
        <span className="mb-1.5 block text-muted">Acceptance criteria</span>
        <textarea
          value={milestone.acceptanceCriteria}
          onChange={(event) => onChange({ ...milestone, acceptanceCriteria: event.target.value })}
          rows={3}
          placeholder="What must be true before the client approves this milestone?"
          className="field"
        />
      </label>

      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-muted">Deliverables checklist</p>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...milestone,
                deliverables: [...milestone.deliverables, createDeliverable('')],
              })
            }
            className="inline-flex items-center gap-1 text-sm font-semibold text-ink"
          >
            <Plus size={14} />
            Add item
          </button>
        </div>
        <ul className="space-y-2">
          {milestone.deliverables.map((deliverable) => (
            <li key={deliverable.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={deliverable.done}
                onChange={(event) =>
                  onChange({
                    ...milestone,
                    deliverables: milestone.deliverables.map((item) =>
                      item.id === deliverable.id ? { ...item, done: event.target.checked } : item,
                    ),
                  })
                }
                aria-label={`Mark ${deliverable.text || 'deliverable'} done`}
              />
              <input
                value={deliverable.text}
                onChange={(event) =>
                  onChange({
                    ...milestone,
                    deliverables: milestone.deliverables.map((item) =>
                      item.id === deliverable.id ? { ...item, text: event.target.value } : item,
                    ),
                  })
                }
                placeholder="Named deliverable"
                className="field text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...milestone,
                    deliverables:
                      milestone.deliverables.length > 1
                        ? milestone.deliverables.filter((item) => item.id !== deliverable.id)
                        : milestone.deliverables,
                  })
                }
                className="rounded-full p-2 text-muted hover:text-[var(--risk-text)]"
                aria-label="Remove deliverable"
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
