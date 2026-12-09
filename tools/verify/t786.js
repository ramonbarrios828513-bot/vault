// v1609: cargos nuevos, campo Sub cargo en la ficha que se guarda, lista completa al tocar el cargo
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'F001',cod:'F001',n:'UNO PRUEBA',sal:3044000,suc:'KM7',cargo:'VENDEDOR',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}]; P.cfg.cargos=['VENDEDOR','VENDEDORA']; delete P.cfg.cargosV1609; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); });
 let r=await p.evaluate(()=>({c:window.__pla.st().cfg.cargos.join('|'), dl:document.querySelectorAll('#plCargosDL option').length}));
 chk(/REGENTE Y VENDEDORA/.test(r.c)&&/ENTREGADOR/.test(r.c)&&/GESTIONES DE CARGA/.test(r.c),'cargos nuevos '+r.c); chk(r.dl>=10,'datalist completa '+r.dl);
 const fb = await p.$('[data-plg="ficha"]'); if(!fb){ console.log('sin botón ficha'); } else { await fb.click(); await p.waitForTimeout(900); }
 const has=await p.$('#pfSC'); chk(!!has,'campo sub cargo');
 if(has){ await p.click('#pfC'); await p.waitForTimeout(100); const v=await p.$eval('#pfC',x=>x.value); chk(v==='','al tocar se vacía para mostrar todo'); await p.click('#pfSC'); await p.waitForTimeout(100); const v2=await p.$eval('#pfC',x=>x.value); chk(v2==='VENDEDOR','vuelve el cargo si no eligió');
  await p.fill('#pfSC','encargado/a de compras'); await p.click('[data-pfsave]'); await p.waitForTimeout(1500); const sc=await p.evaluate(()=>window.__pla.st().emps[0].scargo); chk(sc==='ENCARGADO/A DE COMPRAS','sub cargo guardado: '+sc); }
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/sc.png'});
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
