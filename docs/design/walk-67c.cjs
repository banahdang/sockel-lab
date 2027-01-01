// Session 67 exploratory walk, part 3: private student collects, gives the opening day, sends. Usage: node walk-67c.cjs <out dir>
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv']]){ const ctx=await b.newContext({viewport:{width:w,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const h=()=>p.evaluate(()=>document.documentElement.scrollHeight);
 const shot=async n=>p.screenshot({path:`${out}/${n}-${w}-${lang}.png`,fullPage:true});
 console.log('==',w,lang);
 await p.goto(B+'?order&items=podium.300.300.900.18.raw.domino*1&buyer=private&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Collection near Malmö|Hämtning nära Malmö)/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(250);
 console.log(' collect: h',await h(),'| form text:',await p.evaluate(()=>document.querySelector('form').innerText.replace(/\s+/g,' ').slice(0,2600)));
 console.log(' summary zone:',await p.evaluate(()=>{const t=document.body.innerText.replace(/\s+/g,' '); const i=t.search(/Subtotal|Delsumma/); return t.slice(i,i+900)}));
 const d=await p.$('input[type=date]'); console.log(' date inputs:',await p.evaluate(()=>[...document.querySelectorAll('input[type=date]')].map(e=>(e.id||e.name)+(e.checkVisibility()?'':'(hidden)')).join(', ')));
 await p.evaluate(()=>{const e=[...document.querySelectorAll('input[type=date]')].find(e=>e.checkVisibility()); e.focus()}); await p.keyboard.type(lang==='en'?'05202027':'2027-05-20').catch(()=>{}); 
 await p.evaluate(()=>{const e=[...document.querySelectorAll('input[type=date]')].find(e=>e.checkVisibility()); const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(e,'2027-05-20'); e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true}));}); await p.waitForTimeout(300);
 console.log(' after date:',await p.evaluate(()=>{const t=document.body.innerText.replace(/\s+/g,' '); return (t.match(/[^.]*(20 May|20 maj)[^.]*\.[^.]*\.[^.]*\./g)||[]).join(' || ')}));
 await p.fill('input[name="name"]:visible','Exempel Student'); await p.fill('input[name="email"]:visible','student@example.com');
 await shot('order-filled');
 await p.click('form button.primary'); await p.waitForTimeout(400); console.log(' first press sent?',!!(await p.$('#order-done-heading')),'| invalid:',await p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id).join(',')),'| focus',await p.evaluate(()=>document.activeElement?.name||document.activeElement?.id),'| left box:',await p.evaluate(()=>document.querySelector('#fields-left,[id*=left]')?.innerText||'none'));
 await p.check('input[name="consumerAck"]'); await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000});
 await p.waitForTimeout(300); console.log(' sent h',await h(),'ov',await ov(),'| text:',await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,3500))); await shot('sent');
 console.log(' post:',decodeURIComponent((posts[0]||'').replace(/\+/g,' ')).slice(0,1800));
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
