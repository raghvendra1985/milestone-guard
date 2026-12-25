import { parseProject } from './project'
import { STORAGE_KEY, type Project } from './types'

export function loadStoredProject(): Project | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return parseProject(JSON.parse(raw) as unknown)
  } catch {
    return null
  }
}

export function saveStoredProject(project: Project): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(project))
}

export function clearStoredProject(): void {
  localStorage.removeItem(STORAGE_KEY)
}
