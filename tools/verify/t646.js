// v1371 · 📷 la foto de la barra que no se lee se saca con la cámara de la notebook (sin elegir archivo)
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900},launch:{args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']}});
 await p.evaluate(()=>{ window.__rcTest=1; window.__vtAut=(w,v,fin)=>fin('Ana (PIN)'); window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{1000:10},BRL:{},USD:{}}; V.vendAct='Ana'; Object.assign(V.arts,{ k1:{id:'k1',n:'KITADOL FORTE COMP',pvp:19600,u:1,bar:['7840199086491']} }); V.stk={k1:10}; const t=V.tabs[0]; V.cur=t.id; t.lines=[]; window.__vt.open(); }); await p.waitForTimeout(500);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove())); await p.click('#vtQ'); await p.keyboard.type('kitadol',{delay:20}); await p.waitForTimeout(600);
 await p.click('[data-vrcp="7840199086491"]'); await p.waitForTimeout(400); await p.selectOption('[data-ba="mot"]',{index:1});
 await p.click('[data-ba="ok"]'); await p.waitForTimeout(300); const still=await p.evaluate(()=>!!document.querySelector('[data-ba="mot"]')); ok(still,'sin foto no sigue');
 await p.click('[data-ba="cam"]'); await p.waitForTimeout(1500); const vid=await p.evaluate(()=>{ const v=document.querySelector('[data-ba="vid"] video'); return v?v.videoWidth:0; }); ok(vid>0,'📷 se abre la cámara ('+vid+' px)');
 await p.click('[data-ba="shot"]'); await p.waitForTimeout(400); const pv=await p.evaluate(()=>document.querySelector('[data-ba="prev"]').innerText); ok(/Foto lista/.test(pv),'📸 sacó la foto');
 await p.click('[data-ba="ok"]'); await p.waitForTimeout(700); const mv=await p.evaluate(()=>{ const m=window.__vt.st().movs.find(x=>x.k==='barcp'); return m?{f:!!m.foto,q:m.quien}:null; }); ok(mv&&mv.f&&/Ana/.test(mv.q),'queda anotado con la foto y quién autorizó '+JSON.stringify(mv));
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
