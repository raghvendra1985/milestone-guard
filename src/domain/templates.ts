import { createDeliverable, createMilestone } from './project'
import type { Project } from './types'

export type TemplateDefinition = {
  id: string
  name: string
  audience: string
  summary: string
  paymentHint: string
  project: Project
}

function dueIn(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

export const TEMPLATES: TemplateDefinition[] = [
  {
    id: 'saas-mvp',
    name: 'SaaS MVP',
    audience: 'Product teams and full-stack freelancers',
    summary: 'Four paid gates from scope freeze through launch support, with proof expected at every review.',
    paymentHint: '20 / 30 / 30 / 20',
    project: {
      version: 1,
      name: 'SaaS MVP build',
      clientName: '',
      freelancerName: '',
      templateId: 'saas-mvp',
      milestones: [
        createMilestone({
          title: 'Discovery and scope freeze',
          paymentShare: 20,
          duration: '1 week',
          dueDate: dueIn(7),
          acceptanceCriteria:
            'Signed scope note lists in-scope flows, out-of-scope items, and the success metric for the MVP.',
          deliverables: [
            createDeliverable('Stakeholder interview notes'),
            createDeliverable('Prioritized MVP scope'),
            createDeliverable('Technical approach and risks'),
          ],
        }),
        createMilestone({
          title: 'Core product build',
          paymentShare: 30,
          duration: '4 weeks',
          dueDate: dueIn(35),
          acceptanceCriteria:
            'Primary user journey works on staging with seeded data, and known blockers are listed with owners.',
          deliverables: [
            createDeliverable('Auth and account setup'),
            createDeliverable('Core workflow screens'),
            createDeliverable('Staging deploy with sample data'),
          ],
        }),
        createMilestone({
          title: 'QA, polish, and production deploy',
          paymentShare: 30,
          duration: '2 weeks',
          dueDate: dueIn(49),
          acceptanceCriteria:
            'Critical bugs are closed, production deploy is live, and a rollback note is attached.',
          deliverables: [
            createDeliverable('QA checklist and bug log'),
            createDeliverable('Production deployment'),
            createDeliverable('Monitoring and error alerts'),
          ],
        }),
        createMilestone({
          title: 'Handoff and 14-day support',
          paymentShare: 20,
          duration: '2 weeks',
          dueDate: dueIn(63),
          acceptanceCriteria:
            'Client can operate the product from the runbook, and support requests from the first 14 days are logged.',
          deliverables: [
            createDeliverable('Admin runbook'),
            createDeliverable('Repo and environment handoff'),
            createDeliverable('Support log'),
          ],
        }),
      ],
    },
  },
  {
    id: 'design-sprint',
    name: 'Product Design Sprint',
    audience: 'Product designers and design studios',
    summary: 'Research, flows, high-fidelity UI, and a clickable prototype with Figma proof at review.',
    paymentHint: '25 / 25 / 30 / 20',
    project: {
      version: 1,
      name: 'Product design sprint',
      clientName: '',
      freelancerName: '',
      templateId: 'design-sprint',
      milestones: [
        createMilestone({
          title: 'Research and problem framing',
          paymentShare: 25,
          duration: '1 week',
          dueDate: dueIn(7),
          acceptanceCriteria:
            'Problem statement, audience, and success criteria are agreed in writing before concepts begin.',
          deliverables: [
            createDeliverable('Interview or audit notes'),
            createDeliverable('Problem statement'),
            createDeliverable('Success criteria'),
          ],
        }),
        createMilestone({
          title: 'Concepts and user flows',
          paymentShare: 25,
          duration: '1 week',
          dueDate: dueIn(14),
          acceptanceCriteria:
            'Two concept directions and the chosen primary flow are reviewed, with open questions listed.',
          deliverables: [
            createDeliverable('User flows'),
            createDeliverable('Concept directions'),
            createDeliverable('Decision log'),
          ],
        }),
        createMilestone({
          title: 'High-fidelity UI',
          paymentShare: 30,
          duration: '2 weeks',
          dueDate: dueIn(28),
          acceptanceCriteria:
            'Key screens cover empty, loading, error, and success states in the agreed visual system.',
          deliverables: [
            createDeliverable('Key screen designs'),
            createDeliverable('Component notes'),
            createDeliverable('Responsive layouts'),
          ],
        }),
        createMilestone({
          title: 'Prototype and handoff',
          paymentShare: 20,
          duration: '1 week',
          dueDate: dueIn(35),
          acceptanceCriteria:
            'Clickable prototype covers the primary journey, and engineering handoff notes are attached.',
          deliverables: [
            createDeliverable('Clickable prototype'),
            createDeliverable('Handoff specs'),
            createDeliverable('Asset export'),
          ],
        }),
      ],
    },
  },
  {
    id: 'ai-agent',
    name: 'AI Agent & Automation Build',
    audience: 'Automation builders and applied AI teams',
    summary: 'Map the workflow, ship the agent, then prove evaluation, guardrails, and a runbook before final pay.',
    paymentHint: '15 / 20 / 30 / 20 / 15',
    project: {
      version: 1,
      name: 'AI agent and automation build',
      clientName: '',
      freelancerName: '',
      templateId: 'ai-agent',
      milestones: [
        createMilestone({
          title: 'Workflow mapping',
          paymentShare: 15,
          duration: '1 week',
          dueDate: dueIn(7),
          acceptanceCriteria:
            'Current workflow, trigger events, and human approval points are documented and signed off.',
          deliverables: [
            createDeliverable('Current-state workflow map'),
            createDeliverable('Automation candidates'),
            createDeliverable('Data and access list'),
          ],
        }),
        createMilestone({
          title: 'Agent architecture',
          paymentShare: 20,
          duration: '1 week',
          dueDate: dueIn(14),
          acceptanceCriteria:
            'Tools, memory, fallback paths, and evaluation cases are specified before build starts.',
          deliverables: [
            createDeliverable('Architecture note'),
            createDeliverable('Tool and permission list'),
            createDeliverable('Eval case draft'),
          ],
        }),
        createMilestone({
          title: 'Build and integrations',
          paymentShare: 30,
          duration: '3 weeks',
          dueDate: dueIn(35),
          acceptanceCriteria:
            'Agent completes the agreed happy path in staging against real integration sandboxes.',
          deliverables: [
            createDeliverable('Working agent in staging'),
            createDeliverable('Integration credentials checklist'),
            createDeliverable('Demo recording'),
          ],
        }),
        createMilestone({
          title: 'Evaluation and guardrails',
          paymentShare: 20,
          duration: '1 week',
          dueDate: dueIn(42),
          acceptanceCriteria:
            'Eval set is run, failure modes are listed, and unsafe actions require human approval.',
          deliverables: [
            createDeliverable('Eval results'),
            createDeliverable('Guardrail rules'),
            createDeliverable('Failure-mode log'),
          ],
        }),
        createMilestone({
          title: 'Launch and runbook',
          paymentShare: 15,
          duration: '1 week',
          dueDate: dueIn(49),
          acceptanceCriteria:
            'Production launch checklist is complete and the client can pause, replay, and audit the agent.',
          deliverables: [
            createDeliverable('Production launch'),
            createDeliverable('Operator runbook'),
            createDeliverable('Audit log walkthrough'),
          ],
        }),
      ],
    },
  },
  {
    id: 'ux-audit',
    name: 'Frontend & UX Audit',
    audience: 'Frontend engineers and UX auditors',
    summary: 'A short paid sequence: findings, prioritized recommendations, then a walkthrough the client can act on.',
    paymentHint: '30 / 40 / 30',
    project: {
      version: 1,
      name: 'Frontend and UX audit',
      clientName: '',
      freelancerName: '',
      templateId: 'ux-audit',
      milestones: [
        createMilestone({
          title: 'Audit and findings',
          paymentShare: 30,
          duration: '1 week',
          dueDate: dueIn(7),
          acceptanceCriteria:
            'Findings cover usability, accessibility, and frontend quality, each with evidence and severity.',
          deliverables: [
            createDeliverable('Heuristic and UX findings'),
            createDeliverable('Accessibility notes'),
            createDeliverable('Frontend quality notes'),
          ],
        }),
        createMilestone({
          title: 'Prioritized recommendations',
          paymentShare: 40,
          duration: '1 week',
          dueDate: dueIn(14),
          acceptanceCriteria:
            'Recommendations are ranked by user impact and effort, with a suggested first sprint.',
          deliverables: [
            createDeliverable('Priority matrix'),
            createDeliverable('Recommended first sprint'),
            createDeliverable('Quick-win list'),
          ],
        }),
        createMilestone({
          title: 'Walkthrough and implementation notes',
          paymentShare: 30,
          duration: '4 days',
          dueDate: dueIn(18),
          acceptanceCriteria:
            'Live walkthrough is recorded, and implementation notes name owners for the top fixes.',
          deliverables: [
            createDeliverable('Recorded walkthrough'),
            createDeliverable('Implementation notes'),
            createDeliverable('Open questions list'),
          ],
        }),
      ],
    },
  },
]

export function getTemplate(id: string): TemplateDefinition | undefined {
  return TEMPLATES.find((template) => template.id === id)
}
