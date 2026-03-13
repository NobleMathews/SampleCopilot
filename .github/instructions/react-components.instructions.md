---
applyTo: "src/components/**/*.tsx"
---

# React Component Instructions

When working on components:

- Use named exports, not default exports
- Define a props interface above the component
- Extend native HTML element attributes where applicable
- Use CSS Modules for styling — import as `styles`
- Compose class names: `${styles.base} ${styles[variant]}`
- Keep components pure — lift state to parent pages
- Read `docs/component-patterns.md` for full conventions
