import { paymentTotal } from './project'
import type { Finding, Milestone, Project, ScoreResult } from './types'
import { isSafeHttpUrl } from './urls'

const VAGUE_CRITERIA = /^(done|ok|okay|complete|completed|finished|n\/?a|tbd|todo|yes|looks good)\.?$/i

export function isVagueAcceptanceCriteria(value: string): boolean {
  const trimmed = value.trim()
  if (trimmed.length < 24) return true
  return VAGUE_CRITERIA.test(trimmed)
}

function namedDeliverables(milestone: Milestone): number {
  return milestone.deliverables.filter((item) => item.text.trim().length > 0).length
}

function bandFor(score: number): ScoreResult['band'] {
  if (score >= 90) return 'Strong'
  if (score >= 75) return 'Watch'
  if (score >= 50) return 'At risk'
  return 'Fragile'
}

export function scoreProject(project: Project): ScoreResult {
  const findings: Finding[] = []
  const total = paymentTotal(project)

  if (Math.abs(total - 100) > 0.001) {
    findings.push({
      id: 'payment-total',
      severity: 'risk',
      deduction: 20,
      title: 'Payment shares do not total 100%',
      detail: `Milestone payments currently add up to ${total}%. Rebalance the shares so the contract is fully allocated.`,
    })
  }

  const first = project.milestones[0]
  if (first && first.paymentShare > 30) {
    findings.push({
      id: 'upfront-risk',
      severity: 'risk',
      deduction: 18,
      title: 'First payment is above 30% upfront',
      detail: `${first.title || 'The first milestone'} takes ${first.paymentShare}% before later proof exists. Cap the opening payment at 30% unless the client has already accepted a deposit.`,
      milestoneId: first.id,
    })
  }

  const reviewWithoutProof = project.milestones.filter(
    (milestone) => milestone.status === 'Ready for Review' && !isSafeHttpUrl(milestone.proofUrl),
  )
  reviewWithoutProof.forEach((milestone, index) => {
    findings.push({
      id: `missing-proof-${milestone.id}`,
      severity: 'risk',
      deduction: index === 0 ? 16 : 8,
      title: 'Ready for Review without proof of work',
      detail: `${milestone.title || 'A milestone'} is waiting on the client, but it has no Figma, GitHub, Loom, or live URL.`,
      milestoneId: milestone.id,
    })
  })

  project.milestones.forEach((milestone, index) => {
    const label = milestone.title.trim() || `Milestone ${index + 1}`

    if (!milestone.title.trim()) {
      findings.push({
        id: `missing-title-${milestone.id}`,
        severity: 'warning',
        deduction: 5,
        title: 'Milestone is missing a title',
        detail: `${label} needs a specific name the client can approve against.`,
        milestoneId: milestone.id,
      })
    }

    if (namedDeliverables(milestone) === 0) {
      findings.push({
        id: `missing-deliverables-${milestone.id}`,
        severity: 'warning',
        deduction: 8,
        title: 'Missing deliverables',
        detail: `${label} has no named deliverables. Add the artifacts the client will actually receive.`,
        milestoneId: milestone.id,
      })
    }

    if (isVagueAcceptanceCriteria(milestone.acceptanceCriteria)) {
      findings.push({
        id: `vague-criteria-${milestone.id}`,
        severity: 'warning',
        deduction: 6,
        title: 'Vague acceptance criteria',
        detail: `${label} needs a concrete acceptance test, not a one-word sign-off.`,
        milestoneId: milestone.id,
      })
    }

    if (!milestone.dueDate.trim() && !milestone.duration.trim()) {
      findings.push({
        id: `missing-schedule-${milestone.id}`,
        severity: 'warning',
        deduction: 4,
        title: 'Missing due date or duration',
        detail: `${label} has no due date or duration, so delay risk is invisible.`,
        milestoneId: milestone.id,
      })
    }

    if (milestone.proofUrl.trim() && !isSafeHttpUrl(milestone.proofUrl)) {
      findings.push({
        id: `unsafe-proof-${milestone.id}`,
        severity: 'warning',
        deduction: 4,
        title: 'Proof link is not a valid http(s) URL',
        detail: `${label} has a proof value that cannot be opened as a web link.`,
        milestoneId: milestone.id,
      })
    }
  })

  const deducted = findings.reduce((sum, finding) => sum + finding.deduction, 0)
  const score = Math.max(0, Math.min(100, 100 - deducted))

  return {
    score,
    band: bandFor(score),
    findings,
    paymentTotal: total,
  }
}
