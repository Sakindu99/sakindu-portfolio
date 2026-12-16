import { test, expect } from '@playwright/test';

for (const [width, colorScheme] of [[390, 'dark'], [1440, 'light']] as const) {
  test(`Healthcare case study at ${width}px in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Data & BI', exact: true }).click();
    const card = page.locator('.project-card').filter({ hasText: 'Healthcare Data Warehouse' });
    await expect(card).toHaveCount(1);
    await expect(card.locator('img')).toHaveAttribute('src', '/projects/healthcare-dwbi/10-powerbi-procedure-time-slicers.webp');
    const opener = card.getByRole('button', { name: /Read case study/ });
    await opener.click();
    const study = page.locator('[data-project="healthcare-bi"]');
    const buttons = study.getByRole('button', { name: /^Enlarge / });
    await expect(buttons).toHaveCount(13);
    const paths = await buttons.locator('img').evaluateAll(images => images.map(image => image.getAttribute('src')));
    expect(new Set(paths).size).toBe(13);
    expect(await study.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    for (const button of await buttons.all()) {
      await button.scrollIntoViewIfNeeded();
      await button.locator('img').evaluate((image: HTMLImageElement) => image.decode());
    }
    await buttons.first().click();
    const viewer = page.getByRole('dialog', { name: 'Expanded project screenshot' });
    const image = viewer.locator('img');
    for (const path of paths) {
      await expect(image).toHaveAttribute('src', path!);
      await image.evaluate((img: HTMLImageElement) => img.decode());
      expect(await image.evaluate(el => el.clientWidth <= el.parentElement!.clientWidth)).toBe(true);
      await viewer.getByRole('button', { name: 'Original size' }).click();
      expect(await image.evaluate((el: HTMLImageElement) =>
        el.clientWidth === el.naturalWidth && el.clientHeight === el.naturalHeight)).toBe(true);
      expect(await viewer.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      await page.keyboard.press('ArrowRight');
    }
    await expect(image).toHaveAttribute('src', paths[0]!);
    await page.keyboard.press('Escape');
    await expect(buttons.first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
  });
}
