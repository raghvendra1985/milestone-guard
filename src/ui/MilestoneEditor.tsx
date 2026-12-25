import { Plus, Trash2 } from 'lucide-react'
import { createDeliverable } from '../domain/project'
import { MILESTONE_STATUSES, type Milestone } from '../domain/types'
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
    <article className="rounded-[28px] border border-line bg-panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Milestone {index + 1}
          </p>
          <input
            value={milestone.title}
            onChange={(event) => onChange({ ...milestone, title: event.target.value })}
            className="mt-2 w-full min-w-[16rem] border-0 bg-transparent p-0 text-2xl font-semibold tracking-[-0.03em] text-ink outline-none"
            aria-label={`Milestone ${index + 1} title`}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[milestone.status]}`}>
            {milestone.status}
          </span>
          {canRemove ? (
            <button
              type="button"
              onClick={onRemove}
              className="rounded-full border border-line p-2 text-ink-soft hover:border-risk hover:text-risk"
              aria-label={`Remove milestone ${index + 1}`}
            >
              <Trash2 size={16} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">Payment share %</span>
          <input
            type="number"
            min={0}
            max={100}
            value={milestone.paymentShare}
            onChange={(event) =>
              onChange({ ...milestone, paymentShare: Number(event.target.value) || 0 })
            }
            className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">Status</span>
          <select
            value={milestone.status}
            onChange={(event) =>
              onChange({ ...milestone, status: event.target.value as Milestone['status'] })
            }
            className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
          >
            {MILESTONE_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">Due date</span>
          <input
            type="date"
            value={milestone.dueDate}
            onChange={(event) => onChange({ ...milestone, dueDate: event.target.value })}
            className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-ink-soft">Duration</span>
          <input
            value={milestone.duration}
            onChange={(event) => onChange({ ...milestone, duration: event.target.value })}
            placeholder="2 weeks"
            className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm">
        <span className="mb-1 block text-ink-soft">Proof-of-work URL</span>
        <input
          value={milestone.proofUrl}
          onChange={(event) => onChange({ ...milestone, proofUrl: event.target.value })}
          placeholder="https://figma.com/... or GitHub, Loom, live link"
          className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
        />
      </label>

      <label className="mt-4 block text-sm">
        <span className="mb-1 block text-ink-soft">Acceptance criteria</span>
        <textarea
          value={milestone.acceptanceCriteria}
          onChange={(event) => onChange({ ...milestone, acceptanceCriteria: event.target.value })}
          rows={3}
          placeholder="What must be true before the client approves this milestone?"
          className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
        />
      </label>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm text-ink-soft">Deliverables checklist</p>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...milestone,
                deliverables: [...milestone.deliverables, createDeliverable('')],
              })
            }
            className="inline-flex items-center gap-1 text-sm font-semibold text-seal hover:text-seal-deep"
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
                className="w-full rounded-2xl border border-line bg-paper px-3 py-2 text-sm"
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
                className="rounded-full p-2 text-ink-soft hover:text-risk"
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
