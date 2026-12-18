// v1758 · Compras (#articulos): mientras abre ya tiene «← Volver», así no aparece el ✕ de emergencia en celulares lentos
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,335]) { const {b,p,errs}=await setup({vp:{width:W,height:W>500?900:658}});
 await p.evaluate(()=>{ window.__dcRec=[]; const o=window.dcRecord; try{ window.dcRecord=function(){ window.__dcRec.push([].slice.call(arguments).join(' ')); }; }catch(e){} });
 await p.evaluate(()=>{ const a=document.querySelector('[data-aropen]'); if(a) a.click(); else document.body.insertAdjacentHTML('beforeend','<button data-aropen="" id="xx"></button>'); }); await p.evaluate(()=>{ const x=document.getElementById('xx'); if(x) x.click(); });
 await p.waitForTimeout(150); const h=await p.evaluate(()=>{ const a=document.getElementById('articulos'); return a? a.innerHTML.slice(0,400):''; }); ok(/Volver/.test(h), W+' al abrir Compras ya hay «← Volver»');
 await p.waitForTimeout(1500); const ux=await p.evaluate(()=>!!document.querySelector('#articulos > .ux-exit')); ok(!ux, W+' no se agregó el ✕ de emergencia');
 await p.click('#articulos [data-ar="x"]'); await p.waitForTimeout(500); const hid=await p.evaluate(()=>{ const a=document.getElementById('articulos'); return !a || a.hidden || !a.getClientRects().length || /cp-home/.test(a.innerHTML); }); ok(hid, W+' ← Volver funciona');
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })();
