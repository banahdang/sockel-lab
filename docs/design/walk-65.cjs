// Session 65 check walk (shop owner: six display risers and two display cubes for a shop window, company, delivered to the street door). Usage: node walk-65.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
// Positions are DOCUMENT coordinates (left + scrollX, top + scrollY), with every line's "Details" left as the page opens them.
const { chromium } = require('playwright'); const fs=require('fs'); const B='http://localhost:4173/'; const out=process.argv[2];
const SHOP='riser.300.300.150.18.raw.domino*6~cube.400.400.400.18.birch.domino*2';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=s=>p.evaluate(s=>{const e=document.querySelector(s); if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return r.width===0?'HIDDEN':`doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)} × ${Math.round(r.height)}`},s);
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const pressed=()=>p.evaluate(()=>[...document.querySelectorAll('.figure-pick button')].map(x=>x.innerText+(x.getAttribute('aria-pressed')==='true'?' [on]':'')).join(' | '));
 console.log('==',w,lang);
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(500); console.log(' 0 landing h',await p.evaluate(()=>document.documentElement.scrollHeight),'ov',await ov());
 // 6 configurator: a riser opens without the person, a podium with
 await p.goto(B+'?p=riser&w=300&d=300&h=150&t=18&f=raw&lang='+lang); await p.waitForTimeout(900); console.log(' 6 riser figure:',await pressed(),'| ov',await ov()); await p.screenshot({path:`${out}/config65-${w}-${lang}.png`});
 await p.goto(B+'?p=podium&w=400&d=400&h=1000&t=18&f=birch&lang='+lang); await p.waitForTimeout(900); console.log(' 6 podium figure:',await pressed());
 // 1 the order
 await p.goto(B+'?order&items='+SHOP+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 console.log(' 1 assembled line:',await tx('#assembled-line'),'|',await bx('#assembled-line'));
 console.log(' 2 finish fold open?',await p.evaluate(()=>document.getElementById('same-finish-fold')?.open),'| summary:',await tx('#same-finish-summary'),'|',await bx('#same-finish-summary'),'| select',await bx('#same-finish-select'));
 console.log(' 3 more choices:',await p.evaluate(()=>document.querySelector('details.more-choices .more-title').innerText),'| open',await p.evaluate(()=>document.querySelector('details.more-choices').open));
 await p.screenshot({path:`${out}/order65-${w}-${lang}.png`,fullPage:true});
 await p.click('#assembled-goto'); await p.waitForTimeout(250); console.log(' 1 after goto: more open',await p.evaluate(()=>document.querySelector('details.more-choices').open),'| focus in packing',await p.evaluate(()=>!!document.activeElement.closest('#packing-choices')),'| focused:',await p.evaluate(()=>document.activeElement.innerText));
 await p.click('#packing-choices button:nth-child(2)'); await p.waitForTimeout(100); console.log(' 1 flat chosen:',await tx('#assembled-line')); await p.click('#packing-choices button:nth-child(1)');
 await p.click('#same-finish-summary'); await p.waitForTimeout(100); await p.selectOption('#same-finish-select','birch'); await p.click('#same-finish-apply'); await p.waitForTimeout(150);
 console.log(' 2 after apply:',await tx('#same-finish'),'| fold gone',await p.evaluate(()=>!document.getElementById('same-finish-fold')),'| undo',await bx('#same-finish-undo'));
 await p.click('#same-finish-undo'); await p.waitForTimeout(150); console.log(' 2 after undo: fold back',await p.evaluate(()=>!!document.getElementById('same-finish-fold')),'| focus on',await p.evaluate(()=>document.activeElement.id||document.activeElement.tagName));
 // 5 order sheet before sending
 const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#order-sheet-send')]); const f=`${out}/sheet65-${w}-${lang}.html`; await dl.saveAs(f); const sheet=fs.readFileSync(f,'utf8');
 console.log(' 5 sheet has unloading:',/Unloaded at the street door \(standard\)|Lossas vid porten \(standard\)/.test(sheet),'| assembled:',/>Assembled<|>Monterade</.test(sheet)||/Assembled|Monterade/.test(sheet));
 await p.click('#access-choices button:nth-child(2)'); const [dl2]=await Promise.all([p.waitForEvent('download'),p.click('#order-sheet-send')]); await dl2.saveAs(f); console.log(' 5 sheet with dock:',/Unloaded at your loading dock \(standard\)|Lossas vid er lastkaj \(standard\)/.test(fs.readFileSync(f,'utf8'))); await p.click('#access-choices button:nth-child(1)');
 await p.click('#handover-collect'); const [dl3]=await Promise.all([p.waitForEvent('download'),p.click('#order-sheet-send')]); await dl3.saveAs(f); console.log(' 5 sheet when collected has no unloading:',!/Unloaded at|Lossas vid/.test(fs.readFileSync(f,'utf8'))); await p.click('#handover-deliver');
 // 4 fill and send
 await p.fill('input[name="organisation"]','Exempelbutiken AB'); await p.fill('input[name="name"]','Exempel Butiksägare'); await p.fill('input[name="email"]','butik@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 252 20 Helsingborg');
 console.log(' 4 before send h',await p.evaluate(()=>document.documentElement.scrollHeight),'ov',await ov());
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}); await p.waitForTimeout(200);
 console.log(' 4 sent, posts',posts.length,'| line:',await tx('#done-nothing-to-do'),'|',await bx('#done-nothing-to-do'),'| ov',await ov()); await p.screenshot({path:`${out}/done65-${w}-${lang}.png`,fullPage:true});
 // 4b a private buyer in Swedish reads "Du"
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+SHOP+'&buyer=private&lang='+lang); await p.waitForSelector('form');
 await p.fill('input[name="name"]','Exempel Person'); await p.fill('input[name="email"]','person@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 252 20 Helsingborg'); await p.check('#consumer-ack');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).then(async()=>console.log(' 4b private:',await tx('#done-nothing-to-do'))).catch(async()=>console.log(' 4b private NOT SENT, invalid:',await p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id).join(','))));
 console.log(' dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1).join(',')||0}),'| errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
