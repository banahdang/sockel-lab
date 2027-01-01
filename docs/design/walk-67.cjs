// Session 67 check walk (student before a degree show: one plinth, pays herself, collects; then the internal screen writes the quote for an office order).
// Usage: node walk-67.cjs <out dir>  (vite preview on 4173). POSTs are intercepted. Positions are DOCUMENT coordinates, the page as it opens.
const { chromium } = require('playwright'); const fs=require('fs'); const B='http://localhost:4173/'; const out=process.argv[2];
const ONE='podium.300.300.900.18.raw.domino*1';
const ARCH='podium.400.400.900.18.birch.domino*2~podium.400.400.1100.18.birch.domino*1~table.1800.800.750.18.birch.domino*1';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=s=>p.evaluate(s=>{const e=document.querySelector(s); if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return (r.width===0||!e.checkVisibility({visibilityProperty:true}))?'HIDDEN':`doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)} x ${Math.round(r.height)}`},s);
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const h=()=>p.evaluate(()=>document.documentElement.scrollHeight);
 const body=()=>p.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));
 const on=s=>p.evaluate(s=>[...document.querySelectorAll(s+' button[aria-pressed="true"], '+s+' button.on')].map(x=>x.innerText.trim()).join('|'),s);
 const dup=()=>p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1).join(',')||0});
 console.log('==',w,lang);
 // 1 landing, Students tab: the button names the size
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(500);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/^(Students|Studenter)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(200);
 console.log(' 1 button:',await tx('#student-start'),'|',await bx('#student-start'),'| href',await p.getAttribute('#student-start','href'));
 const st=await tx('#students'); console.log(' 1 lines:',(st.match(/(The buttons below start a new order on collection[^.]*\.|Knapparna nedan börjar en ny beställning med hämtning[^.]*\.)/)||['NONE'])[0],'||',(st.match(/(What lowers it is[^.]*\.|Det som sänker det är[^.]*\.)/)||['NONE'])[0],'| ov',await ov(),'dup',await dup());
 // 2 the button -> configurator -> order opens on collection, private
 await p.click('#student-start'); await p.waitForTimeout(900);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button')].find(x=>/^(Add to order|Lägg till i beställning)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForSelector('form'); await p.waitForTimeout(400);
 const hb=await p.evaluate(()=>[...document.querySelectorAll('form button[aria-pressed="true"]')].map(x=>x.innerText.trim()).join(' | '));
 console.log(' 2 pressed in form:',hb); console.log(' 2 address field',await bx('textarea[name="deliveryAddress"]'),'| access',await bx('#access-choices'),'| door field',await bx('#narrowest-mm'),'| required:',await p.evaluate(()=>[...document.querySelectorAll('form :required')].map(e=>e.name||e.id).join(', ')),'| h',await h(),'ov',await ov());
 console.log(' 2 weight line:',await tx('.weight-line'));
 console.log(' 2 pay note has PDF:',/(as a PDF to your e-mail|som PDF till din e-post)/.test(await body()));
 if(lang==='sv'){ const t=await body(); const m=t.match(/(?<![\p{L}\d])(ni|er|era|ert|Ni|Er|Era|Ert)(?![\p{L}\d])[^.]{0,60}/gu)||[]; console.log(' 3 company form left on the private order page:',m.length,m.slice(0,6)); console.log(' 3 collect note:',await tx('#handover-note'),'| times label:',(t.match(/Vilka dagar och tider kan \S+ hämta\?/)||['NONE'])[0],'| skip link:',await tx('.skip-link')); }
 await p.screenshot({path:`${out}/order67-${w}-${lang}.png`,fullPage:true});
 // 4 one press changes to delivery: address and three ways of unloading (no loading dock for a private buyer), door field back
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Delivery|Leverans)$/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(250);
 console.log(' 4 delivery: address',await bx('textarea[name="deliveryAddress"]'),'| access buttons:',await p.evaluate(()=>[...document.querySelectorAll('#access-choices button')].map(x=>x.innerText.trim()).join(' | ')),'| door field',await bx('#narrowest-mm'));
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Company or organisation|Företag eller organisation)/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(250);
 console.log(' 4 as organisation: access buttons:',await p.evaluate(()=>[...document.querySelectorAll('#access-choices button')].length));
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Private|Privatperson)$/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(200);
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Collection near Malmö|Hämtning nära Malmö)/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(250);
 // 5 send
 await p.fill('input[name="name"]:visible','Exempel Student'); await p.fill('input[name="email"]:visible','student@example.com'); await p.check('input[name="consumerAck"]');
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}); await p.waitForTimeout(300);
 const post=decodeURIComponent((posts[posts.length-1]||'').replace(/\+/g,' ')); console.log(' 5 sent: posts',posts.length,'| handover',(post.match(/handover=[a-z]+/)||[])[0],'| customerType',(post.match(/customerType=[a-z]+/)||[])[0],'| ov',await ov(),'dup',await dup());
 if(lang==='sv'){ const t=await body(); const m=t.match(/(?<![\p{L}\d])(ni|er|era|ert|Ni|Er|Era|Ert)(?![\p{L}\d])[^.]{0,60}/gu)||[]; console.log(' 5 company form left on the sent page:',m.length,m.slice(0,6),'|',(t.match(/Du betalar mot faktura[^.;]*/)||['NONE'])[0],'|',await tx('#done-choices-title, .done-choices h3')); }
 await p.screenshot({path:`${out}/sent67-${w}-${lang}.png`,fullPage:true});
 // 6 a company in Swedish keeps "ni"; a company order does not start on collection from an ordinary link
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+ARCH+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 console.log(' 6 organisation: skip link:',await tx('.skip-link'),'| address',await bx('textarea[name="deliveryAddress"]'),'| access buttons',await p.evaluate(()=>[...document.querySelectorAll('#access-choices button')].length),'| weight line:',(await tx('.weight-line')).slice(0,200));
 // 7 a tab that already holds choices is not changed by hand=collect
 const before=await p.evaluate(()=>sessionStorage.getItem('sockel-order-choices-v1')); await p.goto(B+'?p=podium&hand=collect&lang='+lang); await p.waitForTimeout(500);
 console.log(' 7 stored choices before',JSON.stringify(before),'after a hand=collect link',JSON.stringify(await p.evaluate(()=>sessionStorage.getItem('sockel-order-choices-v1'))));
 await p.evaluate(()=>{sessionStorage.clear()}); await p.goto(B+'?p=podium&hand=collect&lang='+lang); await p.waitForTimeout(500); console.log(' 7 empty tab after a hand=collect link',JSON.stringify(await p.evaluate(()=>sessionStorage.getItem('sockel-order-choices-v1'))));
 // 8 internal screen: the quote written from a received request carries the kinds and the project name in its answer link
 if(w===1280){ await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+ARCH+'&buyer=organisation&lang=en'); await p.waitForSelector('form');
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true)); await p.fill('#project-name','Kv Exempel, showroom');
  await p.fill('input[name="organisation"]','Exempel Arkitekter AB'); await p.fill('input[name="name"]','Exempel Arkitekt'); await p.fill('input[name="email"]','arkitekt@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 211 34 Malmö');
  const n0=posts.length; await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}); const raw=posts[n0]||''; const rec=new URLSearchParams(raw).get('orderRecord')||''; console.log(' 8 request sent, orderRecord chars',rec.length);
  await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&internal&lang=en'); await p.waitForSelector('#record-paste'); await p.fill('#record-paste',rec); await p.waitForTimeout(400);
  console.log(' 8 quote form fields:',await p.evaluate(()=>[...document.querySelectorAll('.quote-form input, .quote-form textarea')].map(e=>e.id).join(', ')));
  await p.fill('#q-customer','Exempel Arkitekter AB\nExempelgatan 1, 211 34 Malmö'); 
  for(const id of await p.evaluate(()=>[...document.querySelectorAll('.quote-form input[id^="q-amount-"]')].map(e=>e.id))) await p.fill(`[id="${id}"]`,'1200');
  for(const id of await p.evaluate(()=>[...document.querySelectorAll('.quote-form input[id^="q-words-"]')].map(e=>e.id))) await p.fill(`[id="${id}"]`,'Specimen answer for the walk.');
  await p.fill('#q-ready','2027-03-12'); await p.fill('#q-valid','2027-01-29'); if(await p.$('#q-paydays')) await p.fill('#q-paydays','30'); await p.fill('#q-tolerance','1');
  console.log(' 8 missing line:',await tx('#quote-missing'));
  if(await p.evaluate(()=>!document.querySelector('#quote-final').disabled)){ const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#quote-final')]); const f=`${out}/quote67.html`; await dl.saveAs(f); const html=fs.readFileSync(f,'utf8'); const link=(html.match(/href="([^"]*answer=[^"]*)"/)||[])[1]||'NONE'; console.log(' 8 quote file',dl.suggestedFilename(),fs.statSync(f).size,'bytes | answer link:',link.replace(/&amp;/g,'&'));
   const q=link.replace(/&amp;/g,'&').split('?')[1]||''; await p.goto(B+'?'+q); await p.waitForTimeout(400); console.log(' 8 answer page: project:',await tx('#answer-summary-project'),'| pieces:',await tx('#answer-summary-pieces')); await p.screenshot({path:`${out}/answer67-1280-en.png`,fullPage:true}); }
  else console.log(' 8 quote button disabled');
 }
 console.log(' errors',errs.length,errs.slice(0,3)); await ctx.close(); }
await b.close();})();
