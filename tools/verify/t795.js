// v1629: imprimir recibos (ORIGINAL/REIMPRESIÓN, borrador) no deja a nadie «Editado · falta guardar firme»; limpia las marcas viejas de impresión
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=3;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:1,modOk:1}}}); P.emps[2].edit={[mon]:{'f:prn':{a:null,b:1},'f:__prLbl':{a:null,b:'x'}}}; P.emps[2].proc[mon].mod=2; P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){},configurable:true}); });
 for (const tipo of ['ORIGINAL','BORRADOR']) { await p.click('[data-plk3="prrec"]'); await p.waitForTimeout(300); await p.click('[data-pp="all"]'); await p.waitForTimeout(150); await p.click('[data-pp="go"]'); await p.waitForTimeout(400); await p.click('text=Imprimir '+tipo); await p.waitForTimeout(4000); }
 const r=await p.evaluate(()=>window.__pla.st().emps.map(E=>({m:(E.proc['2026-11']||{}).mod||0, e:Object.keys((E.edit||{})['2026-11']||{}).join(','), prn:JSON.stringify(E.prn||{})})));
 console.log(JSON.stringify(r)); chk(r.every(x=>!x.m && !x.e),'nadie queda editado'); chk(/2026-11\|nor\|rec/.test(r[0].prn),'igual se anota la impresión');
 const st=await p.evaluate(()=>document.querySelector('#planilla').innerText); chk(!/falta guardar firme/.test(st),'la lista no dice falta guardar firme');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
