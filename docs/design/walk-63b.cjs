const { chromium } = require('playwright'); const B='http://localhost:4173/';
const H='?order&items=podium.400.400.1000.18.white.domino*4*P-01~podium.600.600.800.18.white.domino*2*P-05~podium.300.300.1200.18.white.domino*1*P-07~bench.1500.400.450.24.oil.domino*2';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv']]){ const p=await b.newPage({viewport:{width:w,height:844}}); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const open=()=>p.evaluate(()=>document.querySelectorAll('[id^="line-more-"]').forEach(b=>b.getAttribute('aria-expanded')==='false'&&b.click()));
 console.log('==',w,lang);
 // D1 remove a line above while a height field is open
 await p.goto(B+H+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await open(); await p.click('#height-add-3'); await p.fill('#height-input-3','600');
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^(Remove|Ta bort)/.test((x.textContent||'').trim())); bt[0].click()}); await p.waitForTimeout(250);
 console.log(' D1 after remove: open forms',await p.evaluate(()=>[...document.querySelectorAll('[id^="height-form-"]')].map(e=>e.id).join(',')||'none'));
 await p.click('#line-removed-undo'); await p.waitForTimeout(200); console.log(' D1 after undo: forms',await p.evaluate(()=>[...document.querySelectorAll('[id^="height-form-"]')].map(e=>e.id).join(',')||'none'));
 await open(); await p.click('#height-add-2'); await p.fill('#height-input-2','300'); await p.click('#split-1'); await p.waitForTimeout(250); console.log(' D1 after split: forms',await p.evaluate(()=>[...document.querySelectorAll('[id^="height-form-"]')].map(e=>e.id).join(',')||'none'));
 // D4 add on the bench line: no jump to top, note on the new line
 await p.goto(B+H+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await open(); await p.click('#height-add-4'); await p.fill('#height-input-4','500'); const y0=await p.evaluate(()=>scrollY); await p.click('#height-do-4'); await p.waitForTimeout(300);
 console.log(' D4 scroll before',y0,'after',await p.evaluate(()=>scrollY),'| note:',await tx('#height-added'),'| note in line',await p.evaluate(()=>[...document.querySelectorAll('article.order-item')].indexOf(document.getElementById('height-added').closest('article'))+1),'| focus',await p.evaluate(()=>document.activeElement.id),'| note top in viewport',await p.evaluate(()=>Math.round(document.getElementById('height-added').getBoundingClientRect().top)),'| count ids',await p.evaluate(()=>document.querySelectorAll('#height-added').length));
 // D5 remove the added line: note gone
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^(Remove|Ta bort)/.test((x.textContent||'').trim())); bt[4].click()}); await p.waitForTimeout(250); console.log(' D5 after removing the added line: note',await tx('#height-added'));
 // D7 escape from the Cancel button
 await open(); await p.click('#height-add-1'); await p.waitForTimeout(100); await p.focus('#height-cancel-1'); await p.keyboard.press('Escape'); await p.waitForTimeout(150); console.log(' D7 escape on cancel: form',await p.evaluate(()=>!!document.getElementById('height-form-1')),'focus',await p.evaluate(()=>document.activeElement.id));
 // D2 collect + invoice address
 await p.goto(B+H+'&buyer=organisation&c=handover.collect&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(200); console.log(' D2 collect left:',await tx('#link-left'));
 await p.goto(B+H+'&buyer=organisation&lang='+lang); await p.waitForSelector('form'); await p.evaluate(()=>{const c=[...document.querySelectorAll('form input[type=checkbox]')].find(x=>/invoiceAddress|differs/i.test(x.name+x.id)); c&&c.click()}); await p.waitForTimeout(200); console.log(' D2 invoice address differs:',await tx('#link-left'));
 // D3 private tick box; D6 bad e-mail
 await p.goto(B+H+'&buyer=private&c=handover.collect&lang='+lang); await p.waitForSelector('form'); await p.fill('input[name="name"]','Ex'); await p.fill('input[name="email"]','bad'); await p.waitForTimeout(100); console.log(' D6 bad e-mail:',await tx('#link-left'));
 await p.fill('input[name="email"]','a@example.com'); await p.check('input[name="consumerAck"]'); await p.waitForTimeout(150); console.log(' D3 ticked:',await tx('#link-left')); await p.uncheck('input[name="consumerAck"]'); await p.waitForTimeout(150); console.log(' D3 unticked:',await tx('#link-left'),'| peppol button for private:',await p.evaluate(()=>!!document.getElementById('public-sector-peppol')));
 console.log(' ov',await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),'errors',errs.length,errs.slice(0,2)); await p.close(); }
await b.close();})();
