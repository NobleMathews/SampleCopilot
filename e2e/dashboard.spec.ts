import { test, expect } from '@playwright/test';

test('dashboard renders with task list', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'TaskFlow' })).toBeVisible();
  await expect(page.getByText('TASK-001')).toBeVisible();
});

test('filter buttons narrow the task list', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /^open/ }).click();
  await expect(page.getByText('TASK-003')).toBeVisible();
  await expect(page.getByText('TASK-001')).not.toBeVisible();
});

test('advance button moves task to next status', async ({ page }) => {
  await page.goto('/');
  const advanceBtn = page.getByText('TASK-003').locator('..').locator('..').getByRole('button', { name: 'Advance' });
  await advanceBtn.click();
  await expect(page.getByText('TASK-003').locator('..').locator('..').getByText('In Progress')).toBeVisible();
});
