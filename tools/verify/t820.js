// v1666: escudo de cambios en masa — «No subir» deja el aparato igual que la central y vacía la fila
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>{ const M=window.__memcGet(); M.zz={lst:[{id:'a1',x:'MAL'}]}; const S=window.__sv.st(); S.known.pz={t:5,s:JSON.stringify({id:'a1',x:'BIEN'}),m:{p:['zz','lst'],k:'L',id:'a1'}}; S.q.pz={m:{p:['zz','lst'],k:'L',id:'a1'},s:'x',at:1}; window.__svUpdAsk(['pz']); });
 await p.waitForTimeout(300); chk(!!(await p.$('#svUpd')),'aparece el escudo'); chk(/no se subió nada|no se subi/i.test(await p.innerText('#svUpd')),'dice que no se subió nada');
 await p.click('#svUpd [data-su="no"]'); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>({x:window.__memcGet().zz.lst[0].x, q:!!window.__sv.st().q.pz})); chk(r.x==='BIEN'&&!r.q,'quedó como la central '+JSON.stringify(r));
 console.log(ok?'✅ t820 ok':'❌ t820'); await b.close(); process.exit(ok?0:1); })();
