import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { scoreProject } from './domain/accountability'
import {
  downloadTextFile,
  exportMilestonesMarkdown,
  exportProjectJson,
} from './domain/markdown'
import {
  canAddMilestone,
  canRemoveMilestone,
  cloneProject,
  createBlankProject,
  createMilestone,
  parseProject,
} from './domain/project'
import { loadStoredProject, saveStoredProject } from './domain/storage'
import { getTemplate } from './domain/templates'
import type { Project, ViewMode } from './domain/types'
import { buildShareUrl, readProjectFromHash, writeProjectToHash } from './domain/urlState'
import { AppHeader } from './ui/AppHeader'
import { ClientReview } from './ui/ClientReview'
import { Footer } from './ui/Footer'
import { MilestoneEditor } from './ui/MilestoneEditor'
import { PaymentSplitBar } from './ui/PaymentSplitBar'
import { ScorePanel } from './ui/ScorePanel'
import { StartScreen } from './ui/StartScreen'
import { applyTheme, readStoredTheme, type ThemeMode } from './ui/theme'

export default function App() {
  const [project, setProject] = useState<Project | null>(null)
  const [view, setView] = useState<ViewMode>('builder')
  const [ready, setReady] = useState(false)
  const [importError, setImportError] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [canResume, setCanResume] = useState(false)
  const [theme, setTheme] = useState<ThemeMode>(() => readStoredTheme())

  const score = useMemo(() => (project ? scoreProject(project) : null), [project])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    let cancelled = false
    async function hydrate() {
      const fromHash = await readProjectFromHash()
      if (cancelled) return
      if (fromHash.project) {
        setProject(fromHash.project)
        setView(fromHash.view ?? 'review')
      } else {
        const stored = loadStoredProject()
        setCanResume(Boolean(stored))
        if (fromHash.view) setView(fromHash.view)
      }
      setReady(true)
    }
    void hydrate()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!ready || !project) return
    saveStoredProject(project)
    void writeProjectToHash(project, view)
  }, [project, view, ready])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
  }

  function startProject(next: Project) {
    setImportError(null)
    setProject(cloneProject(next))
    setCanResume(true)
    setView('builder')
  }

  function returnToStart() {
    setProject(null)
    setView('builder')
    setCanResume(Boolean(loadStoredProject()))
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
  }

  async function copyShareLink() {
    if (!project) return
    const url = await buildShareUrl(project, 'review')
    await navigator.clipboard.writeText(url)
    setToast('Shareable client link copied')
  }

  async function importFile(file: File) {
    try {
      const text = await file.text()
      const parsed = parseProject(JSON.parse(text) as unknown)
      startProject(parsed)
      setToast('Project imported')
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'Could not import that file.')
    }
  }

  function focusMilestone(milestoneId?: string) {
    if (!milestoneId) return
    document.getElementById(`milestone-${milestoneId}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center text-muted">Loading Milestone Guard…</div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        view={view}
        onViewChange={setView}
        showWorkspaceActions={Boolean(project)}
        showExportActions={Boolean(project) && view === 'builder'}
        onCopyShare={() => {
          void copyShareLink()
        }}
        onExportMarkdown={() => {
          if (!project) return
          downloadTextFile('MILESTONES.md', exportMilestonesMarkdown(project), 'text/markdown')
        }}
        onExportJson={() => {
          if (!project) return
          downloadTextFile('milestone-guard.json', exportProjectJson(project), 'application/json')
        }}
        onImportFile={(file) => {
          void importFile(file)
        }}
      />

      {!project ? (
        <StartScreen
          onStartTemplate={(id) => {
            const template = getTemplate(id)
            if (template) startProject(template.project)
          }}
          onStartBlank={() => startProject(createBlankProject())}
          onResume={() => {
            const stored = loadStoredProject()
            if (stored) startProject(stored)
          }}
          canResume={canResume}
          onImportFile={(file) => {
            void importFile(file)
          }}
          importError={importError}
        />
      ) : view === 'review' && score ? (
        <>
          <div className="mx-auto flex w-full max-w-4xl justify-end px-5 pt-6 md:px-8">
            <button
              type="button"
              onClick={returnToStart}
              className="text-sm font-semibold text-muted hover:text-ink"
            >
              Back to start
            </button>
          </div>
          <ClientReview project={project} score={score} />
        </>
      ) : (
        <main className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5 lg:hidden">
            {score ? <ScorePanel result={score} onFocusFinding={focusMilestone} /> : null}
          </div>
          <div className="space-y-5">
            <section className="card p-5">
              <div className="grid gap-4 md:grid-cols-3">
                <label className="text-sm md:col-span-3">
                  <span className="mb-1.5 block text-muted">Project name</span>
                  <input
                    value={project.name}
                    onChange={(event) => setProject({ ...project, name: event.target.value })}
                    className="field display text-lg font-bold"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1.5 block text-muted">Freelancer / studio</span>
                  <input
                    value={project.freelancerName}
                    onChange={(event) =>
                      setProject({ ...project, freelancerName: event.target.value })
                    }
                    className="field"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1.5 block text-muted">Client</span>
                  <input
                    value={project.clientName}
                    onChange={(event) => setProject({ ...project, clientName: event.target.value })}
                    className="field"
                  />
                </label>
                <div className="flex items-end">
                  <button type="button" onClick={returnToStart} className="btn-ghost px-4 py-2 text-sm">
                    Change template
                  </button>
                </div>
              </div>
            </section>

            {score ? (
              <PaymentSplitBar milestones={project.milestones} paymentTotal={score.paymentTotal} />
            ) : null}

            {project.milestones.map((milestone, index) => (
              <MilestoneEditor
                key={milestone.id}
                milestone={milestone}
                index={index}
                canRemove={canRemoveMilestone(project)}
                onChange={(next) =>
                  setProject({
                    ...project,
                    milestones: project.milestones.map((item) =>
                      item.id === next.id ? next : item,
                    ),
                  })
                }
                onRemove={() =>
                  setProject({
                    ...project,
                    milestones: project.milestones.filter((item) => item.id !== milestone.id),
                  })
                }
              />
            ))}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!canAddMilestone(project)}
                onClick={() =>
                  setProject({
                    ...project,
                    milestones: [
                      ...project.milestones,
                      createMilestone({
                        title: `Milestone ${project.milestones.length + 1}`,
                        paymentShare: 0,
                      }),
                    ],
                  })
                }
                className="btn-ghost px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={16} />
                Add milestone
              </button>
              <button
                type="button"
                onClick={() => {
                  const even = Math.floor(100 / project.milestones.length)
                  const remainder = 100 - even * project.milestones.length
                  setProject({
                    ...project,
                    milestones: project.milestones.map((milestone, index) => ({
                      ...milestone,
                      paymentShare: even + (index === 0 ? remainder : 0),
                    })),
                  })
                }}
                className="btn-ghost px-4 py-2 text-sm"
              >
                Balance payments to 100%
              </button>
            </div>
          </div>

          <aside className="hidden space-y-4 lg:sticky lg:top-24 lg:block lg:self-start">
            {score ? <ScorePanel result={score} onFocusFinding={focusMilestone} /> : null}
            {importError ? (
              <p className="text-sm text-[var(--risk-text)]" role="alert">
                {importError}
              </p>
            ) : null}
          </aside>
        </main>
      )}

      <Footer />

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-30 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-accent-ink">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
