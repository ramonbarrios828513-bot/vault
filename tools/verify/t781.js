// v1604: en Pagos un clic selecciona (no navega); flechas/Enter recorren; doble clic abre el funcionario; en ambas vistas
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 for (const vista of ['res','con']) {
  await p.evaluate(async(v)=>{ try{localStorage.setItem('pl-pgvista',v)}catch(e){} const P=window.__pla.st(), mon='2026-11'; const mk=(id,n)=>({id,cod:id,n,sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}); P.emps=[mk('F001','UNO PRUEBA'),mk('F002','DOS PRUEBA'),mk('F003','TRES PRUEBA')]; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; document.querySelectorAll('.ico-ov').forEach(x=>x.remove()); window.__pla.open(); await new Promise(r=>setTimeout(r,1000)); document.querySelector('[data-plh="pag"]').click(); await new Promise(r=>setTimeout(r,800)); }, vista);
  const T = vista==='con' ? '.pl-pgct' : '.pl-pgt';
  await p.click(T+' tbody tr:nth-child(1) td:nth-child(2)'); await p.waitForTimeout(300);
  let r = await p.evaluate((T)=>({ov:!!document.querySelector('.ico-ov '+T), sel:document.querySelector('.pl-sel')?.cellIndex, row:[...document.querySelector(T+' tbody').rows].indexOf(document.querySelector('.pl-sel')?.parentElement)}),T);
  chk(r.ov && r.sel===1 && r.row===0, vista+': un clic selecciona sin navegar '+JSON.stringify(r));
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  r = await p.evaluate((T)=>({sel:document.querySelector('.pl-sel')?.cellIndex, row:[...document.querySelector(T+' tbody').rows].indexOf(document.querySelector('.pl-sel')?.parentElement)}),T);
  chk(r.sel===2 && r.row===2, vista+': flechas y Enter recorren '+JSON.stringify(r));
  await p.dblclick(T+' tbody tr:nth-child(2) td:nth-child(2)'); await p.waitForTimeout(700);
  r = await p.evaluate(()=>({ov:!!document.querySelector('.ico-ov .pl-pgt'), emp:window.__pla.st().cur.emp}));
  chk(!r.ov && r.emp==='F002', vista+': doble clic abre al funcionario '+JSON.stringify(r));
 }
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
