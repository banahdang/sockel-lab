// Session 66 check walk (architecture office employee: three podiums in two heights and a display table for a client's showroom, company, delivered). Usage: node walk-66.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
// Positions are DOCUMENT coordinates (left + scrollX, top + scrollY), the page as it opens (no fold opened unless the step says so).
const { chromium } = require('playwright'); const fs=require('fs'); const B='http://localhost:4173/'; const out=process.argv[2];
const ARCH='podium.400.400.900.18.birch.domino*2~podium.400.400.1100.18.birch.domino*1~table.1800.800.750.18.birch.domino*1';
const SHOP='riser.300.300.150.18.raw.domino*6~cube.400.400.400.18.birch.domino*2';
const ANS='answer=SK-20270101-AB12-Q1&total=28450&until=2027-01-20&n=4&ho=d&fr=1200&rd=2027-02-12&pd=30&pk=podium.3~table.1&pn=Kv%20Exempel%2C%20showroom';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=s=>p.evaluate(s=>{const e=document.querySelector(s); if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return (r.width===0||!e.checkVisibility({contentVisibilityAuto:true,visibilityProperty:true}))?'HIDDEN':`doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)} x ${Math.round(r.height)}`},s);
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const h=()=>p.evaluate(()=>document.documentElement.scrollHeight);
 const open=s=>p.evaluate(s=>document.querySelector(s)?.open,s);
 console.log('==',w,lang);
 await p.goto(B+'?lang='+lang); await p.waitForTimeout(500); console.log(' 0 landing h',await h(),'ov',await ov());
 console.log(' 10 step 03:',await p.evaluate(()=>{const e=[...document.querySelectorAll('.step-no')].find(x=>x.innerText==='03')?.parentElement; if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return e.querySelector('p').innerText+` | doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)} x ${Math.round(r.height)}`}));
 // the shop order of session 65, for the length comparison (was 5 858 px at 390 sv)
 await p.goto(B+'?order&items='+SHOP+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300); console.log(' 0 SHOP order h',await h());
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()});
 await p.goto(B+'?order&items='+ARCH+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 console.log(' 0 ARCH order h',await h(),'ov',await ov());
 // 1 the folded group
 console.log(' 1 special fold open?',await open('#special-cases'),'| title:',await tx('#special-cases .more-title'),'| hint:',await tx('#special-cases-hint'),'|',await bx('#special-cases-summary'));
 console.log(' 1 closed: reference',await bx('input[name="reference"]'),'| copy',await bx('#copy-to'),'| quote-by',await bx('#quote-by'),'| travel',await bx('#travel-choices'));
 await p.screenshot({path:`${out}/order66-${w}-${lang}.png`,fullPage:true});
 await p.click('#special-cases-summary'); await p.waitForTimeout(150);
 console.log(' 1 open: reference',await bx('input[name="reference"]'),'| copy',await bx('#copy-to'),'| quote-by',await bx('#quote-by'),'| travel',await bx('#travel-choices'));
 await p.fill('input[name="reference"]','PO 4471'); await p.fill('#copy-to','kollega@example.com'); await p.waitForTimeout(100);
 console.log(' 2 hint after two fields:',await tx('#special-cases-hint'));
 // 3 e-invoice: the reference moves into the open and keeps its value
 await p.click('#invoice-peppol'); await p.waitForTimeout(150);
 console.log(' 3 peppol: reference inside fold?',await p.evaluate(()=>!!document.querySelector('#special-cases input[name="reference"]')),'| value',await p.inputValue('input[name="reference"]'),'| hint:',await tx('#special-cases-hint'));
 await p.click('#invoice-email'); await p.waitForTimeout(150); console.log(' 3 back to e-mail: inside fold?',await p.evaluate(()=>!!document.querySelector('#special-cases input[name="reference"]')),'| value',await p.inputValue('input[name="reference"]'));
 // 4 a closed fold with a bad address opens on send
 await p.fill('input[name="organisation"]','Exempel Arkitekter AB'); await p.fill('input[name="name"]','Exempel Arkitekt'); await p.fill('input[name="email"]','arkitekt@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 211 34 Malmö');
 await p.fill('#copy-to','kollega'); await p.click('#special-cases-summary'); await p.waitForTimeout(100); const closed=await open('#special-cases');
 await p.click('form button.primary'); await p.waitForTimeout(300); console.log(' 4 bad copy address: fold was open',closed,'-> after send press open',await open('#special-cases'),'| sent?',!!(await p.$('#order-done-heading')),'| posts',posts.length);
 await p.fill('#copy-to','kollega@example.com');
 // 5 files: the sheet in the open, print and CAD in the fold
 console.log(' 5 order sheet',await bx('#order-sheet'),'| downloads fold open?',await open('#order-downloads'),'| title:',await tx('#order-downloads summary'),'| dxf',await bx('#order-dxf'));
 await p.click('#order-downloads summary'); await p.waitForTimeout(100); const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#order-dxf')]); const f=`${out}/order66-${w}.dxf`; await dl.saveAs(f); console.log(' 5 dxf downloaded bytes',fs.statSync(f).size,'| print button in fold',await p.evaluate(()=>[...document.querySelectorAll('#order-downloads button')].length));
 await p.click('#order-downloads summary');
 // 6 flat-packed and back
 await p.click('#assembled-goto'); await p.waitForTimeout(250); await p.click('#packing-choices button:nth-child(2)'); await p.waitForTimeout(100);
 console.log(' 6 flat:',await tx('#assembled-line'),'| back',await bx('#assembled-back'));
 await p.click('#assembled-back'); await p.waitForTimeout(200); console.log(' 6 after back:',await tx('#assembled-line'),'| focus on',await p.evaluate(()=>document.activeElement?.id),'| packing on:',await p.evaluate(()=>document.querySelector('#packing-choices button.on')?.innerText));
 console.log(' 7 before send h',await h(),'ov',await ov());
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}); await p.waitForTimeout(200);
 const post=posts[posts.length-1]||''; console.log(' 7 sent, posts',posts.length,'| reference in post',/PO(\+|%20)4471/.test(post),'| copyTo in post',/kollega(%40|@)example/.test(post),'| ov',await ov()); await p.screenshot({path:`${out}/done66-${w}-${lang}.png`,fullPage:true});
 // 8 private buyer: the fold has no organisation fields
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+ARCH+'&buyer=private&lang='+lang); await p.waitForSelector('form');
 console.log(' 8 private: title:',await tx('#special-cases .more-title'),'| hint:',await tx('#special-cases-hint'),'| reference field',await p.evaluate(()=>!!document.querySelector('form.order-form input[name="reference"]')),'| h',await h());
 // 9 the answer page names the project and the kinds
 await p.goto(B+'?'+ANS+'&lang='+lang); await p.waitForTimeout(400);
 console.log(' 9 answer project:',await tx('#answer-summary-project'),'|',await bx('#answer-summary-project'),'| pieces:',await tx('#answer-summary-pieces'),'| ov',await ov()); await p.screenshot({path:`${out}/answer66-${w}-${lang}.png`,fullPage:true});
 await p.goto(B+'?'+ANS.replace('podium.3','podium.9')+'&lang='+lang); await p.waitForTimeout(300); console.log(' 9 kinds that do not add up: summary',await bx('#answer-summary'));
 console.log(' dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1).join(',')||0}),'| errors',errs.length,errs.slice(0,3)); await ctx.close(); }
await b.close();})();
