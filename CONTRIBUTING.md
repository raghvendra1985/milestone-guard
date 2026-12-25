# Contributing to Milestone Guard

Thanks for helping improve Milestone Guard. This is a browser-only tool, so contributions should keep the app usable without a backend, login, or paid API.

## Ways to contribute

- Open an issue for a bug, confusing score rule, or missing edge case
- Propose a new milestone template for a real freelance or agency workflow
- Submit a pull request with a focused change and a short explanation of why it helps

## Local development

```bash
npm install
npm run dev
npm test
npx tsc --noEmit
npm run build
```

Please keep TypeScript strict, preserve the 2–6 milestone limit, and add or update unit tests when you change Accountability Score rules or URL state encoding.

## Pull requests

1. Fork the repository and create a branch from `main`
2. Make the change
3. Run tests, typecheck, and production build
4. Open a pull request describing the user-facing change and how you verified it

Template contributions should include realistic deliverables, payment shares that total 100%, a first payment at or under 30%, and concrete acceptance criteria.
