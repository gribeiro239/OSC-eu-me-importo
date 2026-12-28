import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { createPreviewServer } from '../scripts/serve.mjs';

test('landing contínua mantém conteúdo, posição e foco; contato separado', async () => {
  let playwright;
  try { playwright = createRequire(import.meta.url)('playwright'); }
  catch { playwright = createRequire(resolve(dirname(process.execPath), '../package.json'))('playwright'); }
  const browser = await playwright.chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', headless: true });
  const server = createPreviewServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(3000);
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    for (const id of ['quem-somos', 'projetos', 'centro-dia', 'faca-parte', 'transparencia']) assert.equal(await page.locator('main #' + id).count(), 1, id);
    await page.evaluate(() => window.originalTitle = document.querySelector('main h1'));
    for (const name of ['Quem Somos', 'Projetos', 'Faça Parte', 'Transparência', 'Início']) {
      await page.locator('header nav').getByRole('link', { name, exact: true }).click();
      await page.waitForFunction(() => document.activeElement.matches('main, main section'));
      assert.equal(await page.evaluate(() => document.querySelector('main h1') === window.originalTitle), true);
      assert.equal(await page.locator('main h1').count(), 1);
      assert.ok(await page.evaluate(() => {
        const top = document.activeElement.getBoundingClientRect().top;
        const bottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
        return top >= bottom && top <= bottom + 40;
      }));
    }
    await page.locator('header nav').getByRole('link', { name: 'Contato', exact: true }).click();
    await page.getByRole('heading', { name: 'Contato', level: 1, exact: true }).waitFor();
    assert.equal(await page.locator('#quem-somos').count(), 0);
    await page.locator('header nav').getByRole('link', { name: 'Projetos', exact: true }).click();
    await page.locator('#projetos').waitFor();
    assert.equal(await page.locator('form').count(), 0);
    await page.reload();
    await page.locator('#projetos').waitFor();
    assert.ok(await page.locator('#projetos').evaluate(e => {
      const top = e.getBoundingClientRect().top;
      const bottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
      return top >= bottom && top <= bottom + 40;
    }));
  } finally { await browser.close(); await new Promise(r => server.close(r)); }
});
