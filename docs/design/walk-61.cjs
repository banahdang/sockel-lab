// Session 61 check walk (architecture office + purchaser). Usage: node walk-61.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
const ARCH='table.1800.900.750.18.birch.domino*1~podium.300.300.900.18.birch.domino*1~podium.300.300.1000.18.birch.domino*1~podium.300.300.1100.18.birch.domino*1~podium.300.300.1200.18.birch.domino*1';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true,permissions:['clipboard-read','clipboard-write']}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=async s=>{const e=await p.$(s); const r=e&&await e.boundingBox(); return r?`x${Math.round(r.x)} y${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`:'NONE'};
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const clip=()=>p.evaluate(()=>navigator.clipboard.readText());
 console.log('==',w,lang);
 const open=async(extra='')=>{ await p.goto(B+'?order&items='+ARCH+extra+'&lang='+lang); await p.waitForSelector('form'); };
 // 1 date verdict: delivery, opening 31 March, receive by 21 March
 await open('&c=deadline.2027-03-31~receiveBy.2027-03-21&pn=Competition%20G%C3%B6teborg');
 console.log(' 1 verdict (opening+receive):',await tx('#strip-verdict'),'|',await bx('#strip-date'));
 console.log(' 1 copy button:',await tx('#strip-copy'),'|',await bx('#strip-copy')); await p.click('#strip-copy'); await p.waitForTimeout(150); console.log(' 1 copied text:',(await clip()).slice(0,200));
 // 6 project remove + undo (linked order)
 console.log(' 6 link-loaded:',(await tx('.link-loaded')).slice(0,110)); await p.click('#link-project-clear'); await p.waitForTimeout(150);
 console.log(' 6 after remove:',await tx('#link-project-removed'),'| undo:',await tx('#link-project-undo'),await bx('#link-project-undo'),'| focus on undo:',await p.evaluate(()=>document.activeElement&&document.activeElement.id));
 await p.click('#link-project-undo'); await p.waitForTimeout(150); console.log(' 6 after undo:',await tx('#link-project'));
 // 2 opening only
 await open('&c=deadline.2027-03-31'); console.log(' 2 verdict (opening only):',await tx('#strip-verdict'));
 // 5 remove a line and put it back
 await open(); await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 const marks=await p.$$('button'); 
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^\+ (Add a label|Lägg till en egen etikett)/.test(x.textContent.trim())); bt.forEach(x=>x.click())}); await p.waitForTimeout(200);
 for(let i=1;i<=5;i++){ const inp=await p.$(`input[name="mark-${i}"]`); if(inp) await inp.fill(i===1?'T-01':'P-0'+(i-1)); }
 await p.waitForTimeout(150);
 const before=await p.evaluate(()=>document.querySelectorAll('input[name^="mark-"]').length);
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^(Remove|Ta bort)/.test((x.textContent||'').trim())||/^(Remove|Ta bort)/.test(x.getAttribute('aria-label')||'')); bt[4]&&bt[4].click()}); await p.waitForTimeout(250);
 console.log(' 5 removed note:',await tx('#line-removed'),'|',await bx('#line-removed-undo'),'| lines',before,'->',await p.evaluate(()=>document.querySelectorAll('input[name^="mark-"]').length));
 await p.click('#line-removed-undo'); await p.waitForTimeout(250); console.log(' 5 after undo:',await tx('#line-removed'),'| lines',await p.evaluate(()=>document.querySelectorAll('input[name^="mark-"]').length),'| last mark',await p.evaluate(()=>{const a=[...document.querySelectorAll('input[name^="mark-"]')]; return a[a.length-1].value}));
 // 7 drawings: label first
 { const [d]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].find(x=>/all drawings in one file|alla ritningar i en fil/i.test(x.textContent)); bt.click()})]); const f=`${out}/drawings61-${w}.svg`; await d.saveAs(f); const t=require('fs').readFileSync(f,'utf8'); console.log(' 7 svg title:',(t.match(/P-01 · [^<]{0,60}/)||['NONE'])[0]); }
 { const [d]=await Promise.all([p.waitForEvent('download'),p.click('#order-dxf')]); const f=`${out}/drawings61-${w}.dxf`; await d.saveAs(f); const t=require('fs').readFileSync(f,'utf8'); console.log(' 7 dxf title:',(t.match(/P-01 [^\n]{0,50}/)||['NONE'])[0]); }
 // 3 hand-over link carries quote day and travel
 await p.evaluate(()=>{const s=document.querySelector('#handoff summary'); s&&s.click()}); 
 console.log(' 6b handoff on a linked order:',await tx('#handoff summary'),'|',await bx('#handoff')); await p.fill('#quote-by','2027-01-20');
 await p.click('#travel-packaging'); await p.waitForTimeout(200);
 await p.evaluate(()=>{const d=document.querySelector('#handoff'); if(d) d.open=true}); await p.click('#handoff .order-link'); await p.waitForTimeout(200); const link=await clip(); console.log(' 3 handoff link tail:',link.replace(/^.*items=[^&]*/,''));
 console.log(' 3 hint:',await tx('#handoff .muted.small:last-of-type'));
 const ctx2=await b.newContext({viewport:{width:w,height:844}}); const p2=await ctx2.newPage(); await p2.goto(link+'&lang='+lang); await p2.waitForSelector('form');
 console.log(' 3 opened: quoteBy',await p2.evaluate(()=>{const i=document.querySelector('#quote-by'); return i&&i.value}),'| travel pressed',await p2.evaluate(()=>document.querySelector('#travel-packaging').getAttribute('aria-pressed')),'| marks',await p2.evaluate(()=>[...document.querySelectorAll('input[name^="mark-"]')].map(x=>x.value).join(','))); await ctx2.close();
 // send as a public purchaser with cable for P-02 and 40 kg
 await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 await p.fill('input[name="organisation"]:visible','Exempel kommun'); await p.fill('input[name="name"]:visible','Inköp Exempel'); await p.fill('input[name="email"]:visible','inkop@example.com'); await p.fill('textarea[name="deliveryAddress"]:visible','Exempelgatan 2\n411 00 Göteborg');
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].find(x=>/notch at the floor|urtag vid golvet/i.test(x.textContent)); bt&&bt.click()}); await p.waitForTimeout(150);
 const cp=await p.$('input[name="cablePieces"]:visible'); if(cp) await cp.fill('P-02'); else console.log(' cablePieces field NONE');
 const hv=await p.$('input[name="heaviestObjectKg"]:visible'); if(hv) await hv.fill('40'); else console.log(' heaviest field NONE');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).catch(async()=>console.log(' NOT SENT',await p.evaluate(()=>[...document.querySelectorAll(':invalid')].map(e=>e.name||e.id).join(','))));
 await p.click('#done-link-btn'); await p.waitForTimeout(200); console.log(' 4 done link tail:',(await clip()).replace(/^.*items=[^&]*/,''),'| posts',posts.length,'ov',await ov());
 await p.screenshot({path:`${out}/sent61-${w}-${lang}.png`,fullPage:true});
 // 8 answer page line
 await p.goto(B+'?answer&lang='+lang); await p.waitForTimeout(500); console.log(' 8 answer check:',await tx('#answer-designer-check'),'|',await bx('#answer-designer-check'),'ov',await ov());
 // 9 same-finish focus
 await p.goto(B+'?order&items=riser.400.250.150.18.raw.domino*3~cube.400.400.400.18.birch.domino*2&lang='+lang); await p.waitForSelector('#same-finish'); await p.selectOption('#same-finish-select','birch'); await p.click('#same-finish-apply'); await p.waitForTimeout(200); console.log(' 9 focus after apply:',await p.evaluate(()=>document.activeElement.id)); await p.click('#same-finish-undo'); await p.waitForTimeout(200); console.log(' 9 focus after undo:',await p.evaluate(()=>document.activeElement.id),'ov',await ov());
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
