// v1757 · 🎯 referencia como % del tope, interruptores «todas las formas toman la referencia» y «sin datos = registrado», margen bajo marcado
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,360]) { const {b,p,errs}=await setup({vp:{width:W,height:W>500?900:740}});
 const r=await p.evaluate(()=>{ document.querySelectorAll('.vt-ov').forEach(o=>o.remove()); window.__vt.open(); const V=window.__vt.st(); const o={};
  V.arts.k1={id:'k1',n:'PRODUCTO CUARENTA',grp:'Prueba888',pvp:100000,costo:40000,cod:'88801'}; V.arts.k2={id:'k2',n:'MARGEN BAJO',grp:'Prueba888',pvp:100000,costo:90000,cod:'88802'};
  V.drl=V.drl||{g:{},r:{},p:{}}; V.drl.g=V.drl.g||{}; V.drl.g['Prueba888']={refP:50}; V.pr.com=Object.assign({},V.pr.com,{tc:3});
  const L1={aid:'k1',n:'PRODUCTO CUARENTA',q:1,pvp:100000,cost:40000}, L2={aid:'k2',n:'MARGEN BAJO',q:1,pvp:100000,cost:90000};
  const e=(cat,fp,L)=>window.__engT({cat:cat,lines:[]},L||L1,fp,'');
  const a=e('cd','ef'); o.dep=a.dep; o.ref=a.ref; o.pEf=a.p; o.why=a.why; o.pTc=e('cd','tc').p; o.pSd=e('sd','ef').p;
  V.drl.g['Prueba888']={refP:50,todas:1,sdI:1}; o.pTc2=e('cd','tc').p; o.pSd2=e('sd','ef').p; o.why2=e('sd','tc').why;
  const m=e('cd','ef',L2); o.mb=m.mb; o.pMb=m.p;
  return o; });
 ok(Math.abs(r.dep-45)<1e-6 && Math.abs(r.ref-22.5)<1e-6 && Math.abs(r.pEf-22.5)<1e-6, W+' proveedor 60% → tope 45% · referencia 50% del tope = 22,5% ('+r.pEf+')');
 ok(/del tope/.test(r.why), W+' el porqué dice «% del tope»');
 ok(Math.abs(r.pTc-19.5)<1e-6 && r.pSd<22.5, W+' sin interruptores: crédito −3% = 19,5% y sin datos paga menos ('+r.pTc+' / '+r.pSd+')');
 ok(Math.abs(r.pTc2-22.5)<1e-6 && Math.abs(r.pSd2-22.5)<1e-6 && /todas las formas/.test(r.why2) && /igual que el registrado/.test(r.why2), W+' con interruptores: crédito y sin datos = 22,5% (igual que el registrado)');
 ok(r.mb===1 && r.pMb===0, W+' proveedor 10% → margen bajo (marcado), sin descuento');
 await p.evaluate(()=>window.__drl.open('g')); await p.waitForTimeout(500);
 const t=await p.textContent('#drlMod'); ok(/o % del tope/.test(t) && /Todas las formas toman la ref/.test(t) && /Sin datos = registrado/.test(t), W+' en Grupos: columna «o % del tope» e interruptores');
 const sw=p.locator('[data-drsw^="g|"][data-drsw$="|todas"]').first(); if (await sw.count()) { const k=(await sw.getAttribute('data-drsw')).split('|')[1]; const v0=await p.evaluate(k=>((window.__vt.st().drl.g||{})[k]||{}).todas,k); await sw.click(); await p.waitForTimeout(300); const v1=await p.evaluate(k=>((window.__vt.st().drl.g||{})[k]||{}).todas,k); await p.locator('[data-drsw="g|'+k+'|todas"]').click(); await p.waitForTimeout(300); const v2=await p.evaluate(k=>((window.__vt.st().drl.g||{})[k]||{}).todas,k); ok(v0===undefined && v1===1 && v2===0, W+' interruptor del grupo «'+k+'»: hereda → ✅ → ⛔ ('+v0+','+v1+','+v2+')'); } else ok(false, W+' no hay interruptores en Grupos');
 if (W===1366) await p.screenshot({path:'/tmp/t888.png'});
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })();
