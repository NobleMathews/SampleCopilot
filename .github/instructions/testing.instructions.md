---
applyTo: "**/*.test.{ts,tsx}"
---

# Testing Instructions

When writing tests:

- Use `screen.getByRole` and accessible queries — avoid test-ids
- Test user-visible behaviour, not internal state
- Use `vi.fn()` for mocks, `userEvent` for interactions
- One `describe` block per component, `it` blocks for each behaviour
- Read `docs/testing-strategy.md` for patterns and examples
