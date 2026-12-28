import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';
import { createPreviewServer } from '../scripts/serve.mjs';

test('barra fixa acompanha rolagem e indica tópico sem alterar URL ou foco', async () => {
  let playwright;
  try { playwright = createRequire(import.meta.url)('playwright'); }
  catch { playwright = createRequire(resolve(dirname(process.execPath), '../package.json'))('playwright'); }
  const browser = await playwright.chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', headless: true });
  const server = createPreviewServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  await mkdir('evidence/sticky-navigation', { recursive: true });
  try {
    for (const width of [320, 390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      page.setDefaultTimeout(3000);
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(`http://127.0.0.1:${server.address().port}`);
      await page.locator('main h1').waitFor();
      await page.evaluate(() => { document.querySelector('.wordmark').focus(); window.savedFocus = document.activeElement; });
      for (const [id, label] of [['quem-somos', 'Quem Somos'], ['projetos', 'Projetos'], ['centro-dia', 'Projetos'], ['faca-parte', 'Faça Parte'], ['transparencia', 'Transparência'], ['quem-somos', 'Quem Somos']]) {
        await page.locator('#' + id).evaluate(e => window.scrollTo({ top: e.offsetTop + 160, behavior: 'instant' }));
        await page.waitForFunction(label => document.querySelector('#main-navigation [aria-current]')?.textContent === label, label);
        assert.ok(await page.locator('.site-header').evaluate(e => Math.abs(e.getBoundingClientRect().top) < 1));
        assert.equal(new URL(page.url()).hash, '');
        assert.equal(await page.evaluate(() => document.activeElement === window.savedFocus), true);
        assert.equal(await page.locator('#main-navigation [aria-current]').count(), 1);
        if (width < 1000) assert.match(await page.locator('.current-topic').innerText(), new RegExp(label));
      }
      await page.screenshot({ path: `evidence/sticky-navigation/scrolled-${width}.png` });
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      await page.waitForFunction(() => document.querySelector('#main-navigation [aria-current]')?.textContent === 'Transparência');
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForFunction(() => document.querySelector('#main-navigation [aria-current]')?.textContent === 'Início');
      if (width < 1000) await page.getByRole('button', { name: 'Abrir menu' }).click();
      await page.locator('#main-navigation').getByRole('link', { name: 'Faça Parte', exact: true }).click();
      await page.waitForFunction(() => document.activeElement.id === 'faca-parte');
      assert.ok(await page.locator('#faca-parte').evaluate(e => e.getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom));
      if (width < 1000) {
        await page.getByRole('button', { name: 'Abrir menu' }).click();
        await page.screenshot({ path: `evidence/sticky-navigation/menu-${width}.png` });
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('button', { name: 'Abrir menu' }).getAttribute('aria-expanded'), 'false');
        await page.getByRole('button', { name: 'Abrir menu' }).click();
      }
      await page.locator('#main-navigation').getByRole('link', { name: 'Contato', exact: true }).click();
      await page.getByRole('heading', { name: 'Contato', level: 1, exact: true }).waitFor();
      await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
      assert.equal(await page.locator('#main-navigation [aria-current]').innerText(), 'Contato');
      assert.ok(await page.locator('.site-header').evaluate(e => Math.abs(e.getBoundingClientRect().top) < 1));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally { await browser.close(); await new Promise(r => server.close(r)); }
});
