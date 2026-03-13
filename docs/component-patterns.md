# Component Patterns

## Folder structure

Every component lives in its own folder under `src/components/`:

```
src/components/Button/
  Button.tsx          — component implementation
  Button.module.css   — scoped styles
  Button.test.tsx     — unit tests
```

## Component conventions

- Named export matching the filename: `export function Button(...)`
- Props interface defined in the same file, above the component
- Extend native HTML element props when wrapping a native element (e.g. `ButtonHTMLAttributes<HTMLButtonElement>`)
- Use `className` composition for variant/size patterns: `${styles.button} ${styles[variant]}`

## Styling

- CSS Modules only — import as `import styles from './Name.module.css'`
- Use semantic class names (`.card`, `.badge`) not utility classes
- Keep component styles self-contained; avoid global overrides

## Example: see `src/components/Button/Button.tsx`
