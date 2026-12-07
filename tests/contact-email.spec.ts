import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const email = 'sakindunivein@gmail.com';
const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=sakindunivein%40gmail.com';

test('contact email opens Gmail in a new tab without extra email controls', async ({ page, context }) => {
  // Verify navigation without signing into Gmail or creating a real draft.
  await context.route('https://mail.google.com/**', route => route.fulfill({
    status: 200, contentType: 'text/html', body: '<title>Compose destination</title>',
  }));
  await page.goto('/');
  const contact = page.locator('#contact');
  const address = contact.getByRole('link', { name: `${email} (opens Gmail Compose in a new tab)`, exact: true });
  await expect(address).toHaveAttribute('href', gmailUrl);
  await expect(address).toHaveAttribute('target', '_blank');
  await expect(address).toHaveAttribute('rel', 'noopener noreferrer');
  const popupPromise = context.waitForEvent('page');
  await address.click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(gmailUrl);
  expect(await popup.evaluate(() => window.opener === null)).toBe(true);
  await popup.close();
  await expect(contact.getByRole('button', { name: 'Copy Email', exact: true })).toHaveCount(0);
  await expect(contact.getByRole('link', { name: 'Open in Email App', exact: true })).toHaveCount(0);
});

for (const theme of ['light', 'dark'] as const) {
  test(`contact email layout and accessibility in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await mkdir('.qa', { recursive: true });
    for (const [label, width, height] of [['desktop', 1440, 1000], ['tablet', 768, 1024], ['mobile', 390, 844], ['small-mobile', 320, 740]] as const) {
      await page.setViewportSize({ width, height });
      const contact = page.locator('.contact-details');
      await contact.scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(contact.getByRole('link', { name: `${email} (opens Gmail Compose in a new tab)`, exact: true })).toBeVisible();
      await contact.screenshot({ path: `.qa/contact-email-${theme}-${label}.png` });
      const audit = await new AxeBuilder({ page }).include('#contact').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(audit.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
    }
  });
}
