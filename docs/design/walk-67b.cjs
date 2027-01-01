// Session 67 exploratory walk, part 2: from the configurator to the order page as a private student who collects. Usage: node walk-67b.cjs <out dir>
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv']]){ const ctx=await b.newContext({viewport:{width:w,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const h=()=>p.evaluate(()=>document.documentElement.scrollHeight);
 const shot=async n=>p.screenshot({path:`${out}/${n}-${w}-${lang}.png`,fullPage:true});
 console.log('==',w,lang);
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(400);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/^(Students|Studenter)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(200);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('#students a, #students button')].find(x=>/^(Start from the lowest|Börja med podiet)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(900);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button')].find(x=>/^(Add to order|Lägg till i beställning)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(600);
 console.log(' after add url',p.url(),'| text near:',await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').match(/.{0,200}(In your order|I beställningen|Go to order|Till beställningen|Review|order \(1\)).{0,200}/i)?.[0]||'no match'));
 await shot('added');
 await p.evaluate(()=>{const t=[...document.querySelectorAll('a,button')].find(x=>/(Go to|Review|Till|Granska|Your order|Din beställning|order \(|beställning \()/i.test(x.textContent.trim())&&!/Add|Lägg/.test(x.textContent)); console.log(t&&t.textContent); t&&t.click()}); await p.waitForTimeout(800);
 console.log(' order url',p.url(),'h',await h(),'ov',await ov());
 await shot('order0');
 console.log(' order text:',await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ')));
 console.log(' required:',await p.evaluate(()=>[...document.querySelectorAll('form :required')].map(e=>e.name||e.id).join(', ')));
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
