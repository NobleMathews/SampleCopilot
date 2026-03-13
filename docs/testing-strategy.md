# Testing Strategy

## Unit tests (Vitest + React Testing Library)

- Co-located with the component: `ComponentName.test.tsx`
- Test user-visible behaviour, not implementation details
- Use `screen.getByRole` and accessible queries over test-ids
- Setup file: `src/test-setup.ts` (imports jest-dom matchers)
- Run: `npm test`

### Example pattern

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders expected content', () => {
    render(<MyComponent />);
    expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
  });
});
```

## E2E tests (Playwright)

- Live in `e2e/` folder
- Test full user flows against the dev server
- Use page object patterns for complex flows
- Run: `npm run test:e2e`

### Example pattern

```ts
import { test, expect } from '@playwright/test';

test('page loads correctly', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'TaskFlow' })).toBeVisible();
});
```
