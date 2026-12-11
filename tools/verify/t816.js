// v1659: la ✕ de «🔍 Ver cómo se contó cada día» cierra la ventana (antes abría el 🩺 diagnóstico de pantalla)
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:740}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=[{id:'e1',cod:'F001',n:'FUNC 1',sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{}}]; P.cur.emp='e1'; P.cur.mon='2026-11'; P.cur.lst=false; window.__pla.open(); });
 await p.waitForTimeout(900); await p.evaluate(()=>document.querySelectorAll('.ico-ov:not(.pl-diag),.ask-ov').forEach(o=>o.remove()));
 await p.evaluate(()=>window.__plDiag()); await p.waitForTimeout(400); chk(!!(await p.$('.pl-diag')),'abre la ventana');
 await p.click('.pl-diag [data-pldgx]'); await p.waitForTimeout(400);
 chk(!(await p.$('.pl-diag')),'la ✕ la cierra'); chk(!(await p.$('#aqDiag')),'no abre el 🩺 diagnóstico de pantalla');
 console.log(ok?'✅ t816 ok':'❌ t816'); await b.close(); process.exit(ok?0:1); })();
