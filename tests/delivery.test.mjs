import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createPreviewServer } from '../scripts/serve.mjs';

let browser, server, base;
const evidence = `evidence/ticket-04/${process.env.EVIDENCE_ROUND || 'round-01'}`;
const routes = ['/', '/quem-somos', '/projetos', '/projetos/centro-dia', '/faca-parte', '/faca-parte/empresas', '/faca-parte/voluntariado', '/faca-parte/clube', '/faca-parte/doacao', '/contato', '/transparencia'];
before(async () => {
  let playwright;
  try { playwright = createRequire(import.meta.url)('playwright'); }
  catch { playwright = createRequire(resolve(dirname(process.execPath), '../package.json'))('playwright'); }
  browser = await playwright.chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', headless: true });
  server = createPreviewServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  await mkdir(evidence, { recursive: true });
});
after(async () => { await browser?.close(); await new Promise(r => server ? server.close(r) : r()); });

test('percurso integrado alcança todas as páginas e resolve cada link interno', async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(3000);
  const pending = ['#/'], visited = new Set(), errors = [], failed = [], external = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) failed.push(r.url()); });
  page.on('request', r => { if (new URL(r.url()).origin !== base) external.push(r.url()); });
  while (pending.length) {
    const href = pending.shift();
    if (visited.has(href)) continue;
    await page.goto(base + '/' + href);
    await page.locator('main h1').waitFor();
    assert.equal(await page.locator('main h1').count(), 1);
    assert.doesNotMatch(await page.locator('main').innerText(), /Página não encontrada|em construção/);
    visited.add(href);
    for (const target of await page.locator('a[href^="#/"]').evaluateAll(links => links.map(a => a.getAttribute('href')))) {
      if (!visited.has(target)) pending.push(target);
    }
  }
  for (const route of routes) assert.ok(visited.has('#' + route), route);
  for (const subject of ['clube', 'doacao', 'centro-dia']) assert.ok(visited.has('#/contato?assunto=' + subject));
  assert.deepEqual({ errors, failed, external }, { errors: [], failed: [], external: [] });
  await writeFile(`${evidence}/navigation.json`, JSON.stringify({ result: 'PASS', visited: [...visited], errors, failed, external }, null, 2));
  await page.close();
});

test('conteúdo, menu e erros cabem em celular estreito, tablet e desktop', async () => {
  const failures = [];
  for (const width of [320, 390, 768, 1000, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: width < 1000 ? 844 : 1000 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(3000);
    for (const route of routes) {
      await page.goto(base + '/#' + route);
      await page.locator('main h1').waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (await page.locator('form').count()) {
        await page.getByRole('button', { name: 'Concluir demonstração' }).click();
        assert.equal(await page.getByLabel('Nome', { exact: true }).evaluate(e => e === document.activeElement), true);
      }
      const clipped = await page.locator('header a, header button, main h1, main h2, main h3, main p, main a, main input, main select, main textarea, main button, footer a').evaluateAll(elements => elements.filter(e => {
        if (!e.getClientRects().length) return false;
        const r = e.getBoundingClientRect();
        return r.left < -1 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1;
      }).map(e => ({ element: e.id || e.textContent.trim().slice(0, 80), width: e.getBoundingClientRect().width, scroll: e.scrollWidth, client: e.clientWidth })));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (clipped.length || overflow > 1) failures.push({ width, route, overflow, clipped });
      if ([320, 1440].includes(width) && ['/', '/quem-somos', '/faca-parte/empresas'].includes(route)) {
        await page.screenshot({ path: `${evidence}/${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}-${width}.png`, fullPage: true, animations: 'disabled' });
      }
    }
    if (width < 1000) {
      const menu = page.getByRole('button', { name: 'Abrir menu' });
      await menu.click();
      for (let step = 0; step < 6; step++) await page.keyboard.press('Tab');
      assert.equal(await page.locator('header nav').getByRole('link', { name: 'Contato', exact: true }).evaluate(e => e === document.activeElement), true);
      assert.equal(await page.locator('header nav').getByRole('link', { name: 'Contato', exact: true }).evaluate(e => getComputedStyle(e).outlineStyle), 'solid');
      if (width === 320) await page.screenshot({ path: `${evidence}/menu-320.png`, fullPage: true });
      await page.keyboard.press('Enter');
      await page.getByRole('heading', { name: 'Contato', level: 1, exact: true }).waitFor();
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      assert.equal(await page.locator('main').evaluate(e => e === document.activeElement), true);
    }
    await page.close();
  }
  await writeFile(`${evidence}/layout.json`, JSON.stringify({ result: failures.length ? 'FAIL' : 'PASS', widths: [320, 390, 768, 1000, 1440], failures }, null, 2));
  assert.deepEqual(failures, []);
  const hashes = {};
  for (const file of ['index.html', 'src/app.js', 'src/content.js', 'src/styles.css', 'tests/delivery.test.mjs']) hashes[file] = createHash('sha256').update(await readFile(file)).digest('hex');
  await writeFile(`${evidence}/verification.json`, JSON.stringify({ timestamp: new Date().toISOString(), node: process.version, browser: await browser.version(), dpr: 1, theme: 'light', reducedMotion: 'reduce', hashes }, null, 2));
});
