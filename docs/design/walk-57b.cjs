const { chromium } = require('playwright'); const B='http://localhost:4173/';
(async()=>{const b=await chromium.launch(); for(const [w,lang] of [[390,'sv'],[1280,'en'],[320,'en']]){ const ctx=await b.newContext({viewport:{width:w,height:844},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 await p.route('**/*',r=>r.request().method()==='POST'?r.fulfill({status:200,body:'ok'}):r.continue());
 await p.goto(B+'?order&items=podium.400.400.900.18.raw.domino*2~riser.300.300.100.18.raw.domino*3&buyer=private&lang='+lang); await p.waitForSelector('form');
 await p.fill('input[name="name"]:visible','Student Exempel'); await p.fill('input[name="email"]:visible','student@example.com'); await p.fill('textarea[name="deliveryAddress"]:visible','Exempelgatan 1\n211 00 Malmö'); await p.check('#consumer-ack'); await p.click('form button.primary'); await p.waitForSelector('#done-change-btn');
 const bx=async s=>{const e=await p.$(s); const r=e&&await e.boundingBox(); return r?`x${Math.round(r.x)} y${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`:'NONE'};
 console.log(w,lang,'top',await p.innerText('#done-email'),'|',await bx('#done-sheet-top'),'| bottom sheet',await bx('#done-sheet'),'copy',await bx('#done-copy-bottom'),'| overflow',await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth));
 for(const id of ['#done-sheet-top','#done-sheet']){ const [d]=await Promise.all([p.waitForEvent('download'),p.click(id)]); console.log('  ',id,'->',d.suggestedFilename()); }
 if(w===390) await p.screenshot({path:process.argv[2]+'/sent-top-390-sv.png'}); console.log('  errors',errs.length); await ctx.close(); } await b.close();})();
