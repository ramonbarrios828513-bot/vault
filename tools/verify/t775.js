// v1595 · en la lista, quien fue editado y guardado firme otra vez dice «Procesado · editado» (también cuando el panel cuenta «editado N vez/veces»)
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F001',n:'EDITADA',sal:3044000,suc:'KM11',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),by:'x',ed:1}}},{id:'e2',cod:'F002',n:'NORMAL',sal:3044000,suc:'KM11',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),by:'x'}}}]; P.cur=P.cur||{}; P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); });
 await p.waitForTimeout(1500);
 await p.evaluate(()=>{ if(!document.querySelector('#planilla .pl-lst')){ const x=[...document.querySelectorAll('#planilla button')].find(b=>/Lista de todos/.test(b.innerText)); x&&x.click(); } }); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>[...document.querySelectorAll('#planilla .pl-lst tr[data-plid]')].map(tr=>tr.dataset.plid+':'+(tr.querySelector('.plk-std')||{}).innerText));
 console.log(r.join(' | '));
 ok(r.some(x=>/^e1:.*Procesado · ✏️ editado/.test(x)),'la editada dice «Procesado · editado»');
 ok(r.some(x=>/^e2:/.test(x)&&!/editado/.test(x)),'la que nunca se editó dice solo «Procesado»');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
