# Architecture

## Data flow

```
App → Dashboard (page) → [Card, Button, StatusBadge] (components)
                       ↑
                  sampleTasks (data/tasks.ts)
```

Dashboard owns all state via `useState`. Tasks flow down as props. Status transitions follow a fixed order: open → in-progress → review → resolved.

## Adding a new page

1. Create `src/pages/PageName.tsx`
2. Import and render it in `App.tsx`
3. If routing is needed later, add `react-router-dom`

## Adding a data model

1. Define the interface in `src/types/`
2. Create seed data in `src/data/`
3. Import with `import type` for type-only imports
