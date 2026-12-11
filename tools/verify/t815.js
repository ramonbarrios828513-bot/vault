// v1658: Cobros fijos — las filas SIN MONTO se quitan aunque el mes esté procesado/pagado (doble confirmación); las que tienen monto siguen bloqueadas
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const dbl=async()=>{ for(let i=0;i<2;i++){ await p.waitForSelector('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.click('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.waitForTimeout(250);} };
 await p.evaluate(()=>{ const P=window.__pla.st(), mon='2026-11'; P.cfg.plkMode='clave'; P.emps=[{id:'e1',cod:'F001',n:'FUNC 1',sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{'2026-11':true},fijos:[{n:'1',t:'+',m:0,via:'ips'},{n:'1',t:'+',m:0,via:'ips'},{n:'Regencia',t:'+',m:100000,via:'ips'},{n:'2',t:'+',m:0,via:'ips'},{n:'3',t:'+',m:0,via:'ips'}]}]; P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=false; window.__pla.open(); });
 await p.waitForTimeout(900); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 chk(/4 fila\(s\) sin monto/.test(await p.evaluate(()=>document.querySelector('#planilla').innerText)),'avisa las filas vacías');
 await p.evaluate(()=>{ window.__svStrict=true; window.__svI.at=0; });
 // ✕ de una fila vacía
 await p.evaluate(()=>{ const d=document.querySelector('#planilla details[data-box="fij"]'); if(d) d.open=true; document.querySelector('#planilla [data-fjd="0"]').click(); }); await dbl(); await p.waitForTimeout(400);
 let f=await p.evaluate(()=>window.__pla.st().emps[0].fijos.map(x=>x.n)); chk(f.length===4&&f[0]==='1'&&f[1]==='Regencia','✕ quita una fila vacía aunque esté procesado '+JSON.stringify(f));
 chk(await p.evaluate(()=>Date.now()-window.__svI.at<5000),'✕ cuenta como edición de una persona (el espejo no la vuelve atrás)');
 await p.evaluate(()=>{ window.__svI.at=0; });
 // 🧹 todas las vacías
 await p.evaluate(()=>document.querySelector('#planilla [data-fjclean]').click()); await dbl(); await p.waitForTimeout(400);
 f=await p.evaluate(()=>window.__pla.st().emps[0].fijos.map(x=>x.n)); chk(f.length===1&&f[0]==='Regencia','🧹 quita todas las vacías y deja la que tiene monto '+JSON.stringify(f));
 chk(await p.evaluate(()=>Date.now()-window.__svI.at<5000),'🧹 cuenta como edición de una persona');
 // la que tiene monto sigue bloqueada
 await p.evaluate(()=>document.querySelector('#planilla [data-fjd="0"]').click()); await p.waitForTimeout(700); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.dbl-ov').forEach(o=>o.remove())); await p.waitForTimeout(300);
 f=await p.evaluate(()=>window.__pla.st().emps[0].fijos.map(x=>x.n)); chk(f.length===1,'con monto sigue bloqueado '+JSON.stringify(f));
 const H=await p.evaluate(()=>JSON.stringify(window.__pla.st().plkH||window.__pla.st().hist||'')); 
 console.log(ok?'✅ t815 ok':'❌ t815'); await b.close(); process.exit(ok?0:1); })();
