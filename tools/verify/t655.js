// v1383 · 🗓️ SIN híbrido ni extendido en NINGÚN mes (auditoría junio–octubre y normal): solo turno definido; aviso si alguien figura con doble turno
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ document.querySelectorAll('.big-ov').forEach(x=>x.hidden=true); window.__pla.open(); }); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const mk=(id,e,s,tipo)=>{ const sch={}; for(let i=1;i<7;i++) sch[i]={e,s}; sch[0]={e:'',s:'',off:true}; const E={id,n:id,sal:3044000,tipo:tipo||'fijo',sch,days:{}}; P.emps.push(E); return E; };
   const A=mk('TD1523','15:00','23:00'); const H=mk('EXHIB','06:30','23:00','hib');
   const out={}; ['2026-06','2026-07','2026-08','2026-09','2026-10','2026-11'].forEach(m=>{ const days={}; for(let d=1;d<=28;d++){ const dw=new Date(m+'-'+String(d).padStart(2,'0')+'T12:00').getDay(); if(dw) days[d]={e:'15:00',s:'23:00'}; } A.days[m]=days; H.days[m]=JSON.parse(JSON.stringify(days)); const RA=window.__pla.calc(A,m,P.cfg), RH=window.__pla.calc(H,m,P.cfg); out[m]={why:JSON.stringify(RH).match(/h[ií]brido|extendido/gi)||[], A:RA.T&&RA.T.diu, aLargo:!!RA.largo}; });
   const types=(window.__plTypes||[]); P.cur=Object.assign(P.cur||{},{mon:'2026-07',emp:'EXHIB'}); window.__pla.open(); return out; });
 await p.waitForTimeout(1500);
 const meses=Object.keys(r); ok(meses.every(m=>!r[m].why.length),'junio a noviembre: ningún cálculo usa reglas de híbrido/extendido ('+meses.map(m=>m.slice(5)+':'+r[m].why.length).join(' ')+')');
 const ban=await p.evaluate(()=>(document.querySelector('#planilla .pl-nohib')||{}).innerText||''); ok(/EXHIB/.test(ban)&&/TURNO DEFINIDO/.test(ban),'el que figuraba con doble turno sale en rojo: «asignale su TURNO DEFINIDO» → '+ban.slice(0,120));
 const ui=await p.evaluate(()=>document.body.innerHTML); ok(!/value="hib"[^>]*> Híbrido|doble turno \(híbrido\)|Corte largo: híbrido/.test(ui),'no queda ninguna opción para elegir híbrido o extendido en pantalla');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
