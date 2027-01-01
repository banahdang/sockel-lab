// Session 67 exploratory walk (student before a degree show: one plinth, pays herself, collects). Usage: node walk-67a.cjs <out dir> (vite preview on 4173). POSTs are intercepted.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv']]){ const ctx=await b.newContext({viewport:{width:w,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const h=()=>p.evaluate(()=>document.documentElement.scrollHeight);
 const shot=async n=>p.screenshot({path:`${out}/${n}-${w}-${lang}.png`,fullPage:true});
 console.log('==',w,lang);
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(600); console.log(' landing h',await h(),'ov',await ov());
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/^(Students|Studenter)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(200);
 console.log(' students:',await p.evaluate(()=>{const e=document.querySelector('#students'); const r=e.getBoundingClientRect(); return `doc y ${Math.round(r.top+scrollY)} h ${Math.round(r.height)} | `+e.innerText.replace(/\s+/g,' ')}));
 await shot('landing');
 await p.evaluate(()=>{const t=[...document.querySelectorAll('#students a, #students button')].find(x=>/^(Start from the lowest|Börja med podiet)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForTimeout(900);
 console.log(' config url',p.url(),'h',await h(),'ov',await ov()); await shot('config');
 console.log(' config text:',await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,2500)));
 console.log(' config buttons:',await p.evaluate(()=>[...document.querySelectorAll('button,a.primary,a.button')].map(x=>x.innerText.trim().replace(/\s+/g,' ')).filter(Boolean).join(' | ').slice(0,1500)));
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
