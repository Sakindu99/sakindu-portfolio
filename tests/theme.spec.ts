import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { THEME_STORAGE_KEY } from '../src/lib/theme';

for (const [label,width,height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844],['small-mobile',320,740]] as const) {
  test(`dark ${label}: same layout, working switch, and readable viewport`, async ({page}) => {
    await page.setViewportSize({width,height});
    await page.emulateMedia({colorScheme:'light'});
    const errors: string[] = [];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto('/');
    await page.evaluate(()=>document.fonts.ready);
    const geometry = () => page.locator('main > section').evaluateAll(sections=>sections.map(section=>{
      const r=section.getBoundingClientRect();
      return {id:section.id,x:r.x,y:r.y+scrollY,width:r.width,height:r.height};
    }));
    const light = await geometry();
    const toggle=page.getByRole('switch',{name:'Dark mode'});
    await expect(toggle).toHaveAttribute('aria-checked','false');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
    await expect(toggle).toHaveAttribute('aria-checked','true');
    expect(await geometry()).toEqual(light);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const buttons=await page.locator('.theme-toggle, .menu-toggle').evaluateAll(elements=>elements.filter(el=>getComputedStyle(el).display!=='none').map(el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right};}));
    if(buttons.length===2) expect(buttons[0].right).toBeLessThanOrEqual(buttons[1].left);
    expect(errors).toEqual([]);
    await page.screenshot({path:`.qa/dark-${label}.png`});
    if(label==='desktop') {
      await page.locator('#work').screenshot({path:'.qa/dark-projects.png'});
      await page.locator('#education').screenshot({path:'.qa/dark-education.png'});
    }
  });
}

test('system preference, explicit choice, persistence, and cross-tab synchronization', async ({page,context})=>{
  await page.emulateMedia({colorScheme:'dark'});
  await page.goto('/');
  const toggle=page.getByRole('switch',{name:'Dark mode'});
  await expect(toggle).toHaveAttribute('aria-checked','true');
  await page.emulateMedia({colorScheme:'light'});
  await expect(toggle).toHaveAttribute('aria-checked','false');
  await toggle.click();
  expect(await page.evaluate(key=>localStorage.getItem(key),THEME_STORAGE_KEY)).toBe('dark');
  await page.reload();
  await expect(toggle).toHaveAttribute('aria-checked','true');
  await page.emulateMedia({colorScheme:'dark'});
  await page.emulateMedia({colorScheme:'light'});
  await expect(toggle).toHaveAttribute('aria-checked','true');
  const second = await context.newPage();
  await second.goto('/');
  await second.getByRole('switch',{name:'Dark mode'}).click();
  await expect(toggle).toHaveAttribute('aria-checked','false');
  await second.close();
});

test('stored dark theme applies before React loads',async({page})=>{
  await page.emulateMedia({colorScheme:'light'});
  await page.addInitScript(key=>localStorage.setItem(key,'dark'),THEME_STORAGE_KEY);
  await page.route('**/_next/static/chunks/*.js',route=>route.abort());
  await page.goto('/',{waitUntil:'domcontentloaded'});
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  expect(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgb(24, 28, 34)');
});

test('theme works when storage is unavailable',async({page})=>{
  await page.emulateMedia({colorScheme:'dark'});
  await page.addInitScript(()=>{
    for(const method of ['getItem','setItem']) Object.defineProperty(Storage.prototype,method,{value(){throw new DOMException('Storage unavailable','SecurityError');}});
  });
  await page.goto('/');
  const toggle=page.getByRole('switch',{name:'Dark mode'});
  await expect(toggle).toHaveAttribute('aria-checked','true');
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-checked','false');
  await page.emulateMedia({colorScheme:'light'});
  await page.emulateMedia({colorScheme:'dark'});
  await expect(toggle).toHaveAttribute('aria-checked','false');
});

test('dark-mode accessibility: all projects, case-study dialog, and mobile menu',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.emulateMedia({colorScheme:'dark'});
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  await page.getByRole('button',{name:'All projects',exact:true}).click();
  const audit = async () => {
    const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))).toEqual([]);
  };
  await audit();
  await page.getByRole('button',{name:'Read case study: DIET PLAN AI AGENT'}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await audit();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await page.getByRole('button',{name:'Open navigation'}).click();
  await audit();
});
