// v1705 · caja en pasos: ① Turno (arriba, antes de vender) → ② Desde dónde vendo → ③ Venta → Herramientas abajo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for(const vp of [{width:390,height:844},{width:1366,height:900}]){ const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.obj=V.obj||{}; V.obj.suc='KM 8'; V.open=false; window.__vt.save(); window.__vt.open(); }); await p.waitForTimeout(1300);
 let r=await p.evaluate(()=>{ const f=document.querySelector('#ventas .vt-flow'), tabs=document.querySelector('#ventas .vt-tabs'), s1=f&&f.querySelector('.vt-step.s1'); return {f:!!f, antes:!!(f&&tabs&&(f.compareDocumentPosition(tabs)&4)), caja:!!(s1&&s1.querySelector('.vt-caja')), abierto:!!(s1&&s1.open), go:!!(s1&&s1.classList.contains('go')), suc:!!(f&&f.querySelector('.s2 #vtSucBar')), venta:/③/.test(f?f.innerText:'')}; });
 ok(r.f&&r.antes,vp.width+' los pasos van ANTES de la venta'); ok(r.caja&&r.abierto&&r.go,'caja cerrada: ① Turno abierto y marcado para empezar'); ok(r.suc,'② Desde dónde vendo tiene la sucursal'); ok(r.venta,'③ Venta');
 await p.evaluate(()=>{ const V=window.__vt.st(); V.open=true; window.__vt.save(); window.__vt.open(); }); await p.waitForTimeout(1000);
 r=await p.evaluate(()=>{ const s1=document.querySelector('#ventas .vt-step.s1'); return {cerrado:!s1.open, txt:s1.querySelector('summary').innerText, enTools:!!document.querySelector('#ventas .vt-tools .vt-blk-caja')}; });
 ok((vp.width<700?r.cerrado:!r.cerrado)&&/Turno abierto/.test(r.txt),'turno abierto: en el celular ① queda en una línea, en la computadora abierto ('+r.txt.replace(/\s+/g,' ').slice(0,60)+')'); ok(!r.enTools,'la caja del turno ya no está escondida en Herramientas');
 if(vp.width<700){ await p.evaluate(()=>document.querySelector('#ventas .vt-step.s1 summary').click()); await p.waitForTimeout(300); }
 ok(await p.evaluate(()=>{ const s1=document.querySelector('#ventas .vt-step.s1'); return s1.open && !!s1.querySelector('[data-vt="inifix"]'); }),'tocando ① se ve 🟢 Inicio de turno, billetes y cierre');
 await p.evaluate(()=>window.__vt.open()); await p.waitForTimeout(600); ok(await p.evaluate(()=>document.querySelector('#ventas .vt-step.s1').open),'se acuerda que lo abriste');
 if(vp.width<500) await p.screenshot({path:'/tmp/claude-0/t852.png'});
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(fail?'❌ t852':'✅ t852'); })();
