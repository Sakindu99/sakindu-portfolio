import { test, expect } from '@playwright/test';

test('four distinct MAS case studies remain readable in both themes', async ({ page }) => {
  await page.goto('/');
  for (const [width, theme] of [[390, 'dark'], [1440, 'light']] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(value => document.documentElement.setAttribute('data-theme', value), theme);
    await page.getByRole('button', { name: 'Enterprise', exact: true }).click();
    await expect(page.locator('.project-card')).toHaveCount(5);
    const titles = ['Automating Capacity Unlock Sheets.', 'Sample Room Production Tracking Dashboard', 'Folder Room Request Management App', 'Folder Room Inventory Dashboard'];
    for (const title of titles) {
      const card = page.locator('.project-card').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
      await expect(card).toHaveCount(1);
      await card.getByRole('button', { name: /^Read case study:/ }).click();
      const dialog = page.locator('.case-dialog[open]');
      await expect(dialog.getByRole('heading', { name: title, exact: true })).toBeVisible();
      await expect(dialog.getByText('Conceptual illustration', { exact: true })).toBeVisible();
      await expect(dialog.locator('img')).toHaveCount(0);
      expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      if (title.startsWith('Automating')) {
        await expect(dialog).toContainText('maintained and enhanced an existing');
        await expect(dialog).toContainText('30 days to five working days');
      }
      await page.keyboard.press('Escape');
    }
    await expect(page.getByRole('heading', { name: 'Sample tracking and folder tools.' })).toHaveCount(0);
  }
});
