// Session 63 check walk (exhibition technician of a municipal hall, order opened from a colleague's link). Usage: node walk-63.cjs <out dir>  (vite preview on 4173). POSTs are intercepted.
// Positions are DOCUMENT coordinates (top + scrollY), as verification 62 asked.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
const HALL='podium.400.400.1000.18.white.domino*4*P-01~podium.600.600.800.18.white.domino*2*P-05~podium.300.300.1200.18.white.domino*1*P-07~bench.1500.400.450.24.oil.domino*2';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=s=>p.evaluate(s=>{const e=document.querySelector(s); if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return r.width===0?'HIDDEN':`doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)}x${Math.round(r.height)}`},s);
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 console.log('==',w,lang);
 await p.goto(B+'?order&items='+HALL+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 await p.evaluate(()=>document.querySelectorAll('[id^="line-more-"]').forEach(b=>b.getAttribute('aria-expanded')==='false'&&b.click())); await p.waitForTimeout(150);
 console.log(' 1 link box:',await tx('#link-status'),'|',await bx('#link-status'));
 console.log(' 2 mark-all:',await tx('#mark-all-1'),'|',await bx('#mark-all-1'),'| line 3 (qty 1):',await tx('#mark-all-3'));
 console.log(' 3 height button:',await tx('#height-add-1'),await bx('#height-add-1'));
 await p.click('#height-add-1'); await p.waitForTimeout(150);
 console.log(' 3 open: focus',await p.evaluate(()=>document.activeElement.id),'| hint:',await tx('#height-hint-1'),'| do disabled',await p.evaluate(()=>document.getElementById('height-do-1').disabled),await bx('#height-form-1'));
 await p.fill('#height-input-1','1000'); console.log(' 3 same height hint:',await tx('#height-hint-1'),'| disabled',await p.evaluate(()=>document.getElementById('height-do-1').disabled));
 await p.fill('#height-input-1','600'); await p.waitForTimeout(100); console.log(' 3 typed 600 hint:',await tx('#height-hint-1'),'| button',await tx('#height-do-1'),await bx('#height-do-1'));
 await p.click('#height-do-1'); await p.waitForTimeout(250);
 console.log(' 3 added note:',await tx('#height-added'),'| focus',await p.evaluate(()=>document.activeElement.id),'| lines',await p.evaluate(()=>[...document.querySelectorAll('article.order-item')].map(a=>a.querySelector('dd')?.innerText+' q'+a.querySelector('.qty span').innerText).join(' ; ')),'| marks',await p.evaluate(()=>[...document.querySelectorAll('input[name^="mark-"]')].map(x=>x.name+'='+x.value).join(',')));
 console.log(' 3 link box after:',await tx('#link-came'));
 // Escape closes and returns focus
 await p.evaluate(()=>document.querySelectorAll('[id^="line-more-"]').forEach(b=>b.getAttribute('aria-expanded')==='false'&&b.click())); await p.click('#height-add-2'); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.waitForTimeout(150); console.log(' 3 escape: form',await bx('#height-form-2'),'focus',await p.evaluate(()=>document.activeElement.id));
 // Enter adds
 await p.click('#height-add-3'); await p.waitForTimeout(100); await p.fill('#height-input-3','20000'); console.log(' 3 out of range hint:',await tx('#height-hint-3')); await p.keyboard.press('Enter'); await p.waitForTimeout(200); console.log(' 3 enter added:',await tx('#height-added'));
 // 4 public sector one press
 console.log(' 4 public hint:',await tx('#public-hint'),'|',await bx('#public-sector-peppol'));
 await p.click('#public-sector-peppol'); await p.waitForTimeout(150); console.log(' 4 after: peppol pressed',await p.evaluate(()=>document.getElementById('invoice-peppol').getAttribute('aria-pressed')),'focus',await p.evaluate(()=>document.activeElement.id),'| hint now:',await tx('#public-hint'),'| button',await bx('#public-sector-peppol'));
 console.log(' 5 left now:',await tx('#link-left'));
 await p.fill('input[name="organisation"]','Exempelstads konsthall'); await p.fill('input[name="orgNumber"]','212000-0000'); await p.fill('input[name="name"]','Exempel Tekniker'); await p.waitForTimeout(100); console.log(' 5 left after three:',await tx('#link-left'));
 // jump from the box to a field
 await p.evaluate(()=>{const b=document.querySelector('#link-left button'); b&&b.click()}); await p.waitForTimeout(100); console.log(' 5 jump focus:',await p.evaluate(()=>document.activeElement.name));
 await p.fill('input[name="email"]','tekniker@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 211 00 Malmö'); await p.waitForTimeout(100);
 console.log(' 5 left after all:',await tx('#link-left'),'| still invalid:',await p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id).join(',')));
 console.log(' ov',await ov(),'h',await p.evaluate(()=>document.documentElement.scrollHeight)); await p.screenshot({path:`${out}/order63-${w}-${lang}.png`,fullPage:true});
 const inv=await p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id)); for(const n of inv){ if(n==='peppolId'||/peppol/i.test(n)) await p.fill(`[name="${n}"]`,'0007:2120000000').catch(()=>{}); }
 await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).then(()=>console.log(' 6 sent, posts',posts.length,'| lines in post:',(decodeURIComponent((posts[0]||'').replace(/\+/g,' ')).match(/\d+ x [^\n]+/g)||[]).length)).catch(async()=>console.log(' 6 NOT SENT',await p.evaluate(()=>[...document.querySelectorAll(':invalid')].map(e=>e.name||e.id).join(','))));
 console.log(' 6 ov',await ov());
 // 7 an order not opened from a link has no box; private buyer has no public hint
 await p.evaluate(()=>{sessionStorage.clear()}); await p.goto(B+'?order&lang='+lang); await p.waitForTimeout(400); console.log(' 7 no link: box',await bx('#link-status'),'| height button',await bx('#height-add-1'));
 console.log(' errors',errs.length,errs.slice(0,2)); await ctx.close(); }
await b.close();})();
