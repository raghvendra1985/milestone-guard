import { scoreProject } from './accountability'
import { paymentTotal } from './project'
import type { Project } from './types'
import { isSafeHttpUrl } from './urls'

export function exportProjectJson(project: Project): string {
  return `${JSON.stringify(project, null, 2)}\n`
}

export function exportMilestonesMarkdown(project: Project): string {
  const score = scoreProject(project)
  const lines: string[] = [
    `# ${project.name || 'Untitled project'}`,
    '',
    'Milestone Guard contract summary. This file is generated in the browser and is not legal advice.',
    '',
    `- Client: ${project.clientName || '—'}`,
    `- Freelancer / studio: ${project.freelancerName || '—'}`,
    `- Accountability score: ${score.score}/100 (${score.band})`,
    `- Payment allocation: ${paymentTotal(project)}%`,
    '',
    '## Score notes',
    '',
  ]

  if (score.findings.length === 0) {
    lines.push('- No deductions. Payment shares, proof, deliverables, and acceptance criteria look complete.')
  } else {
    score.findings.forEach((finding) => {
      lines.push(`- ${finding.title} (−${finding.deduction}): ${finding.detail}`)
    })
  }

  lines.push('', '## Milestones', '')

  project.milestones.forEach((milestone, index) => {
    lines.push(`### ${index + 1}. ${milestone.title || 'Untitled milestone'}`)
    lines.push('')
    lines.push(`- Status: ${milestone.status}`)
    lines.push(`- Payment share: ${milestone.paymentShare}%`)
    lines.push(`- Duration: ${milestone.duration || '—'}`)
    lines.push(`- Due date: ${milestone.dueDate || '—'}`)
    lines.push(
      `- Proof of work: ${isSafeHttpUrl(milestone.proofUrl) ? milestone.proofUrl : 'Not attached'}`,
    )
    lines.push(`- Acceptance criteria: ${milestone.acceptanceCriteria || '—'}`)
    lines.push('- Deliverables:')
    const named = milestone.deliverables.filter((item) => item.text.trim())
    if (named.length === 0) {
      lines.push('  - None listed')
    } else {
      named.forEach((item) => {
        lines.push(`  - [${item.done ? 'x' : ' '}] ${item.text}`)
      })
    }
    lines.push('')
  })

  return `${lines.join('\n')}\n`
}

export function downloadTextFile(filename: string, contents: string, mime: string): void {
  const blob = new Blob([contents], { type: mime })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
