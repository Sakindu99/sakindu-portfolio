import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

for (const [label, width, height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844],['small-mobile',320,740]] as const) {
  test(`${label}: layout, fonts, navigation anchors, and screenshot`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({width,height});
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toHaveCount(1);
    const checks = await page.evaluate(() => {
      const heading = document.querySelector('h1')!;
      const style = getComputedStyle(heading);
      const bodyStyle = getComputedStyle(document.body);
      return {
        viewport: document.documentElement.clientWidth,
        width: document.documentElement.scrollWidth,
        headingFamily: style.fontFamily,
        headingWeight: style.fontWeight,
        bodyFamily: bodyStyle.fontFamily,
        fonts: [...document.fonts].filter(font => font.status === 'loaded').map(font=>font.family),
        missingAnchors: [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash),
        overflow: [...document.querySelectorAll('main *')].filter(el => {
          const rect = el.getBoundingClientRect();
          return rect.width > 0 && rect.right > innerWidth + 1 && getComputedStyle(el).position !== 'absolute' && el.tagName !== 'svg' && !el.closest('svg');
        }).map(el => `${el.tagName}.${el.className}`).slice(0,10),
      };
    });
    expect(checks.width, JSON.stringify(checks.overflow)).toBeLessThanOrEqual(checks.viewport);
    expect(checks.headingFamily).toContain('Playfair Display');
    expect(checks.headingWeight).toBe('900');
    expect(checks.bodyFamily).toContain('DM Sans');
    expect(checks.fonts.some(font=>font.includes('Playfair Display'))).toBe(true);
    expect(checks.fonts.some(font=>font.includes('DM Sans'))).toBe(true);
    expect(checks.missingAnchors).toEqual([]);
    expect(errors).toEqual([]);
    await mkdir('.qa',{recursive:true});
    await page.screenshot({path:`.qa/${label}.png`, fullPage:false});
    if (label === 'desktop') {
      await page.locator('#work').screenshot({path:'.qa/projects.png'});
      await page.locator('#research').screenshot({path:'.qa/research.png'});
      await page.screenshot({path:'.qa/full-desktop.png',fullPage:true});
    }
    console.log(`${label}: ${checks.viewport}px, fonts loaded, no horizontal overflow.`);
  });
}

test('all project filters and native dialog keyboard behavior', async ({ page }) => {
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  const filters: [string,number][] = [['Selected',6],['All projects',12],['Enterprise',5],['AI & Research',4],['Data & BI',5],['Full Stack',2],['IoT',1]];
  for (const [label,count] of filters) {
    const button = page.getByRole('button',{name:label,exact:true});
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('.project-card')).toHaveCount(count);
    await expect(page.getByRole('status')).toContainText(`${count} of 12 projects`);
  }
  const opener = page.getByRole('button',{name:'Read case study: SMART MOTOR MONITORING'});
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading',{name:'The approach'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Close case study'})).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  expect(await page.evaluate(()=>document.activeElement?.closest('dialog') !== null)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await expect.poll(() => page.evaluate(()=>document.body.style.overflow)).toBe('');
  await page.getByRole('button',{name:'Selected',exact:true}).click();
  await page.getByRole('button',{name:'Read case study: DIET PLAN AI AGENT'}).click();
  await expect(dialog.getByRole('link',{name:'View source on GitHub'})).toHaveAttribute('href','https://github.com/Sakindu99/Diet-Plan-AI-Agent');
  await page.getByRole('button',{name:'Close case study'}).click();
  await expect(dialog).not.toBeVisible();
  for (const [project,repo] of [
    ['TRUSTRAG','https://github.com/Sakindu99/TrustRAG'],
    ['GLOBAL AQI','https://github.com/Sakindu99/Global-Air-Pollution-Prediction-Model'],
  ]) {
    await page.getByRole('button',{name:`Read case study: ${project}`,exact:true}).click();
    const source = dialog.getByRole('link',{name:'View source on GitHub'});
    await expect(source).toHaveAttribute('href',repo);
    await expect(source).toHaveAttribute('target','_blank');
    await expect(source).toHaveAttribute('rel','noopener noreferrer');
    await page.keyboard.press('Escape');
  }
  await expect(page.locator('#research').getByRole('link',{name:'View TrustRAG on GitHub'})).toHaveAttribute('href','https://github.com/Sakindu99/TrustRAG');
  await page.getByRole('button',{name:'Full Stack',exact:true}).click();
  await page.getByRole('button',{name:'Read case study: LuminaLearn',exact:true}).click();
  await expect(dialog.getByRole('heading',{name:'LuminaLearn',exact:true})).toBeVisible();
  await expect(dialog.locator('.tags li')).toHaveText(['MongoDB','Express.js','React','Node.js']);
  await expect(dialog.locator('.case-note')).toContainText('four-member Group F team');
  await expect(dialog.locator('.case-note')).toContainText('Online card checkout is simulated');
  await expect(dialog.locator('.case-note')).toContainText('Thanuka Vishal as Lead Developer');
  await expect(dialog.getByRole('link')).toHaveCount(1);
  await expect(dialog.getByRole('link',{name:'Live Website'})).toHaveAttribute('href','https://luminalearn.edu.lk/');
  await expect(dialog.getByRole('button',{name:/^Enlarge /})).toHaveCount(9);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

test('mobile menu, disclosures, and contact links', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  const toggle = page.getByRole('button',{name:'Open navigation'});
  await toggle.click();
  await expect(page.getByRole('navigation')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(page.getByRole('navigation')).not.toBeVisible();
  await toggle.click();
  await page.getByRole('navigation').getByRole('link',{name:'Research',exact:true}).click();
  await expect(page.getByRole('navigation')).not.toBeVisible();
  await expect(page).toHaveURL(/#research$/);
  await page.locator('.research-details summary').click();
  await expect(page.locator('.research-details')).toHaveAttribute('open','');
  await expect(page.locator('.research-details')).toContainText('does not cover spans the detector missed');
  await expect(page.locator('.research-details').getByRole('heading', { name: 'My research contribution', exact: true })).toBeVisible();
  await expect(page.locator('.research-details')).toContainText('Component 4: Retrieval Attribution Alignment and Evidence Grounding');
  await expect(page.locator('#research .manuscript')).toHaveCount(0);
  await page.locator('.case-accordions summary').first().click();
  await expect(page.locator('.case-accordions details').first()).toHaveAttribute('open','');
  await expect(page.locator('#contact .contact-placeholder')).toHaveCount(0);
  await expect(page.locator('#contact').getByRole('link', { name: 'Connect on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/sakindu-rathnasiri-551395249/');
  await expect(page.locator('#contact').getByRole('link', { name: 'sakindunivein@gmail.com (opens Gmail Compose in a new tab)', exact: true })).toHaveAttribute('href', 'https://mail.google.com/mail/?view=cm&fs=1&to=sakindunivein%40gmail.com');
  await expect(page.locator('#contact form')).toHaveCount(0);
  await expect(page.getByRole('link',{name:'Download résumé'})).toHaveCount(0);
});

test('automated accessibility audit on desktop, mobile navigation, and modal', async ({ page }) => {
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  const desktop = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(desktop.violations).toEqual([]);
  await page.getByRole('button',{name:'Read case study: TRUSTRAG'}).click();
  const modal = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(modal.violations).toEqual([]);
  await page.keyboard.press('Escape');
  await page.setViewportSize({width:390,height:844});
  await page.getByRole('button',{name:'Open navigation'}).click();
  const mobile = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(mobile.violations).toEqual([]);
});
