// v1608: sucursal «Ambos (compartida)»: cada funcionario elige su patronal; sin elegir sale avisado en IPS
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const r=await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; const mk=(id,n,suc)=>({id,cod:id,n,sal:3044000,suc,mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}); P.emps=[mk('F001','UNO','KM7'),mk('F002','DOS','ADMIN'),mk('F003','TRES','ADMIN')]; P.emps[2].pat={emp:'EMPRESA A',tit:'TITULAR A'}; P.cfg.sucs=[{s:'KM7',emp:'EMPRESA A',tit:'TITULAR A'},{s:'ADMIN',emp:'EMPRESA B',tit:'TITULAR B'}]; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1000));
  document.querySelector('[data-plsp]').click(); await new Promise(r=>setTimeout(r,500)); const sel=document.querySelector('[data-sppat="1"]'); const hasOpt=!!sel.querySelector('option[value="both"]'); sel.value='both'; sel.dispatchEvent(new Event('change',{bubbles:true})); await new Promise(r=>setTimeout(r,500));
  const a={hasOpt, ambos:P.cfg.sucs[1].ambos, tit:P.cfg.sucs[1].tit, txt:document.querySelector('.pl-spov').innerText};
  document.querySelectorAll('.ico-ov').forEach(x=>x.remove()); window.__pla.open(); await new Promise(r=>setTimeout(r,600)); document.querySelector('[data-plh="pag"]').click(); await new Promise(r=>setTimeout(r,800)); a.ips=document.querySelector('.pl-ipsq').innerText; return a; });
 chk(r.hasOpt && r.ambos===1 && r.tit==='','opción ambos guardada'); chk(/es compartida: elegí la patronal/.test(r.txt),'aviso en funcionario'); chk(/Sin patronal elegida[\s\S]*DOS/.test(r.ips),'IPS avisa al que no eligió'); chk(/TITULAR A · EMPRESA A[\s\S]*TRES/.test(r.ips) && !/Prestado/.test(r.ips),'el que eligió va a su patronal sin «prestado»');
 if(!ok) console.log(r.ips);
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
