// v1516 · La fila que se está cargando se pone amarilla y sigue así hasta completar los casilleros
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1093,height:560},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 const cls=(d)=>p.evaluate((d)=>{ const r=document.querySelector('#planilla .pl-tb > .pl-r[data-d="'+d+'"]'); return r.classList.contains('pl-editing'); },d);
 const sel='#planilla .pl-r[data-d="3"] input[data-k="e"]'; await p.evaluate((s)=>document.querySelector(s).scrollIntoView({block:'center'}),sel); await p.click(sel); await p.waitForTimeout(200);
 ok(await cls('3'),'al entrar al día 3 se pone amarillo');
 await p.keyboard.type('0800',{delay:90}); await p.waitForTimeout(400); ok(await cls('3'),'con solo la entrada sigue amarillo');
 await p.keyboard.type('1600',{delay:90}); await p.keyboard.type('1700',{delay:90}); await p.waitForTimeout(300); await p.evaluate(()=>{ const sc=document.getElementById('planilla'); sc.scrollTop-=120; }); await p.waitForTimeout(300);
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/edit.png'});
 await p.keyboard.type('2300',{delay:90}); await p.waitForTimeout(600);
 ok(!(await cls('3')),'completo: el día 3 vuelve a su color'); ok(await cls('4'),'el día 4 (donde pasó el cursor) queda amarillo');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
