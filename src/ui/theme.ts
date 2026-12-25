export type ThemeMode = 'dark' | 'light'

export const THEME_KEY = 'milestone-guard:theme'

export function readStoredTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Ignore private-mode storage failures; the in-memory theme still applies.
  }
}
