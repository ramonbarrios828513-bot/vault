// v1588 · externo sin horario: salario completo con carga encendida o apagada y con «Descontar horas» prendido o apagado; el cuadro lo explica
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 const r=await p.evaluate(()=>{ const C=window.__pla.st().cfg, o=[]; for (const solo of [0,1]) for (const fal of [true,false]) { const E={id:'x',cod:'F019',n:'X',sal:3044000,suc:'ADMIN',mod:'externo',sinHor:true,solo:solo,valDom:200000,opt:{falta:fal},days:{'2026-11':{'1':{e:'08:00',s:'16:00'},'8':{e:'08:00',s:'16:00'},'10':{e:'20:00',s:'23:00'}}},con:{}}; const R=window.__pla.calc(E,'2026-11',C); o.push([solo,fal,Math.round(R.neto),Math.round(R.L.falta),['fer','dom','noct','difn','exD','exN','exA'].reduce((a,k)=>a+(+R.L[k]||0),0)]); } return o; });
 ok(r.every(x=>x[2]===3044000&&x[3]===0&&x[4]===0),'salario completo, sin faltantes ni feriado/domingo/nocturnas/extras (aunque tenga horas cargadas un domingo y de noche) '+JSON.stringify(r));
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=[{id:'e1',cod:'F019',n:'PRUEBA EXTERNA',sal:3044000,suc:'ADMIN',cat:'REGULAR',mod:'externo',sinHor:true,opt:{falta:true},days:{'2026-11':{'2':{e:'09:30',s:'12:00'}}},con:{}}]; P.cur=P.cur||{}; P.cur.emp='e1'; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1500); const t=await p.evaluate(()=>{ const x=document.querySelector('#planilla .pl-extbox .pl-cc-t'); return x?x.innerText:''; });
 ok(/Externo sin horario/.test(t)&&!/Horas que faltan/.test(t)&&/Salario del mes/.test(t),'el cuadro explica que cobra completo y no habla de horas');
 const v=await p.evaluate(()=>{ const vis=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null).length; return {amon:vis('.pl-amonbox'),tl:vis('.tl-box'),sum:vis('.pl-sum'),sumx:vis('.pl-sumx'),cat:document.getElementById('planilla').innerText.indexOf('🏷️ EXTERNO')>=0}; });
 ok(!v.amon&&!v.tl&&!v.sum&&!v.sumx,'al externo no se le muestran llegadas tarde, amonestación, días ni resumen de horas '+JSON.stringify(v));
 ok(v.cat,'categoría EXTERNO aunque la ficha diga otra');
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps.push({id:'e2',cod:'F002',n:'PRUEBA INTERNA',sal:3044000,suc:'KM7',cat:'REGULAR',mod:'ips',opt:{falta:true},days:{'2026-11':{'2':{e:'09:30',s:'12:00'}}},con:{}}); P.cur.emp='e2'; window.__pla.open(); }); await p.waitForTimeout(1200);
 const vi=await p.evaluate(()=>{ const vis=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null).length; return {amon:vis('.pl-amonbox'),tl:vis('.tl-box')}; });
 ok(vi.amon&&vi.tl,'el interno sigue viendo todo (llegadas tarde, amonestación, días)');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
