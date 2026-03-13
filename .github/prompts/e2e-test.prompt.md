---
description: "Generate a Playwright E2E test for a user flow"
---

# Generate E2E test

Write a Playwright E2E test in `e2e/` for the following flow: ${input:flowDescription}

Requirements:
- Use `@playwright/test` imports
- Navigate to the app with `await page.goto('/')`
- Use role-based and text-based locators
- Assert visible outcomes from the user's perspective
- Follow patterns in `docs/testing-strategy.md`
