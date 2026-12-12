// v1667: ver los cambios pendientes y descartarlos (quedarse con la central)
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const dbl=async()=>{ for(let i=0;i<2;i++){ await p.waitForSelector('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.click('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.waitForTimeout(250);} };
 await p.evaluate(()=>{ const M=window.__memcGet(); M.zz={lst:[{id:'a1',x:'MAL'}]}; const S=window.__sv.st(); S.known.pz={t:5,s:JSON.stringify({id:'a1',x:'BIEN'}),m:{p:['zz','lst'],k:'L',id:'a1'}}; S.q.pz={m:{p:['zz','lst'],k:'L',id:'a1'},s:'x',at:Date.now()}; window.__svPendView(); });
 await p.waitForTimeout(300); chk(/1 cambio/.test(await p.innerText('#svPend')),'muestra la lista');
 await p.click('#svPend [data-sp="no"]'); await dbl(); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>({x:window.__memcGet().zz.lst[0].x, q:Object.keys(window.__sv.st().q).length})); chk(r.x==='BIEN'&&r.q===0,'descartado '+JSON.stringify(r));
 console.log(ok?'✅ t821 ok':'❌ t821'); await b.close(); process.exit(ok?0:1); })();
