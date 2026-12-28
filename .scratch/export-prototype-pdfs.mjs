import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { createPreviewServer } from '../scripts/serve.mjs';
const { chromium } = createRequire(resolve(dirname(process.execPath),'../package.json'))('playwright');
const output = resolve('output/pdf');
await mkdir(output, {recursive:true});
const server=createPreviewServer();
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
const results=[];
try {
  browser=await chromium.launch({channel:'msedge',headless:true});
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const failures=[];
  page.on('pageerror',e=>failures.push(e.message));
  for(const [variant,name] of [['A','Presenca'],['B','Encontro'],['C','Vinculos']]) {
    await page.goto(`http://127.0.0.1:${server.address().port}/?variant=${variant}`);
    await page.locator('.hero').waitFor();
    await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
    await page.addStyleTag({content:'.prototype-switcher,.skip{display:none!important}.site-header{position:relative!important;top:auto!important}footer{padding-bottom:55px!important}*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}@page{margin:0}'});
    await page.emulateMedia({media:'screen'});
    await page.evaluate(()=>scrollTo(0,0));
    const height=await page.evaluate(()=>document.documentElement.scrollHeight);
    const path=resolve(output,`EU-Me-Importo-Versao-${variant}-${name}.pdf`);
    await page.pdf({path,width:'1440px',height:`${height}px`,printBackground:true,displayHeaderFooter:false,margin:{top:0,bottom:0,left:0,right:0},scale:1});
    results.push({variant,path,width:1440,height});
  }
  if(failures.length)throw Error(JSON.stringify(failures));
  await writeFile(resolve(output,'exportacao.json'),JSON.stringify({date:new Date().toISOString(),format:'continuous desktop page, selectable text',results,failures},null,2));
  console.log(JSON.stringify(results));
}finally{await browser?.close();await new Promise(r=>server.close(r));}
