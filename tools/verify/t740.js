// v1531 · ficha: «✏️ Otro horario» con entrada y salida a mano → crea el turno 08:00–17:00 y se lo asigna
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1093,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(900);
 await p.evaluate(()=>{ const b=document.querySelector('#planilla [data-plg="ficha"]'); b && b.click(); }); await p.waitForTimeout(700);
 ok(await p.$('#tfT option[value="__new"]')!==null,'la lista de Turno tiene «✏️ Otro horario»');
 await p.selectOption('#tfT','__new'); await p.waitForTimeout(200);
 ok(await p.isVisible('#tfNE'),'aparecen entrada y salida');
 await p.fill('#tfNE','800'); await p.keyboard.press('Enter'); await p.fill('#tfNS','1700'); await p.keyboard.press('Tab'); ok((await p.inputValue('#tfNE'))==='08:00' && (await p.inputValue('#tfNS'))==='17:00','800 y 1700 se convierten a 08:00 y 17:00'); await p.dispatchEvent('#tfNS','input'); await p.waitForTimeout(200);
 const nowT=await p.textContent('.pl-snow'); ok(/08:00 a 17:00/.test(nowT),'vista previa: '+nowT.trim().slice(0,60));
 await p.click('[data-pfsave]'); await p.waitForTimeout(900);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>e.id===P.cur.emp); const t=P.cfg.turnos.find(x=>x.e==='08:00'&&x.s==='17:00'); return {t:t&&t.id, td:E.turDesde, tur:E.tur}; });
 console.log(JSON.stringify(r));
 ok(!!r.t,'se creó el turno 08:00–17:00');
 ok((r.td&&r.td.tur===r.t || r.tur===r.t),'quedó asignado al funcionario');
 ok(errs.length===0,'sin errores '+errs.join('|'));
 console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); })();
