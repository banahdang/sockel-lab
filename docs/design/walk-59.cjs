// Session 59 check walk. Usage: node walk-59.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
const ITEMS='podium.300.300.1100.18.oil.domino*5~podium.500.500.900.18.oil.domino*2~bench.1200.400.450.18.oil.domino*1~riser.300.300.100.18.oil.domino*3';
(async()=>{const b=await chromium.launch(); let post='';
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=async s=>{const e=await p.$(s); const r=e&&await e.boundingBox(); return r?`x${Math.round(r.x)} y${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`:'NONE'};
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const fill=async()=>{ await p.fill('input[name="organisation"]:visible','Galleri Exempel AB'); await p.fill('input[name="name"]:visible','Galleri Exempel'); await p.fill('input[name="email"]:visible','info@example.com'); };
 // 1: company, delivery, bench left open
 await p.goto(B+'?order&items='+ITEMS+'&lang='+lang); await p.waitForSelector('form'); await fill(); await p.fill('textarea[name="deliveryAddress"]:visible','Exempelgatan 2\n411 00 Göteborg');
 await p.fill('#strip-deadline','2027-05-20'); console.log(w,lang,'strip date -> form deadline:',await p.inputValue('input[name="deadline"]:visible').catch(()=> 'not visible')); await p.fill('#strip-deadline','');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading');
 console.log('  A total:',await tx('#done-total'),'|',await bx('#done-total'),'| weight',await p.evaluate(()=>getComputedStyle(document.querySelector('#done-total')).fontWeight));
 console.log('  A bench-open:',await tx('#done-bench-open'),'|',await bx('#done-bench-open'));
 console.log('  A header line:',await p.evaluate(()=>{const h=document.querySelector('.site-head'); const r=h.getBoundingClientRect(); return `border-bottom ${getComputedStyle(h).borderBottomWidth} width ${Math.round(r.width)} of ${innerWidth}; main border-top ${getComputedStyle(document.querySelector('main.order-done')).borderTopWidth}`}));
 console.log('  A overflow',await ov(),'posts',posts.length); await p.screenshot({path:`${out}/sent59-${w}-${lang}.png`,fullPage:true}); if(w===1280) post=posts[0];
 { const [d]=await Promise.all([p.waitForEvent('download'),p.click('#done-copy-top')]); const f=`${out}/copy-${w}.txt`; await d.saveAs(f); console.log('  A copy line:',require('fs').readFileSync(f,'utf8').split('\n').find(l=>/VAT|moms/.test(l))); }
 // 2: bench said to be for objects -> no open line; collection -> no "before freight"
 await p.goto(B+'?order&items='+ITEMS+'&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>sessionStorage.clear()); await p.goto(B+'?order&items='+ITEMS+'&lang='+lang); await p.waitForSelector('form'); await fill();
 await p.evaluate(()=>{const d=document.querySelector('#bench-use-objects'); let e=d&&d.closest('details'); while(e){e.open=true; e=e.parentElement&&e.parentElement.closest('details');}}); await p.click('#bench-use-objects');
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button[type=button]')].find(x=>/collect|hämt/i.test(x.textContent)); bt&&bt.click();}); await p.waitForTimeout(200);
 const ia=await p.$('textarea[name="invoiceAddress"]:visible'); if(ia) await ia.fill('Exempelgatan 2\n411 00 Göteborg');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).catch(async()=>console.log('  B NOT SENT:',await p.evaluate(()=>[...document.querySelectorAll('.warn,[role=alert]')].map(e=>e.textContent).join(' / ').slice(0,300))));
 console.log('  B total:',await tx('#done-total'),'| bench-open:',await tx('#done-bench-open'),'| bench-use:',await tx('#done-bench-use'));
 console.log('  errors',errs.length); await ctx.close(); }
// internal view: a submission with "human" keys
{ const ctx=await b.newContext({viewport:{width:1280,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const f=Object.fromEntries(new URLSearchParams(post));
 const human={Organisation:f.organisation,Name:f.name,'Delivery Address':f.deliveryAddress,'Order Record':f.orderRecord};
 const lines=`name: ${f.name}\norganisation: ${f.organisation}\ndeliveryAddress: ${f.deliveryAddress}\nSubmitted: 2026-12-30 12:00 UTC\norderRecord: ${f.orderRecord}\n\n-- \nSent by the form`;
 for(const [label,text] of [['human keys',JSON.stringify({data:human})],['lines with a foreign label',lines]]){ await p.goto(B+'?order&internal'); await p.waitForSelector('#record-paste'); await p.fill('#record-paste',text); await p.waitForSelector('#q-customer'); console.log('internal',label,'-> q-customer:',JSON.stringify(await p.inputValue('#q-customer'))); }
 console.log('  errors',errs.length); await ctx.close(); }
await b.close();})();
