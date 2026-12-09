// v1599 · Pagos del mes en pantalla completa, vista «Por conceptos» (columnas de beneficios y descuentos con totales), «👁 Ver todo» y confirmación con detalle
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ try{ localStorage.removeItem('pl-pgvista'); }catch(e){} const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'a',cod:'F001',n:'UNO',sal:3044000,suc:'KM7',mod:'externo',sinHor:true,opt:{},days:{},con:{[mon]:[{t:'+',n:'Bono',m:500000,via:'efe',imp:1},{t:'-',n:'Adelanto',m:200000,imp:1}]},pay:{[mon]:{fac:{fr:1},efe:{fr:1}}}},{id:'b',cod:'F002',n:'DOS',sal:2000000,suc:'KM8',mod:'externo',sinHor:true,opt:{},days:{},con:{},pay:{[mon]:{fac:{fr:1}}}}]; P.cur=P.cur||{}; P.cur.emp='a'; P.cur.mon=mon; window.__pla.open(); });
 await p.waitForTimeout(1500); await p.evaluate(()=>document.querySelector('[data-plh="pag"]').click()); await p.waitForTimeout(700);
 ok(await p.evaluate(()=>{ const b=document.querySelector('.ico-box.pl-pgfull'); return b&&b.getBoundingClientRect().width>1250; }),'Pagos del mes ocupa toda la pantalla');
 ok(await p.evaluate(()=>document.querySelectorAll('[data-pgver]').length===2),'«👁 Ver todo» en cada funcionario');
 await p.click('[data-pgvista="con"]'); await p.waitForTimeout(700);
 const t=await p.evaluate(()=>{ const x=document.querySelector('.pl-pgct'); return x?x.innerText:''; }); console.log(t.replace(/\n/g,' | ').slice(0,400));
 ok(/BENEFICIOS/.test(t)&&/DESCUENTOS/.test(t)&&/Sueldo base/.test(t)&&/Adelanto/.test(t)&&/Total cobra/.test(t)&&/TOTALES/.test(t),'vista por conceptos: columnas de beneficios y descuentos con totales');
 ok(await p.evaluate(()=>document.querySelectorAll('.pl-pgct [data-pgm="1"]').length===2),'se puede marcar pagado desde la vista por conceptos');
 await p.evaluate(()=>document.querySelector('.ico-ov:last-of-type [data-pgver="a"]')||0); await p.click('.pl-pgct [data-pgver="a"]'); await p.waitForTimeout(400);
 const d=await p.evaluate(()=>{ const x=document.querySelector('.pl-pgdbox'); return x?x.innerText:''; }); ok(/Cobra/.test(d)&&/Sueldo base/.test(d)&&/Se le descuenta/.test(d)&&/Adelanto/.test(d)&&/Neto/.test(d),'«Ver todo» muestra beneficios, descuentos y neto');
 await p.click('[data-pgdpay]'); await p.waitForSelector('.ask-ov .ask-msg'); const m=await p.innerText('.ask-ov .ask-msg'); ok(/Cobra/.test(m)&&/Sueldo base/.test(m)&&/Adelanto/.test(m),'la confirmación de pagado detalla lo que cobra y lo que se descuenta');
 await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(700);
 ok(await p.evaluate(()=>!!document.querySelector('.pl-pgct') && /Pagado/.test(document.querySelector('.pl-pgct tr[data-pgid="a"]').innerText)),'después de pagar sigue en la vista por conceptos y dice Pagado');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
