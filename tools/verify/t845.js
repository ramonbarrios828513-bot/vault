// v1699 · 📒 Cargar chequera: «💰 Costo de la chequera» + «¿Descontar del banco?» → queda como gasto del banco (Chequera N1–N2) y mueve o no el saldo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); T.sal.push({cta:'Basa-G',f:H,h:'00:00',m:33511893}); window.__tes.ui.tab='chqra'; window.__tes.open(); });
 await p.waitForTimeout(1200);
 ok(await p.evaluate(()=>!!document.getElementById('tesKM') && !!document.getElementById('tesKD')),'el formulario tiene «💰 Costo de la chequera» y «¿Descontar del banco?»');
 await p.fill('#tesKC','Basa-G'); await p.fill('#tesKI','15700001'); await p.fill('#tesKF','15700050'); await p.fill('#tesKM','220000');
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tes="kAdd"]').click()); await p.waitForTimeout(700);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(300); }
 const r=await p.evaluate(()=>{ const T=window.__tes.st(); return {k:T.chqras.some(x=>x.ini===15700001&&x.costo===220000), mv:(T.mov||[]).filter(m=>/Chequera 15700001/.test(m.mot)).length, s:window.__tes.saldo('Basa-G').m}; });
 ok(r.k,'la chequera quedó con su costo'); ok(r.mv===1,'el costo quedó como gasto del banco «Chequera 15700001–15700050»'); ok(r.s===33291893,'se descontó del saldo: '+r.s);
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t845':'✅ t845'); await b.close(); })();
