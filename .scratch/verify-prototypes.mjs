// Disposable visual verification; not part of the production test suite.
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const { chromium } = createRequire(resolve(dirname(process.execPath),'../package.json'))('playwright');
const browser = await chromium.launch({channel:'msedge', headless:true});
const directory='evidence/prototypes/round-02';
await mkdir(directory,{recursive:true});
const errors=[],failures=[],results=[];
const origin=process.env.PROTOTYPE_ORIGIN || 'http://127.0.0.1:4175';
const page=await browser.newPage({reducedMotion:'reduce'});
page.on('pageerror', e=>errors.push(e.message));
page.on('response',r=>{if(r.status()>=400)failures.push({status:r.status(),url:r.url()});});
try {
  for(const variant of ['A','B','C']) {
    for(const width of [320,390,768,1000,1440]) {
      await page.setViewportSize({width,height:width<1000?844:1000});
      await page.goto(`${origin}/?variant=${variant}`);
      await page.locator('.hero').waitFor();
      await page.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].map(i=>i.decode()));});
      const geometry=await page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>!i.naturalWidth).length}));
      assert.ok(geometry.document<=width,JSON.stringify({variant,width,geometry}));
      assert.equal(geometry.broken,0);
      assert.equal(await page.locator('h1').count(),1);
      if([390,1440].includes(width)) {
        await page.screenshot({path:`${directory}/${variant}-${width}.png`,fullPage:true});
        await page.screenshot({path:`${directory}/${variant}-${width}-hero.png`});
      }
      results.push({variant,width,geometry});
    }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(`${origin}/?variant=A`);
  await page.locator('[data-cycle="1"]').click();
  assert.match(page.url(),/variant=B/);
  await page.keyboard.press('ArrowRight');assert.match(page.url(),/variant=C/);
  await page.keyboard.press('ArrowRight');assert.match(page.url(),/variant=A/);
  await page.reload(); assert.equal(await page.locator('html').getAttribute('data-variant'),'A');
  await page.locator('.hero').waitFor();
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await page.locator('.menu-toggle').click();
  assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'true');
  await page.screenshot({path:`${directory}/menu-390.png`});
  await page.locator('#navigation a[href="#/projetos"]').click();
  assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
  assert.ok(await page.locator('#projetos').evaluate(e=>e.getBoundingClientRect().top>=75));
  await page.locator('[data-video]').first().click();
  assert.equal(await page.locator('dialog').evaluate(e=>e.open),true);
  await page.screenshot({path:`${directory}/video-390.png`});
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').evaluate(e=>e.open),false);
  for(const variant of ['A','B','C']) {
    await page.goto(`${origin}/?variant=${variant}#/contato?assunto=empresas`);
    await page.locator('input[name=nome]').fill('Pessoa Exemplo');
    await page.locator('input[name=email]').fill('exemplo@example.com');
    await page.locator('textarea').fill('Mensagem fictícia para demonstrar o contato.');
    await page.locator('button[type=submit]').click();
    assert.match(await page.locator('[role=status]').innerText(),/Nenhum dado foi enviado/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
    await page.locator('input[name=nome]').focus();
    await page.keyboard.press('ArrowRight'); assert.match(page.url(),new RegExp(`variant=${variant}`));
    if(variant==='A') {
      await page.locator('input[name=nome]').blur();
      await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:`${directory}/contact-390.png`,fullPage:true});
    }
  }
  assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
  const sources={};
  for(const path of ['src/prototype.js','src/prototype.css','src/prototype-care.png','scripts/serve.mjs']) sources[path]=createHash('sha256').update(await readFile(path)).digest('hex');
  await writeFile(`${directory}/verification.json`,JSON.stringify({result:'PASS',date:new Date().toISOString(),browser:await browser.version(),theme:'incumbent light palette',dataset:'existing nonprofit content, AI illustrative image',results,interactions:['switcher click','arrow keyboard','wrap around','reload','mobile menu','anchor offset','video dialog and Escape','demonstration contact, no submission','input arrows preserved'],errors,failures,sources},null,2));
  console.log(JSON.stringify({result:'PASS',viewports:results.length,errors,failures,directory}));
} finally {await browser.close();}
