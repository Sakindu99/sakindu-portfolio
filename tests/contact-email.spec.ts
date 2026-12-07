import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const email = 'sakindunivein@gmail.com';
const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=sakindunivein%40gmail.com';

test('contact email opens Gmail in a new tab and offers the email app', async ({ page, context }) => {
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
  await expect(contact.getByRole('link', { name: 'Open in Email App', exact: true })).toHaveAttribute('href', `mailto:${email}`);
});

test('contact email copies the recipient and confirms success without moving focus', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const copy = page.locator('.contact-email-copy');
  await copy.focus();
  await page.keyboard.press('Enter');
  await expect(copy).toHaveText('Copied!');
  await expect(page.locator('.contact-email-status')).toHaveText('Email copied to clipboard.');
  await expect(copy).toBeFocused();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
});

test('contact email copying works without the asynchronous Clipboard API', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }));
  await page.goto('/');
  const copy = page.locator('.contact-email-copy');
  await copy.click();
  await expect(copy).toHaveText('Copied!');
  await expect(page.locator('.contact-email-status')).toHaveText('Email copied to clipboard.');
  await expect(copy).toBeFocused();
  await expect(page.locator('textarea')).toHaveCount(0);
});

test('contact email reports blocked copying and lets the visitor retry', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
      writeText: () => Promise.reject(new DOMException('Clipboard blocked', 'NotAllowedError')),
    } });
    Object.defineProperty(document, 'execCommand', { configurable: true, value: () => false });
  });
  await page.goto('/');
  const copy = page.locator('.contact-email-copy');
  await copy.click();
  await expect(page.locator('.contact-email-status')).toHaveText('Couldn’t copy automatically. Select the address above and copy it.');
  await expect(copy).toHaveText('Copy Email');
  await expect(copy).toBeFocused();
  await expect(page.locator('textarea')).toHaveCount(0);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
    writeText: () => Promise.resolve(),
  } }));
  await copy.click();
  await expect(copy).toHaveText('Copied!');
  await expect(page.locator('.contact-email-status')).toHaveText('Email copied to clipboard.');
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
      await expect(contact.getByRole('button', { name: 'Copy Email', exact: true })).toBeVisible();
      await expect(contact.getByRole('link', { name: 'Open in Email App', exact: true })).toBeVisible();
      await contact.screenshot({ path: `.qa/contact-email-${theme}-${label}.png` });
      const audit = await new AxeBuilder({ page }).include('#contact').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(audit.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
    }
  });
}
