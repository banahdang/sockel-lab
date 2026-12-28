const { chromium } = require('playwright');
const B='http://localhost:4173/';
const STU='?order&items=podium.400.400.1000.18.raw.oil*2~riser.300.300.200.18.birch.oil*3&buyer=private';
const out=[]; const log=(...a)=>out.push(a.join(' '));
async function mk(browser,w,lang){ const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:900}}); const page=await ctx.newPage(); const posts=[]; const errs=[];
  page.on('pageerror',e=>errs.push(String(e))); page.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await page.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  return {ctx,page,posts,errs,lang,w}; }
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=async(p)=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
async function fill(p){ await p.fill('input[name="name"]','Test Student'); await p.fill('input[name="email"]','student@example.com');
  const ack=await p.$('#consumer-ack'); if(ack && !(await ack.isChecked())) await ack.check();
  const col=await p.$('#handover-collect'); if(col) await col.click(); }
async function send(p){ await p.click('form button.primary'); await p.waitForSelector('#done-change-btn',{timeout:8000}); }
const field=(post,k)=>new URLSearchParams(post).get(k);
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv']]){
  const s=await mk(browser,w,lang); const p=s.page; const tag=`[${w} ${lang}]`;
  await p.goto(B+'?lang='+lang); log(tag,'landing overflow',await over(p));
  await p.goto(B+STU+'&lang='+lang); await p.waitForSelector('form');
  log(tag,'order overflow',await over(p));
  // D3
  for(const v of ['1 200 mm',' 1200 mm','800 millimeter','80 cm']){ await p.fill('#narrowest-mm',v); log(tag,'narrowest',JSON.stringify(v),'->',JSON.stringify(await p.inputValue('#narrowest-mm')),'| verdict:',(await txt(p,'#narrowest-verdict')).slice(0,60),'| range:',(await txt(p,'#narrowest-range')).slice(0,50)); }
  await p.fill('#narrowest-mm','');
  // sample finishes
  const det=await p.$$('details'); for(const d of det){ await d.evaluate(e=>e.open=true) }
  const sm=p.locator('label.check',{has:p.locator('input[type=checkbox]')}).filter({hasText: lang==='en'?'finish sample':'ytprov'}).first();
  await sm.locator('input').check();
  log(tag,'sample-finishes',await box(p,'#sample-finishes'),'|',await txt(p,'#sample-finishes'));
  await p.screenshot({path:`${process.argv[2]}/sample-${w}-${lang}.png`});
  await p.uncheck('#sample-finish-raw');
  await fill(p); await send(p);
  log(tag,'POST sample =',field(s.posts.at(-1),'sample'),'| replaces =',field(s.posts.at(-1),'replaces'));
  log(tag,'done-sample:',await txt(p,'#done-sample'));
  const ref=field(s.posts.at(-1),'orderRef');
  // D1: change -> remove all
  await p.click('#done-change-btn'); await p.waitForSelector('form');
  log(tag,'replaces-top',await box(p,'#replaces-top'));
  for(let i=0;i<3;i++){ const b=p.locator('button',{hasText: lang==='en'?/^Remove/:/^Ta bort/}).first(); if(await b.count()) { await b.click(); await p.waitForTimeout(150);} }
  log(tag,'empty-replaces',await box(p,'#empty-replaces'),'|',await txt(p,'#empty-replaces'));
  log(tag,'storage replaces',await p.evaluate(()=>sessionStorage.getItem('sockel-replaces-v1')), 'expect',ref);
  log(tag,'empty overflow',await over(p));
  await p.screenshot({path:`${process.argv[2]}/empty-${w}-${lang}.png`});
  // add other piece via link-free: store an order then reload
  await p.goto(B+'?p=cube&lang='+lang); await p.waitForTimeout(600);
  const add=p.locator('button',{hasText: lang==='en'?/Add to order/:/Lägg (till )?i beställning/}).first(); await add.click(); await p.waitForTimeout(200);
  await p.goto(B+'?order&lang='+lang); await p.waitForSelector('form');
  log(tag,'after adding cube: replaces-top',(await txt(p,'#replaces-top')).slice(0,70));
  // empty again and withdraw
  for(let i=0;i<2;i++){ const b=p.locator('button',{hasText: lang==='en'?/^Remove/:/^Ta bort/}).first(); if(await b.count()) { await b.click(); await p.waitForTimeout(150);} }
  if(w===1280){ await p.click('#empty-withdraw'); await p.waitForSelector('#empty-withdrawn'); log(tag,'withdrawn:',await txt(p,'#empty-withdrawn'),'| focus',await p.evaluate(()=>document.activeElement.id)); log(tag,'POST replaces=',field(s.posts.at(-1),'replaces'),'| items=',field(s.posts.at(-1),'items')); log(tag,'storage after',await p.evaluate(()=>sessionStorage.getItem('sockel-replaces-v1')),'| empty-replaces',await box(p,'#empty-replaces')); }
  else { await p.focus('#empty-keep'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); log(tag,'kept:',await txt(p,'#empty-kept'),'| focus',await p.evaluate(()=>document.activeElement.id),'| storage',await p.evaluate(()=>sessionStorage.getItem('sockel-replaces-v1'))); }
  // D2: new send, change, then open a link
  await p.goto(B+STU+'&lang='+lang); await p.waitForSelector('form'); await fill(p); await send(p); const ref2=field(s.posts.at(-1),'orderRef');
  await p.click('#done-change-btn'); await p.waitForSelector('form');
  await p.goto(B+'?order&items=podium.500.500.900.18.birch.oil*2&buyer=private&lang='+lang); await p.waitForSelector('form');
  log(tag,'replaces-ask',await box(p,'#replaces-ask'),'|',await txt(p,'#replaces-ask'),'| replaces-top',await box(p,'#replaces-top'),'| overflow',await over(p));
  await p.screenshot({path:`${process.argv[2]}/ask-${w}-${lang}.png`});
  if(w===1280){ await p.click('#replaces-ask-no'); await p.waitForTimeout(150); log(tag,'no -> kept:',await txt(p,'#replaces-kept'),'| focus',await p.evaluate(()=>document.activeElement.id),'| storage',await p.evaluate(()=>sessionStorage.getItem('sockel-replaces-v1'))); await fill(p); await send(p); log(tag,'POST replaces=',field(s.posts.at(-1),'replaces'),'belongsWith=',field(s.posts.at(-1),'belongsWith')); }
  else { await p.click('#replaces-ask-yes'); await p.waitForTimeout(150); log(tag,'yes -> top:',await txt(p,'#replaces-top'),'| focus',await p.evaluate(()=>document.activeElement.id)); await fill(p); await send(p); log(tag,'POST replaces=',field(s.posts.at(-1),'replaces'),'(ref2',ref2+')'); }
  log(tag,'errors',s.errs.length,s.errs.slice(0,3).join(' / '));
  await s.ctx.close(); }
 // 320 overflow
 const s=await mk(browser,320,'en'); await s.page.goto(B+STU+'&lang=en'); await s.page.waitForSelector('form'); log('[320] order overflow',await over(s.page)); 
 await browser.close(); console.log(out.join('\n')); })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e.message.slice(0,600)); process.exit(1)});
