// Session 58 check walk. Usage: node walk-58.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
const { chromium } = require('playwright'); const fs=require('fs'); const B='http://localhost:4173/'; const out=process.argv[2];
const ITEMS='podium.400.400.1000.18.oil.domino*4~podium.600.600.800.18.oil.domino*2~bench.1500.400.450.18.oil.domino*2~platform.1800.900.200.18.oil.domino*1';
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
(async()=>{const b=await chromium.launch(); let post='';
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()==='POST'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=async s=>{const e=await p.$(s); const r=e&&await e.boundingBox(); return r?`x${Math.round(r.x)} y${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`:'NONE'};
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 await p.goto(B+'?order&items='+ITEMS+'&lang='+lang); await p.waitForSelector('form');
 console.log(w,lang,'kerb label:',await p.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.textContent).find(t=>/street door|porten/i.test(t))));
 await p.fill('input[name="organisation"]:visible','Exempelstads konsthall'); await p.fill('input[name="name"]:visible','Tekniker Exempel'); await p.fill('input[name="email"]:visible','teknik@example.com'); await p.fill('textarea[name="deliveryAddress"]:visible','Konsthallen, Lastkajen, Exempelgatan 1\n211 00 Malmö');
 console.log('  sheet-before-send:',await tx('#sheet-before-send'),'|',await bx('#order-sheet-send'),'| send',await bx('form button.primary'));
 { const [d]=await Promise.all([p.waitForEvent('download'),p.click('#order-sheet-send')]); const f=`${out}/sheet-${w}.html`; await d.saveAs(f); const h=fs.readFileSync(f,'utf8'); console.log('  sheet file',d.suggestedFilename(),'has organisation',h.includes('Exempelstads konsthall')); }
 // far day
 await p.evaluate(()=>{const d=document.querySelector('#quote-by'); if(d){let e=d.closest('details'); while(e){e.open=true; e=e.parentElement&&e.parentElement.closest('details');}}});
 await p.fill('#quote-by','2999-01-01'); await p.click('form button.primary'); await p.waitForTimeout(300); console.log('  far: posts',posts.length,'|',await tx('#quote-by-year'),'|',await bx('#quote-by-year'));
 await p.fill('#quote-by','0202-01-15'); await p.click('form button.primary'); await p.waitForTimeout(300); console.log('  0202: posts',posts.length,'|',await tx('#quote-by-year'));
 await p.fill('#quote-by',''); await p.click('form button.primary'); await p.waitForSelector('#order-done-heading'); console.log('  sent posts',posts.length,'overflow',await ov());
 console.log('  done-email:',await tx('#done-email'),'| sheet-top',await bx('#done-sheet-top'),'copy-top',await bx('#done-copy-top'));
 console.log('  no-dates:',await tx('#done-no-dates'),'|',await bx('#done-no-dates')); console.log('  access line:',await p.evaluate(()=>[...document.querySelectorAll('li')].map(b=>b.textContent).find(t=>/street door|porten/i.test(t))));
 await p.emulateMedia({media:'print'}); console.log('  print: done-email text',JSON.stringify(await p.evaluate(()=>document.querySelector('#done-email').innerText.slice(-40)))); await p.emulateMedia({media:'screen'});
 await p.screenshot({path:`${out}/sent58-${w}-${lang}.png`,fullPage:true}); if(w===1280) post=posts[0];
 console.log('  errors',errs.length); await ctx.close(); }
// internal view
for(const w of [1280,390]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const f=Object.fromEntries(new URLSearchParams(post)); const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 for(const [label,text] of [['record only',f.orderRecord],['json',JSON.stringify(f)],['lines',Object.entries(f).map(([k,v])=>`${k}: ${v}`).join('\n')]]){
  await p.goto(B+'?order&internal'); await p.waitForSelector('#record-paste'); await p.fill('#record-paste',text); await p.waitForSelector('#q-customer'); console.log(w,label,'-> q-customer:',JSON.stringify(await p.inputValue('#q-customer'))); }
 for(const e of await p.$$('[id^=q-amount-]')) await e.fill('900'); await p.fill('#q-paydays','30'); await p.fill('#q-tolerance','1');
 await p.fill('#q-valid','2027-06-20'); await p.fill('#q-ready','2027-08-20'); console.log('  pause warn:',await tx('#quote-pause-warn'),'| days warn:',await tx('#quote-days-warn'),'| missing:',await tx('#quote-missing'));
 await p.fill('#q-valid',day(20)); await p.fill('#q-ready',day(60)); console.log('  no pause:',await tx('#quote-pause-warn'),'| missing:',await tx('#quote-missing'));
 const [d]=await Promise.all([p.waitForEvent('download'),p.click('#quote-final')]); const file=`${out}/quote-${w}.html`; await d.saveAs(file); console.log('  quote file',d.suggestedFilename());
 const q=await ctx.newPage(); await q.goto('file://'+file); console.log('  answer link text:',await q.innerText('#answer-link'),'| print-url visible:',await q.isVisible('.print-url'),'| overflow',await q.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)); const href=await q.getAttribute('#answer-link','href');
 await q.emulateMedia({media:'print'}); console.log('  print-url in print:',await q.isVisible('.print-url')); await q.emulateMedia({media:'screen'}); if(w===1280) await q.screenshot({path:`${out}/quote58-1280.png`,fullPage:true});
 await p.goto(B+href.slice(href.indexOf('?'))); await p.waitForTimeout(600); console.log('  answer page:',await tx('#answer-total'),'|',(await tx('#answer-summary')).slice(0,160));
 console.log('  errors',errs.length); await ctx.close(); }
await b.close();})();
