// v1715 · lo cambiado SIN CONEXIÓN no lo pisa la central al reconectar · ♻️ recuperar cheques pagados que volvieron a «A pagar» (desde el registro)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const DB={}; let clk=1000; window.__DB=DB;
   window.__nubeOp=async(o)=>{ if(o.op==='rset'){ const cur=DB[o.p]; if(cur && o.base!=null && cur.t!==o.base) return {c:1,d:cur.d,t:cur.t}; clk++; DB[o.p]={d:o.d,t:Date.now()+clk}; return {t:DB[o.p].t}; }
     if(o.op==='rlist'){ return Object.keys(DB).map(k=>[k,DB[k].d,DB[k].t]).filter(r=>r[2]>(o.since||0)); }
     if(o.op==='rget'){ const r=DB[o.p]; return r?[r.d,r.t]:null; } if(o.op==='rver') return Object.keys(DB).map(k=>[k,DB[k].t]); if(o.op==='inc') return 1; if(o.op==='get') return null; if(o.op==='set') return true; return null; };
   window.__nube={on:true,st:'ok'}; window.__verOK=true; window.__nubeNative=false;
   const T=window.__tes.st(), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); window.__H=H;
   T.chq.push({id:'q1',prov:'QUIMFA SA',cta:'Basa-G',num:'111',monto:5000000,co:H,st:'pend',u:5}); T.chq.push({id:'q2',prov:'LASCA SA',cta:'Basa-G',num:'222',monto:3000000,co:H,st:'pend',u:5}); window.__tes.save(); });
 // 1) se sube la base a la central
 await p.evaluate(async()=>{ const S=window.__sv.st(); S.uid='u1'; S.on=true; S.err=''; S.t=Date.now(); S.mode='ok'; S.known={}; S.q={}; await window.__sv.push(); });
 await p.waitForTimeout(2500);
 const up=await p.evaluate(()=>Object.keys(window.__DB).filter(k=>/q1/.test(k)).length); ok(up>=1,'la base está en la central');
 const hh=await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sv-h')||'{}')).length); ok(hh>0,'quedó la huella de lo sincronizado: '+hh);
 // 2) sin conexión: se marca pagado q1
 await p.evaluate(()=>{ const S=window.__sv.st(); S.on=false; S.mode='off'; const T=window.__tes.st(), c=T.chq.find(x=>x.id==='q1'); c.st='pag'; c.fdeb=window.__H; c.conc={f:window.__H,at:new Date().toISOString(),vis:'banco'}; window.__tes.save(); });
 await p.waitForTimeout(400);
 // 3) se reconecta
 await p.evaluate(async()=>{ window.__svIntent&&0; await window.__sv.start(); }); await p.waitForTimeout(2500);
 const st=await p.evaluate(()=>window.__tes.st().chq.find(x=>x.id==='q1').st); ok(st==='pag','al reconectar el cheque sigue PAGADO (antes volvía a A pagar): '+st);
 const cen=await p.evaluate(async()=>{ const k=Object.keys(window.__DB).find(k=>/q1/.test(k)); const r=window.__DB[k]; const x=await window.__rvDec((typeof r.d==='string'?JSON.parse(r.d):r.d).enc); return x.v.st; }); ok(cen==='pag','y se subió a la central: '+cen);
 // 4) recuperar desde el registro: q2 figura pagado en el registro pero está A pagar
 await p.evaluate(()=>{ const T=window.__tes.st(); T.hist.unshift({t:Date.now()-60000,w:'Cheque 222 LASCA SA conciliado: debitado el '+window.__H.slice(8,10)+'/'+window.__H.slice(5,7),a:'⏳ A pagar',b:'✅ Debitado y pagado'}); window.__tes.ui.tab='chq'; window.__tes.open(); window.__tes.save&&0; });
 await p.waitForTimeout(1200);
 const ban=await p.evaluate(()=>{ const d=document.getElementById('tesLostBan'); return d?d.innerText:''; }); ok(/1 cheque que marcaste como PAGADO/.test(ban),'aviso ♻️ visible: '+ban.slice(0,90));
 await p.evaluate(()=>document.querySelector('[data-lost]').click()); await p.waitForTimeout(500);
 const fm=await p.evaluate(()=>{ const o=document.getElementById('tesLostOv'); return o?o.innerText:''; }); ok(/222/.test(fm)&&/LASCA/.test(fm)&&/Descontar/.test(fm),'lista para recuperar');
 await p.evaluate(()=>document.querySelector('#tesLostOv [data-lq="ok"]').click()); await p.waitForTimeout(400);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(400); }
 const c2=await p.evaluate(()=>{ const c=window.__tes.st().chq.find(x=>x.id==='q2'); return {st:c.st,f:c.fdeb,nd:!!c.noDesc}; }); ok(c2.st==='pag'&&c2.f===await p.evaluate(()=>window.__H)&&!c2.nd,'recuperado como pagado con su fecha: '+JSON.stringify(c2));
 await p.waitForTimeout(500); ok(await p.evaluate(()=>!document.getElementById('tesLostBan')),'el aviso desaparece');
 ok(await p.evaluate(()=>window.__tesLost().length===0),'no quedan pendientes de recuperar');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t857':'✅ t857'); await b.close(); })();
