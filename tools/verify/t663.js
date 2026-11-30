// v1410 · 📋 Lista de entrega de planillas (una hoja por sucursal, firma de cada funcionario y del encargado)
const setup=require('./rvlib2.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}, pla:true});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1500); await p.evaluate(()=>{ document.querySelectorAll('.k-party,.ico-ov').forEach(x=>x.remove()); });
 await p.evaluate(()=>{ window.__H=null; const fr=HTMLIFrameElement.prototype; const d=Object.getOwnPropertyDescriptor(fr,'srcdoc'); Object.defineProperty(fr,'srcdoc',{set(v){ window.__H=v; d.set.call(this,v); },get(){return d.get.call(this);}}); });
 await p.evaluate(()=>document.querySelector('#planilla .pl-mbw [data-plasis]').click()); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('[data-as="ent"]')),'botón «📋 Lista de entrega» en el formulario');
 await p.evaluate(()=>document.querySelector('[data-as="rev"]').click()); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('[data-rv="ent"]')),'botón también en la revisión');
 await p.evaluate(()=>document.querySelector('[data-rv="ent"]').click()); await p.waitForTimeout(800);
 let h=await p.evaluate(()=>window.__H||[...document.querySelectorAll('iframe')].map(f=>{try{return f.contentDocument.documentElement.outerHTML}catch(e){return ''}}).find(x=>/Constancia de entrega/.test(x))||'');
 ok(/Constancia de entrega/.test(h)&&/Firma del funcionario/.test(h)&&/Firma del encargado/.test(h),'la hoja tiene firmas del funcionario y del encargado');
 ok(!/class="pg"/.test(h)&&/Sucursal<\/th>/.test(h),'todos en una sola hoja, con columna sucursal');
 require('fs').writeFileSync('/tmp/claude-0/ent.html',h);
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
