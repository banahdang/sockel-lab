// Session 55 walk: a shop owner who needs display stands (eighth round). 1280 en, 390 sv, 320 en. POSTs are intercepted.
const { chromium } = require('playwright');
const B='http://localhost:4173/'; const OUT=process.argv[2];
const SHOP='?order&items=riser.300.300.100.18.birch.domino*6~cube.400.350.400.18.birch.domino*2~table.1200.700.900.18.oil.domino*1';
const ANS='?answer=SK-20261229-AB12-Q1&total=28450&until=2027-01-20&n=9&ho=d&fr=1200&rd=2027-02-12&pd=30';
const ANSC='?answer=SK-20261229-CD34-Q1&total=5250&until=2027-01-20&inc=1&n=1&ho=c&rd=2027-02-12';
const out=[]; const log=(...a)=>{out.push(a.join(" ")); console.error(a.join(" "))};
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
const f=(post,k)=>new URLSearchParams(post).get(k);
const iso=(d)=>d.toISOString().slice(0,10); const plus=(n)=>iso(new Date(Date.now()+n*864e5));
async function mk(browser,w){ const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:900}}); await ctx.grantPermissions(['clipboard-read','clipboard-write']); const p=await ctx.newPage(); const posts=[]; const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  return {ctx,p,posts,errs}; }
const who=async(p)=>{ await p.fill('input[name="organisation"]:visible','Butik Exempel AB'); await p.fill('input[name="name"]:visible','Butiks Ägare'); await p.fill('input[name="email"]:visible','butik@example.com'); await p.fill('textarea[name="deliveryAddress"]:visible','Storgatan 1, 211 34 Malmö'); };
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const s=await mk(browser,w); const p=s.p; const tag=`[${w} ${lang}]`; const L='&lang='+lang;
  await p.goto(B+'?lang='+lang); await p.waitForSelector('h1'); log(tag,'landing overflow',await over(p),'| h1',(await txt(p,'h1')).slice(0,60)); if(w!==320) await p.screenshot({path:`${OUT}/landing-${w}-${lang}.png`});
  await p.goto(B+'?p=riser&w=300&d=300&h=100&t=18&f=oil'+L); await p.waitForTimeout(1200); log(tag,'configurator overflow',await over(p)); if(w!==320) await p.screenshot({path:`${OUT}/config-${w}-${lang}.png`});
  await p.goto(B+SHOP+L); await p.waitForSelector('form'); await who(p); log(tag,'order overflow',await over(p));
  // D4: tight opening (no approve-by day), quote wanted after the opening
  await p.fill('input[name="deadline"]:visible',plus(21)); await p.waitForTimeout(200);
  await p.fill('#quote-by',plus(80)); await p.waitForTimeout(150); log(tag,'D4 quote-by after opening:',await txt(p,'#quote-by-after'),'|',await box(p,'#quote-by-after'),'| late',await box(p,'#quote-by-late'));
  await p.fill('#quote-by',plus(7)); await p.waitForTimeout(150); log(tag,'D4 quote-by before opening: after',await box(p,'#quote-by-after'));
  // D5: a year being typed says nothing
  for(const v of ['0002-01-15','0020-01-15','0202-01-15']){ await p.fill('#quote-by',v); await p.waitForTimeout(80); log(tag,'D5',v,'past',await box(p,'#quote-by-past')); }
  await p.fill('#quote-by','2026-12-01'); await p.waitForTimeout(80); log(tag,'D5 real past day: past',(await txt(p,'#quote-by-past')).slice(0,40));
  await p.fill('#quote-by','');
  // N1 + D1 guard: Peppol with an empty / wrong number
  await p.click('#invoice-peppol'); await p.waitForTimeout(100); await p.fill('#org-number',''); const n0=s.posts.length; await p.click('form button.primary'); await p.waitForTimeout(200);
  log(tag,'N1 empty under peppol: POSTs',s.posts.length-n0,'valueMissing',await p.evaluate(()=>document.getElementById('org-number').validity.valueMissing),'customError',await p.evaluate(()=>document.getElementById('org-number').validity.customError),'msg',JSON.stringify(await p.evaluate(()=>document.getElementById('org-number').validationMessage)));
  for(const bad of ['2120','   ']){ await p.fill('#org-number',bad); await p.click('form button.primary'); await p.waitForTimeout(200); log(tag,'D1 guard',JSON.stringify(bad),'POSTs',s.posts.length-n0,'msg',JSON.stringify((await p.evaluate(()=>document.getElementById('org-number').validationMessage)).slice(0,40))); }
  await p.fill('#org-number','556000-0000'); await p.click('#invoice-email'); await p.fill('input[name="deadline"]:visible','2027-04-10'); await p.waitForTimeout(150);
  if(w!==320) await p.screenshot({path:`${OUT}/order-${w}-${lang}.png`,fullPage:true});
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); log(tag,'sent: POSTs',s.posts.length-n0,'| overflow',await over(p),'| link-cut (9 pieces, 3 lines)',await box(p,'#done-link-cut'));
  if(w!==320) await p.screenshot({path:`${OUT}/sent-${w}-${lang}.png`,fullPage:true});
  // D2: a 45-line order
  const s3=await mk(browser,w); const q=s3.p; const big='?order&items='+Array.from({length:40},(_,i)=>`riser.${300+i*5}.300.100.18.birch.domino*1`).join('~');
  await q.goto(B+big+L); await q.waitForSelector('form'); await q.evaluate(()=>{ const k='showroom-order-v1'; const v=JSON.parse(localStorage.getItem(k)||'null'); return v? (Array.isArray(v)?v.length:Object.keys(v)) : 'none' }).then(r=>log(tag,'D2 storage',JSON.stringify(r)));
  await q.evaluate(()=>{ const k='showroom-order-v1'; const v=JSON.parse(localStorage.getItem(k)); const arr=Array.isArray(v)?v:v.items; for(let i=0;i<5;i++){ const c=JSON.parse(JSON.stringify(arr[i])); c.design.width=600+i*5; arr.push(c);} localStorage.setItem(k,JSON.stringify(v)); });
  await q.goto(B+'?order'+L); await q.waitForSelector('form'); await who(q); log(tag,'D2 order page warning:',(await txt(q,'.order-link-cut')).slice(0,120));
  await q.click('form button.primary'); await q.waitForSelector('#done-change-btn'); log(tag,'D2 done-link-cut:',await txt(q,'#done-link-cut'),'|',await box(q,'#done-link-cut'),'| overflow',await over(q)); if(w===1280) { await q.locator('#done-link').scrollIntoViewIfNeeded(); await q.screenshot({path:`${OUT}/linkcut-${w}-${lang}.png`}); }
  log(tag,'D2 errs',s3.errs.length); await s3.ctx.close();
  // answer page with the summary
  await p.goto(B+ANS+L); await p.waitForSelector('#answer-summary'); log(tag,'answer summary:',await txt(p,'#answer-summary'),'|',await box(p,'#answer-summary'),'| overflow',await over(p));
  await p.screenshot({path:`${OUT}/answer-${w}-${lang}.png`,fullPage:true});
  await p.check('input[name=answer][value=approve]'); await p.fill('input[name=name]','Butiks Ägare'); await p.fill('input[name=email]','butik@example.com'); await p.check('input[name=mayOrder]'); const n1=s.posts.length; await p.click('#answer-send'); await p.waitForSelector('#answer-done'); log(tag,'answer record',(f(s.posts.at(-1),'answerRecord')||'').slice(0,140)); log(tag,'answer sent: POSTs',s.posts.length-n1,'| done',(await txt(p,'#answer-done')).slice(0,60),'| overflow',await over(p));
  await p.goto(B+ANSC+L); await p.waitForSelector('#answer-quote'); log(tag,'private collect summary:',await txt(p,'#answer-summary'));
  await p.goto(B+'?answer=SK-20261229-EF56-Q1&total=28450&until=2027-01-20'+L); await p.waitForSelector('#answer-quote'); log(tag,'old link: summary',await box(p,'#answer-summary'),'| total',await box(p,'#answer-total'));
  await p.goto(B+ANS.replace('fr=1200','fr=99999').replace('AB12','GH78')+L); await p.waitForSelector('#answer-quote'); log(tag,'freight above total: summary',await box(p,'#answer-summary'));
  await p.goto(B+ANS.replace('AB12','JK90')+L); await p.waitForSelector('#answer-quote'); await p.fill('#answer-quote','SK-20261229-ZZ99-Q1'); await p.waitForTimeout(100); log(tag,'retyped number: summary',await box(p,'#answer-summary'),'total',await box(p,'#answer-total'));
  log(tag,'errors',s.errs.length,s.errs.slice(0,3).join(' // ')); await s.ctx.close(); }
 await browser.close(); })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e); process.exit(1)});
