// v1769 · 📂 grupos y subgrupos de Vital: nombres reales y cada ficha ordenada sola por su código (solo lo vacío)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const V=window.__vt.st(); V.arts=V.arts||{}; V.arts.zt1={id:'zt1',cod:'1',n:'KITADOL FORTE'}; V.arts.zt2={id:'zt2',cod:'2',n:'BAJA LENGUA',rub:'9'}; V.arts.zt3={id:'zt3',cod:'999999',n:'SIN CODIGO VITAL'}; delete V.rubAuto; window.__vt.save(); });
 await p.reload(); await p.waitForTimeout(1500); await p.fill('#heroPass','').catch(()=>{});
 const setup2=null;
 const r=await p.evaluate(()=>{ const A=window.__vt.arts()||{}; return {a1:[A.zt1&&A.zt1.rub,A.zt1&&A.zt1.srub],a2:[A.zt2&&A.zt2.rub,A.zt2&&A.zt2.srub],a3:[A.zt3&&A.zt3.rub], auto:!!window.__vt.st().rubAuto}; });
 ok(r.a1[0]==='2'&&r.a1[1]==='41','KITADOL → grupo 2 · subgrupo 41 '+JSON.stringify(r.a1));
 ok(r.a2[0]==='9'&&!r.a2[1],'el grupo puesto a mano no se toca y no se le pone un subgrupo de otro grupo '+JSON.stringify(r.a2));
 ok(!r.a3[0],'producto sin código de Vital queda igual'); ok(r.auto,'queda marcado: no se repite');
 await p.evaluate(()=>{ window.__vt.open(); }); await p.waitForTimeout(300);
 ok(errs.length===0,'sin errores de JS '+errs.join(' | ')); await b.close(); process.exit(fail?1:0); })().catch(e=>{ console.log('✘ FALLA '+e.message); process.exit(1); });
