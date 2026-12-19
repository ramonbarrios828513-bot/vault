// v1770 · venta en cascada: total repartido entre vencimientos (el que vence antes primero) + sugerencia de llevar combinado
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:360,height:780}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=true; V.inv=null; V.invH=[]; V.sales=[]; V.tabs.forEach(t=>t.lines=[]); V.cur=V.tabs[0].id; V.tabs[0].k='v'; window.__vt.open(); });
 await p.waitForTimeout(1300); await p.evaluate(()=>document.querySelector('#ventas [data-vt="tvenc"]').click()); await p.waitForTimeout(500);
 await p.evaluate(()=>{ document.querySelectorAll('.ss-ov,.ask-ov,.vt-ss').forEach(o=>o.remove()); document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); }); }); await p.keyboard.press('Escape');
 const bar=await p.evaluate(()=>window.__vt.st().arts.dvA.bar[0]);
 await p.click('#vtQ'); await p.fill('#vtQ',bar); await p.keyboard.press('Enter'); await p.waitForTimeout(600);
 const caps=await p.evaluate(()=>[...document.querySelectorAll('[data-venq]')].map(i=>[i.dataset.venq,+i.dataset.mx]));
 const tot=caps[0][1]+1; await p.fill('[data-vencas]',String(tot)); await p.waitForTimeout(200);
 const vals=await p.evaluate(()=>[...document.querySelectorAll('[data-venq]')].map(i=>i.value));
 ok(+vals[0]===caps[0][1] && +vals[1]===1,'cascada: '+tot+' → '+caps[0][1]+' del que vence antes + 1 del siguiente ('+JSON.stringify(caps)+' → '+JSON.stringify(vals)+')');
 await p.click('[data-vencgo]'); await p.waitForTimeout(700);
 const L=await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(z=>z.id===V.cur); return t.lines.filter(l=>l.aid==='dvA').map(l=>[l.ven,l.q]); });
 ok(L.length===2 && L.some(l=>l[0]===caps[0][0]&&l[1]===caps[0][1]) && L.some(l=>l[0]===caps[1][0]&&l[1]===1),'carga dos líneas, una por vencimiento: '+JSON.stringify(L));
 ok(!(await p.$('[data-venpick]')),'la ventana se cierra');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'sin desborde en '+vp.width);
 ok(errs.length===0,'sin errores JS '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })().catch(e=>{ console.log('✘ FALLA',e.message); process.exit(1); });
