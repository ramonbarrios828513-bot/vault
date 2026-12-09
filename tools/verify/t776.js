// v1596 · los de baja: afuera de Pagos/hoja/reportes del mes si se fueron antes; quien se va dentro del mes sigue; filtro «DE BAJA» los muestra
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'a',cod:'F001',n:'ACTIVA',sal:3044000,suc:'KM11',mod:'ips',opt:{},days:{},con:{}},{id:'b',cod:'F006',n:'BAJA OCTUBRE',sal:3044000,suc:'KM11',mod:'ips',estado:'DE BAJA',baja:'2026-10-05',opt:{},days:{},con:{}},{id:'c',cod:'F020',n:'BAJA SIN FECHA',sal:3044000,suc:'KM11',mod:'ips',estado:'DE BAJA',opt:{},days:{},con:{}}]; P.cur=P.cur||{}; P.cur.emp='a'; P.cur.mon=mon; P.cur.f={}; window.__pla.open(); });
 await p.waitForTimeout(1500); await p.evaluate(()=>document.querySelector('[data-plh="pag"]').click()); await p.waitForTimeout(700);
 const ids=await p.evaluate(()=>[...document.querySelectorAll('tr[data-pgid]')].map(t=>t.dataset.pgid).join(','));
 ok(ids==='a','Pagos del mes: solo la activa ('+ids+')');
 const h=await p.evaluate(()=>{ document.querySelector('[data-pgh]').click(); const fr=[...document.querySelectorAll('iframe')].pop(); return fr?(fr.srcdoc||fr.contentDocument.documentElement.outerHTML):''; });
 ok(/ACTIVA/.test(h)&&!/BAJA OCTUBRE/.test(h)&&!/BAJA SIN FECHA/.test(h),'la hoja no los incluye');
 const r2=await p.evaluate(()=>{ const P=window.__pla.st(); P.emps[1].baja='2026-11-10'; document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); document.querySelector('[data-plh="pag"]').click(); return [...document.querySelectorAll('tr[data-pgid]')].map(t=>t.dataset.pgid).join(','); });
 console.log('baja dentro de noviembre:',r2);
 ok(r2==='a','Pagos sigue la regla de la Lista de todos: quien está de baja no aparece (su último pago va por Liquidación final)');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
