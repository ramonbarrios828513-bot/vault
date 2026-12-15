// v1721 · Cheques a pagar: en el día del cobro, ⏰ ATRASADOS primero (el más viejo arriba) y 📅 VENCEN ESE DÍA después, cada grupo con su total; por defecto ordena por vencimiento aunque antes se haya elegido monto
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ try{localStorage.setItem('tes-ord','monto');}catch(e){} const T=window.__tes.st(), f=(x)=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'), ago=(n)=>{ const d=new Date(); d.setDate(d.getDate()-n); return f(d); };
  T.sal.push({cta:'Basa-G',f:f(new Date()),h:'00:01',m:21516485}); if(T.cfg&&T.cfg.ctaOff) delete T.cfg.ctaOff['Basa-G'];
  T.chq.push({id:'o1',prov:'DISTRIMED',cta:'Basa-G',num:'15566089',monto:23241900,co:ago(3),st:'pend'}); T.chq.push({id:'o2',prov:'POLI 27',cta:'Basa-G',num:'15603590',monto:7689245,co:ago(18),st:'pend'}); T.chq.push({id:'o3',prov:'POLI 21',cta:'Basa-G',num:'15603591',monto:4061314,co:ago(24),st:'pend'});
  window.__tes.ui.tab='apag'; window.__tes.ui.aq=''; window.__tes.ui.acta=''; window.__tes.open(); });
 await p.waitForTimeout(1300);
 const r=await p.evaluate(()=>{ const day=document.querySelector('#tesoreria .ap-day.ap-hoy'); if(!day) return {t:''}; return {t:day.innerText.replace(/\s+/g,' '), subs:[...day.querySelectorAll('tr.ap-sub')].map(x=>x.innerText)}; });
 const i21=r.t.indexOf('POLI 21'), i27=r.t.indexOf('POLI 27'), iD=r.t.indexOf('DISTRIMED');
 ok(i21>=0&&i21<i27&&i27<iD,'ordenado por vencimiento: el más viejo primero (21/11, 27/11, 12/12) aunque antes estaba «monto»');
 ok(/✅ 📅 Vencimiento/.test(r.t),'el orden activo se marca con ✅');
 ok(!r.subs.length||/ATRASADOS/.test(r.subs[0]),'si hay atrasados y del día, van en grupos separados '+JSON.stringify(r.subs));
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'sin desborde horizontal');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t862':'✅ t862'); })();
