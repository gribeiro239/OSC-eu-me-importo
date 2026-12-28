// Focused verification for the disposable B study, not production test code.
import {createRequire} from 'node:module';
import {dirname,resolve} from 'node:path';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {createPreviewServer} from '../scripts/serve.mjs';
const {chromium}=createRequire(resolve(dirname(process.execPath),'../package.json'))('playwright');
 const dir='evidence/prototypes/project-background-01';await mkdir(dir,{recursive:true});
const server=createPreviewServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({channel:'msedge',headless:true});
const origin=`http://127.0.0.1:${server.address().port}`;
const settle=page=>page.evaluate(async()=>{await Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{})));});
const errors=[],results=[];
try{
 const page=await browser.newPage({viewport:{width:1915,height:831}});
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
 await page.goto(`${origin}/?variant=B`);await page.locator('.project-list').waitFor();
 await page.evaluate(async()=>{const i=new Image();i.src='/src/prototype-actions.png';await i.decode();await document.fonts.ready;});
 const items=page.locator('.project-item');
 for(let i=0;i<4;i++){
   await page.mouse.move(0,0);await settle(page);
   assert.ok(await items.nth(i).locator('.project-reveal').evaluate(e=>e.getBoundingClientRect().height)>=260);
   const before=await items.nth(i).locator('summary').evaluate(e=>e.getBoundingClientRect().height);
   await items.nth(i).locator('summary').hover();await settle(page);
   const height=await items.nth(i).locator('.project-reveal').evaluate(e=>e.getBoundingClientRect().height);
   assert.ok(height>=260);
   assert.equal(await items.nth(i).locator('summary').evaluate(e=>e.getBoundingClientRect().height),before);
   assert.equal(await items.nth(i).locator('.project-label').evaluate(e=>getComputedStyle(e).transform),'matrix(1, 0, 0, 1, 0, -10)');
   results.push({item:i,backgroundHeight:height,textRaised:true,layoutStable:true});
   await page.locator('#projetos').screenshot({path:`${dir}/desktop-action-${i}.png`});
 }
 await page.mouse.move(0,0);await settle(page);
 await items.first().locator('summary').focus();await settle(page);
 assert.ok(await items.first().locator('.project-reveal').evaluate(e=>e.getBoundingClientRect().height)>0);
 await page.keyboard.press('Enter');assert.equal(await items.first().getAttribute('open'),'');
 await page.locator('#projetos').screenshot({path:`${dir}/keyboard-open.png`});
 for(const width of [320,390,768,1440,1915]){
   await page.setViewportSize({width,height:831});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await items.first().locator('.project-reveal').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 await mobile.goto(`${origin}/?variant=B`);await mobile.locator('.project-item summary').first().tap();
 assert.equal(await mobile.locator('.project-item').first().getAttribute('open'),'');
 assert.ok(await mobile.locator('.project-reveal').first().evaluate(e=>e.getBoundingClientRect().height)>200);
 await mobile.locator('.project-item summary').first().scrollIntoViewIfNeeded();
 await mobile.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await mobile.screenshot({path:`${dir}/touch-390.png`});
 for(const v of ['A','C']){await page.goto(`${origin}/?variant=${v}`);assert.equal(await page.locator('.project-reveal').count(),0);}
 assert.deepEqual(errors,[]);
 const hashes={};for(const f of ['src/prototype.js','src/prototype.css','src/prototype-actions.png'])hashes[f]=createHash('sha256').update(await readFile(f)).digest('hex');
 await writeFile(`${dir}/verification.json`,JSON.stringify({result:'PASS',results,widths:[320,390,768,1440,1915],checks:['four hover reveals','keyboard focus','Enter disclosure','touch disclosure','reduced motion','A/C unchanged'],errors,hashes},null,2));
 console.log(JSON.stringify({result:'PASS',directory:dir,results}));
}finally{await browser.close();await new Promise(r=>server.close(r));}
