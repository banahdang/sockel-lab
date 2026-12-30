// Session 60 check walk (shop owner). Usage: node walk-60.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
const SHOP='riser.400.250.150.18.raw.domino*3~platform.1200.800.150.18.birch.domino*1~cube.400.400.400.18.birch.domino*2';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=async s=>{const e=await p.$(s); const r=e&&await e.boundingBox(); return r?`x${Math.round(r.x)} y${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`:'NONE'};
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 console.log('==',w,lang);
 // landing
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(800);
 console.log(' landing example:',await p.evaluate(()=>{const a=[...document.querySelectorAll('a')].find(x=>/vat=inc/.test(x.getAttribute('href')||'')); return a&&a.textContent.trim()}));
 console.log(' how heading:',await p.evaluate(()=>[...document.querySelectorAll('h2,h3,summary')].map(x=>x.textContent.trim()).filter(x=>/How ordering works|Så går en beställning|Buying |Köp som|Inköp /.test(x)).join(' | ')));
 console.log(' shop links:',await p.evaluate(()=>[...document.querySelectorAll('#shops a')].map(a=>a.getAttribute('href')).join(' , ')),'ov',await ov());
 // riser set button
 await p.goto(B+'?p=riser&w=400&d=250&h=150&t=18&f=birch&lang='+lang); await p.waitForSelector('#sets');
 console.log(' set button:',await tx('#sets button'),'|',await bx('#sets button'),'ov',await ov()); await p.screenshot({path:`${out}/set60-${w}-${lang}.png`});
 await p.evaluate(()=>{localStorage.removeItem('sockel-order')}); await p.click('#sets button'); await p.waitForSelector('form'); console.log(' after set: same-finish',await tx('#same-finish'));
 // order with mixed finishes
 await p.goto(B+'?order&items='+SHOP+'&lang='+lang); await p.waitForSelector('form');
 console.log(' mixed:',await tx('#same-finish'),'|',await bx('#same-finish'),'| select',await bx('#same-finish-select'));
 await p.focus('#same-finish-select'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100); console.log(' arrow key alone leaves raw lines:',await p.evaluate(()=>/unfinished \(sanded\)|obehandlad \(slipad\)/.test(document.body.innerText.replace(/<option[^]*?<\/option>/g,'')||''))); await p.selectOption('#same-finish-select','birch'); await p.click('#same-finish-apply'); await p.waitForTimeout(200); console.log(' after choose:',await tx('#same-finish'),'| finishes in lines:',await p.evaluate(()=>(document.body.innerText.match(/clear oil|klar olja/g)||[]).length),'| raw left:',await p.evaluate(()=>/unfinished \(sanded\)|obehandlad \(slipad\)/.test(document.body.innerText.replace(/<option[^]*?<\/option>/g,'')||'')));
 console.log(' sole trader:',await tx('#sole-trader-hint'),'|',await bx('#sole-trader-hint')); console.log(' reference hint:',await tx('#reference-hint')); console.log(' public hint:',await tx('#public-hint'));
 console.log(' label link:',await p.evaluate(()=>{const d=[...document.querySelectorAll('details')]; d.forEach(x=>x.open=true); const bt=[...document.querySelectorAll('button')].find(x=>/^\+ (Add a label|Lägg till en egen etikett)/.test(x.textContent.trim())); if(!bt) return 'NONE'; const t=bt.textContent.trim(); bt.click(); return t}));
 await p.waitForTimeout(150); console.log(' label placeholder:',await p.evaluate(()=>{const i=[...document.querySelectorAll('input')].find(x=>/P-03/.test(x.placeholder)); if(!i) return 'NONE'; const c=document.createElement('canvas').getContext('2d'); const cs=getComputedStyle(i); c.font=`${cs.fontSize} ${cs.fontFamily}`; return `${i.placeholder} | text ${Math.round(c.measureText(i.placeholder).width)} px in ${Math.round(i.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight))} px`}));
 console.log(' order ov',await ov());
 // send as a company, collection, no reference
 await p.fill('input[name="organisation"]:visible','Butik Exempel'); await p.fill('input[name="name"]:visible','Butik Exempel'); await p.fill('input[name="email"]:visible','info@example.com');
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button[type=button]')].find(x=>/collect|hämt/i.test(x.textContent)); bt&&bt.click();}); await p.waitForTimeout(200);
 const ia=await p.$('textarea[name="invoiceAddress"]:visible'); if(ia) await ia.fill('Exempelgatan 2\n211 00 Malmö');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).catch(()=>console.log(' NOT SENT'));
 console.log(' sent lede:',(await tx('main.order-done p.lede')).slice(0,60)); console.log(' no-reference:',await tx('#done-no-reference'),'|',await bx('#done-no-reference')); console.log(' total:',await tx('#done-total'),'ov',await ov(),'posts',posts.length);
 await p.screenshot({path:`${out}/sent60-${w}-${lang}.png`,fullPage:true});
 { const [d]=await Promise.all([p.waitForEvent('download'),p.click('#done-copy-top')]); const f=`${out}/copy60-${w}.txt`; await d.saveAs(f); const txt=require('fs').readFileSync(f,'utf8'); console.log(' copy has no-reference line:',/none given|ingen angiven/.test(txt),'| first line:',txt.split('\n')[0]); }
 // with a reference: no such line
 await p.goto(B+'?order&items='+SHOP+'&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>sessionStorage.clear()); await p.goto(B+'?order&items='+SHOP+'&lang='+lang); await p.waitForSelector('form');
 await p.fill('input[name="organisation"]:visible','Butik Exempel'); await p.fill('input[name="name"]:visible','Butik Exempel'); await p.fill('input[name="email"]:visible','info@example.com'); await p.fill('input[name="reference"]:visible','ABC-1'); await p.fill('textarea[name="deliveryAddress"]:visible','Exempelgatan 2\n211 00 Malmö');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).catch(()=>console.log(' NOT SENT 2')); console.log(' with reference: no-reference',await tx('#done-no-reference'),'| admin has ABC-1:',/ABC-1/.test(await tx('#done-admin')));
 // private buyer: exact total
 await p.goto(B+'?order&items=podium.300.300.900.18.raw.domino*1&buyer=private&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>sessionStorage.clear()); await p.goto(B+'?order&items=podium.300.300.900.18.raw.domino*1&buyer=private&lang='+lang); await p.waitForSelector('form');
 console.log(' private: sole-trader hint',await tx('#sole-trader-hint'),'| page shows',await p.evaluate(()=>(document.body.innerText.match(/\d[\d\s\u00a0]*,50\s*kr/g)||[]).slice(0,3).join(' ; ')),'| rounded 5 313 present:',await p.evaluate(()=>/5\s313\s*kr/.test(document.body.innerText)));
 await p.fill('input[name="name"]:visible','Anna Exempel'); await p.fill('input[name="email"]:visible','anna@example.com'); const da=await p.$('textarea[name="deliveryAddress"]:visible'); if(da) await da.fill('Exempelgatan 2\n211 00 Malmö');
 for(const c of await p.$$('form input[type=checkbox][required]:visible')) await c.check();
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).catch(async()=>console.log(' PRIVATE NOT SENT',await p.evaluate(()=>[...document.querySelectorAll(':invalid')].map(e=>e.name||e.id).join(','))));
 console.log(' private total:',await tx('#done-total'),'| no-reference',await tx('#done-no-reference'));
 console.log(' errors',errs.length); await ctx.close(); }
await b.close();})();
