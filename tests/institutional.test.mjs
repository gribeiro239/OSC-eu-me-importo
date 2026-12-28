import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createPreviewServer } from '../scripts/serve.mjs';

let browser, server, base;
const evidence = `evidence/ticket-02/${process.env.EVIDENCE_ROUND || 'round-01'}`;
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

test('visitante institucional conhece missão, pilares, acolhimento e parceira', async () => {
  const page = await browser.newPage();
  await page.goto(base + '/#/quem-somos');
  await page.getByRole('heading', { name: 'Quem Somos', exact: true }).waitFor();
  for (const name of ['Nossa história', 'Nossa missão', 'Deus', 'Eu', 'O Outro', 'Meio Ambiente']) {
    assert.equal(await page.getByRole('heading', { name, exact: true }).count(), 1);
  }
  const text = await page.locator('main').innerText();
  assert.match(text, /cristã/);
  assert.match(text, /independentemente de religião/);
  assert.match(text, /IBACAMP.*Igreja Batista de Campinas/);
  assert.match(text, /cede espaço/);
  assert.doesNotMatch(text, /em construção|mantenedora|administradora|\d/);
  await page.close();
});

test('apoiador percorre ações recorrentes, Centro Dia futuro, retorno e saídas preparadas', async () => {
  const page = await browser.newPage();
  const errors = [], external = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (!r.url().startsWith(base)) external.push(r.url()); });
  await page.goto(base);
  await page.locator('header nav').getByRole('link', { name: 'Projetos', exact: true }).click();
  await page.getByRole('heading', { name: 'Projetos', level: 2, exact: true }).waitFor();
  for (const name of ['Ações com crianças', 'Apoio às famílias', 'Visitas a abrigos', 'Coral em hospitais']) {
    assert.equal(await page.getByRole('heading', { name, exact: true }).count(), 1);
  }
  assert.match(await page.locator('main').innerText(), /Ações recorrentes/);
  await page.getByRole('link', { name: 'Conheça o projeto Centro Dia' }).click();
  await page.getByRole('heading', { name: 'Centro Dia da Pessoa Idosa', exact: true, level: 2 }).waitFor();
  let text = await page.locator('main').innerText();
  assert.match(text, /Projeto a implementar/);
  assert.match(text, /não está em funcionamento/);
  assert.match(text, /não há inscrições, vagas ou data de abertura/i);
  assert.match(text, /ainda não acontecem/);
  for (const workshop of ['Costura', 'Hidroginástica', 'Dança', 'Artesanato']) assert.match(text, new RegExp(workshop));
  assert.equal(await page.locator('header nav a[aria-current]').innerText(), 'Projetos');
  await page.locator('header nav').getByRole('link', { name: 'Projetos', exact: true }).click();
  await page.goBack();
  await page.getByRole('heading', { name: 'Centro Dia da Pessoa Idosa', exact: true, level: 2 }).waitFor();
  for (const name of ['Apoiar a implantação', 'Conversar sobre o futuro Centro Dia']) {
    await page.getByRole('link', { name }).click();
    assert.doesNotMatch(await page.locator('main').innerText(), /Página não encontrada/);
    await page.goBack();
    await page.getByRole('heading', { name: 'Centro Dia da Pessoa Idosa', exact: true, level: 2 }).waitFor();
  }
  await page.goto(base + '/#/projetos/centro-dia');
  await page.reload();
  await page.getByRole('heading', { name: 'Centro Dia da Pessoa Idosa', exact: true, level: 2 }).waitFor();
  assert.deepEqual(errors, []);
  assert.deepEqual(external, []);
  await page.close();
});

test('transparência mostra pendências sem arquivos fictícios; links das quatro páginas resolvem', async () => {
  const page = await browser.newPage();
  await page.goto(base + '/#/transparencia');
  await page.getByRole('heading', { name: 'Documentos institucionais', exact: true }).waitFor();
  assert.match(await page.locator('main').innerText(), /Nenhum documento disponível/);
  assert.equal(await page.locator('main a[download], main a[href$=".pdf"]').count(), 0);
  for (const path of ['/quem-somos', '/projetos', '/projetos/centro-dia', '/transparencia']) {
    await page.goto(base + '/#' + path);
    assert.doesNotMatch(await page.locator('main').innerText(), /em construção|\d{2}\.\d{3}\.\d{3}/);
    const links = await page.locator('main a').evaluateAll(a => a.map(e => e.getAttribute('href')));
    for (const href of links) {
      assert.ok(href.startsWith('#/'));
      await page.goto(base + '/' + href);
      assert.doesNotMatch(await page.locator('main').innerText(), /Página não encontrada/);
    }
  }
  await page.close();
});

test('leitura longa e estado vazio em desktop/celular; menu e retorno por teclado', async () => {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
    for (const [slug, title] of [['quem-somos', 'Quem Somos'], ['projetos', 'Projetos'], ['projetos/centro-dia', 'Centro Dia da Pessoa Idosa'], ['transparencia', 'Transparência']]) {
      await page.goto(base + '/#/' + slug);
      await page.getByRole('heading', { name: title, exact: true, level: 2 }).waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      const clipped = await page.locator('main h1, main h2, main h3, main p, main a, main li').evaluateAll(elements => elements.filter(e => {
        const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1;
      }).map(e => e.textContent));
      assert.deepEqual(clipped, []);
      await page.screenshot({ path: `${evidence}/${slug.replaceAll('/', '-')}-${viewport.width}.png`, fullPage: true, animations: 'disabled' });
    }
    if (viewport.width === 390) {
      await page.getByRole('button', { name: 'Abrir menu' }).click();
      await page.locator('header nav').getByRole('link', { name: 'Projetos', exact: true }).focus();
      await page.keyboard.press('Enter');
      await page.getByRole('heading', { name: 'Projetos', level: 2, exact: true }).waitFor();
      assert.equal(await page.locator('#projetos').evaluate(e => e === document.activeElement), true);
      assert.equal(await page.getByRole('button', { name: 'Abrir menu' }).getAttribute('aria-expanded'), 'false');
      await page.getByRole('link', { name: 'Conheça o projeto Centro Dia' }).focus();
      await page.keyboard.press('Enter');
      await page.locator('footer nav').getByRole('link', { name: 'Projetos', exact: true }).focus();
      await page.keyboard.press('Enter');
      await page.getByRole('heading', { name: 'Projetos', level: 2, exact: true }).waitFor();
    }
    await page.close();
  }
  const hashes = {};
  for (const file of ['index.html', 'src/app.js', 'src/content.js', 'src/styles.css', 'tests/institutional.test.mjs']) {
    hashes[file] = createHash('sha256').update(await readFile(file)).digest('hex');
  }
  await writeFile(`${evidence}/verification.json`, JSON.stringify({ timestamp: new Date().toISOString(), node: process.version, browser: await browser.version(), viewports: ['1440x1000', '390x844'], theme: 'light', state: 'conteúdo real do ticket 02, fontes prontas, movimento reduzido', hashes }, null, 2));
});
