// v1597 · 📂 Mostrar todo / Mostrar menos: fechas (fila por fila) y «Cómo fueron los días», cerrados por defecto; recuerda la elección; la tira de días abre las fechas
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ try{ localStorage.removeItem('pl-fold-tb'); localStorage.removeItem('pl-fold-tl'); }catch(e){} const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'a',cod:'F001',n:'PRUEBA',sal:3044000,suc:'KM11',mod:'ips',solo:1,opt:{},days:{[mon]:{'3':{e:'15:00',s:'23:00'}}},con:{}}]; P.cur=P.cur||{}; P.cur.emp='a'; P.cur.mon=mon; window.__pla.open(); });
 await p.waitForTimeout(1500);
 const vis=s=>p.evaluate(s=>{ const e=document.querySelector(s); return !!(e&&e.offsetParent!==null); },s);
 ok(!(await vis('#planilla .pl-tb'))&&await vis('#planilla .pl-foldtb'),'las fechas arrancan cerradas, con la barra «Mostrar todo»');
 ok(await p.evaluate(()=>{ const d=document.querySelector('#planilla details.tl-box'); return d&&!d.open&&/Mostrar todo/.test(d.querySelector('summary').innerText); }),'«Cómo fueron los días» arranca cerrado y dice «Mostrar todo»');
 await p.click('[data-plfold="tb"]'); await p.waitForTimeout(300);
 ok(await vis('#planilla .pl-tb')&&/Mostrar menos/.test(await p.innerText('[data-plfold="tb"]')),'«Mostrar todo» abre las fechas y el botón pasa a «Mostrar menos»');
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(900);
 ok(await vis('#planilla .pl-tb'),'recuerda la elección al volver a dibujar');
 await p.click('[data-plfold="tb"]'); await p.waitForTimeout(300); ok(!(await vis('#planilla .pl-tb')),'«Mostrar menos» las cierra');
 await p.evaluate(()=>{ const d=document.querySelector('#planilla details.tl-box summary'); d.click(); }); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>{ try{ return localStorage.getItem('pl-fold-tl'); }catch(e){ return ''; } })==='todo','abrir el gráfico queda recordado');
 const st=await p.evaluate(()=>{ const x=document.querySelector('#planilla .v14-strip button, #planilla .v14-strip [data-d], #planilla .v14-strip *:not(div)'); if(x){ x.click(); return true; } return false; }); await p.waitForTimeout(500);
 if(st) ok(await vis('#planilla .pl-tb'),'tocar un día de la tira abre las fechas');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
