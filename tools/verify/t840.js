// v1691 · 💰 Actualizar saldos reales: «+monto» SUMA al saldo actual (33.511.893 + 500.000 = 34.011.893); sin «+» reemplaza como siempre
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.sal.push({cta:'Basa-G',f:'2026-12-14',m:33511893}); T.sal.push({cta:'Ueno-R',f:'2026-12-14',m:1000}); window.__tes.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>document.querySelector('#tesoreria [data-tx2="sal"]').click()); await p.waitForTimeout(600);
 const idx=await p.evaluate(()=>{ const r=[...document.querySelectorAll('#txST tr[data-row]')]; return r.findIndex(x=>/Basa-G/.test(x.textContent)); });
 const sel='#txST tr[data-row="'+idx+'"] input[data-sc]';
 await p.fill(sel,'+500000'); await p.waitForTimeout(300);
 const dif=await p.evaluate((idx)=>{ const r=document.querySelectorAll('#txST tr[data-row]')[idx]; return r.innerText.replace(/\s+/g,' '); },idx);
 ok(/queda: 34\.011\.893/.test(dif) && /\+500\.000/.test(dif),'muestra «➕ queda: 34.011.893» y la diferencia +500.000');
 ok(await p.evaluate(()=>/Para SUMAR al saldo actual/.test(document.querySelector('.ico-ov').innerText)),'explica cómo sumar con el signo +');
 await p.evaluate(()=>document.querySelector('.ico-ov [data-s="ok"]').click()); await p.waitForTimeout(500);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]')||[...document.querySelectorAll('.ask-ov button,.dbl-ov button')].find(b=>/^(Sí|Si|Guardar|Aceptar)/i.test(b.textContent.trim())); y&&y.click(); }); await p.waitForTimeout(400); }
 const last=await p.evaluate(()=>{ const T=window.__tes.st(); const L=T.sal.filter(x=>x.cta==='Basa-G'); return L[L.length-1].m; });
 ok(last===34011893,'se guardó 34.011.893 ('+last+')');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t840':'✅ t840'); await b.close(); })();
