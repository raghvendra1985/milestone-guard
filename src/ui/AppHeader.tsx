import { useEffect, useRef, useState } from 'react'
import { Copy, Download, FileJson, FolderOpen } from 'lucide-react'
import type { ViewMode } from '../domain/types'
import { ThemeToggle } from './ThemeToggle'
import type { ThemeMode } from './theme'

type AppHeaderProps = {
  theme: ThemeMode
  onToggleTheme: () => void
  view?: ViewMode
  onViewChange?: (view: ViewMode) => void
  onCopyShare?: () => void
  onExportMarkdown?: () => void
  onExportJson?: () => void
  onImportFile?: (file: File) => void
  showWorkspaceActions?: boolean
  showExportActions?: boolean
}

export function AppHeader({
  theme,
  onToggleTheme,
  view,
  onViewChange,
  onCopyShare,
  onExportMarkdown,
  onExportJson,
  onImportFile,
  showWorkspaceActions = false,
  showExportActions = false,
}: AppHeaderProps) {
  const [exportOpen, setExportOpen] = useState(false)
  const exportMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!exportOpen) return
    function onPointerDown(event: PointerEvent) {
      if (!exportMenuRef.current?.contains(event.target as Node)) {
        setExportOpen(false)
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setExportOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [exportOpen])

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[color-mix(in_srgb,var(--canvas)_92%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 md:flex-row md:items-center md:justify-between md:px-8 md:py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-sm font-bold text-accent-ink">
              MG
            </span>
            <div>
              <p className="display text-sm font-bold tracking-[-0.03em]">Milestone Guard</p>
              <p className="hidden text-xs text-muted sm:block">Browser-only milestone checker</p>
            </div>
          </div>
          <div className="md:hidden">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {showWorkspaceActions && view && onViewChange ? (
            <div className="flex rounded-full border border-line bg-elevated p-1">
              <button
                type="button"
                onClick={() => onViewChange('builder')}
                className={`rounded-full px-3 py-1.5 text-sm font-bold ${
                  view === 'builder' ? 'bg-accent text-accent-ink' : 'text-muted'
                }`}
              >
                Builder
              </button>
              <button
                type="button"
                onClick={() => onViewChange('review')}
                className={`rounded-full px-3 py-1.5 text-sm font-bold ${
                  view === 'review' ? 'bg-accent text-accent-ink' : 'text-muted'
                }`}
              >
                <span className="md:hidden">Review</span>
                <span className="hidden md:inline">Client review</span>
              </button>
            </div>
          ) : null}
          <div className="hidden md:block">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
          {showExportActions ? (
            <>
              <button
                type="button"
                onClick={onExportMarkdown}
                className="btn-ghost hidden px-3 py-2 text-sm md:inline-flex"
                aria-label="Export MILESTONES.md"
              >
                <Download size={15} />
                MILESTONES.md
              </button>
              <button
                type="button"
                onClick={onExportJson}
                className="btn-ghost hidden px-3 py-2 text-sm md:inline-flex"
                aria-label="Export milestone-guard.json"
              >
                <FileJson size={15} />
                JSON
              </button>
              <label
                className="btn-ghost hidden cursor-pointer px-3 py-2 text-sm md:inline-flex"
                aria-label="Import milestone-guard.json"
              >
                <FolderOpen size={15} />
                Import
                <input
                  className="sr-only"
                  type="file"
                  accept="application/json,.json"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (file && onImportFile) onImportFile(file)
                    event.target.value = ''
                  }}
                />
              </label>
              <div className="relative md:hidden" ref={exportMenuRef}>
                <button
                  type="button"
                  className="btn-ghost px-3 py-2 text-sm"
                  aria-expanded={exportOpen}
                  onClick={() => setExportOpen((open) => !open)}
                >
                  Export
                </button>
                {exportOpen ? (
                  <div className="absolute right-0 z-30 mt-2 grid min-w-44 gap-1 rounded-2xl border border-line bg-panel p-2 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        onExportMarkdown?.()
                        setExportOpen(false)
                      }}
                      className="rounded-xl px-3 py-2 text-left text-sm font-semibold text-ink"
                    >
                      MILESTONES.md
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onExportJson?.()
                        setExportOpen(false)
                      }}
                      className="rounded-xl px-3 py-2 text-left text-sm font-semibold text-ink"
                    >
                      milestone-guard.json
                    </button>
                    <label className="cursor-pointer rounded-xl px-3 py-2 text-sm font-semibold text-ink">
                      Import JSON
                      <input
                        className="sr-only"
                        type="file"
                        accept="application/json,.json"
                        onChange={(event) => {
                          const file = event.target.files?.[0]
                          if (file && onImportFile) onImportFile(file)
                          event.target.value = ''
                          setExportOpen(false)
                        }}
                      />
                    </label>
                  </div>
                ) : null}
              </div>
            </>
          ) : null}
          {showWorkspaceActions ? (
            <button type="button" onClick={onCopyShare} className="btn-primary px-3 py-2 text-sm">
              <Copy size={15} />
              <span className="md:hidden">Share</span>
              <span className="hidden md:inline">Copy share link</span>
            </button>
          ) : null}
        </div>
      </div>
    </header>
  )
}
