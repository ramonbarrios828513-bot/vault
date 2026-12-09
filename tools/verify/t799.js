// v1634: «Costo por sucursal» con cuadro comparativo + tarjeta de color por sucursal + imprimir
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.cfg.sucs=[{s:'KM7'},{s:'KM8'},{s:'FRCO'},{s:'ADMIN'}]; P.emps=[]; const mk=(i,suc,x)=>Object.assign({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,cargo:'VENDEDOR',sal:3044000,suc,mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}},x||{}); P.emps.push(mk(1,'KM7'),mk(2,'KM7'),mk(3,'KM8'),mk(4,'FRCO'),mk(5,'ADMIN',{costGen:true})); P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 await p.click('#planilla [data-plcs]'); await p.waitForTimeout(500);
 const r=await p.evaluate(()=>({rows:document.querySelectorAll('.pl-cost .pl-csr tbody tr').length, cards:document.querySelectorAll('.pl-cost .pl-csc').length, sh:document.querySelectorAll('.pl-cost .pl-css .pl-csl').length}));
 chk(r.rows===3,'3 filas resumen '+JSON.stringify(r)); chk(r.cards===3,'3 tarjetas'); chk(r.sh===2,'compartido listado');
 await p.screenshot({path:process.env.SHOT||'/tmp/claude-0/cost.png'});
 await p.click('[data-plcsx="pr"]'); await p.waitForTimeout(800); const h=await p.evaluate(()=>window.__docs.pop()||''); chk(/Comparación entre sucursales/.test(h)&&/fin del informe/.test(h),'imprime');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
