// v1605: IPS a pagar con nombre de cada funcionario y aviso de «prestado» cuando la patronal no es la de la sucursal
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const r=await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; const mk=(id,n,suc)=>({id,cod:id,n,sal:3044000,suc,mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}); P.emps=[mk('F001','UNO PRUEBA','KM7'),mk('F002','DOS PRUEBA','KM11'),mk('F003','TRES PRUEBA','KM11')]; P.emps[2].pat={emp:'EMPRESA A',tit:'TITULAR A'}; P.cfg.sucs=[{s:'KM7',emp:'EMPRESA A',tit:'TITULAR A'},{s:'KM11',emp:'TITULAR B',tit:'TITULAR B'}]; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1000));
  document.querySelector('[data-plh="pag"]').click(); await new Promise(r=>setTimeout(r,800)); const x=document.querySelector('.pl-ipsq'); x.scrollIntoView(); return x.innerText; });
 console.log(r.slice(0,900));
 chk(/UNO PRUEBA/.test(r)&&/DOS PRUEBA/.test(r)&&/TRES PRUEBA/.test(r),'nombres'); chk(/Prestado: trabaja en KM11 \(sucursal de TITULAR B\)/.test(r),'prestado explicado'); chk(!/TITULAR B · TITULAR B/.test(r),'sin nombre repetido'); chk((r.match(/Prestado/g)||[]).length===1,'solo uno prestado');
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/ips2.png'});
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
