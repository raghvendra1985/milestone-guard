import { useEffect, useMemo, useState } from 'react'
import {
  Copy,
  Download,
  FileJson,
  FolderOpen,
  Plus,
  ShieldCheck,
} from 'lucide-react'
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
import { ClientReview } from './ui/ClientReview'
import { MilestoneEditor } from './ui/MilestoneEditor'
import { ScorePanel } from './ui/ScorePanel'
import { StartScreen } from './ui/StartScreen'

export default function App() {
  const [project, setProject] = useState<Project | null>(null)
  const [view, setView] = useState<ViewMode>('builder')
  const [ready, setReady] = useState(false)
  const [importError, setImportError] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [canResume, setCanResume] = useState(false)

  const score = useMemo(() => (project ? scoreProject(project) : null), [project])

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

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center text-ink-soft">Loading Milestone Guard…</div>
    )
  }

  if (!project) {
    return (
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
    )
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line/80 bg-[#eef3f5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-paper">
              <ShieldCheck size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">Milestone Guard</p>
              <p className="text-xs text-ink-soft">Browser-only milestone checker</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-line bg-panel p-1">
              <button
                type="button"
                onClick={() => setView('builder')}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                  view === 'builder' ? 'bg-ink text-paper' : 'text-ink-soft'
                }`}
              >
                Builder
              </button>
              <button
                type="button"
                onClick={() => setView('review')}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                  view === 'review' ? 'bg-ink text-paper' : 'text-ink-soft'
                }`}
              >
                Client review
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                void copyShareLink()
              }}
              className="inline-flex items-center gap-2 rounded-full bg-seal px-3 py-2 text-sm font-semibold text-white hover:bg-seal-deep"
            >
              <Copy size={15} />
              Copy shareable link
            </button>
          </div>
        </div>
      </header>

      {view === 'review' && score ? (
        <>
          <div className="mx-auto flex max-w-4xl justify-end px-5 pt-6 md:px-8">
            <button
              type="button"
              onClick={returnToStart}
              className="text-sm font-semibold text-ink-soft hover:text-ink"
            >
              Back to start
            </button>
          </div>
          <ClientReview project={project} score={score} />
        </>
      ) : (
        <main className="mx-auto grid max-w-7xl gap-6 px-5 py-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-5">
            <section className="rounded-[28px] border border-line bg-panel p-5">
              <div className="grid gap-4 md:grid-cols-3">
                <label className="text-sm md:col-span-3">
                  <span className="mb-1 block text-ink-soft">Project name</span>
                  <input
                    value={project.name}
                    onChange={(event) => setProject({ ...project, name: event.target.value })}
                    className="w-full rounded-2xl border border-line bg-paper px-3 py-2 text-lg font-semibold"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block text-ink-soft">Freelancer / studio</span>
                  <input
                    value={project.freelancerName}
                    onChange={(event) =>
                      setProject({ ...project, freelancerName: event.target.value })
                    }
                    className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block text-ink-soft">Client</span>
                  <input
                    value={project.clientName}
                    onChange={(event) => setProject({ ...project, clientName: event.target.value })}
                    className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
                  />
                </label>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={returnToStart}
                    className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-seal"
                  >
                    Change template
                  </button>
                </div>
              </div>
            </section>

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
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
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
                className="rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold"
              >
                Balance payments to 100%
              </button>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            {score ? <ScorePanel result={score} /> : null}
            <section className="rounded-[28px] border border-line bg-panel p-5">
              <p className="text-sm font-semibold">Export and import</p>
              <div className="mt-3 grid gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile('MILESTONES.md', exportMilestonesMarkdown(project), 'text/markdown')
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-line px-3 py-2 text-left text-sm font-medium hover:border-seal"
                >
                  <Download size={15} />
                  Export MILESTONES.md
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      'milestone-guard.json',
                      exportProjectJson(project),
                      'application/json',
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-line px-3 py-2 text-left text-sm font-medium hover:border-seal"
                >
                  <FileJson size={15} />
                  Export milestone-guard.json
                </button>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-line px-3 py-2 text-sm font-medium hover:border-seal">
                  <FolderOpen size={15} />
                  Import milestone-guard.json
                  <input
                    className="sr-only"
                    type="file"
                    accept="application/json,.json"
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      if (file) void importFile(file)
                      event.target.value = ''
                    }}
                  />
                </label>
              </div>
              {importError ? (
                <p className="mt-3 text-sm text-risk" role="alert">
                  {importError}
                </p>
              ) : null}
            </section>
          </aside>
        </main>
      )}

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
