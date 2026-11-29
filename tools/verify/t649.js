// v1375 · «Ventas del turno» no se rompe con registros sin billetes (copiar barra, imprimir barra, remesa bloqueada)
const setup=require('./rvlib.js');
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:740}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now()-3600e3; V.stock={GS:{50000:2},BRL:{},USD:{}}; V.vendAct='Ana';
  V.movs=[{t:Date.now()-3000e3,k:'ini',b:{GS:{50000:2}},g:100000},{t:Date.now()-100,k:'barcp',n:'X',aid:'a',pres:'Caja',bar:'1',quien:'Ana',mot:'m'},{t:Date.now()-90,k:'barprint',n:'X'},{t:Date.now()-80,k:'remblq',g:0}]; window.__vt.open(); });
 await p.waitForTimeout(300); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 p.on('pageerror',e=>console.log('STACK',e.stack.split('\n').slice(0,5).join(' // ')));await p.click('#ventas [data-vt="hoy"]'); await p.waitForTimeout(600); const ok=!errs.length&&await p.evaluate(()=>!!document.querySelector('.ico-ov')); console.log((ok?'✔ ':'✘ FALLA ')+'📊 Ventas del turno abre sin error '+errs.join(' | ')); console.log(ok?'✅ todo bien':'✘ con fallas'); await b.close(); })();
