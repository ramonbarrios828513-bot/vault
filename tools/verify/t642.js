// v1366 · 📅 cheques VENCIDOS sin marcar pagados pasan al próximo día hábil (domingo → lunes), suman en el cuadro y se listan primero en rojo
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:900}});
 const r=await p.evaluate(()=>{ const T=window.__tes.st(); const ds=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const hoy=new Date(); const f=d=>{const x=new Date(hoy); x.setDate(x.getDate()+d); return ds(x);};
  let hab=new Date(hoy); while(hab.getDay()===0||hab.getDay()===6) hab.setDate(hab.getDate()+1); const H=ds(hab);
  T.chq.push({id:'v1',st:'pend',tipo:'cheque',cta:'Basa-G',num:'901',prov:'Prov Vencido',monto:58000000,fdeb:f(-3)});
  T.chq.push({id:'v2',st:'pend',tipo:'cheque',cta:'Basa-G',num:'902',prov:'Prov Del Dia',monto:115000000,fdeb:H});
  const L=window.__pc.items(f(-10),f(20)).filter(x=>/^Prov /.test(x.t)); return {H, L:L.map(x=>({t:x.t,d:x.d,late:!!x.late,m:x.m}))}; });
 const v=r.L.find(x=>x.t==='Prov Vencido'), d=r.L.find(x=>x.t==='Prov Del Dia');
 ok(v&&v.d===r.H&&v.late,'el vencido pasa al próximo día hábil ('+(v&&v.d)+' = '+r.H+')');
 ok(r.L[0]&&r.L[0].t==='Prov Vencido','en el día, el vencido va primero');
 ok(v&&d&&v.d===d.d&&v.m+d.m===173000000,'ese día suma 173 millones (vencido + del día)');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
