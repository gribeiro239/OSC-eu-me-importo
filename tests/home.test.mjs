import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';
import { createPreviewServer } from '../scripts/serve.mjs';

let browser, server, base;
const evidence = `evidence/ticket-01/${process.env.EVIDENCE_ROUND || 'round-01'}`;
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

test('visitante desktop entende a causa e encontra participação e projeto futuro', async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const external = [], errors = [];
  page.on('request', r => { if (!r.url().startsWith(base)) external.push(r.url()); });
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base);
  await page.getByRole('heading', { name: 'Porque toda pessoa importa.' }).waitFor();
  assert.match(await page.locator('main').innerText(), /Campinas/);
  assert.match(await page.locator('main').innerText(), /Projeto a implementar/);
  await page.screenshot({ path: `${evidence}/desktop.png`, fullPage: true });
  await page.getByRole('link', { name: 'Seja uma empresa parceira', exact: true }).click();
  assert.equal(new URL(page.url()).hash, '#/faca-parte/empresas');
  await page.locator('#empresas').waitFor();
  assert.equal(await page.locator('form').count(), 0);
  await page.goBack();
  await page.getByRole('link', { name: 'Conheça o projeto Centro Dia' }).click();
  assert.equal(new URL(page.url()).hash, '#/projetos/centro-dia');
  assert.deepEqual(external, []);
  assert.deepEqual(errors, []);
  await page.close();
});

test('seis destinos no cabeçalho e rodapé e links da Home funcionam', async () => {
  const page = await browser.newPage();
  await page.goto(base);
  for (const name of ['Início', 'Quem Somos', 'Projetos', 'Faça Parte', 'Transparência', 'Contato']) {
    assert.equal(await page.locator('header nav').getByRole('link', { name, exact: true }).count(), 1);
    await page.locator('footer').getByRole('link', { name, exact: true }).click();
    await page.locator('main h1').waitFor();
  }
  await page.goto(base);
  const destinations = await page.locator('a[href^="#/"]').evaluateAll(links => [...new Set(links.map(a => a.getAttribute('href')))]);
  for (const destination of destinations) {
    await page.goto(base + '/' + destination);
    assert.doesNotMatch(await page.locator('main').innerText(), /Página não encontrada/);
  }
  await page.close();
});

test('visitante móvel usa menu com toque, Escape e seleção; teclado conserva foco', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto(base);
  const menu = page.locator('button[aria-controls="main-navigation"]');
  await menu.click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  await page.screenshot({ path: `${evidence}/mobile-menu.png`, fullPage: true });
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await menu.evaluate(e => e === document.activeElement), true);
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Início');
  await page.locator('header nav').getByRole('link', { name: 'Quem Somos' }).click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('main, main section').evaluateAll(items => items.includes(document.activeElement)), true);
  await page.goto(base);
  await page.screenshot({ path: `${evidence}/mobile.png`, fullPage: true });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.close();
});

test('acesso direto, histórico e destino desconhecido preservam navegação', async () => {
  const page = await browser.newPage();
  await page.goto(base + '/#/projetos/centro-dia');
  assert.match(await page.locator('main').innerText(), /Projeto a implementar/);
  await page.locator('header nav').getByRole('link', { name: 'Início' }).click();
  await page.goBack();
  await page.getByRole('heading', { name: 'Centro Dia da Pessoa Idosa', level: 2 }).waitFor();
  await page.goto(base + '/#/inexistente');
  await page.getByRole('heading', { name: 'Página não encontrada' }).waitFor();
  await page.getByRole('link', { name: 'Voltar ao início' }).click();
  await page.getByRole('heading', { name: 'Porque toda pessoa importa.' }).waitFor();
  await page.close();
});

test('servidor publica somente aplicação; documentos e fontes de teste ficam privados', async () => {
  for (const path of ['/SPEC.md', '/Base/OSC-eumeimporto.txt', '/package.json', '/tests/home.test.mjs']) {
    assert.equal((await fetch(base + path)).status, 404);
  }
});

test('teclado pula ao conteúdo sem alterar a rota e menu atual restaura foco', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base);
  await page.keyboard.press('Tab');
  assert.equal(await page.getByRole('link', { name: 'Pular para o conteúdo' }).evaluate(e => e === document.activeElement), true);
  await page.keyboard.press('Enter');
  await page.getByRole('heading', { name: 'Porque toda pessoa importa.' }).waitFor({ timeout: 3000 });
  assert.equal(await page.locator('main').evaluate(e => e === document.activeElement), true);
  assert.equal(new URL(page.url()).hash, '');
  const menu = page.locator('button[aria-controls="main-navigation"]');
  await menu.click();
  await page.locator('header nav').getByRole('link', { name: 'Início', exact: true }).click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('main').evaluate(e => e === document.activeElement), true);
  await page.close();
});
