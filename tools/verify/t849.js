// v1702 · desvincular cuenta pide doble confirmación; «🚫 Cuentas desvinculadas ↩️ Reactivar» en Saldos diarios y en Actualizar todas juntas; vuelve con su historial
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const yes=async p=>{ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(400); };
(async()=>{ for(const vp of [{width:390,height:844},{width:1366,height:900}]){ const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.sal.push({cta:'Basa-G',f:'2026-12-14',m:61701893}); window.__tes.ui.tab='sal'; window.__tes.open(); }); await p.waitForTimeout(1200);
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tx2="sal"]').click()); await p.waitForTimeout(600);
 const idx=await p.evaluate(()=>[...document.querySelectorAll('#txST tr[data-row]')].findIndex(x=>/Basa-G/.test(x.textContent)));
 await p.evaluate(i=>document.querySelector('#txST [data-s="off"][data-i="'+i+'"]').click(),idx); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>!(window.__tes.st().cfg.ctaOff||{})['Basa-G']),vp.width+' un toque no desvincula');
 await yes(p); ok(await p.evaluate(()=>!(window.__tes.st().cfg.ctaOff||{})['Basa-G']),'con una sola confirmación tampoco');
 await yes(p); ok(await p.evaluate(()=>!!window.__tes.st().cfg.ctaOff['Basa-G']),'con la segunda sí se desvincula');
 ok(await p.evaluate(()=>/Cuentas desvinculadas/.test([...document.querySelectorAll('.ico-ov')].pop().innerText)),'el aviso ↩️ Reactivar aparece en la misma pantalla');
 await p.evaluate(()=>{ [...document.querySelectorAll('.ico-ov')].forEach(o=>o.remove()); window.__tes.ui.tab='sal'; window.__tes.open(); }); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>!!document.querySelector('#tesoreria [data-ctaon="Basa-G"]')),'y en Saldos diarios');
 await p.evaluate(()=>document.querySelector('#tesoreria [data-ctaon="Basa-G"]').click()); await p.waitForTimeout(300); await yes(p);
 ok(await p.evaluate(()=>!(window.__tes.st().cfg.ctaOff||{})['Basa-G'] && window.__tes.st().sal.some(x=>x.cta==='Basa-G')),'reactivada con su historial');
 if(vp.width<500) await p.screenshot({path:'/tmp/claude-0/t849.png'});
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(fail?'❌ t849':'✅ t849'); })();
