// v1682: el que vende es el de la sesión (dueño → el dueño), sin lista para elegir otro; un «Virgilio» que llega por el espejo no cambia nada
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const me=await p.evaluate(()=>window.__accWho());
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.vendAct='Virgilio Barrios Gauto'; V.stock={GS:{100000:2},BRL:{},USD:{}}; window.__vt.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov,.ss-ov').forEach(o=>o.remove()));
 const r=await p.evaluate(()=>({ sel:!!document.querySelector('#ventas [data-pnv]'), txt:(document.querySelector('#ventas .pn-strip')||{}).innerText||'', va:window.__vt.st().vendAct }));
 chk(!r.sel,'sin lista para elegir otro vendedor'); chk(r.va===me,'vende el de la sesión: '+r.va+' / '+me); chk(new RegExp('Vende:\\s*'+me).test(r.txt)&&/dueño/.test(r.txt)&&!/Virgilio/.test(r.txt),'se ve «Vende: '+me+' (dueño · tu sesión)» '+r.txt.slice(0,160));
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t831 '+vp.width:'❌ t831 '+vp.width); await b.close(); } })();
