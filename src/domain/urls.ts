export function isSafeHttpUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed) return false
  try {
    const url = new URL(trimmed)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function sanitizeProofUrl(value: string): string {
  return isSafeHttpUrl(value) ? value.trim() : ''
}
