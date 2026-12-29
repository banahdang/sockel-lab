const { chromium } = require('playwright');
const B='http://localhost:4173/'; const GAL='?order&items=podium.350.350.1100.18.birch.domino*5~bench.1200.400.450.18.raw.domino*1';
(async()=>{ const browser=await chromium.launch();
 for(const [w,lang] of [[1280,'en'],[390,'sv']]){ const ctx=await browser.newContext({viewport:{width:w,height:900}}); const p=await ctx.newPage(); const posts=[]; const errs=[];
  p.on('pageerror',e=>errs.push(String(e)));
  await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'})} return r.continue()});
  await p.goto(B+GAL+'&lang='+lang); await p.waitForSelector('form');
  await p.fill('input[name="organisation"]:visible','X AB'); await p.fill('input[name="name"]:visible','A'); await p.fill('input[name="email"]:visible','a@example.com'); await p.fill('textarea[name="deliveryAddress"]','Gatan 1, 211 34 Malmö');
  await p.click('#invoice-peppol');
  for(const n of ['2120','212.000-1124','556','   ']){ await p.fill('#org-number',n); await p.click('form button.primary'); await p.waitForTimeout(300); console.log(w,lang,JSON.stringify(n),'posts',posts.length,'msg',await p.evaluate(()=>document.getElementById('org-number').validationMessage)); await p.fill('#org-number',n); await p.locator('#org-number').press('Enter'); await p.waitForTimeout(300); console.log('  enter: posts',posts.length); }
  await p.fill('#org-number',''); await p.click('form button.primary'); await p.waitForTimeout(300); console.log(w,lang,'empty under peppol: posts',posts.length,'valueMissing',await p.evaluate(()=>document.getElementById('org-number').validity.valueMissing));
  await p.fill('#org-number','212 000-1124'); await p.click('form button.primary'); await p.waitForSelector('#done-change-btn'); console.log(w,lang,'good spaced number: posts',posts.length,'method',new URLSearchParams(posts.at(-1)).get('invoiceMethod'),'| link hint:',await p.innerText('#done-link .muted'),'| errors',errs.length);
  await ctx.close(); }
 await browser.close(); })();
