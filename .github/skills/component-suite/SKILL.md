---
name: component-suite
description: "Scaffold a complete React component with styles, tests, and optional Playwright spec"
---

# Component Suite Skill

Scaffold a full component package following project conventions.

## Instructions

1. Read the project's component patterns from `docs/component-patterns.md`
2. Read the testing strategy from `docs/testing-strategy.md`
3. Use `component-template.tsx` and `test-template.test.tsx` from this skill folder as starting points
4. Ask the user for: component name, props needed, whether to include E2E test
5. Generate all files in `src/components/{ComponentName}/`:
   - `{ComponentName}.tsx`
   - `{ComponentName}.module.css`
   - `{ComponentName}.test.tsx`
6. If E2E requested, also generate `e2e/{componentName}.spec.ts`
7. Run `npm test` to verify the unit test passes

## Resources

- Component template: `component-template.tsx`
- Test template: `test-template.test.tsx`
- Conventions: `docs/component-patterns.md`
