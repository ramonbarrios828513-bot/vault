// v1576 · pedido del dueño: «clicás un botón y salta por cualquier lado» — al tocar Crear beneficio / Crear deducción / ➕ Incentivo la pantalla queda quieta
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(3000);
 for (const txt of ['Crear BENEFICIO nuevo','Crear DEDUCCIÓN nueva','➕ Incentivo']) {
  const h=await p.evaluateHandle(t=>[...document.querySelectorAll('#planilla button')].find(b=>b.textContent.trim().includes(t)&&b.offsetParent),txt); const el=h.asElement(); if(!el){console.log('no',txt);continue;}
  await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(400); const y0=(await el.boundingBox()).y;
  const bb=await el.boundingBox(); await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2); await p.waitForTimeout(1800);
  const y1=await p.evaluate(t=>{ const b=[...document.querySelectorAll('#planilla button')].find(b=>b.textContent.trim().includes(t)&&b.offsetParent); return b?Math.round(b.getBoundingClientRect().top):null; },txt);
  ok(y1!=null&&Math.abs(y1-y0)<12,'«'+txt+'»: la pantalla queda quieta (botón en '+Math.round(y0)+' → '+y1+')');
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
 }
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); if(fail){ console.log('t765 FALLA'); process.exit(1); } })();
