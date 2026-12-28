import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createPreviewServer } from '../scripts/serve.mjs';

let browser, server, base;
const evidence = `evidence/ticket-03/${process.env.EVIDENCE_ROUND || 'round-01'}`;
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

test('empresas, voluntários, clube e doadores encontram caminhos completos e honestos', async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(3000);
  await page.goto(base + '/#/faca-parte');
  for (const [label, path] of [['Empresas', 'empresas'], ['Voluntariado', 'voluntariado'], ['Eu Me Importo Clube', 'clube'], ['Doação avulsa', 'doacao']]) {
    await page.getByRole('link', { name: label, exact: true }).click();
    const title = { empresas: 'Seja uma empresa parceira', voluntariado: 'Seja voluntário', clube: 'Eu Me Importo Clube', doacao: 'Apoie com uma doação' }[path];
    await page.getByRole('heading', { name: title, level: 3, exact: true }).waitFor();
    assert.equal(new URL(page.url()).hash, '#/faca-parte/' + path);
    assert.doesNotMatch(await page.locator('main').innerText(), /em construção/);
    if (path === 'empresas') {
      assert.equal(await page.locator('form').count(), 0);
      assert.match(await page.locator('main').innerText(), /financeiro.*materiais.*serviços.*estrutura/is);
    }
    if (path === 'voluntariado') {
      assert.equal(await page.locator('form').count(), 0);
    }
    if (path === 'clube') {
      assert.match(await page.locator('main').innerText(), /piloto.*mensal/is);
      assert.match(await page.locator('main').innerText(), /OSC como um todo/);
      assert.match(await page.locator('main').innerText(), /valor fixo.*confirmar/is);
      await page.getByRole('link', { name: 'Demonstrar interesse no clube' }).click();
      assert.equal(await page.getByLabel('Assunto', { exact: true }).inputValue(), 'clube');
    }
    if (path === 'doacao') {
      assert.match(await page.locator('main').innerText(), /valor livre/);
      assert.match(await page.locator('main').innerText(), /recebimento ainda/);
      assert.equal(await page.locator('main button, main img').count(), 0);
      await page.getByRole('link', { name: 'Conversar sobre doação' }).click();
      assert.equal(await page.getByLabel('Assunto', { exact: true }).inputValue(), 'doacao');
    }
    await page.goto(base + '/#/faca-parte');
  }
  await page.close();
});

test('convites da Home e Centro Dia preservam intenção; assunto geral é editável', async () => {
  const page = await browser.newPage();
  page.setDefaultTimeout(3000);
  for (const [label, field] of [['Seja uma empresa parceira', 'Empresa'], ['Seja voluntário', 'Interesses']]) {
    await page.goto(base);
    await page.getByRole('link', { name: label, exact: true }).click();
    await page.getByRole('link', { name: field === 'Empresa' ? 'Conversar sobre parceria' : 'Conversar sobre voluntariado', exact: true }).click();
    await page.getByRole('heading', { name: 'Contato', level: 1, exact: true }).waitFor();
    await page.getByLabel(field, { exact: true }).waitFor();
  }
  await page.goto(base + '/#/projetos/centro-dia');
  await page.getByRole('link', { name: 'Conversar sobre o futuro Centro Dia' }).click();
  assert.equal(await page.getByLabel('Assunto', { exact: true }).inputValue(), 'centro-dia');
  assert.match(await page.locator('main').innerText(), /não.*matrícula.*reserva/is);
  const email = page.getByRole('link', { name: 'diretoria.eumeimporto@gmail.com', exact: true });
  const phone = page.getByRole('link', { name: '(19) 98719-7652', exact: true });
  assert.equal(await email.getAttribute('href'), 'mailto:diretoria.eumeimporto@gmail.com');
  assert.equal(await phone.getAttribute('href'), 'tel:+5519987197652');
  assert.doesNotMatch(await page.locator('main').innerText(), /Ainda não fornecido|Enquanto os canais não são informados/);
  const subject = page.getByLabel('Assunto', { exact: true });
  for (const value of ['empresas', 'voluntariado', 'clube', 'doacao', 'centro-dia']) await subject.selectOption(value);
  await subject.selectOption('empresas');
  assert.equal(await subject.inputValue(), 'empresas');
  await page.goto(base + '/#/contato?assunto=inexistente');
  assert.equal(await subject.inputValue(), '');
  await page.close();
});

test('formulários reais: erro acessível, correção, conclusão, descarte, rede e armazenamento', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(3000);
  const errors = [], requests = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const path of ['/contato?assunto=empresas', '/contato?assunto=voluntariado', '/contato']) {
    await page.goto(base + '/#' + path);
    await page.locator('form').waitFor();
    await page.locator('form').evaluate(() => document.fonts.ready);
    const listen = request => requests.push({ url: request.url(), method: request.method(), body: request.postData() });
    page.on('request', listen);
    assert.match(await page.locator('#demo-notice').innerText(), /demonstração.*não.*envi/is);
    const submit = page.getByRole('button', { name: 'Concluir demonstração' });
    await submit.focus();
    await page.keyboard.press('Enter');
    const name = page.getByLabel('Nome', { exact: true });
    assert.equal(await name.getAttribute('aria-invalid'), 'true');
    assert.equal(await name.evaluate(e => e === document.activeElement), true);
    const description = await name.getAttribute('aria-describedby');
    assert.match(await page.locator('#' + description).innerText(), /Preencha/);
    await name.fill('   ');
    await submit.click();
    assert.equal(await name.getAttribute('aria-invalid'), 'true');
    await name.fill('Pessoa Sintética QA');
    const email = page.getByLabel('E-mail para retorno', { exact: true });
    await email.fill('email-invalido');
    await submit.click();
    assert.equal(await email.getAttribute('aria-invalid'), 'true');
    assert.match(await page.locator('#' + await email.getAttribute('aria-describedby')).innerText(), /e-mail válido/);
    await email.fill('qa@example.test');
    if (path.endsWith('empresas')) {
      await page.getByLabel('Empresa', { exact: true }).fill('Empresa de Teste');
      await page.getByLabel('Modalidade de apoio', { exact: true }).selectOption('servicos');
    } else if (path.endsWith('voluntariado')) {
      await page.getByLabel('Interesses', { exact: true }).fill('Ações com crianças');
      await page.getByLabel('Disponibilidade', { exact: true }).fill('Sábados a combinar');
    } else {
      await page.getByLabel('Assunto', { exact: true }).selectOption('centro-dia');
      await page.getByLabel('Mensagem', { exact: true }).fill('Gostaria de conhecer a proposta futura.');
    }
    await submit.click();
    assert.match(await page.getByRole('status').innerText(), /Demonstração concluída\. Nenhum dado foi enviado\./);
    assert.equal(await page.locator('[aria-invalid="true"]').count(), 0);
    assert.equal(await page.getByRole('status').evaluate(e => e === document.activeElement), true);
    assert.deepEqual(requests, []);
    assert.deepEqual(await context.cookies(), []);
    assert.deepEqual(await page.evaluate(async () => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage), databases: await indexedDB.databases() })), { local: [], session: [], databases: [] });
    await name.fill('Outro rascunho');
    assert.equal(await page.getByRole('status').innerText(), '');
    await page.getByRole('button', { name: 'Limpar rascunho' }).click();
    assert.equal(await name.inputValue(), '');
    await name.fill('Não recuperar');
    page.off('request', listen);
    await page.reload();
    assert.equal(await name.inputValue(), '');
    assert.equal(await email.inputValue(), '');
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test('participação e erro em desktop/celular: campos, foco e ações legíveis', async () => {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 1000 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(3000);
    for (const slug of ['faca-parte', 'faca-parte/empresas', 'faca-parte/voluntariado', 'faca-parte/clube', 'faca-parte/doacao', 'contato?assunto=centro-dia']) {
      await page.goto(base + '/#/' + slug);
      await page.locator('main h1').waitFor();
      assert.doesNotMatch(await page.locator('main').innerText(), /Página não encontrada|em construção/);
      if (await page.locator('form').count()) await page.getByRole('button', { name: 'Concluir demonstração' }).click();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.deepEqual(await page.locator('main input, main select, main textarea, main button, main h1, main .field-error').evaluateAll(elements => elements.filter(e => {
        const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 1;
      }).map(e => e.id || e.textContent)), []);
      if (await page.locator('form').count()) {
        await page.keyboard.press('Tab');
        assert.equal(await page.getByLabel('E-mail para retorno', { exact: true }).evaluate(e => e === document.activeElement), true);
        assert.equal(await page.getByLabel('E-mail para retorno', { exact: true }).evaluate(e => getComputedStyle(e).outlineStyle), 'solid');
      }
      await page.screenshot({ path: `${evidence}/${slug.replaceAll('/', '-').replace('?', '-')}-${width}.png`, fullPage: true, animations: 'disabled' });
    }
    await page.close();
  }
  const hashes = {};
  for (const file of ['index.html', 'src/app.js', 'src/content.js', 'src/styles.css', 'tests/participation.test.mjs']) hashes[file] = createHash('sha256').update(await readFile(file)).digest('hex');
  await writeFile(`${evidence}/verification.json`, JSON.stringify({ timestamp: new Date().toISOString(), node: process.version, browser: await browser.version(), viewports: ['1440x1000', '390x844'], theme: 'light', state: 'páginas de participação e formulários vazios com erros visíveis; teclado no e-mail; fontes prontas; movimento reduzido', hashes }, null, 2));
});
