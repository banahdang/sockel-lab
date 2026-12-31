// Session 64 check walk (commercial gallery owner: three plinths and a bench for a sculpture show, delivered to a gallery with a loading dock). Usage: node walk-64.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
// Positions are DOCUMENT coordinates (left + scrollX, top + scrollY).
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
const GAL='podium.400.400.1100.18.oil.domino*3~bench.1500.400.450.24.oil.domino*1';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=s=>p.evaluate(s=>{const e=document.querySelector(s); if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return r.width===0?'HIDDEN':`doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)} × ${Math.round(r.height)}`},s);
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 console.log('==',w,lang);
 // 0 landing and configurator
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(500); console.log(' 0 landing h',await p.evaluate(()=>document.documentElement.scrollHeight),'ov',await ov());
 await p.goto(B+'?p=podium&w=400&d=400&h=1100&t=18&f=oil&lang='+lang); await p.waitForTimeout(900); console.log(' 0 configurator ov',await ov()); await p.screenshot({path:`${out}/config64-${w}-${lang}.png`});
 // 1 the order, company, delivery
 await p.goto(B+'?order&items='+GAL+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 await p.evaluate(()=>document.querySelectorAll('[id^="line-more-"]').forEach(b=>b.getAttribute('aria-expanded')==='false'&&b.click())); await p.waitForTimeout(150);
 console.log(' 1 access buttons:',await p.evaluate(()=>[...document.querySelectorAll('#access-choices button')].map(b=>b.innerText+(b.getAttribute('aria-pressed')==='true'?' [on]':'')).join(' | ')),'|',await bx('#access-choices'));
 await p.click('#access-choices button:nth-child(2)'); await p.waitForTimeout(100);
 console.log(' 2 dock chosen:',await p.evaluate(()=>document.querySelector('#access-choices button:nth-child(2)').getAttribute('aria-pressed')),'| note:',await p.evaluate(()=>document.querySelector('#access-choices').nextElementSibling.innerText),'| details field',await bx('#access-details'),'| button',await bx('#access-choices button:nth-child(2)'));
 await p.click('#access-choices button:nth-child(3)'); await p.waitForTimeout(100); console.log(' 2 ground: details field',await bx('#access-details')); await p.click('#access-choices button:nth-child(2)');
 console.log(' 2b date disclosure:',await p.evaluate(()=>{const e=[...document.querySelectorAll('summary,button')].find(x=>/installation starts|installationen börjar/i.test(x.innerText)); return e?e.innerText.replace(/\s+/g,' ').trim():'NONE'}),'| access grid',await bx('#access-choices'));
 // 3 adjusted height
 await p.click('#height-add-1'); await p.waitForTimeout(150); await p.fill('#height-input-1','605'); await p.waitForTimeout(100); console.log(' 3 typed 605:',await tx('#height-hint-1'));
 await p.fill('#height-input-1','5'); await p.waitForTimeout(100); console.log(' 3 typed 5:',await tx('#height-hint-1'));
 await p.fill('#height-input-1','1104'); await p.waitForTimeout(100); console.log(' 3 typed 1104:',await tx('#height-hint-1'),'| disabled',await p.evaluate(()=>document.getElementById('height-do-1').disabled));
 await p.fill('#height-input-1','600'); await p.waitForTimeout(100); console.log(' 3 typed 600:',await tx('#height-hint-1')); await p.keyboard.press('Escape');
 // 4 link copied carries the dock
 // 5 fill and send
 await p.fill('input[name="organisation"]','Exempelgalleriet AB'); await p.fill('input[name="name"]','Exempel Gallerist'); await p.fill('input[name="email"]','galleri@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 211 00 Malmö'); await p.waitForTimeout(150);
 console.log(' 5 invalid before send:',await p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id).join(',')),'| h',await p.evaluate(()=>document.documentElement.scrollHeight),'ov',await ov());
 await p.screenshot({path:`${out}/order64-${w}-${lang}.png`,fullPage:true});
 const inv=await p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id)); for(const n of inv){ if(/orgNumber/.test(n)) await p.fill('[name="orgNumber"]','556000-0000').catch(()=>{}); }
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).then(async()=>{const post=decodeURIComponent((posts[0]||'').replace(/\+/g,' ')); console.log(' 6 sent, posts',posts.length,'| deliveryAccess:',(post.match(/deliveryAccess=([^&]*)/)||[])[1],'| record access:',(post.match(/"access":\s*"(\w+)"/)||[])[1]);}).catch(()=>console.log(' 6 NOT SENT, invalid:',inv));
 console.log(' 6 done page says:',await p.evaluate(()=>{const li=[...document.querySelectorAll('li')].find(l=>/loading dock|lastkaj/i.test(l.innerText)); return li?li.innerText:'NONE'}),'| ov',await ov());
 console.log(' 6 date disclosure:',await p.evaluate(()=>{const e=[...document.querySelectorAll('summary,button')].find(x=>/installation starts|installationen börjar/i.test(x.innerText)); return e?e.innerText.replace(/\s+/g,' '):'NONE (sent page)'}));
 await p.screenshot({path:`${out}/done64-${w}-${lang}.png`,fullPage:true});
 // 7 a link with the dock opens with the dock chosen
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+GAL+'&c=access.dock&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 console.log(' 7 link c=access.dock:',await p.evaluate(()=>[...document.querySelectorAll('#access-choices button')].map(b=>b.getAttribute('aria-pressed')).join(',')));
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
