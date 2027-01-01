// Session 68 check walk (exhibition technician at a municipal gallery: 6 plinths, 2 benches, 1 cabinet, opening 20 March 2027, a 40 kg sculpture).
// Usage: node walk-68.cjs <out dir>  (vite preview on 4173). POSTs are intercepted. Positions are DOCUMENT coordinates, the page as it opens.
const { chromium } = require('playwright'); const B='http://localhost:4173/'; const out=process.argv[2];
const TECH='podium.400.400.1000.18.birch.domino*6~bench.1500.400.450.18.birch.domino*2~cabinet.600.500.1000.18.birch.domino*1';
(async()=>{const b=await chromium.launch();
for(const [w,lang] of [[1280,'en'],[390,'sv'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 const posts=[]; await p.route('**/*',r=>{ if(r.request().method()!=='GET'){posts.push(r.request().postData()); return r.fulfill({status:200,body:'ok'});} return r.continue();});
 const bx=s=>p.evaluate(s=>{const e=document.querySelector(s); if(!e) return 'NONE'; const r=e.getBoundingClientRect(); return (r.width===0||!e.checkVisibility({visibilityProperty:true}))?'HIDDEN':`doc(${Math.round(r.left+scrollX)}, ${Math.round(r.top+scrollY)}) ${Math.round(r.width)} x ${Math.round(r.height)}`},s);
 const tx=async s=>{const e=await p.$(s); return e?(await e.innerText()).replace(/\s+/g,' '):'NONE'};
 const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 const dup=()=>p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1).join(',')||0});
 const pressed=()=>p.evaluate(()=>[...document.querySelectorAll('#strip-kind button')].map(x=>x.innerText.trim()+'='+x.getAttribute('aria-pressed')).join(' | '));
 console.log('==',w,lang);
 // 1 configurator: the weight field
 await p.goto(B+'?p=podium&w=400&d=400&h=1000&t=18&f=birch&lang='+lang); await p.waitForSelector('#config-load-kg'); await p.waitForTimeout(600);
 console.log(' 1 field',await bx('#config-load-kg'),'| block',await bx('#config-load'),'| text:',await tx('#config-load'),'| ov',await ov(),'dup',await dup());
 await p.fill('#config-load-kg','4x0'); await p.waitForTimeout(100);
 console.log(' 1 typed "4x0" ->',await p.inputValue('#config-load-kg'),'| hint:',await tx('#config-load-hint'),'| draft',await p.evaluate(()=>sessionStorage.getItem('sockel-order-draft-v1')||Object.keys(sessionStorage).join(',')));
 await p.screenshot({path:`${out}/conf68-${w}-${lang}.png`,fullPage:w<600});
 // 2 add to order: the weight is in the order form
 await p.evaluate(()=>{const t=[...document.querySelectorAll('button')].find(x=>/^(Add to order|Lägg till i beställning)/.test(x.textContent.trim())); t&&t.click()}); await p.waitForSelector('form'); await p.waitForTimeout(400);
 console.log(' 2 order: heaviest field value',await p.inputValue('[name=heaviestObjectKg]'),'| its group open',await p.evaluate(()=>document.querySelector('[name=heaviestObjectKg]').closest('details').open),'| load line:',(await p.evaluate(()=>[...document.querySelectorAll('p')].filter(x=>x.id==='load-line').map(x=>x.innerText.replace(/\s+/g,' ').slice(0,160)).join(' || '))));
 // back to the configurator of another piece: the value is still there
 await p.goto(B+'?p=bench&lang='+lang); await p.waitForSelector('#config-load-kg'); console.log(' 2 bench configurator shows',await p.inputValue('#config-load-kg'));
 // 3 the technician's order from a link; date by the total
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+TECH+'&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(400);
 console.log(' 3 no date: kind group',await bx('#strip-kind'));
 await p.fill('#strip-deadline','2027-03-20'); await p.waitForTimeout(200);
 console.log(' 3 date typed: group',await bx('#strip-kind'),'|',await pressed(),'| verdict:',(await tx('#strip-verdict')).slice(0,120),'| form deadline',await p.inputValue('input[name=deadline]'),'receiveBy',await p.inputValue('input[name=receiveBy]'));
 await p.click('#strip-kind-receive'); await p.waitForTimeout(200);
 console.log(' 4 pressed receive:',await pressed(),'| strip input',await p.inputValue('#strip-deadline'),'| form deadline',JSON.stringify(await p.inputValue('input[name=deadline]')),'receiveBy',await p.inputValue('input[name=receiveBy]'),'| verdict class',await p.getAttribute('#strip-verdict','class'),':',await tx('#strip-verdict'),'| ov',await ov());
 await p.screenshot({path:`${out}/order68-${w}-${lang}.png`,fullPage:false});
 await p.fill('#strip-deadline','2027-03-12'); await p.waitForTimeout(150);
 console.log(' 4 changed in strip to 12 March: receiveBy',await p.inputValue('input[name=receiveBy]'),'deadline',JSON.stringify(await p.inputValue('input[name=deadline]')));
 await p.click('#strip-kind-opening'); await p.waitForTimeout(150);
 console.log(' 5 pressed opening:',await pressed(),'| deadline',await p.inputValue('input[name=deadline]'),'receiveBy',JSON.stringify(await p.inputValue('input[name=receiveBy]')),'| verdict:',(await tx('#strip-verdict')).slice(0,60));
 await p.fill('#strip-deadline','2027-03-20'); await p.evaluate(()=>{const e=document.querySelector('#receive-quick-7'); e&&e.click()}); await p.waitForTimeout(200);
 console.log(' 6 both dates: group',await bx('#strip-kind'),'| verdict:',await tx('#strip-verdict'));
 // 7 collection, one date
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items=podium.300.300.900.18.raw.domino*1&buyer=private&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 await p.evaluate(()=>{const bt=[...document.querySelectorAll('form button')].find(x=>/^(Collection near Malmö|Hämtning nära Malmö)/.test(x.textContent.trim())); bt&&bt.click()}); await p.waitForTimeout(250);
 await p.fill('#strip-deadline','2027-05-20'); await p.waitForTimeout(200);
 console.log(' 7 collect:',await pressed(),'| verdict:',(await tx('#strip-verdict')).slice(0,200));
 await p.click('#strip-kind-receive'); await p.waitForTimeout(200); console.log(' 7 collect, receive pressed: verdict',await p.getAttribute('#strip-verdict','class'),':',await tx('#strip-verdict'));
 // 8 send as the technician with the receiving day only
 await p.evaluate(()=>{sessionStorage.clear(); localStorage.clear()}); await p.goto(B+'?order&items='+TECH+'&lang='+lang); await p.waitForSelector('form'); await p.waitForTimeout(300);
 await p.fill('#strip-deadline','2027-03-12'); await p.click('#strip-kind-receive');
 await p.fill('input[name="organisation"]','Exempelstads kommun, Konsthallen'); await p.fill('input[name="name"]','Exempel Tekniker'); await p.fill('input[name="email"]','tekniker@example.com'); await p.fill('textarea[name="deliveryAddress"]','Exempelgatan 1, 211 34 Malmö');
 const n0=posts.length; await p.click('form button.primary'); await p.waitForSelector('#order-done-heading',{timeout:5000}).catch(()=>console.log(' 8 NOT SENT: invalid',p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>e.name||e.id).join(','))));
 const post=decodeURIComponent((posts[n0]||'').replace(/\+/g,' ')); console.log(' 8 sent: posts',posts.length-n0,'|',(post.match(/deadline=[^&]*/)||[])[0],'|',(post.match(/receiveBy=[^&]*/)||[])[0],'| ov',await ov(),'dup',await dup());
 console.log(' errors',errs.length,errs.slice(0,3));
}
await b.close()})();
