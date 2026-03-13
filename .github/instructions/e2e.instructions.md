---
applyTo: "e2e/**/*.spec.ts"
---

# E2E Test Instructions

When writing Playwright tests:

- Use role-based locators: `page.getByRole()`, `page.getByText()`
- Test complete user flows, not individual components
- Start each test with `await page.goto('/')`
- Assert visible outcomes, not DOM structure
- Read `docs/testing-strategy.md` for the E2E section
