const { chromium } = require('playwright');
const B='http://localhost:4173/'; const OUT=process.argv[2];
const GAL='?order&items=podium.350.350.1100.18.birch.domino*5~riser.300.300.100.18.birch.domino*3~bench.1200.400.450.18.raw.domino*1';
const out=[]; const log=(...a)=>out.push(a.join(' '));
const box=async(p,sel)=>{const e=await p.$(sel); if(!e) return 'NONE'; const b=await e.boundingBox(); return b?`x${Math.round(b.x)} y${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`:'hidden'};
const txt=async(p,sel)=>{const e=await p.$(sel); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
const f=(post,k)=>new URLSearchParams(post).get(k);
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await browser.newContext({viewport:{width:w,height:900}}); const p=await ctx.newPage(); const posts=[]; const errs=[]; const tag=`[${w} ${lang}]`;
  p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  await p.goto(B+GAL+'&lang='+lang); await p.waitForSelector('form');
  log(tag,'public-hint (no number):',await box(p,'#public-hint'));
  await p.fill('input[name="organisation"]:visible','Galleri Exempel AB'); await p.fill('#org-number','556000-0000'); await p.waitForTimeout(100); log(tag,'public-hint (private number):',await box(p,'#public-hint'));
  await p.fill('#org-number','212000-1124'); await p.waitForTimeout(100); log(tag,'public-hint (public number):',await box(p,'#public-hint'),'peppol',await p.getAttribute('#invoice-peppol','aria-pressed'));
  await p.click('#public-body-undo'); await p.fill('#org-number','556000-0000');
  log(tag,'travel:',await txt(p,'#travel-title'),'|',await box(p,'#travel-choices'),'| no pressed',await p.getAttribute('#travel-no','aria-pressed'),'| note:',await txt(p,'#travel-note'),'| btn',await box(p,'#travel-flat'));
  await p.click('#travel-flat'); await p.waitForTimeout(100); log(tag,'travel flat note:',await txt(p,'#travel-note'));
  await p.locator('#travel-title').scrollIntoViewIfNeeded(); await p.screenshot({path:`${OUT}/travel-${w}-${lang}.png`});
  await p.reload(); await p.waitForSelector('form'); log(tag,'reload keeps travel flat',await p.getAttribute('#travel-flat','aria-pressed'));
  await p.fill('input[name="name"]:visible','Galleri Ägare'); await p.fill('input[name="email"]:visible','galleri@example.com'); await p.fill('textarea[name="deliveryAddress"]','Friisgatan 1, 214 21 Malmö');
  log(tag,'order overflow',await over(p));
  await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); const post=posts.at(-1);
  log(tag,'POST travelAgain=',f(post,'travelAgain'),'| reasons',f(post,'manualReasons'),'| jobSheet',/TRAVEL AGAIN/.test(f(post,'jobSheet')),'| done-travel:',await txt(p,'#done-travel'),'| answers:',await p.evaluate(()=>[...document.querySelectorAll('li')].map(l=>l.innerText).filter(t=>/travel again, and|flyttas igen, och/.test(t)).join(' / ')),'| sent overflow',await over(p));
  await p.click('#done-change-btn'); await p.waitForSelector('form'); log(tag,'reopened travel flat',await p.getAttribute('#travel-flat','aria-pressed'));
  // cube-only order has travel but no bench question
  await p.goto(B+'?order&items=cube.400.350.400.18.birch.domino*1&lang='+lang); await p.waitForSelector('form'); log(tag,'cube order: travel',await box(p,'#travel-title'),'bench',await box(p,'#bench-use-title'));
  // answer page
  await p.goto(B+'?answer=SK-20261229-AB12-Q1&total=28450&collect=27250&until=2027-01-20'+(lang==='sv'?'&lang=sv':'')); await p.waitForSelector('input[name="answer"]');
  log(tag,'approve hint:',await p.evaluate(()=>document.querySelector('input[name="answer"][value="approve"]').parentElement.innerText.replace(/\s+/g,' ')));
  await p.check('input[name="answer"][value="approve"]'); await p.waitForTimeout(150);
  const hb=await (await p.$('#answer-handover')).boundingBox(); const nb=await (await p.$('input[name="name"]')).boundingBox(); const kb=await (await p.$('input[name="answer"][value="decline"]')).boundingBox();
  log(tag,'answer-handover',await box(p,'#answer-handover'),'| below the answers',hb.y>kb.y,'| above the name field',hb.y+hb.height<nb.y,'| overflow',await over(p));
  await p.screenshot({path:`${OUT}/answer2-${w}-${lang}.png`,fullPage:true});
  log(tag,'errors',errs.length,errs.slice(0,2).join(' || ')); await ctx.close(); }
 await browser.close(); console.log(out.join('\n')); })().catch(e=>{console.log(out.join('\n')); console.error('FAIL',e)});
