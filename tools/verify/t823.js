// v1671: copias automáticas en la central — tomar, listar, bajar y comparar con hoy (central simulada)
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const r=await p.evaluate(async()=>{ const DB={}; window.__nubeOp=async(o)=>{ if(o.op==='set'){ DB[o.p]=JSON.stringify(o.d); return true;} if(o.op==='get') return DB[o.p]||null; if(o.op==='del'){ delete DB[o.p]; return true;} return null; };
   window.__nube={on:true,st:'ok'}; const S=window.__sv.st(); S.on=true; S.err=''; S.t=Date.now();
   const M=window.__memcGet(); M.zz={lst:[{id:'a1',n:'Cheque UNO'},{id:'a2',n:'Cheque DOS'}]};
   const t1=await window.__cbk.take('prueba',true); const L=await window.__cbk.idx(); const S1=await window.__cbk.load(L[0]);
   M.zz.lst.pop(); const h=window.__cbk.cmp(S1,L[0]);
   return {t1, n:L.length, has:!!(S1.zz&&S1.zz.lst.length===2), h, keys:Object.keys(DB).length}; });
 chk(r.t1===true,'se tomó la copia'); chk(r.n===1,'aparece en la lista'); chk(r.has,'se recupera igual (cifrada y vuelta)'); chk(/1 dato\(s\) que estaban en la copia y HOY NO/.test(r.h),'compara: falta 1 '+r.h.slice(0,200));
 await p.evaluate(()=>window.__cbk.open()); await p.waitForTimeout(800); chk(/Comparar con hoy/.test(await p.innerText('#cbkOv')),'ventana con la copia');
 console.log(ok?'✅ t823 ok':'❌ t823'); await b.close(); process.exit(ok?0:1); })();
