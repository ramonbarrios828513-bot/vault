// v1593 · lo que se paga = neto real de la planilla (también con una forma de cobro en negativo); neto negativo = 0 y «debe»; la hoja lo aclara
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 const r=await p.evaluate(()=>{ const P=window.__pla.st(), C=P.cfg, mon='2026-11';
  P.emps=[{id:'a',cod:'F001',n:'UNO',sal:3044000,suc:'KM7',mod:'externo',sinHor:true,opt:{},days:{},con:{[mon]:[{t:'+',n:'Bono',m:500000,via:'efe',imp:1},{t:'-',n:'Adelanto',m:1200000,imp:1}]}},
          {id:'b',cod:'F002',n:'DOS',sal:1000000,suc:'KM7',mod:'externo',sinHor:true,opt:{},days:{},con:{[mon]:[{t:'-',n:'Adelanto',m:2500000,imp:1}]}}];
  P.cur.mon=mon; return P.emps.map(E=>{ const S=window.__plPagoEst(E,mon,C); const cols=Object.keys(S.R.cols).map(k=>k+':'+Math.round(S.R.cols[k].n)).join(','); return {n:E.n,neto:Math.round(S.R.neto),tot:Math.round(S.tot),debe:Math.round(S.debe),cols,br:Math.round(S.bruto),ds:Math.round(S.desc)}; }); });
 console.log(JSON.stringify(r));
 ok(r.every(x=>x.tot===Math.max(0,x.neto)),'lo que se paga es el neto real de cada uno');
 ok(r.every(x=>x.br-x.ds===x.neto),'sin deducciones − descuentos = neto');
 ok(r[1].tot===0&&r[1].debe===-r[1].neto&&r[1].debe>0,'neto negativo: se paga 0 y queda «debe»');
 await p.evaluate(()=>{ window.__pla.open(); }); await p.waitForTimeout(1200);
 const h=await p.evaluate(()=>{ const P=window.__pla.st(); window.__plPagoHoja(P.emps,'2026-11',P.cfg); const fr=[...document.querySelectorAll('iframe')].pop(); return fr?(fr.srcdoc||fr.contentDocument.documentElement.outerHTML):''; });
 ok(/debe ₲/.test(h)&&/se descuenta del total a pagar/.test(h),'la hoja muestra quién debe y que se descuenta del total');
 const esp=await p.evaluate(()=>{ const P=window.__pla.st(); return Math.round(P.emps.reduce((a,E)=>a+window.__plPagoEst(E,'2026-11',P.cfg).neto,0)).toLocaleString('es-PY'); }); const tp=(h.match(/Total a pagar: <b>₲ ([\d.]+)/)||[])[1]; ok(/Sin deducciones/.test(h)&&/TOTALES/.test(h)&&tp===esp,'total a pagar = neto de la planilla, descontando lo que deben: '+tp+' (esperado '+esp+')');
 require('fs').writeFileSync('/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/hoja.html',h);
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
