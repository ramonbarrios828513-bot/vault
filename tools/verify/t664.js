// v1412 · el que está «DE BAJA» en la ficha (aunque no tenga fecha de baja) no sale en asistencia ni en la lista de entrega
const setup=require('./rvlib2.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}, pla:true});
 const nm=await p.evaluate(()=>{ const E=window.__pla.st().emps.find(x=>!x.baja&&x.mod!=='externo'); E.estado='DE BAJA'; delete E.baja; return E.n; });
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1500); await p.evaluate(()=>{ document.querySelectorAll('.k-party,.ico-ov').forEach(x=>x.remove()); });
 await p.evaluate(()=>{ window.__H=[]; const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){ window.__H.push(v); d.set.call(this,v); },get(){return d.get.call(this);}}); });
 await p.evaluate(()=>document.querySelector('#planilla .pl-mbw [data-plasis]').click()); await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('[data-as="rev"]').click()); await p.waitForTimeout(500);
 ok(await p.evaluate(n=>!document.querySelector('.ico-ov:last-of-type').innerText.includes(n),nm),'no aparece en Revisar: '+nm);
 await p.evaluate(()=>document.querySelector('[data-rv="ent"]').click()); await p.waitForTimeout(700);
 await p.evaluate(()=>document.querySelector('[data-rv="pr"]').click()); await p.waitForTimeout(900);
 const H=await p.evaluate(()=>{ const a=(window.__H||[]).slice(); document.querySelectorAll('iframe').forEach(f=>{ try{ a.push(f.contentDocument.documentElement.outerHTML) }catch(e){} }); return a.join('\n'); });
 ok(/Constancia de entrega/.test(H),'se generó la lista de entrega');
 ok(!H.includes(nm),'no sale ni en la lista de entrega ni en las planillas');
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
