// Session 54 walk: a commercial gallery owner (eighth round). 1280 en, 390 sv, 320 en. POSTs are intercepted.
const { chromium } = require('playwright');
const B='http://localhost:4173/'; const OUT=process.argv[2];
const GAL='?order&items=podium.350.350.1100.18.birch.domino*5~riser.300.300.100.18.birch.domino*3~bench.1200.400.450.18.raw.domino*1';
const out=[]; const log=(...a)=>out.push(a.join(' '));
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
const f=(post,k)=>new URLSearchParams(post).get(k);
const iso=(d)=>d.toISOString().slice(0,10); const plus=(n)=>iso(new Date(Date.now()+n*864e5));
async function mk(browser,w){ const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:900}}); await ctx.grantPermissions(['clipboard-read','clipboard-write']); const p=await ctx.newPage(); const posts=[]; const errs=[];
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  return {ctx,p,posts,errs}; }
const who=async(p,org)=>{ if(org!==null) await p.fill('input[name="organisation"]:visible',org); await p.fill('input[name="name"]:visible','Galleri Ägare'); await p.fill('input[name="email"]:visible','galleri@example.com'); await p.fill('textarea[name="deliveryAddress"]','Friisgatan 1, 214 21 Malmö'); };
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const s=await mk(browser,w); const p=s.p; const tag=`[${w} ${lang}]`;
  // first screen -> configurator
  await p.goto(B+'?lang='+lang); await p.waitForSelector('h1'); log(tag,'landing h1:',(await txt(p,'h1')).slice(0,80),'| overflow',await over(p)); if(w!==320) await p.screenshot({path:`${OUT}/landing-${w}-${lang}.png`});
  await p.goto(B+'?p=podium&w=350&d=350&h=1100&t=18&f=oil&lang='+lang); await p.waitForTimeout(1200); log(tag,'configurator overflow',await over(p)); if(w!==320) await p.screenshot({path:`${OUT}/config-${w}-${lang}.png`});
  await p.goto(B+GAL+'&lang='+lang); await p.waitForSelector('form'); await who(p,'Galleri Exempel AB');
  log(tag,'order overflow (fresh)',await over(p));
  // W1: every spelling switches to Peppol AND passes the format check
  for(const n of ['212 000-1124','212000–1124','SE212000112401','162120001124']){ await p.fill('#org-number',''); await p.click('#invoice-email'); await p.evaluate(()=>{}); 
    // a fresh draft is needed for the auto switch: clear the hand pick by reloading storage
    await p.evaluate(()=>{ for(const k of Object.keys(sessionStorage)) if(/invoice/i.test(k)) sessionStorage.removeItem(k) }); await p.reload(); await p.waitForSelector('form');
    await p.fill('#org-number',n); await p.waitForTimeout(120);
    log(tag,'W1',JSON.stringify(n),'peppol',await p.getAttribute('#invoice-peppol','aria-pressed'),'valid',await p.evaluate(()=>document.getElementById('org-number').checkValidity()),'msg',JSON.stringify(await p.evaluate(()=>document.getElementById('org-number').validationMessage))); }
  await p.fill('#org-number','2120'); await p.waitForTimeout(100); await p.click('#invoice-peppol'); await p.waitForTimeout(100); log(tag,'W1 bad number under peppol: valid',await p.evaluate(()=>document.getElementById('org-number').checkValidity()),'msg',await p.evaluate(()=>document.getElementById('org-number').validationMessage));
  await p.evaluate(()=>{ for(const k of Object.keys(sessionStorage)) if(/invoice/i.test(k)) sessionStorage.removeItem(k) }); await p.reload(); await p.waitForSelector('form');
  await who(p,'Staden konsthall'); await p.fill('#org-number','212 000-1124'); await p.waitForTimeout(120);
  // W3: an opening three weeks away offers no receiving-day buttons; one in April does
  await p.fill('input[name="deadline"]:visible',plus(21)); await p.waitForTimeout(200); log(tag,'W3 opening in 21 days: quick',await box(p,'#receive-quick'),'| strip',(await txt(p,'#strip-verdict')).slice(0,90));
  // quote-by: past, late, fine
  log(tag,'quote-by title:',await txt(p,'#quote-by-title'),'|',await box(p,'#quote-by'),'| hint:',await txt(p,'#quote-by-hint'));
  // W6: send with the tight opening and no receiving day
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn');
  log(tag,'W6 done-opening-tight:',await txt(p,'#done-opening-tight'),'|',await box(p,'#done-opening-tight'),'| approve-by',await box(p,'#done-approve-by'),'| POST invoiceMethod',f(s.posts.at(-1),'invoiceMethod'),'orgNumber',f(s.posts.at(-1),'orgNumber'),'quoteWantedBy',f(s.posts.at(-1),'quoteWantedBy'));
  // W2: reopened, a corrected private number moves the invoice back
  await p.click('#done-change-btn'); await p.waitForSelector('form'); log(tag,'W2 reopened: peppol',await p.getAttribute('#invoice-peppol','aria-pressed'),'auto note',await box(p,'#public-body-auto'));
  await p.fill('#org-number','556000-0000'); await p.waitForTimeout(120); log(tag,'W2 private number -> email pressed',await p.getAttribute('#invoice-email','aria-pressed'),'auto note',await box(p,'#public-body-auto'));
  // the gallery's real request: opening 2027-03-13, quote wanted by a day
  await p.fill('input[name="organisation"]:visible','Galleri Exempel AB');
  await p.fill('input[name="deadline"]:visible','2027-03-13'); await p.waitForTimeout(200);
  log(tag,'quick for 13 March:',await txt(p,'#receive-quick'));
  await p.click('#receive-quick-7'); await p.waitForTimeout(200); log(tag,'approve-by:',(await txt(p,'#approve-by')).slice(0,130));
  await p.fill('#quote-by','2026-12-01'); await p.waitForTimeout(100); log(tag,'quote-by past:',await txt(p,'#quote-by-past'),'|',await box(p,'#quote-by-past'));
  await p.fill('#quote-by','2027-03-01'); await p.waitForTimeout(100); log(tag,'quote-by late:',await txt(p,'#quote-by-late'),'|',await box(p,'#quote-by-late'));
  await p.fill('#quote-by','2027-01-15'); await p.waitForTimeout(100); log(tag,'quote-by ok: past',await box(p,'#quote-by-past'),'late',await box(p,'#quote-by-late'));
  await p.locator('#quote-by-title').scrollIntoViewIfNeeded(); if(w!==320) await p.screenshot({path:`${OUT}/quoteby-${w}-${lang}.png`});
  await p.reload(); await p.waitForSelector('form'); log(tag,'reload keeps quote-by',await p.inputValue('#quote-by'));
  await who(p,null); log(tag,'order overflow (filled)',await over(p)); if(w!==320) await p.screenshot({path:`${OUT}/order-${w}-${lang}.png`,fullPage:true});
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); const post=s.posts.at(-1);
  log(tag,'POST quoteWantedBy=',f(post,'quoteWantedBy'),'| record quoteBy',/"quoteBy":"2027-01-15"/.test(f(post,'orderRecord')),'| replaces',(f(post,'replaces')||'').slice(0,30),'| invoiceMethod',f(post,'invoiceMethod'));
  log(tag,'done-quote-by:',await txt(p,'#done-quote-by'),'| done-link:',await txt(p,'#done-link'),'|',await box(p,'#done-link'),'| btn',await box(p,'#done-link-btn'));
  await p.click('#done-link-btn'); await p.waitForTimeout(200); const clip=await p.evaluate(()=>navigator.clipboard.readText()).catch(e=>'CLIP-ERR '+e);
  log(tag,'link copied: button says',await txt(p,'#done-link-btn'),'| link',clip.slice(0,160),'| has name/mail',/Galleri|example\.com|Friis/.test(clip));
  log(tag,'sent overflow',await over(p),'| tight line',await box(p,'#done-opening-tight')); if(w!==320) await p.screenshot({path:`${OUT}/sent-${w}-${lang}.png`,fullPage:true});
  // the copied link opens the same pieces in a clean browser
  const s2=await mk(browser,w); await s2.p.goto(clip+'&lang='+lang); await s2.p.waitForSelector('form'); log(tag,'link in a clean browser: lines',await s2.p.evaluate(()=>document.querySelectorAll('[id^="line-"], .order-line, .line').length),'| deadline',await s2.p.inputValue('input[name="deadline"]'),'| name field',JSON.stringify(await s2.p.inputValue('input[name="name"]')),'| errors',s2.errs.length); await s2.ctx.close();
  // change: the quote day comes back
  await p.click('#done-change-btn'); await p.waitForSelector('form'); log(tag,'reopened quote-by',await p.inputValue('#quote-by'));
  // internal desk reads the wish
  if(w===1280){ const rec=f(post,'orderRecord'); await p.goto(B+'?order&internal&lang=en'); await p.waitForSelector('#record-paste'); await p.fill('#record-paste',rec); await p.waitForTimeout(300); log(tag,'internal record-quote-by:',await txt(p,'#record-quote-by')); await p.locator('#record-paste').scrollIntoViewIfNeeded(); await p.screenshot({path:`${OUT}/internal-${w}.png`}); }
  // answer page for the critique
  if(w!==320){ await p.goto(B+'?answer=SK-20261229-AB12-Q1&total=28450&collect=27250&until=2027-01-20'+(lang==='sv'?'&lang=sv':'')); await p.waitForTimeout(500); log(tag,'answer overflow',await over(p)); await p.screenshot({path:`${OUT}/answer-${w}-${lang}.png`,fullPage:true}); }
  log(tag,'page errors:',s.errs.length,s.errs.slice(0,3).join(' || '));
  await s.ctx.close(); }
 await browser.close(); console.log(out.join('\n')); })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e)});
