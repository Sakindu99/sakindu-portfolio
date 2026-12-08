import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { join } from 'node:path';

const html = await readFile('out/index.html', 'utf8');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'The page must have exactly one H1.');
for (const id of ['home','about','experience','work','research','education','skills','achievements','interests','contact']) {
  assert.ok(html.includes(`id="${id}"`), `Missing required section: ${id}`);
}
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
for (const [,anchor] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(anchor), `Broken in-page anchor: ${anchor}`);
for (const term of ['Published in IEEE', 'example.com']) {
  assert.ok(!html.includes(term), `Unconfirmed publication claim or placeholder URL found: ${term}`);
}
assert.ok(html.includes('Accepted · IEEE ICAC 2026'), 'Accepted research status must be explicit.');
const educationCards = [...html.matchAll(/<article class="education-card(?: education-card--school)?">[\s\S]*?<\/article>/g)].map(match => match[0]);
const sliitCard = educationCards.find(card => card.includes('Sri Lanka Institute of Information Technology'));
const peradeniyaCard = educationCards.find(card => card.includes('University of Peradeniya'));
assert.match(sliitCard || '', /class="education-status[^"]*">Completed<\/span>/, 'The SLIIT Data Science degree must be marked completed.');
assert.match(peradeniyaCard || '', /class="education-status[^"]*">Ongoing<\/span>/, 'The Peradeniya Computer Science degree must be marked ongoing.');
assert.ok(!/Racing the Quantum Clock|RESEARCH MANUSCRIPT|peer-review status|class="manuscript"/.test(html), 'The removed manuscript card and its disclaimer must not be displayed.');
assert.ok(html.includes('Component 4: Retrieval Attribution Alignment and Evidence Grounding'), 'The individual research component must be identified.');
assert.ok(html.includes('joint ICAC paper'), 'The paper results must be attributed to the team.');
assert.ok(!/TAF_DOCUMENT|\bIT\d{8}\b/.test(html), 'Internal assessment documents and student identifiers must stay private.');
assert.ok(!/<a\b[^>]*href="(?:#|)"/i.test(html), 'Dead placeholder links are not allowed.');
assert.ok(!/<form\b/i.test(html), 'Do not ship an unconnected contact form.');
const cssDir = 'out/_next/static/chunks';
const cssFiles = (await readdir(cssDir)).filter(name=>name.endsWith('.css'));
const css = (await Promise.all(cssFiles.map(name => readFile(join(cssDir,name),'utf8')))).join('\n');
assert.ok(css.includes('Playfair Display'), 'Actual Playfair Display must be included.');
assert.ok(css.includes('DM Sans'), 'Actual DM Sans must be included.');
for (const [,font] of css.matchAll(/url\((?:"|')?(?:\.\.\/media\/|\/_next\/static\/media\/)([^)"']+)/g)) {
  await access(join('out/_next/static/media',font));
}
console.log('Content checks passed: required sections, anchors, publication statuses, contact behavior, and Google Font assets.');
