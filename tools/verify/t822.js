// v1669: comparar copia de planilla con hoy
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const r=await p.evaluate(()=>{ const A={emps:[{id:'1',cod:'F001',n:'FUNC 1',sal:100,fijos:[{n:'x',m:1}]},{id:'2',cod:'F002',n:'FUNC 2',sal:100}]}; const B={emps:[{id:'1',cod:'F001',n:'FUNC 1',sal:200,fijos:[]},{id:'3',cod:'F003',n:'FUNC 3'}]}; return [window.__plBkCmp(A,B), window.__plBkCmp(A,JSON.parse(JSON.stringify(A)))]; });
 chk(/HOY NO[\s\S]*FUNC 2/.test(r[0]),'falta FUNC 2'); chk(/Nuevos[\s\S]*FUNC 3/.test(r[0]),'nuevo FUNC 3'); chk(/sal: 100 → 200/.test(r[0])&&/fijos \(1 → 0\)/.test(r[0]),'cambios'); chk(/Todo igual/.test(r[1]),'igual');
 // ventana
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=[{id:'e1',cod:'F001',n:'FUNC 1',sal:1,opt:{},days:{},con:{},proc:{}}]; window.__pla.open(); }); await p.waitForTimeout(800); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 await p.click('#planilla [data-plbk]'); await p.waitForTimeout(400); await p.click('[data-bk="new"]').catch(()=>{}); await p.waitForTimeout(300); const has=await p.$('[data-bk="cmp"]'); chk(!!has,'botón comparar'); if(has){ await has.click(); await p.waitForTimeout(300); chk(/Todo igual/.test(await p.innerText('body')),'compara en pantalla'); }
 console.log(ok?'✅ t822 ok':'❌ t822'); await b.close(); process.exit(ok?0:1); })();
