const { chromium } = require('playwright');
const B='http://localhost:4173/'; const STU='?order&items=podium.400.400.1000.18.raw.oil*2~riser.300.300.200.18.birch.oil*3&buyer=private'; const LINK='?order&items=podium.500.500.900.18.birch.oil*2&buyer=private';
const out=[]; const log=(...a)=>out.push(a.join(' '));
const has=async(p,s)=>!!(await p.$(s)); const f=(post,k)=>new URLSearchParams(post).get(k);
async function run(browser,w,lang){ const ctx=await browser.newContext({viewport:{width:w,height:850}}); const p=await ctx.newPage(); const posts=[],errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
 const fill=async()=>{ await p.fill('input[name="name"]','T S'); await p.fill('input[name="email"]','s@example.com'); const a=await p.$('#consumer-ack'); if(a&&!(await a.isChecked())) await a.check(); await p.click('#handover-collect'); };
 const send=async()=>{ await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); return posts.at(-1) };
 const toAsk=async()=>{ await p.goto(B+STU+'&lang='+lang); await p.waitForSelector('form'); await fill(); const ref=f(await send(),'orderRef'); await p.click('#done-change-btn'); await p.waitForSelector('form'); await p.goto(B+LINK+'&lang='+lang); await p.waitForSelector('#replaces-ask'); return ref };
 const T=`[${w} ${lang}]`;
 // A reload
 let ref=await toAsk(); log(T,'ask shown; belongs-with present:',await has(p,'#belongs-with')); await p.reload(); await p.waitForSelector('form'); log(T,'A after reload: ask',await has(p,'#replaces-ask'),'top',await has(p,'#replaces-top'));
 // V2 send unanswered
 await fill(); let post=await send(); log(T,'V2 unanswered send: replaces=',f(post,'replaces'),'belongsWith=',f(post,'belongsWith'),'| ask key after:',await p.evaluate(()=>sessionStorage.getItem('sockel-replace-ask-v1')));
 // B other page
 ref=await toAsk(); await p.goto(B+'?p=cube&lang='+lang); await p.waitForTimeout(500); await p.locator('button',{hasText: lang==='en'?/Add to order/:/Lägg (till )?i beställning/}).first().click(); await p.waitForTimeout(200); await p.goto(B+'?order&lang='+lang); await p.waitForSelector('form'); log(T,'B after cube: ask',await has(p,'#replaces-ask'),'top',await has(p,'#replaces-top'));
 // K empty
 for(let i=0;i<4;i++){ const b=p.locator('button',{hasText: lang==='en'?/^Remove/:/^Ta bort/}).first(); if(await b.count()){ await b.click(); await p.waitForTimeout(150);} }
 log(T,'K emptied: empty-replaces',await has(p,'#empty-replaces'),'storage',await p.evaluate(()=>[sessionStorage.getItem('sockel-replaces-v1'),sessionStorage.getItem('sockel-replace-ask-v1')].join('|')), 'ref',ref);
 await p.click('#empty-keep'); await p.waitForTimeout(100);
 // yes path after reload
 ref=await toAsk(); await p.reload(); await p.waitForSelector('#replaces-ask'); await p.click('#replaces-ask-yes'); await p.waitForTimeout(100); await p.reload(); await p.waitForSelector('form'); log(T,'yes then reload: top',await has(p,'#replaces-top'),'ask',await has(p,'#replaces-ask')); await fill(); post=await send(); log(T,'yes send replaces=',f(post,'replaces'));
 // V3
 await p.goto(B+STU+'&lang='+lang); await p.waitForSelector('form'); for(const d of await p.$$('details')) await d.evaluate(e=>e.open=true);
 await p.locator('label.check').filter({hasText: lang==='en'?'finish sample':'ytprov'}).first().locator('input').check(); await p.uncheck('#sample-finish-raw'); await p.reload(); await p.waitForSelector('form'); for(const d of await p.$$('details')) await d.evaluate(e=>e.open=true);
 log(T,'V3 after reload raw checked:',await p.isChecked('#sample-finish-raw')); await fill(); post=await send(); const s1=f(post,'sample'); await p.click('#done-change-btn'); await p.waitForSelector('form'); await fill(); post=await send(); log(T,'V3 first:',s1,'| after change:',f(post,'sample'),'| replaces',f(post,'replaces').slice(0,30));
 log(T,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),'errors',errs.length); await ctx.close(); }
(async()=>{ const b=await chromium.launch(); await run(b,1280,'en'); await run(b,390,'sv'); await b.close(); console.log(out.join('\n')) })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e.message.slice(0,500)); process.exit(1)});
