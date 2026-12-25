import { createId } from './ids'
import {
  MAX_MILESTONES,
  MIN_MILESTONES,
  MILESTONE_STATUSES,
  type Deliverable,
  type Milestone,
  type MilestoneStatus,
  type Project,
} from './types'

export function createDeliverable(text = '', done = false): Deliverable {
  return { id: createId('del'), text, done }
}

export function createMilestone(partial: Partial<Milestone> = {}): Milestone {
  return {
    id: partial.id ?? createId('ms'),
    title: partial.title ?? 'Untitled milestone',
    deliverables: partial.deliverables ?? [createDeliverable('')],
    paymentShare: partial.paymentShare ?? 0,
    dueDate: partial.dueDate ?? '',
    duration: partial.duration ?? '',
    proofUrl: partial.proofUrl ?? '',
    status: partial.status ?? 'Draft',
    acceptanceCriteria: partial.acceptanceCriteria ?? '',
  }
}

export function createBlankProject(): Project {
  return {
    version: 1,
    name: 'Untitled project',
    clientName: '',
    freelancerName: '',
    templateId: null,
    milestones: [
      createMilestone({
        title: 'Kickoff milestone',
        paymentShare: 30,
        duration: '1 week',
        deliverables: [createDeliverable('')],
      }),
      createMilestone({
        title: 'Final delivery',
        paymentShare: 70,
        duration: '1 week',
        deliverables: [createDeliverable('')],
      }),
    ],
  }
}

export function paymentTotal(project: Project): number {
  return project.milestones.reduce((sum, milestone) => sum + Number(milestone.paymentShare || 0), 0)
}

export function canAddMilestone(project: Project): boolean {
  return project.milestones.length < MAX_MILESTONES
}

export function canRemoveMilestone(project: Project): boolean {
  return project.milestones.length > MIN_MILESTONES
}

export function isMilestoneStatus(value: unknown): value is MilestoneStatus {
  return typeof value === 'string' && (MILESTONE_STATUSES as readonly string[]).includes(value)
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function asNumber(value: unknown, fallback = 0): number {
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function parseProject(input: unknown): Project {
  if (!input || typeof input !== 'object') {
    throw new Error('File is not a Milestone Guard project.')
  }

  const raw = input as Record<string, unknown>
  const milestonesRaw = Array.isArray(raw.milestones) ? raw.milestones : null
  if (!milestonesRaw) {
    throw new Error('Project is missing a milestones list.')
  }
  if (milestonesRaw.length < MIN_MILESTONES || milestonesRaw.length > MAX_MILESTONES) {
    throw new Error(`Projects must include ${MIN_MILESTONES} to ${MAX_MILESTONES} milestones.`)
  }

  const milestones = milestonesRaw.map((item, index) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Milestone ${index + 1} is invalid.`)
    }
    const milestone = item as Record<string, unknown>
    const deliverablesRaw = Array.isArray(milestone.deliverables) ? milestone.deliverables : []
    const deliverables = deliverablesRaw.map((deliverable) => {
      if (typeof deliverable === 'string') {
        return createDeliverable(deliverable)
      }
      if (!deliverable || typeof deliverable !== 'object') {
        return createDeliverable('')
      }
      const row = deliverable as Record<string, unknown>
      return {
        id: asString(row.id, createId('del')),
        text: asString(row.text),
        done: Boolean(row.done),
      }
    })

    return createMilestone({
      id: asString(milestone.id, createId('ms')),
      title: asString(milestone.title, `Milestone ${index + 1}`),
      deliverables: deliverables.length > 0 ? deliverables : [createDeliverable('')],
      paymentShare: asNumber(milestone.paymentShare),
      dueDate: asString(milestone.dueDate),
      duration: asString(milestone.duration),
      proofUrl: asString(milestone.proofUrl),
      status: isMilestoneStatus(milestone.status) ? milestone.status : 'Draft',
      acceptanceCriteria: asString(milestone.acceptanceCriteria),
    })
  })

  return {
    version: 1,
    name: asString(raw.name, 'Untitled project'),
    clientName: asString(raw.clientName),
    freelancerName: asString(raw.freelancerName),
    templateId: typeof raw.templateId === 'string' ? raw.templateId : null,
    milestones,
  }
}

export function cloneProject(project: Project): Project {
  return parseProject(JSON.parse(JSON.stringify(project)) as unknown)
}
