// Session 62 check walk (student, private buyer, class order). Usage: node walk-62.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2]; const fs=require('fs');
const CLASS='podium.300.300.900.18.raw.domino*1~podium.400.400.1000.18.raw.domino*2';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true,permissions:['clipboard-read','clipboard-write']}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=async s=>{const e=await p.$(s); const r=e&&await e.boundingBox(); return r?`x${Math.round(r.x)} y${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`:'NONE'};
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const clip=()=>p.evaluate(()=>navigator.clipboard.readText());
 console.log('==',w,lang);
 // 1 landing, Students tab
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(500);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/^(Students|Studenter)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(200);
 const st=await tx('#students'); console.log(' 1 no discount line:',(st.match(/(There is no student discount|Det finns ingen studentrabatt)[^.]*\.[^.]*\./)||['NONE'])[0],'| class line:',(st.match(/(Copy a message with the link|Kopiera ett meddelande med länken)/)||['NONE'])[0],'ov',await ov());
 // 2 class order, private
 await p.goto(B+'?order&items='+CLASS+'&buyer=private&lang='+lang); await p.waitForSelector('form');
 await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 await p.evaluate(()=>{[...document.querySelectorAll('button')].filter(x=>/^\+ (Add a label|Lägg till en egen etikett)/.test(x.textContent.trim())).forEach(x=>x.click())}); await p.waitForTimeout(200);
 await p.fill('input[name="mark-1"]','Anna'); await p.fill('input[name="mark-2"]','Bo + Cia'); await p.waitForTimeout(150);
 console.log(' 2 together:',await tx('#handoff summary'),'|',(await tx('#handoff p')).slice(0,120));
 console.log(' 2 message button:',await tx('#order-link-message'),await bx('#order-link-message'),'| link button',await bx('#handoff .order-link'),'| hint:',await tx('#order-link-message-hint'));
 await p.click('#order-link-message'); await p.waitForTimeout(150); const msg=await clip(); console.log(' 2 after click:',await tx('#order-link-message')); console.log(' 2 message:\n'+msg.split('\n').map(l=>'    '+l).join('\n'));
 // the link at the end of the message opens the same order
 const link=msg.trim().split('\n').pop(); const p2=await ctx.newPage(); await p2.goto(link+'&lang='+lang); await p2.waitForSelector('form'); console.log(' 2 link opens: marks',await p2.evaluate(()=>[...document.querySelectorAll('input[name^="mark-"]')].map(x=>x.value).join(' | ')),'| private pressed',await p2.evaluate(()=>{const b=[...document.querySelectorAll('button[aria-pressed]')].find(x=>/^(Private|Privatperson)/.test(x.textContent.trim())); return b&&b.getAttribute('aria-pressed')})); await p2.close();
 // 3 whole-order OBJ
 console.log(' 3 obj button:',await tx('#order-obj'),await bx('#order-obj'),'| hint:',await tx('#order-obj-hint'));
 { const [d]=await Promise.all([p.waitForEvent('download'),p.click('#order-obj')]); const f=`${out}/order62-${w}.obj`; await d.saveAs(f); const t=fs.readFileSync(f,'utf8'); console.log(' 3 obj file:',d.suggestedFilename(),'| first line:',t.split('\n')[0],'| groups:',(t.match(/^g .*$/gm)||[]).join(', '),'| v',(t.match(/^v /gm)||[]).length,'f',(t.match(/^f /gm)||[]).length); }
 // 4 remove line 2 and put it back; wording has one colon; an open empty label field stays on its line
 await p.goto(B+'?order&items=podium.300.300.900.18.raw.domino*1~podium.400.400.1000.18.raw.domino*1~podium.500.500.900.18.raw.domino*1&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^\+ (Add a label|Lägg till en egen etikett)/.test(x.textContent.trim())); bt[0].click(); }); await p.waitForTimeout(150); await p.fill('input[name="mark-1"]','P-01');
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^\+ (Add a label|Lägg till en egen etikett)/.test(x.textContent.trim())); bt[bt.length-1].click(); }); await p.waitForTimeout(150);
 console.log(' 4 open label fields before:',await p.evaluate(()=>[...document.querySelectorAll('input[name^="mark-"]')].map(x=>x.name).join(',')));
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^(Remove|Ta bort)/.test((x.textContent||'').trim())||/^(Remove|Ta bort)/.test(x.getAttribute('aria-label')||'')); bt[0].click()}); await p.waitForTimeout(250);
 console.log(' 4 removed note:',await tx('#line-removed'));
 await p.click('#line-removed-undo'); await p.waitForTimeout(250); console.log(' 4 after undo:',await tx('#line-removed'),'| label fields:',await p.evaluate(()=>[...document.querySelectorAll('input[name^="mark-"]')].map(x=>x.name+'='+x.value).join(',')));
 // 5 company hand-over message
 await p.goto(B+'?order&items='+CLASS+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true)); await p.fill('#project-name','Vårutställning'); await p.click('#order-link-message'); await p.waitForTimeout(150); console.log(' 5 company message first line:',(await clip()).split('\n')[0],'ov',await ov());
 // 6 send as a private student who collects
 await p.goto(B+'?order&items='+CLASS+'&buyer=private&c=deadline.2027-05-20&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 await p.fill('input[name="name"]:visible','Exempel Student'); await p.fill('input[name="email"]:visible','student@example.com');
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Collection near Malmö|Hämtning nära Malmö)/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(200);
 await p.check('input[name="consumerAck"]');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).then(()=>console.log(' 6 sent, posts',posts.length)).catch(async()=>console.log(' 6 NOT SENT',await p.evaluate(()=>[...document.querySelectorAll(':invalid')].map(e=>e.name||e.id).join(','))));
 console.log(' 6 ov',await ov()); await p.screenshot({path:`${out}/sent62-${w}-${lang}.png`,fullPage:true});
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
