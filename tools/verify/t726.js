// v1507 · El modo auditoría no se prende solo al juntar aparatos: por mes gana el último cambio hecho a mano
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1000,height:700}});
 const r=await p.evaluate(()=>{ const M=window.__memcMerge, mk=(e)=>({pla:{emps:[e],cfg:{}},__mt:{pla:e.mt}}), get=(o)=>{ const E=o.pla.emps[0]; return !!(E.aud&&E.aud['2026-11']); };
  const base={id:'x1',n:'Prueba',days:{'2026-11':{'2':{e:'08:00'}}},con:{}};
  const A=Object.assign({},base,{mt:200,audT:{'2026-11':150}}); // apagado a mano a las 150 (más nuevo)
  const B=Object.assign({},base,{mt:100,aud:{'2026-11':1},audSw:{'2026-11':{days:null,con:null}},audT:{'2026-11':50}}); // prendido antes
  const r1=get(M(mk(A),mk(B))), r1b=get(M(mk(B),mk(A)));
  const C=Object.assign({},base,{mt:200}), D=Object.assign({},base,{mt:100,aud:{'2026-11':1}}); // sin fecha: gana el aparato más nuevo (apagado)
  const r2=get(M(mk(C),mk(D)));
  const F=Object.assign({},base,{mt:100,aud:{'2026-11':1},audSw:{'2026-11':{days:null,con:null}},audT:{'2026-11':300}}), G=Object.assign({},base,{mt:200,audT:{'2026-11':100}}); // prendido a mano más tarde en el aparato viejo
  const r3=get(M(mk(G),mk(F)));
  const H=Object.assign({},base,{mt:300,aud:{'2026-11':1},audSw:{'2026-11':{days:{'2':{e:'07:00'}},con:null}},days:{'2026-11':{'4':{e:'08:07'}}},audT:{'2026-11':150},audO:{'2026-11':0}}); // aparato viejo la volvió a prender, pero la elección registrada es NORMAL
  const A2=Object.assign({},base,{mt:200,audT:{'2026-11':150},audO:{'2026-11':0}});
  const R4=M(mk(H),mk(A2)).pla.emps[0], r4=!!(R4.aud&&R4.aud['2026-11']), d4=JSON.stringify(R4.days['2026-11']), w4=JSON.stringify((R4.audW||{})['2026-11']&&R4.audW['2026-11'].days);
  return [r1,r1b,r2,r3,r4].join()+' | '+d4+' | '+w4; });
 ok(r==='false,false,false,true,false | {"2":{"e":"07:00"}} | {"4":{"e":"08:07"}}','apagado más nuevo gana (ambos órdenes), sin fecha gana el más nuevo, prendido más nuevo gana; si un aparato viejo la vuelve a prender, vuelve a NORMAL con sus días reales y lo de auditoría queda guardado aparte: '+r);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
