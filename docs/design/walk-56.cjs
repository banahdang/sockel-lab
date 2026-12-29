// Session 56 walk: someone at an architecture / design office (eighth round). 1280 en, 390 sv, 320 en. POSTs are intercepted.
const { chromium } = require('playwright');
const B='http://localhost:4173/'; const OUT=process.argv[2];
const ARCH='?order&items=table.1800.900.750.18.birch.domino*1~podium.400.400.1100.18.birch.domino*3~riser.300.300.100.18.raw.domino*4';
const iso=(d)=>d.toISOString().slice(0,10); const plus=(n)=>iso(new Date(Date.now()+n*864e5));
const UNTIL=plus(20), RD=plus(45);
const TWO=`?answer=SK-20261229-AB12-Q1&total=28450&collect=27250&until=${UNTIL}&n=8&ho=d&fr=1200&rd=${RD}&pd=30`;
const out=[]; const log=(...a)=>{out.push(a.join(" ")); console.error(a.join(" "))};
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
const f=(post,k)=>new URLSearchParams(post).get(k);
async function mk(browser,w){ const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:900}}); await ctx.grantPermissions(['clipboard-read','clipboard-write']); const p=await ctx.newPage(); const posts=[]; const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  return {ctx,p,posts,errs}; }
const who=async(p)=>{ await p.fill('input[name="organisation"]:visible','Kontor Exempel Arkitekter AB'); await p.fill('input[name="name"]:visible','Arkitekt Exempel'); await p.fill('input[name="email"]:visible','kontor@example.com'); await p.fill('textarea[name="deliveryAddress"]:visible','Storgatan 1, 211 34 Malmö'); };
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const s=await mk(browser,w); const p=s.p; const tag=`[${w} ${lang}]`; const L='&lang='+lang;
  await p.goto(B+'?lang='+lang); await p.waitForSelector('h1'); log(tag,'landing overflow',await over(p)); if(w!==320) await p.screenshot({path:`${OUT}/landing-${w}-${lang}.png`});
  await p.goto(B+'?p=table&w=1800&d=900&h=750&t=18&f=birch'+L); await p.waitForTimeout(1200); log(tag,'configurator overflow',await over(p)); if(w!==320) await p.screenshot({path:`${OUT}/config-${w}-${lang}.png`});
  await p.goto(B+ARCH+L); await p.waitForSelector('form'); await who(p); log(tag,'order overflow',await over(p));
  await p.fill('input[name="deadline"]:visible',plus(90)); await p.waitForTimeout(150);
  // V3: a year such as 0202 left in the field stops the send with a word
  const n0=s.posts.length; await p.fill('#quote-by','0202-01-15'); await p.waitForTimeout(100); log(tag,'V3 before send: year note',await box(p,'#quote-by-year'),'past',await box(p,'#quote-by-past'));
  await p.click('form button.primary'); await p.waitForTimeout(250); log(tag,'V3 after send: POSTs',s.posts.length-n0,'|',await txt(p,'#quote-by-year'),'|',await box(p,'#quote-by-year'),'| focus',await p.evaluate(()=>document.activeElement&&document.activeElement.id));
  await p.fill('#quote-by',plus(10)); await p.waitForTimeout(100); log(tag,'V3 real day: year note',await box(p,'#quote-by-year'));
  if(w!==320) await p.screenshot({path:`${OUT}/order-${w}-${lang}.png`,fullPage:true});
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); log(tag,'sent: POSTs',s.posts.length-n0,'| quoteWantedBy',f(s.posts.at(-1),'quoteWantedBy'),'| overflow',await over(p));
  if(w!==320) await p.screenshot({path:`${OUT}/sent-${w}-${lang}.png`,fullPage:true});
  // V2: 45 lines, the note before sending points to the page after sending
  const s3=await mk(browser,w); const q=s3.p; const big='?order&items='+Array.from({length:40},(_,i)=>`riser.${300+i*5}.300.100.18.birch.domino*1`).join('~');
  await q.goto(B+big+L); await q.waitForSelector('form');
  await q.evaluate(()=>{ const k='showroom-order-v1'; const v=JSON.parse(localStorage.getItem(k)); const arr=Array.isArray(v)?v:v.items; for(let i=0;i<5;i++){ const c=JSON.parse(JSON.stringify(arr[i])); c.design.width=600+i*5; arr.push(c);} localStorage.setItem(k,JSON.stringify(v)); });
  await q.goto(B+'?order'+L); await q.waitForSelector('form'); await who(q); await q.evaluate(()=>document.getElementById('handoff')?.setAttribute('open','')); log(tag,'V2 before sending:',await txt(q,'.order-link-cut'),'|',await box(q,'.order-link-cut'));
  await q.click('form button.primary'); await q.waitForSelector('#done-change-btn'); log(tag,'V2 after sending:',await txt(q,'#done-link-cut'),'| overflow',await over(q)); await s3.ctx.close();
  // V1: two totals, the reminder follows the choice
  await p.goto(B+TWO+L); await p.waitForSelector('#answer-summary'); log(tag,'V1 before choice:',await txt(p,'#answer-summary'),'|',await box(p,'#answer-summary'),'| either',await box(p,'#answer-summary-either'),'| overflow',await over(p));
  await p.check('input[name=answer][value=approve]'); await p.check('input[name=handoverPick][value=collect]'); await p.waitForTimeout(100); log(tag,'V1 collect picked:',await txt(p,'#answer-summary-handover'),'||',await txt(p,'#answer-summary-ready'),'| either',await box(p,'#answer-summary-either')); log(tag,'C2 approving:',await txt(p,'#answer-approving'),'|',await box(p,'#answer-approving'),'| pay',await txt(p,'#answer-summary-pay'));
  await p.screenshot({path:`${OUT}/answer-two-${w}-${lang}.png`,fullPage:true});
  await p.check('input[name=handoverPick][value=deliver]'); await p.waitForTimeout(100); log(tag,'C2 approving (deliver):',await txt(p,'#answer-approving')); log(tag,'V1 deliver picked:',await txt(p,'#answer-summary-handover'),'||',await txt(p,'#answer-summary-ready'),'| either',await box(p,'#answer-summary-either'));
  await p.check('input[name=handoverPick][value=collect]'); await p.fill('input[name=name]','Arkitekt Exempel'); await p.fill('input[name=email]','kontor@example.com'); await p.check('input[name=mayOrder]'); const n1=s.posts.length; await p.click('#answer-send'); await p.waitForSelector('#answer-done'); log(tag,'V1 sent: POSTs',s.posts.length-n1,'| handover',f(s.posts.at(-1),'handover'),'| done',await txt(p,'#answer-done-handover'),'|',await txt(p,'#answer-done-total'),'| overflow',await over(p));
  // one total: unchanged
  const ONE=TWO.replace('&collect=27250','').replace('AB12','CD34');
  await p.goto(B+ONE+L); await p.waitForSelector('#answer-summary'); await p.check('input[name=answer][value=approve]'); log(tag,'one total: approving',await box(p,'#answer-approving'),'| ready',await txt(p,'#answer-summary-ready')); log(tag,'one total:',await txt(p,'#answer-summary-handover'),'| either',await box(p,'#answer-summary-either'));
  // V4: figures changed by hand
  for(const [name,u] of [['n=9999',ONE.replace('n=8','n=9999')],['pd=999',ONE.replace('pd=30','pd=999')],['rd past',ONE.replace(`rd=${RD}`,'rd=2026-12-01')],['inc+pd',ONE.replace('&n=8','&inc=1&n=8')]]){ await p.goto(B+u.replace('CD34','EF56')+L); await p.waitForSelector('#answer-quote'); log(tag,'V4',name,'summary',await box(p,'#answer-summary'),'| total',(await box(p,'#answer-total'))==='NONE'?'NONE':'shown'); }
  // V5: expired quote
  await p.goto(B+ONE.replace(`until=${UNTIL}`,'until=2026-12-20').replace('CD34','GH78')+L); await p.waitForSelector('#answer-quote'); log(tag,'V5 expired: summary',await box(p,'#answer-summary'),'| total text',(await txt(p,'#answer-total')).slice(0,110),'| approve disabled',await p.evaluate(()=>document.querySelector('input[name=answer][value=approve]').disabled));
  log(tag,'errors',s.errs.length,s.errs.slice(0,3).join(' // ')); await s.ctx.close(); }
 await browser.close(); })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e); process.exit(1)});
