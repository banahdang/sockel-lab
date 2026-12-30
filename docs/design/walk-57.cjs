// Session 57 walk. (1) A student before a graduation show (eighth round), private buyer, 390 sv and 1280 en.
// (2) The internal view on screen: a sent request -> record pasted -> quote blanks -> customer quote file -> its link -> the answer page.
// (3) Verification 56: X1..X4. POSTs are intercepted. Usage: node walk-57.cjs <outdir>  (preview on :4173)
const { chromium } = require('playwright'); const fs=require('fs');
const B='http://localhost:4173/'; const OUT=process.argv[2];
const iso=(d)=>d.toISOString().slice(0,10); const plus=(n)=>iso(new Date(Date.now()+n*864e5));
const STUD='?order&items=podium.400.400.900.18.raw.domino*2~riser.300.300.100.18.raw.domino*3';
const out=[]; const log=(...a)=>{out.push(a.join(' ')); console.error(a.join(' '))};
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
const f=(post,k)=>new URLSearchParams(post).get(k);
async function mk(browser,w){ const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:900},acceptDownloads:true}); const p=await ctx.newPage(); const posts=[]; const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  return {ctx,p,posts,errs}; }
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[390,'sv'],[1280,'en']]){ const s=await mk(browser,w); const p=s.p; const tag=`[${w} ${lang}]`; const L='&lang='+lang;
  // (1) student, private
  await p.goto(B+'?lang='+lang); await p.waitForSelector('h1'); log(tag,'landing overflow',await over(p));
  await p.goto(B+'?p=podium&w=400&d=400&h=900&t=18&f=raw'+L); await p.waitForTimeout(1200); log(tag,'configurator overflow',await over(p)); await p.screenshot({path:`${OUT}/config-${w}-${lang}.png`});
  await p.goto(B+STUD+'&buyer=private'+L); await p.waitForSelector('form');
  log(tag,'private: organisation field',await box(p,'input[name=organisation]'),'| consumer ack',await box(p,'#consumer-ack'));
  await p.fill('input[name="name"]:visible','Student Exempel'); await p.fill('input[name="email"]:visible','student@example.com');
  const addr=await p.$('textarea[name="deliveryAddress"]:visible'); if(addr) await addr.fill('Exempelgatan 1\n211 00 Malmö');
  await p.fill('input[name="deadline"]:visible',plus(120)).catch(()=>log(tag,'no deadline field'));
  // X2 far year, X3 note goes when the field changes
  const n0=s.posts.length; await p.evaluate(()=>document.getElementById('quote-by')?.closest('details')?.setAttribute('open',''));
  await p.fill('#quote-by','2999-01-01'); await p.waitForTimeout(100); log(tag,'X2 before send: year note',await box(p,'#quote-by-year'));
  const ack=await p.$('#consumer-ack'); if(ack) await ack.check();
  await p.click('form button.primary'); await p.waitForTimeout(250); log(tag,'X2 after send: POSTs',s.posts.length-n0,'|',await txt(p,'#quote-by-year'),'|',await box(p,'#quote-by-year'),'| focus',await p.evaluate(()=>document.activeElement&&document.activeElement.id));
  await p.fill('#quote-by',''); await p.waitForTimeout(100); log(tag,'X3 emptied: year note',await box(p,'#quote-by-year'));
  await p.fill('#quote-by','0202-01-15'); await p.waitForTimeout(100); log(tag,'X3 typing again: year note',await box(p,'#quote-by-year'));
  await p.click('form button.primary'); await p.waitForTimeout(250); log(tag,'X3 send again: POSTs',s.posts.length-n0,'| year note',await box(p,'#quote-by-year'));
  await p.fill('#quote-by',plus(10)); await p.waitForTimeout(100); log(tag,'real day: year note',await box(p,'#quote-by-year'));
  await p.screenshot({path:`${OUT}/order-student-${w}-${lang}.png`,fullPage:true});
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn',{timeout:5000}).catch(async()=>log(tag,'NOT SENT; invalid:',await p.evaluate(()=>[...document.querySelectorAll(':invalid')].map(e=>e.tagName+'.'+(e.name||e.id)).join(','))));
  log(tag,'student sent: POSTs',s.posts.length-n0,'| quoteWantedBy',s.posts.length>n0?f(s.posts.at(-1),'quoteWantedBy'):'-','| overflow',await over(p)); await p.screenshot({path:`${OUT}/sent-student-${w}-${lang}.png`,fullPage:true});
  await s.ctx.close();
  // (2) internal view on screen, organisation order with two totals
  const t=await mk(browser,w); let q=t.p;
  await q.goto(B+STUD+L); await q.waitForSelector('form');
  await q.fill('input[name="organisation"]:visible','Exempelskolans elevkår'); await q.fill('input[name="name"]:visible','Elev Exempel'); await q.fill('input[name="email"]:visible','kar@example.com'); await q.fill('textarea[name="deliveryAddress"]:visible','Exempelgatan 1\n211 00 Malmö');
  const both=await q.$('input[name=bothTotals]'); if(both) await both.check().catch(()=>{}); else { const bt=await q.$('#both-totals, button:has-text("quote both"), button:has-text("offerera båda")'); if(bt) await bt.click(); }
  await q.click('form button.primary'); await q.waitForSelector('#done-change-btn'); const post=t.posts.at(-1); const rec=f(post,'orderRecord'); log(tag,'internal: request sent, ref',f(post,'reference')||f(post,'ref'),'| orderRecord chars',rec?rec.length:'NONE');
  const t2=await mk(browser,w); const q0=q; q=t2.p; t.posts=t2.posts;
  await q.goto(B+'?order&internal&lang=en'); await q.waitForSelector('#record-paste'); await q.fill('#record-paste',rec); await q.waitForSelector('#q-customer');
  log(tag,'internal: record line',(await txt(q,'.record-view p')).slice(0,200));
  log(tag,'internal: missing at start',(await txt(q,'#quote-missing')).slice(0,400));
  await q.fill('#q-customer','Exempelskolans elevkår, Exempelgatan 1, 211 00 Malmö');
  for(const e of await q.$$('[id^="q-amount-"]')) await e.fill(((await e.getAttribute('id'))||'').includes('freight')?'900':'0');
  for(const e of await q.$$('[id^="q-words-"]')) await e.fill('Yes, as asked.');
  await q.fill('#q-paydays','30'); await q.fill('#q-tolerance','1');
  // X1: valid until after the ready day -> a blank; equal -> a blank
  await q.fill('#q-ready',plus(20)); await q.fill('#q-valid',plus(28)); await q.waitForTimeout(100); log(tag,'X1 valid after ready:',await txt(q,'#quote-missing'),'| button disabled',await q.$eval('#quote-final',e=>e.disabled));
  // short gap -> warning, quote can be made
  await q.fill('#q-ready',plus(40)); await q.fill('#q-valid',plus(20)); await q.waitForTimeout(100); log(tag,'X1 short gap:',await txt(q,'#quote-days-warn'),'|',await box(q,'#quote-days-warn'),'| missing',(await txt(q,'#quote-missing')).slice(0,80));
  // sound days
  await q.fill('#q-ready',plus(60)); await q.fill('#q-valid',plus(20)); await q.waitForTimeout(100); log(tag,'sound days: warn',await box(q,'#quote-days-warn'),'| missing',(await txt(q,'#quote-missing')).slice(0,120),'| overflow',await over(q));
  if(lang==='sv'){ const b=await q.$('button:has-text("Quote in Swedish")'); log(tag,'quote language sv pressed at start',await b.getAttribute('aria-pressed')); }
  await q.screenshot({path:`${OUT}/internal-quote-${w}-${lang}.png`,fullPage:true});
  const [dl]=await Promise.all([q.waitForEvent('download'),q.click('#quote-final')]); const file=`${OUT}/quote-${w}-${lang}.html`; await dl.saveAs(file); const html=fs.readFileSync(file,'utf8');
  log(tag,'quote file',dl.suggestedFilename(),html.length,'chars | approve-by line:',(html.match(/<li id="quote-approve-by">([^<]*)/)||[])[1]);
  const m=html.match(/href="([^"]*\?answer=[^"]*)"/); const link=m?m[1].replace(/&amp;/g,'&'):null; log(tag,'answer link in the quote:',link);
  await q.setContent(html); await q.screenshot({path:`${OUT}/quote-file-${w}-${lang}.png`,fullPage:true}); log(tag,'quote file overflow at this width',await over(q));
  if(link){ const u=B+link.slice(link.indexOf('?')); await q.goto(u); await q.waitForSelector('#answer-quote'); log(tag,'answer page from the quote link:',await txt(q,'#answer-total'),'||',await txt(q,'#answer-summary'),'| overflow',await over(q));
   await q.check('input[name=answer][value=approve]'); const hp=await q.$('input[name=handoverPick][value=collect]'); if(hp){ await hp.check(); log(tag,'two totals: approving',await txt(q,'#answer-approving')); }
   await q.fill('input[name=name]','Elev Exempel'); await q.fill('input[name=email]','kar@example.com'); await q.check('input[name=mayOrder]'); await q.screenshot({path:`${OUT}/answer-from-quote-${w}-${lang}.png`,fullPage:true});
   const n1=t.posts.length; await q.click('#answer-send'); await q.waitForTimeout(400); log(tag,'answer sent: POSTs',t.posts.length-n1,'| handover',t.posts.length>n1?f(t.posts.at(-1),'handover'):'-','| done',(await txt(q,'#answer-done-total')).slice(0,120)); }
  // X1 on the answer page: ready day not after the valid-until day -> no "by <day>"
  const U=plus(20), R=plus(45); const ONE=`?answer=SK-20261230-CD34-Q1&total=28450&until=${U}&n=8&ho=d&fr=1200&rd=${R}&pd=30`;
  await q.goto(B+ONE+L); await q.waitForSelector('#answer-summary'); log(tag,'X1 answer, sound:',await txt(q,'#answer-summary-ready'));
  await q.goto(B+ONE.replace(`rd=${R}`,`rd=${plus(10)}`).replace('CD34','EF56')+L); await q.waitForSelector('#answer-quote'); log(tag,'X1 answer, ready before valid-until:',await txt(q,'#answer-summary-ready'));
  // X4: no or broken until -> no summary
  await q.goto(B+ONE.replace(`&until=${U}`,'').replace('CD34','GH78')+L); await q.waitForSelector('#answer-quote'); log(tag,'X4 no until: summary',await box(q,'#answer-summary'),'| total',(await txt(q,'#answer-total')).slice(0,60));
  await q.goto(B+ONE.replace(`until=${U}`,'until=2027-02-30').replace('CD34','JK90')+L); await q.waitForSelector('#answer-quote'); log(tag,'X4 until=2027-02-30: summary',await box(q,'#answer-summary'));
  log(tag,'errors',t.errs.length+s.errs.length,[...s.errs,...t.errs].slice(0,3).join(' // ')); await t.ctx.close(); await t2.ctx.close(); }
 await browser.close(); })().catch(e=>{console.error('FAIL',e); process.exit(1)});
