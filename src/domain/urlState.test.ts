import { describe, expect, it } from 'vitest'
import { getTemplate } from './templates'
import { decodeProjectState, encodeProjectState } from './urlState'

describe('URL state encoding', () => {
  it('round-trips a full project through compressed base64', async () => {
    const template = getTemplate('ai-agent')
    if (!template) throw new Error('missing template')
    const encoded = await encodeProjectState(template.project)
    expect(encoded.startsWith('z') || encoded.startsWith('j')).toBe(true)
    expect(encoded.length).toBeGreaterThan(20)
    const decoded = await decodeProjectState(encoded)
    expect(decoded.name).toBe(template.project.name)
    expect(decoded.milestones).toHaveLength(template.project.milestones.length)
    expect(decoded.milestones[0].title).toBe(template.project.milestones[0].title)
    expect(decoded.milestones[2].paymentShare).toBe(30)
  })

  it('rejects truncated payloads', async () => {
    await expect(decodeProjectState('z!!!!')).rejects.toThrow()
  })
})
