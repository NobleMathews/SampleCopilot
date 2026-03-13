# TaskFlow — Copilot Instructions

## Project

TaskFlow is a React + TypeScript task management app built with Vite.

## Stack

- **UI**: React 19, TypeScript, CSS Modules
- **Build**: Vite 8
- **Unit tests**: Vitest + React Testing Library
- **E2E tests**: Playwright

## Structure

```
src/
  components/{Name}/{Name}.tsx   — reusable UI components
  pages/                         — page-level components
  types/                         — shared TypeScript types
  data/                          — mock/seed data
e2e/                             — Playwright specs
docs/                            — detailed guides (read on demand)
```

## Key conventions

- One component per folder: `ComponentName/ComponentName.tsx` + co-located `.module.css` and `.test.tsx`.
- Functional components only; use named exports.
- Types live in `src/types/`; import with `import type`.
- Use CSS Modules (`.module.css`) — no inline styles, no CSS-in-JS.

## Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Unit tests | `npm test` |
| E2E tests | `npm run test:e2e` |

## Progressive docs

Read these only when relevant to the current task:

- `docs/architecture.md` — project structure and data flow
- `docs/component-patterns.md` — how to build components
- `docs/testing-strategy.md` — unit and E2E testing approach
