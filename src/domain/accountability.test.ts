import { describe, expect, it } from 'vitest'
import { scoreProject } from './accountability'
import { createBlankProject, createDeliverable, createMilestone } from './project'
import { getTemplate } from './templates'
import type { Project } from './types'

function healthyProject(): Project {
  const template = getTemplate('saas-mvp')
  if (!template) throw new Error('missing template')
  return structuredClone(template.project)
}

describe('scoreProject', () => {
  it('returns 100 for a complete SaaS MVP template', () => {
    const result = scoreProject(healthyProject())
    expect(result.score).toBe(100)
    expect(result.findings).toHaveLength(0)
    expect(result.paymentTotal).toBe(100)
  })

  it('drops 100 to 82 when the first payment is above 30% upfront', () => {
    const project = healthyProject()
    project.milestones[0].paymentShare = 40
    project.milestones[1].paymentShare = 10
    const result = scoreProject(project)
    expect(result.score).toBe(82)
    expect(result.findings.some((finding) => finding.id === 'upfront-risk')).toBe(true)
  })

  it('drops 100 to 84 when a milestone is Ready for Review without proof', () => {
    const project = healthyProject()
    project.milestones[1].status = 'Ready for Review'
    project.milestones[1].proofUrl = ''
    const result = scoreProject(project)
    expect(result.score).toBe(84)
    expect(result.findings.some((finding) => finding.title.includes('proof of work'))).toBe(true)
  })

  it('warns when payment shares do not total 100%', () => {
    const project = healthyProject()
    project.milestones[0].paymentShare = 10
    const result = scoreProject(project)
    expect(result.paymentTotal).toBe(90)
    expect(result.findings.some((finding) => finding.id === 'payment-total')).toBe(true)
    expect(result.score).toBeLessThan(100)
  })

  it('warns when deliverables or acceptance criteria are missing', () => {
    const project = createBlankProject()
    const result = scoreProject(project)
    expect(result.findings.some((finding) => finding.title === 'Missing deliverables')).toBe(true)
    expect(result.findings.some((finding) => finding.title === 'Vague acceptance criteria')).toBe(true)
    expect(result.score).toBeLessThan(100)
  })

  it('does not deduct proof risk when a review milestone has an https URL', () => {
    const project = healthyProject()
    project.milestones[1].status = 'Ready for Review'
    project.milestones[1].proofUrl = 'https://github.com/example/repo'
    const result = scoreProject(project)
    expect(result.score).toBe(100)
  })

  it('treats short acceptance criteria as vague', () => {
    const project = healthyProject()
    project.milestones[0].acceptanceCriteria = 'Done'
    project.milestones[0].deliverables = [createDeliverable('Scope note')]
    const result = scoreProject(project)
    expect(result.findings.some((finding) => finding.id.startsWith('vague-criteria'))).toBe(true)
  })

  it('clamps the score at 0', () => {
    const project: Project = {
      version: 1,
      name: 'Broken',
      clientName: '',
      freelancerName: '',
      templateId: null,
      milestones: [
        createMilestone({ title: '', paymentShare: 80, deliverables: [], acceptanceCriteria: '' }),
        createMilestone({
          title: '',
          paymentShare: 80,
          status: 'Ready for Review',
          deliverables: [],
          acceptanceCriteria: 'ok',
        }),
      ],
    }
    const result = scoreProject(project)
    expect(result.score).toBe(0)
  })
})
