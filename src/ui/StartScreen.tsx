import { FileUp, ShieldCheck } from 'lucide-react'
import { TEMPLATES } from '../domain/templates'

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
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-8 md:px-8 md:py-12">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-paper">
            <ShieldCheck size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-wide text-seal-deep">Milestone Guard</p>
            <p className="text-xs text-ink-soft">Zero backend · shareable URL · privacy-first</p>
          </div>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium text-ink hover:border-seal">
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
      </header>

      <section className="mt-12 grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm font-medium text-brass">For freelancers, studios, and clients</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
            Make every milestone payable, provable, and hard to dispute.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-7 text-ink-soft">
            Draft a 2–6 step payment plan, score the accountability risk, then send a client a
            read-only review link. Nothing is uploaded. The whole project lives in the URL.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onStartTemplate('saas-mvp')}
              className="rounded-full bg-seal px-5 py-3 text-sm font-semibold text-white hover:bg-seal-deep"
            >
              Start from SaaS MVP
            </button>
            <button
              type="button"
              onClick={onStartBlank}
              className="rounded-full border border-ink/15 bg-panel px-5 py-3 text-sm font-semibold text-ink hover:border-seal"
            >
              Start blank
            </button>
            {canResume ? (
              <button
                type="button"
                onClick={onResume}
                className="rounded-full px-5 py-3 text-sm font-semibold text-seal-deep hover:underline"
              >
                Resume last project
              </button>
            ) : null}
          </div>
        </div>

        <aside className="rounded-[28px] border border-line bg-panel p-6 shadow-[0_18px_40px_-28px_rgba(16,32,42,0.45)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
                Live accountability
              </p>
              <p className="mt-2 text-5xl font-semibold tracking-[-0.04em] text-ink">82</p>
              <p className="mt-1 text-sm text-ink-soft">Watch · first payment too heavy</p>
            </div>
            <span className="rounded-full bg-brass-soft px-3 py-1 text-xs font-semibold text-brass">
              Sample ledger
            </span>
          </div>
          <div className="ledger-rule my-5" />
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between gap-3">
              <span>Discovery freeze</span>
              <span className="font-semibold text-brass">40%</span>
            </li>
            <li className="flex items-center justify-between gap-3">
              <span>Core build</span>
              <span className="font-semibold">30%</span>
            </li>
            <li className="flex items-center justify-between gap-3">
              <span>Launch</span>
              <span className="font-semibold">30%</span>
            </li>
          </ul>
          <p className="mt-5 rounded-2xl bg-risk-soft px-4 py-3 text-sm leading-6 text-risk">
            Opening payment above 30% drops a clean 100 to 82, with the reason attached.
          </p>
        </aside>
      </section>

      {importError ? (
        <p className="mt-6 rounded-2xl bg-risk-soft px-4 py-3 text-sm text-risk" role="alert">
          {importError}
        </p>
      ) : null}

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Choose a starting contract</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Each template already totals 100% and keeps the first payment at or under 30%. Edit
              anything after you start.
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[28px] border border-line bg-panel">
          {TEMPLATES.map((template, index) => (
            <button
              key={template.id}
              type="button"
              onClick={() => onStartTemplate(template.id)}
              className={`grid w-full gap-3 px-5 py-5 text-left transition hover:bg-[#f3f8f8] md:grid-cols-[1.2fr_1.6fr_auto] md:items-center ${
                index > 0 ? 'border-t border-line' : ''
              }`}
            >
              <div>
                <p className="text-lg font-semibold">{template.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{template.audience}</p>
              </div>
              <p className="text-sm leading-6 text-ink-soft">{template.summary}</p>
              <p className="text-sm font-semibold text-brass">{template.paymentHint}</p>
            </button>
          ))}
          <button
            type="button"
            onClick={onStartBlank}
            className="grid w-full gap-3 border-t border-line px-5 py-5 text-left hover:bg-[#f3f8f8] md:grid-cols-[1.2fr_1.6fr_auto] md:items-center"
          >
            <div>
              <p className="text-lg font-semibold">Start blank</p>
              <p className="mt-1 text-sm text-ink-soft">Two empty milestones, 30 / 70</p>
            </div>
            <p className="text-sm leading-6 text-ink-soft">
              Build a custom plan from scratch. The score will flag missing deliverables and vague
              acceptance criteria until you fill them in.
            </p>
            <p className="text-sm font-semibold text-brass">30 / 70</p>
          </button>
        </div>
      </section>
    </div>
  )
}
