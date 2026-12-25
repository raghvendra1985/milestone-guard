import type { MilestoneStatus } from '../domain/types'

export const STATUS_STYLES: Record<MilestoneStatus, string> = {
  Draft: 'bg-[var(--chip)] text-muted',
  'In Progress': 'bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] text-ink',
  'Ready for Review': 'bg-[color-mix(in_srgb,var(--amber)_18%,transparent)] text-[var(--warn-text)]',
  Approved: 'bg-[color-mix(in_srgb,var(--teal)_18%,transparent)] text-[var(--ok-text)]',
  Paid: 'bg-accent text-accent-ink',
}
