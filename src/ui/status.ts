import type { MilestoneStatus } from '../domain/types'

export const STATUS_STYLES: Record<MilestoneStatus, string> = {
  Draft: 'bg-[#e7eef1] text-ink-soft',
  'In Progress': 'bg-[#d7eeec] text-seal-deep',
  'Ready for Review': 'bg-brass-soft text-brass',
  Approved: 'bg-ok-soft text-ok',
  Paid: 'bg-ink text-paper',
}
