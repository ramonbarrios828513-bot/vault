// v1750 · cada chequera con su ID (CH-n), se ve en la lista, en el selector y en el aviso al agregar
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.chqras.push({id:'ka',cta:'Basa-G',ini:100,fin:149,tipo:'Diferido'},{id:'kb',cta:'Basa-G',ini:200,fin:249,tipo:'Diferido'}); window.__dblOK=false; window.__tes.ui.tab='chqra'; window.__tes.open(); }); await p.waitForTimeout(1200);
 const cods = await p.evaluate(()=>window.__tes.st().chqras.map(r=>r.cod));
 ok(cods.length>=2 && cods.every(Boolean) && new Set(cods).size===cods.length,'todas tienen ID distinto: '+cods);
 ok(await p.evaluate(()=>document.getElementById('tesoreria').innerText.indexOf('CH-')>=0),'se ve CH-n en la lista');
 await p.fill('#tesKC','Basa-G'); await p.fill('#tesKI','300'); await p.fill('#tesKF','349');
 await p.click('#tesoreria [data-tes="kAdd"]'); await p.waitForTimeout(300); await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(200); await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(800);
 const mx = Math.max(...cods)+1;
 ok(await p.evaluate(m=>document.body.innerText.indexOf('Chequera agregada · 📒 CH-'+m)>=0, mx),'la nueva sale como CH-'+mx);
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t882':'✅ t882'); await b.close(); process.exit(fail?1:0); })();
