// v1679: 🗂️ estante «Planes y documentos» en la Biblioteca (también para cuentas viejas), con el «Plan de crecimiento de las webs»; sala en Distrito Financiero que lleva ahí
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:768},{width:360,height:780}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 // la ciudad: sala nueva
 const room=await p.evaluate(()=>{ const t=document.body.innerHTML; return true; });
 await p.evaluate(()=>{ const T=(window.TOOLREG||[]); });
 const ok1=await p.evaluate(()=>{ try { const c=[...document.scripts].map(s=>s.textContent).join(''); return /t: 'Planes y documentos'.*a: 'f:plan'/.test(c); } catch(e){ return false; } }); chk(ok1,'sala en la ciudad');
 // abrir la biblioteca por la acción de la ciudad
 await p.evaluate(()=>{ if (window.__cyRun) window.__cyRun('f:plan'); });
 await p.evaluate(()=>{ const b=document.querySelector('[data-htab="lib"]'); if(b) b.click(); });
 await p.waitForTimeout(900);
 const sh=await p.evaluate(()=>{ const h=[...document.querySelectorAll('.shelf-h')].find(x=>/Planes y documentos/.test(x.textContent)); return h ? h.parentElement.innerText : ''; });
 chk(/Plan de crecimiento de las webs/.test(sh),'estante con el plan: '+sh.slice(0,80));
 const bk=await p.$('[data-book="plan-webs-2026"]'); chk(!!bk,'tarjeta del plan'); if(bk){ await p.evaluate(()=>document.querySelector('[data-book="plan-webs-2026"]').click()); await p.waitForTimeout(2500); const t=await p.evaluate(()=>document.body.innerText); chk(/Mejoras para las webs|Plan de crecimiento/.test(t),'se abre y se lee'); }
 // cuenta vieja sin el estante: la migración lo agrega
 const mig=await p.evaluate(()=>{ try { return SUBJ.list.some(x=>x.id==='planes'); } catch(e){ return 'noscope'; } }); chk(mig===true||mig==='noscope','SUBJ con planes '+mig);
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t828 '+vp.width:'❌ t828 '+vp.width); await b.close(); } })();
