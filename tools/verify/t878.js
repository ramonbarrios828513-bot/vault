// v1746 · cheque de cuenta DIFERIDA con fecha de cobro HOY → pregunta; errores en cuadro
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.chqras.push({id:'kx',cta:'Basa-G',ini:15651071,fin:15651120,tipo:'Diferido'}); window.__tes.open(); }); await p.waitForTimeout(1000);
 await p.evaluate(()=>{ const b=document.createElement('button'); b.dataset.tes='tab'; b.dataset.v='carga'; document.getElementById('tesoreria').appendChild(b); b.click(); }); await p.waitForTimeout(700);
 const hoy = await p.evaluate(()=>{ const h=new Date(); return h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); });
 const has = await p.evaluate(()=>!!document.getElementById('tesNP'));
 if(!has){ console.log('(no está la pantalla de nuevo cheque en esta pestaña)'); }
 const n0 = await p.evaluate(()=>window.__tes.st().chq.length);
 await p.evaluate(()=>document.querySelector('[data-tes="simSave"]').click()); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>document.body.innerText.indexOf('No se guardó el cheque')>=0 && document.body.innerText.indexOf('PROVEEDOR')>=0),'sin datos: cuadro claro con lo que falta');
 await p.evaluate(()=>{ document.querySelectorAll('.ask-ov, [class*=ask]').forEach(x=>{ if (x.querySelector && x.innerText.indexOf('No se guardó')>=0) x.remove(); }); });
 await p.evaluate((h)=>{ const set=(id,v)=>{ const e=document.getElementById(id); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); }; set('tesNP','QUIMFA SA'); set('tesNC','Basa-G'); set('tesNN','15651076'); set('tesNM','28733519'); set('tesNF',h); if(document.getElementById('tesNE')) set('tesNE',h); const t=document.getElementById('tesNT'); if(t){ const o=[...t.options].find(o=>/Compra|proveedor/i.test(o.text)); if(o) t.value=o.value; } const fa=document.getElementById('tesNFA'); if(fa) fa.value='001-001-1234'; window.__npOk=window.__npOk||{}; window.__npOk['QUIMFA SA']=1; }, hoy);
 await p.evaluate(()=>document.querySelector('[data-tes="simSave"]').click()); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>document.body.innerText.indexOf('es HOY')>=0),'cheque diferido que se cobra hoy: pregunta');
 ok(await p.evaluate(n=>window.__tes.st().chq.length===n, n0),'no lo guardó sin confirmar');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t878':'✅ t878'); await b.close(); process.exit(fail?1:0); })();
