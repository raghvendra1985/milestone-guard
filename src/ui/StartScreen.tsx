import { FileUp } from 'lucide-react'
import { TEMPLATES } from '../domain/templates'
import { ScoreGauge } from './ScoreGauge'

type StartScreenProps = {
  onStartTemplate: (id: string) => void
  onStartBlank: () => void
  onResume: () => void
  canResume: boolean
  onImportFile: (file: File) => void
  importError: string | null
}

export function StartScreen({
  onStartTemplate,
  onStartBlank,
  onResume,
  canResume,
  onImportFile,
  importError,
}: StartScreenProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col px-5 py-8 md:px-8 md:py-12">
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="kicker">For freelancers, studios, and clients</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.02] tracking-[-0.045em] text-ink md:text-6xl">
            Make every milestone payable, provable, and hard to dispute.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-7 text-muted">
            Draft a 2–6 step payment plan, score the accountability risk, then send a client a
            read-only review link. Nothing is uploaded. The whole project lives in the URL.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onStartTemplate('saas-mvp')}
              className="btn-primary px-5 py-3 text-sm"
            >
              Start from SaaS MVP
            </button>
            <button type="button" onClick={onStartBlank} className="btn-ghost px-5 py-3 text-sm">
              Start blank
            </button>
            {canResume ? (
              <button
                type="button"
                onClick={onResume}
                className="px-2 py-3 text-sm font-semibold text-ink underline-offset-2 hover:underline"
              >
                Resume last project
              </button>
            ) : null}
            <label className="btn-ghost cursor-pointer px-5 py-3 text-sm">
              <FileUp size={16} aria-hidden="true" />
              Import JSON
              <input
                className="sr-only"
                type="file"
                accept="application/json,.json"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) onImportFile(file)
                  event.target.value = ''
                }}
              />
            </label>
          </div>
        </div>

        <aside className="card p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="kicker">Sample ledger</p>
              <p className="mt-2 text-sm text-muted">Watch · first payment too heavy</p>
            </div>
            <ScoreGauge score={82} size={120} />
          </div>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-center justify-between gap-3">
              <span className="text-muted">Discovery freeze</span>
              <span className="tabular font-semibold text-[var(--warn-text)]">40%</span>
            </li>
            <li className="flex items-center justify-between gap-3">
              <span className="text-muted">Core build</span>
              <span className="tabular font-semibold">30%</span>
            </li>
            <li className="flex items-center justify-between gap-3">
              <span className="text-muted">Launch</span>
              <span className="tabular font-semibold">30%</span>
            </li>
          </ul>
          <p className="mt-5 rounded-2xl bg-[color-mix(in_srgb,var(--coral)_14%,transparent)] px-4 py-3 text-sm leading-6 text-[var(--risk-text)]">
            Opening payment above 30% drops a clean 100 to 82, with the reason attached.
          </p>
        </aside>
      </section>

      {importError ? (
        <p className="mt-6 rounded-2xl bg-[color-mix(in_srgb,var(--coral)_14%,transparent)] px-4 py-3 text-sm text-[var(--risk-text)]" role="alert">
          {importError}
        </p>
      ) : null}

      <section className="mt-16">
        <p className="kicker">Templates</p>
        <h2 className="mt-3 text-3xl font-bold">Choose a starting contract</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Each template already totals 100% and keeps the first payment at or under 30%. Edit
          anything after you start.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {TEMPLATES.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => onStartTemplate(template.id)}
              className="template-card p-5 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="display text-xl font-bold">{template.name}</p>
                  <p className="mt-1 text-sm text-muted">{template.audience}</p>
                </div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
                  {template.project.milestones.length} milestones
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">{template.summary}</p>
              <p className="tabular mt-4 text-sm font-semibold text-ink">
                {template.project.milestones.length} milestones · {template.paymentHint.replace(/ \/ /g, '/')}
              </p>
            </button>
          ))}
          <button type="button" onClick={onStartBlank} className="template-card p-5 text-left md:col-span-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="display text-xl font-bold">Start blank</p>
                <p className="mt-1 text-sm text-muted">Two empty milestones, 30/70</p>
              </div>
              <span className="rounded-full border border-line px-3 py-1 text-xs font-bold text-ink">
                2 milestones
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              Build a custom plan from scratch. The score will flag missing deliverables and vague
              acceptance criteria until you fill them in.
            </p>
            <p className="tabular mt-4 text-sm font-semibold text-ink">2 milestones · 30/70</p>
          </button>
        </div>
      </section>
    </div>
  )
}
