// v1543 · la barra YA PROCESADOS / FALTAN sigue apareciendo cuando alguien está guardado firme sin marca vieja de procesado
const setup=require('./rvlib.js');
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800},pla:1});
 await p.evaluate(()=>{window.__pla.open();}); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const P=window.__pla.st(); const id=P.emps[2].id; window.__plSealed=function(E){return E&&E.id===id;}; window.__pla.open(); const x=document.querySelector('#planilla .plk-bar'); return x?x.textContent.slice(0,90):'SIN BARRA';});
 await p.waitForTimeout(800); console.log(r, errs.join('|')); await b.close(); })();
