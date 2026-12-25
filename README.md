# Milestone Guard

Browser-only milestone scope, deliverable, and accountability checker for freelancers, product designers, developers, and agencies.

Live demo: [https://milestone-guard.apps.grok.bot](https://milestone-guard.apps.grok.bot)

Freelance work often fails in the gaps between “we agreed,” “I delivered,” and “please pay.” Milestone Guard turns a project into 2–6 paid milestones, scores how accountable that plan is, and lets you send a client a read-only review link. There is no backend, no login, and no project data stored on a server.

## Features

- Four built-in templates: **SaaS MVP**, **Product Design Sprint**, **AI Agent & Automation Build**, and **Frontend & UX Audit**, plus **Start blank**
- 2–6 editable milestones with title, deliverables checklist, payment share, due date/duration, proof-of-work URL, acceptance criteria, and status
- Live **Accountability Score** from 0–100 with deduction reasons and warnings
- **Builder** view for editing and **Client review** view for a clean approval summary
- Full project state encoded in the URL hash (`#state=...`) with one-click **Copy shareable link**
- Export `MILESTONES.md` and `milestone-guard.json`, plus JSON import
- Local resume via `localStorage` so a refresh does not wipe the draft
- Dark-first interface with a light-mode toggle, matching the visual system used on [raghvendrasingh.com](https://www.raghvendrasingh.com)

## Accountability Score rules

The score starts at 100 and subtracts deterministic deductions:

| Rule | Deduction |
| --- | --- |
| Payment shares do not total 100% | −20 |
| First milestone payment is greater than 30% upfront | −18 (100 → 82) |
| A milestone is `Ready for Review` without a valid proof-of-work URL | −16 for the first such milestone, −8 for each additional one (100 → 84) |
| Milestone has no named deliverables | −8 each |
| Acceptance criteria are missing, shorter than 24 characters, or vague (`done`, `ok`, `tbd`, …) | −6 each |
| Milestone has no title | −5 |
| Milestone has neither a due date nor a duration | −4 |
| Proof value is present but is not an `http`/`https` URL | −4 |

The score is clamped between 0 and 100. Bands: **Strong** (90–100), **Watch** (75–89), **At risk** (50–74), **Fragile** (0–49).

Proof links must be Figma, GitHub, Loom, a live site, or any other `http`/`https` URL. Unsafe schemes are ignored in client review.

## Quick local setup

```bash
npm install
npm run dev
```

Then open the local Vite URL. Other useful commands:

```bash
npm test
npx tsc --noEmit
npm run build
```

## Architecture

Milestone Guard is a React + TypeScript + Vite + Tailwind CSS single-page app.

- `src/domain/` holds pure project logic: templates, score rules, URL encode/decode, Markdown export, and JSON parsing
- `src/ui/` holds the start screen, builder, score panel, and client review
- Project state is kept in React, mirrored to `localStorage`, and serialized into the URL hash as compressed base64 JSON
- Share links use `#state=...&view=review` so a client lands on the read-only summary
- No API, database, or authentication is required

URL encoding uses `deflate-raw` when `CompressionStream` is available, with a plain base64 JSON fallback.

## How to contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues, template ideas, and pull requests are welcome.

## License

MIT © 2026 Raghvendra Singh. See [LICENSE](LICENSE).
