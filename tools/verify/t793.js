// v1626: «⚡ Impresión rápida» en ¿Cómo imprimís? — se guarda y saca degradados/sombras; el trabajo de impresión queda mucho más liviano
const setup=require('./rvlib.js'); const fs=require('fs');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=6;i++){ const days={}; for(let d=1;d<=30;d++) if(d%7) days[d]={e:'15:00',s:'23:00'}; P.emps.push({id:'e'+i,cod:'F0'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',opt:{},days,con:{},proc:{[mon]:{t:1}}}); } P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200));
  const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 const imprimir=async(lite)=>{ await p.click('[data-plk3="prrec"]'); await p.waitForTimeout(300); await p.click('[data-pp="all"]'); await p.waitForTimeout(150); await p.click('[data-pp="go"]'); await p.waitForTimeout(400); const c=await p.$('[data-plite]'); if(!c) return 'SIN TILDE'; const on=await c.isChecked(); if(on!==lite) await c.click(); await p.waitForTimeout(150); await p.click('text=Imprimir BORRADOR'); await p.waitForTimeout(1500); return p.evaluate(()=>window.__docs[window.__docs.length-1]); };
 const n=await imprimir(false), l=await imprimir(true);
 chk(typeof l==='string'&&/id="plLite"/.test(l)&&!/id="plLite"/.test(n),'tilde aplica la impresión rápida');
 chk(await p.evaluate(()=>localStorage.getItem('pl-print-lite'))==='1','queda guardado');
 const pdf=async(h)=>{ const q=await b.newPage(); await q.setContent(h); const x=await q.pdf({format:'A4',printBackground:true}); await q.close(); return x.length; };
 const sn=await pdf(n), sl=await pdf(l); console.log('PDF normal',sn,'rápida',sl); chk(sl<sn,'más liviano');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
