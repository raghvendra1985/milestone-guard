export const MILESTONE_STATUSES = [
  'Draft',
  'In Progress',
  'Ready for Review',
  'Approved',
  'Paid',
] as const

export type MilestoneStatus = (typeof MILESTONE_STATUSES)[number]

export type Deliverable = {
  id: string
  text: string
  done: boolean
}

export type Milestone = {
  id: string
  title: string
  deliverables: Deliverable[]
  paymentShare: number
  dueDate: string
  duration: string
  proofUrl: string
  status: MilestoneStatus
  acceptanceCriteria: string
}

export type Project = {
  version: 1
  name: string
  clientName: string
  freelancerName: string
  templateId: string | null
  milestones: Milestone[]
}

export type ViewMode = 'builder' | 'review'

export type FindingSeverity = 'risk' | 'warning'

export type Finding = {
  id: string
  severity: FindingSeverity
  deduction: number
  title: string
  detail: string
  milestoneId?: string
}

export type ScoreResult = {
  score: number
  band: 'Strong' | 'Watch' | 'At risk' | 'Fragile'
  findings: Finding[]
  paymentTotal: number
}

export const MIN_MILESTONES = 2
export const MAX_MILESTONES = 6
export const STORAGE_KEY = 'milestone-guard:project'
