// v1601-1603: programar fecha de pago no marca «Editado»; las marcas viejas de pago se limpian (aunque los datos lleguen después); aviso de fecha
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const r=await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; const mk=(id,n)=>({id,cod:id,n,sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}); P.emps=[mk('F001','UNO PRUEBA'),mk('F002','DOS PRUEBA')]; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200));
  // marcas viejas que llegan DESPUÉS del primer dibujo
  P.emps[0].edit={[mon]:{'f:pay':{a:null,b:'x',by:'yo',t:1}}}; P.emps[0].proc[mon].mod=2; P.emps[1].edit={[mon]:{'f:pay':{a:1,b:2},'3:e':{a:'08:00',b:'09:00'}}}; P.emps[1].proc[mon].mod=2;
  document.querySelector('[data-plh="pag"]')||0; document.querySelectorAll('.ico-ov').forEach(x=>x.remove()); window.__pla.open(); await new Promise(r=>setTimeout(r,900));
  const a={e0:JSON.stringify(P.emps[0].edit), m0:P.emps[0].proc[mon].mod, e1:Object.keys(P.emps[1].edit[mon]).join(','), m1:P.emps[1].proc[mon].mod};
  document.querySelector('[data-plh="pag"]').click(); await new Promise(r=>setTimeout(r,700)); document.getElementById('pgD').value='2026-12-09'; document.querySelector('[data-pg="fp"]').click(); await new Promise(r=>setTimeout(r,1500));
  a.m0b=P.emps[0].proc[mon].mod; a.e0b=JSON.stringify(P.emps[0].edit||{}); a.pgD=document.getElementById('pgD')?.value; a.av=document.querySelector('.pl-fpav')?.textContent; a.ips=!!document.querySelector('.pl-ipsq'); return a; });
 console.log(JSON.stringify(r));
 chk(!r.m0,'marca de pago vieja limpiada'); chk(r.e1==='3:e' && r.m1===2,'edición real se conserva'); chk(!r.m0b,'programar fecha no marca editado'); chk(r.pgD==='2026-12-09','campo con la fecha'); chk(/09\/12\/2026|toca pagar/.test(r.av||''),'aviso de fecha'); chk(r.ips,'cuadro IPS');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
