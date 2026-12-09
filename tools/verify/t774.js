// v1594 · el feriado salario÷30 solo se MUESTRA: abrir/actualizar no marca «Editado»; se limpia la marca equivocada que dejó el error
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 const r=await p.evaluate(async()=>{ window.__vfClean=0; const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F001',n:'PRUEBA',sal:3044000,valFer:96635,suc:'KM11',mod:'mixto',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),mod:4}},edit:{[mon]:{'f:valFer':{a:'101467',b:'96635',by:'x',t:1}}}},{id:'e3',cod:'F003',n:'BAJA',sal:1,estado:'DE BAJA',opt:{},days:{},con:{}},{id:'e2',cod:'F002',n:'OTRA',sal:3044000,suc:'KM11',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),mod:2}},edit:{[mon]:{'f:sal':{a:'1',b:'2',by:'x',t:1}}}}]; P.cur=P.cur||{}; P.cur.emp='e1'; P.cur.mon=mon;
  window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__pla.save && window.__pla.save(); await new Promise(r=>setTimeout(r,800));
  for (let i=0;i<3;i++){ window.__pla.open(); await new Promise(r=>setTimeout(r,700)); window.__pla.save && window.__pla.save(); }
  const inp=document.querySelector('#planilla input[data-plcc="valFer"]'); return {inp:inp&&inp.value, vf:P.emps[0].valFer, ed1:JSON.stringify(P.emps[0].edit), mod1:P.emps[0].proc[mon].mod, ed2:JSON.stringify(P.emps[2].edit), mod2:P.emps[2].proc[mon].mod, fn:(document.querySelector('#planilla .pl-fn')||{}).textContent}; });
 console.log(JSON.stringify(r));
 ok(r.vf===96635,'el valor guardado del feriado no cambia');
 ok(r.inp==='101.467','en pantalla se ve salario ÷ 30');
 ok(!/valFer/.test(r.ed1||'')&&!r.mod1,'abrir y actualizar varias veces no marca «Editado» y se limpia la marca equivocada');
 ok(/f:sal/.test(r.ed2)&&r.mod2===2,'una edición de verdad (otro dato) sigue marcada');
 ok(/activos y 1 de baja/.test(r.fn||''),'el contador aclara activos y de baja: '+r.fn);
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
