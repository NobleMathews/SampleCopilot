---
description: "Scaffold a new React component with styles and test"
---

# Create a new React component

Create a new component called `${input:componentName}` in `src/components/${input:componentName}/`.

Generate three files:

1. **`${input:componentName}.tsx`** — functional component with:
   - Named export
   - Props interface
   - CSS Module import

2. **`${input:componentName}.module.css`** — scoped styles with a root class matching the component name

3. **`${input:componentName}.test.tsx`** — unit test with:
   - Render test verifying it mounts without errors
   - At least one behavioural test

Follow the patterns in `docs/component-patterns.md` and use existing components like `src/components/Button/Button.tsx` as a reference.
