// Session 53 walk 3: checks the new things, 1280 en + 390 sv + 320 en
const { chromium } = require('playwright');
const B='http://localhost:4173/'; const OUT=process.argv[2];
const TECH='?order&items=podium.400.400.1000.18.birch.oil*6~bench.1200.400.450.18.birch.oil*2~platform.1200.800.150.18.birch.oil*1';
const out=[]; const log=(...a)=>out.push(a.join(' '));
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
const f=(post,k)=>new URLSearchParams(post).get(k);
async function mk(browser,w){ const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:900}}); const p=await ctx.newPage(); const posts=[]; const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  return {ctx,p,posts,errs}; }
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv']]){ const s=await mk(browser,w); const p=s.p; const tag=`[${w} ${lang}]`;
  await p.goto(B+TECH+'&lang='+lang); await p.waitForSelector('form');
  await p.fill('input[name="organisation"]:visible','Staden konsthall');
  // 1 invoice auto
  await p.fill('#org-number','212000-1124'); await p.waitForTimeout(150);
  log(tag,'auto:',await txt(p,'#public-body-auto'),'|',await box(p,'#public-body-auto'),'| peppol pressed',await p.getAttribute('#invoice-peppol','aria-pressed'),'| old hint',await box(p,'#public-body-hint'));
  const ib=await (await p.$('#org-number')).boundingBox(); const hb=await (await p.$('#public-body-auto')).boundingBox(); log(tag,'gap input-bottom -> hint-top',Math.round(hb.y-(ib.y+ib.height)));
  await p.locator('#org-number').scrollIntoViewIfNeeded(); await p.screenshot({path:`${OUT}/auto-${w}-${lang}.png`});
  await p.click('#public-body-undo'); await p.waitForTimeout(100);
  log(tag,'undo -> email pressed',await p.getAttribute('#invoice-email','aria-pressed'),'focus',await p.evaluate(()=>document.activeElement.id),'| hint now',(await txt(p,'#public-body-hint')).slice(0,60));
  await p.fill('#org-number','212000-1132'); await p.waitForTimeout(100); log(tag,'after undo, typing another public number: peppol pressed',await p.getAttribute('#invoice-peppol','aria-pressed'));
  await p.reload(); await p.waitForSelector('form'); log(tag,'reload: email pressed',await p.getAttribute('#invoice-email','aria-pressed'));
  await p.click('#public-body-peppol'); await p.waitForTimeout(100); log(tag,'switch link -> peppol',await p.getAttribute('#invoice-peppol','aria-pressed'),'auto note',await box(p,'#public-body-auto'));
  // non-public number then public from fresh tab state is covered below (320)
  await p.fill('input[name="reference"]:visible','PO 4471'); await p.fill('input[name="name"]:visible','Test Tekniker'); await p.fill('input[name="email"]:visible','tekniker@example.com');
  await p.fill('textarea[name="deliveryAddress"]','Storgatan 1, 211 34 Malmö');
  log(tag,'access-weight:',await txt(p,'#access-weight'),'|',await box(p,'#access-weight'));
  // 2 dates
  await p.fill('input[name="deadline"]:visible','2027-04-17'); await p.waitForTimeout(200);
  log(tag,'receive-quick:',await txt(p,'#receive-quick'),'|',await box(p,'#receive-quick'),'| btn',await box(p,'#receive-quick-7'));
  await p.locator('#receive-quick').scrollIntoViewIfNeeded(); await p.screenshot({path:`${OUT}/quick-${w}-${lang}.png`});
  // 3 bench use
  log(tag,'bench-use:',await txt(p,'#bench-use-title'),'|',await box(p,'#bench-use-choices'),'| note:',await txt(p,'#bench-use-note'));
  if(w===1280){ // send without receive day and without bench answer
    await p.click('form button.primary'); await p.waitForSelector('#done-change-btn');
    log(tag,'POST benchUse=',f(s.posts.at(-1),'benchUse'),'| invoiceMethod=',f(s.posts.at(-1),'invoiceMethod'),'| reasons=',f(s.posts.at(-1),'manualReasons'));
    log(tag,'eyebrow:',await txt(p,'.eyebrow'),'| done-opening-only:',await txt(p,'#done-opening-only'),'|',await box(p,'#done-opening-only'));
    await p.screenshot({path:`${OUT}/sent2-${w}-${lang}.png`});
    await p.click('#done-change-btn'); await p.waitForSelector('form'); }
  await p.click('#receive-quick-7'); await p.waitForTimeout(200);
  log(tag,'after quick-7: receive-by =',await p.inputValue('#receive-by'),'focus',await p.evaluate(()=>document.activeElement.id),'| quick gone',await box(p,'#receive-quick'),'| verdict:',(await txt(p,'#strip-verdict')).slice(0,140),'| approve-by:',(await txt(p,'#approve-by')).slice(0,120));
  await p.click('#bench-use-seat'); await p.waitForTimeout(100); log(tag,'seat note:',await txt(p,'#bench-use-note'));
  await p.locator('#bench-use-title').scrollIntoViewIfNeeded(); await p.screenshot({path:`${OUT}/bench-${w}-${lang}.png`});
  await p.fill('#narrowest-mm','1 200 millimetrar'); log(tag,'narrowest kept',JSON.stringify(await p.inputValue('#narrowest-mm')),'| verdict',(await txt(p,'#narrowest-verdict')).slice(0,50));
  await p.reload(); await p.waitForSelector('form'); log(tag,'reload: seat pressed',await p.getAttribute('#bench-use-seat','aria-pressed'),'receive-by',await p.inputValue('#receive-by'));
  await p.fill('input[name="name"]:visible','Test Tekniker'); await p.fill('input[name="email"]:visible','tekniker@example.com'); await p.fill('textarea[name="deliveryAddress"]','Storgatan 1, 211 34 Malmö');
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn');
  const post=s.posts.at(-1);
  log(tag,'POST benchUse=',f(post,'benchUse'),'| invoiceMethod=',f(post,'invoiceMethod'),'| invoiceTo=',f(post,'invoiceTo'),'| reasons=',f(post,'manualReasons'),'| receiveBy=',f(post,'receiveBy'),'| replaces=',(f(post,'replaces')||'').slice(0,40),'| record has benchUse',/"benchUse":"seat"/.test(f(post,'orderRecord')),'| jobSheet has BENCH USE',/BENCH USE/.test(f(post,'jobSheet')));
  log(tag,'sent: done-bench-use:',await txt(p,'#done-bench-use'),'| opening-only',await box(p,'#done-opening-only'),'| answers:',(await p.evaluate(()=>[...document.querySelectorAll('li')].map(l=>l.innerText).filter(t=>/sit|sitta/.test(t)).join(' / '))));
  log(tag,'sent overflow',await over(p));
  // change again: bench answer and narrowest come back
  await p.click('#done-change-btn'); await p.waitForSelector('form'); log(tag,'reopened: seat',await p.getAttribute('#bench-use-seat','aria-pressed'),'narrowest',JSON.stringify(await p.inputValue('#narrowest-mm')),'peppol',await p.getAttribute('#invoice-peppol','aria-pressed'));
  // D7: uncompared width comes back
  await p.fill('#narrowest-mm','80 cm'); await p.fill('input[name="name"]:visible','T'); await p.fill('input[name="email"]:visible','t@example.com'); await p.fill('textarea[name="deliveryAddress"]','Storgatan 1, 211 34 Malmö');
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); log(tag,'D7 POST narrowestRaw=',f(s.posts.at(-1),'narrowestRaw'));
  await p.click('#done-change-btn'); await p.waitForSelector('form'); log(tag,'D7 reopened narrowest',JSON.stringify(await p.inputValue('#narrowest-mm')));
  // V5 + D9: remove all -> withdraw -> reload
  for(let i=0;i<4;i++){ const b=p.locator('button',{hasText: lang==='en'?/^Remove/:/^Ta bort/}).first(); if(await b.count()){ await b.click(); await p.waitForTimeout(150);} }
  await p.click('#empty-withdraw'); await p.waitForSelector('#empty-withdrawn'); const wp=s.posts.at(-1);
  log(tag,'withdraw POST orderRecord=',f(wp,'orderRecord'),'| replaces=',(f(wp,'replaces')||'').slice(0,50));
  await p.reload(); await p.waitForTimeout(500); log(tag,'V5 after reload:',await txt(p,'#empty-withdrawn'));
  await p.goto(B+'?p=cube&lang='+lang); await p.waitForTimeout(700); await p.locator('button',{hasText: lang==='en'?/Add to order/:/Lägg (till )?i beställning/}).first().click(); await p.waitForTimeout(200);
  await p.goto(B+'?order&lang='+lang); await p.waitForSelector('form'); log(tag,'cube order: bench-use',await box(p,'#bench-use-title'),'| withdrawn key',await p.evaluate(()=>sessionStorage.getItem('sockel-empty-withdrawn-v1')),'| overflow',await over(p));
  log(tag,'errors',s.errs.length,s.errs.slice(0,3).join(' / ')); await s.ctx.close(); }
 // 320 and fresh state: number typed before anything else; private buyer sees no bench invoice stuff
 { const s=await mk(browser,320); const p=s.p; await p.goto(B+TECH+'&lang=en'); await p.waitForSelector('form'); await p.fill('#org-number','556000-0000'); log('[320] company number: email',await p.getAttribute('#invoice-email','aria-pressed'));
   await p.fill('#org-number','212000-1124'); log('[320] public: peppol',await p.getAttribute('#invoice-peppol','aria-pressed')); await p.fill('#org-number','556000-0000'); log('[320] back to company: email',await p.getAttribute('#invoice-email','aria-pressed'),'auto note',await box(p,'#public-body-auto'));
   await p.fill('#org-number','212000-1124'); await p.fill('input[name="deadline"]:visible','2027-04-17'); await p.waitForTimeout(200); log('[320] overflow',await over(p),'quick',await box(p,'#receive-quick'),'bench',await box(p,'#bench-use-choices')); log('[320] errors',s.errs.length); await s.ctx.close(); }
 // internal: overview with a withdrawal note, record desk with replaces
 { const s=await mk(browser,1280); const p=s.p; await p.goto(B+'?order&internal&lang=en'); await p.waitForTimeout(600);
   log('[internal] overview-files',await box(p,'#overview-files'),'record-paste',await box(p,'#record-paste')); 
   await p.fill('#record-paste','{"sockelWithdrawal":"SK-20261229-AAAA","created":"x"}'); await p.waitForTimeout(150); log('[internal] desk paste of a note:',(await p.evaluate(()=>[...document.querySelectorAll('.record-desk .field-error')].map(e=>e.innerText).join(' / '))).slice(0,200));
   log('[internal] errors',s.errs.length,s.errs.slice(0,2).join(' / ')); await s.ctx.close(); }
 await browser.close(); console.log(out.join('\n')); })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e.message.slice(0,900)); process.exit(1)});
