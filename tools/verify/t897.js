// v1768 · 📥 ¿Cómo lo vas a cargar?: las 3 formas con sus colores, el 👁 dentro de «A mano», en el celular una debajo de otra
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:390,height:844}});
 await p.evaluate(()=>window.__ex.open()); await p.waitForTimeout(1500);
 const g=()=>p.evaluate(()=>{ const x=document.querySelector('#extracto .ex-3'), K=[...x.children].map(c=>c.getBoundingClientRect()), e=x.querySelector('.cz-eye').getBoundingClientRect(), m=x.querySelector('button[data-ex]').getBoundingClientRect(); return {K:K.map(r=>[Math.round(r.left),Math.round(r.top),Math.round(r.width)]), eyeIn: e.top>=m.top-1 && e.bottom<=m.bottom+1 && e.right<=m.right+1, sw:document.documentElement.scrollWidth, iw:innerWidth, bg:getComputedStyle(x.querySelector('label')).backgroundImage}; });
 let r=await g(); ok(r.K[0][0]===r.K[1][0] && r.K[1][1]>r.K[0][1] && r.K[2][1]>r.K[1][1], 'celular: una debajo de otra '+JSON.stringify(r.K));
 ok(r.eyeIn, 'celular: el 👁 queda dentro de «A mano»'); ok(r.sw<=r.iw+1, 'celular: sin desborde'); ok(/gradient/.test(r.bg), 'Excel con su color');
 await p.setViewportSize({width:1366,height:900}); await p.waitForTimeout(300); r=await g(); ok(r.K[0][1]===r.K[1][1] && r.K[1][1]===r.K[2][1], 'notebook: las 3 en una fila'); ok(r.eyeIn,'notebook: 👁 dentro');
 ok(errs.length===0,'sin errores de JS '+errs.join(' | ')); await b.close(); process.exit(fail?1:0); })().catch(e=>{ console.log('✘ FALLA '+e.message); process.exit(1); });
