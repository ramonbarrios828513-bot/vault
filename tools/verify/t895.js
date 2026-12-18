// v1766 · 🔁 contrapropuesta de cantidad del vendedor y ➕ productos nuevos sugeridos: el comprador acepta o deja las suyas
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__vt.open(); }); await p.waitForTimeout(300);
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov,.vt-ov').forEach(o=>o.remove()); const v=document.getElementById('ventas'); if(v) v.hidden=true; window.__ar.open(); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>{ const A=window.__ar.st(); A.negs['zt895']={id:'zt895',prov:'PROV 895',f:'2026-12-18',st:'respondido',tools:{pvp:1,cas:1},lines:[{id:'xa',n:'PAÑAL G',q:'100',pvp:'120000'},{id:'xb',n:'PAÑAL M',q:'50',pvp:'60000'}],v:{xa:{d1:'30',q2:'200',q2m:'con 200 te doy 35 %'},xb:{d1:'20'}},cond:[],vend:{who:{n:'Carlos'},msg:'',pide:[],t:1,ronda:1,sug:[{n:'PAÑAL XG NUEVO',q:'40',pvp:'130000',d1:'25'}]}}; A.ui.tab='neg'; A.ui.ng='zt895'; });
 await p.evaluate(()=>window.__ar.open()); await p.waitForTimeout(1200);
 let t=await p.textContent('#articulos'); ok(/El vendedor propone otras cantidades/.test(t) && /vos 100 → él 200/.test(t) && /con 200 te doy 35 %/.test(t), 'muestra la contrapropuesta de cantidad');
 ok(/Productos nuevos que sugiere/.test(t) && /PAÑAL XG NUEVO/.test(t), 'muestra el producto nuevo sugerido');
 const q0=await p.evaluate(()=>window.__ar.st().negs.zt895.lines[0].q); ok(q0==='100', 'si no acepta, queda su cantidad ('+q0+')');
 await p.click('#articulos [data-ng="vq"][data-id="xa"]'); await p.waitForTimeout(600); await p.click('#articulos [data-ng="vsug"]'); await p.waitForTimeout(600);
 const r=await p.evaluate(()=>{ const N=window.__ar.st().negs.zt895; return { q:N.lines[0].q, n:N.lines.length, last:N.lines[N.lines.length-1].n, v:N.v[N.lines[N.lines.length-1].id] }; });
 ok(r.q==='200', 'aceptó la cantidad del vendedor (200)'); ok(r.n===3 && r.last==='PAÑAL XG NUEVO' && r.v && r.v.d1==='25', 'sumó el producto nuevo con su descuento');
 ok(!errs.length, 'sin errores '+errs.join(' | ')); await b.close(); process.exit(fail?1:0); })();
