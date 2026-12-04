// v1523 · Descanso de menos de 1 hora (o fuera de orden): no borra el número ni saca del casillero; deja el número en rojo, el cursor ahí y un aviso en la fila
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1093,height:560},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 const sel='#planilla .pl-r[data-d="3"] input[data-k="e"]'; await p.evaluate((s)=>document.querySelector(s).scrollIntoView({block:'center'}),sel); await p.click(sel);
 await p.keyboard.type('0800',{delay:80}); await p.keyboard.type('1200',{delay:80}); await p.keyboard.type('1000',{delay:80}); await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{ const a=document.activeElement, m=document.getElementById('plBadBox'); return [a.dataset.k+'@'+(a.closest('.pl-r')||{dataset:{}}).dataset.d, a.value, m?m.textContent.slice(0,40):'sin aviso'].join(' | '); });
 ok(/^vd@3 \| 10:00 \| ⛔ Vuelve 10:00 NO se guardó/.test(r),'vuelve antes de salir: queda en el casillero con el número y aviso en la fila: '+r);
 await p.keyboard.type('1300',{delay:80}); await p.waitForTimeout(500);
 const r2=await p.evaluate(()=>{ const a=document.activeElement, row=document.querySelector('#planilla .pl-tb > .pl-r[data-d="3"]'); return [a.dataset.k, !!document.getElementById('plBadBox')].join(' | '); });
 ok(r2==='s | false','al corregir sigue a la salida y se va el aviso: '+r2);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
