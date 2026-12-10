import { test, expect } from '@playwright/test';

test('Diet Plan screenshots enlarge, navigate, and return keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Read case study: DIET PLAN AI AGENT' }).click();
  await expect(page.locator('.diet-gallery-grid button')).toHaveCount(5);
  const thumbnail = page.getByRole('button', { name: 'Enlarge Dashboard overview' });
  await thumbnail.click();
  const viewer = page.getByRole('dialog', { name: 'Expanded project screenshot' });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('img')).toHaveJSProperty('naturalWidth', 804);
  await page.keyboard.press('ArrowRight');
  await expect(viewer.locator('figcaption')).toContainText('AI Nutrition Assistant');
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.locator('figcaption')).toContainText('Dashboard overview');
  await page.keyboard.press('Escape');
  await expect(viewer).not.toBeVisible();
  await expect(thumbnail).toBeFocused();
  await expect(page.locator('.case-dialog[open]')).toHaveCount(1);
  expect(await page.locator('.case-dialog[open]').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  for (const button of await page.locator('.diet-gallery-grid button').all()) {
    await button.click();
    await expect(viewer.locator('img')).toHaveJSProperty('complete', true);
    expect(await viewer.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Close screenshot', exact: true }).click();
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('.case-dialog[open]')).toHaveCount(0);
});
