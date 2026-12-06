import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('supplied company logos load in both themes and at phone size',async({page})=>{
  await page.goto('/');
  for(const [width,height] of [[1440,1000],[390,844],[320,740]]) {
    await page.setViewportSize({width,height});
    for(const theme of ['light','dark'] as const) {
      await page.emulateMedia({colorScheme:theme});
      for(const company of ['AperionTech','MAS Intimates']) {
        const logo=page.getByRole('img',{name:`${company} logo`});
        await logo.scrollIntoViewIfNeeded();
        await expect(logo).toBeVisible();
        await expect.poll(()=>logo.evaluate((image: HTMLImageElement)=>image.complete && image.naturalWidth>0)).toBe(true);
        expect(await logo.evaluate(image=>getComputedStyle(image).filter)).toBe('none');
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      if(width!==320) await page.locator('.experience-list').screenshot({path:`.qa/logos-${theme}-${width}.png`});
    }
  }
});

test('hero loops without a visible control and idles off screen',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference',colorScheme:'light'});
  await page.setViewportSize({width:1440,height:1000});
  const errors: string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  const art=page.locator('.systems-art');
  await expect(art).toHaveAttribute('data-in-view','true');
  const ribbon=page.locator('.hero-ribbon');
  const transform=()=>ribbon.evaluate(el=>getComputedStyle(el).transform);
  const initial=await transform();
  await expect.poll(transform).not.toBe(initial);
  const loopCount=await art.evaluate(el=>el.getAnimations({subtree:true}).filter(animation=>animation.effect?.getTiming().iterations===Infinity).length);
  expect(loopCount).toBe(3);
  await expect(art.getByRole('button')).toHaveCount(0);
  const state=()=>page.locator('.hero-animated').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).animationPlayState));
  await expect.poll(state).toEqual(['running','running','running']);
  await page.screenshot({path:'.qa/animated-hero-light.png'});
  await page.emulateMedia({colorScheme:'dark'});
  await expect(page.locator('.button-dark').first()).toHaveCSS('background-color','rgb(240, 237, 230)');
  await page.screenshot({path:'.qa/animated-hero-dark.png'});
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(art).toHaveAttribute('data-in-view','false');
  await expect.poll(state).toEqual(['paused','paused','paused']);
  expect(errors).toEqual([]);
});

test('reduced motion preserves the static artwork',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.locator('.systems-art').getByRole('button')).toHaveCount(0);
  const names=await page.locator('.hero-animated').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).animationName));
  expect(names).toEqual(['none','none','none']);
  await expect(page.locator('.systems-art')).toBeVisible();
});

test('artwork and logos retain accessible light and dark states',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  // Audit the final revealed content rather than its off-screen entrance state.
  for(const entry of await page.locator('.experience-entry').all()) {
    await entry.scrollIntoViewIfNeeded();
    await expect(entry).toHaveCSS('opacity','1');
  }
  await page.locator('#home').scrollIntoViewIfNeeded();
  for(const colorScheme of ['light','dark'] as const) {
    await page.emulateMedia({colorScheme});
    await expect(page.locator('.button-dark').first()).toHaveCSS('background-color',colorScheme==='dark' ? 'rgb(240, 237, 230)' : 'rgb(40, 42, 38)');
    const result=await new AxeBuilder({page}).include('#home').include('#experience').withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  }
});
