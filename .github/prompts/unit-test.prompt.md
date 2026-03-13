---
description: "Generate unit tests for an existing component"
---

# Generate unit tests

Write comprehensive unit tests for `${input:componentPath}`.

Requirements:
- Use Vitest + React Testing Library
- Import from `@testing-library/react` and `@testing-library/user-event`
- Use `screen.getByRole` and accessible queries
- Test: rendering, user interactions, edge cases, and prop variants
- Follow patterns in `docs/testing-strategy.md`
- Place the test file next to the component as `ComponentName.test.tsx`
