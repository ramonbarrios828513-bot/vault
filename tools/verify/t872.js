// v1735 · al tocar una sucursal NO se manda solo: se abre una ficha que dice a dónde va, cuánto, para qué (urgencia / reposición), para cuándo (ahora / hora / otro día) y nota; al enviar muestra «✅ Listo» con el resumen
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const W=+process.env.W||1366; const {b,p,errs}=await setup({vp:{width:W,height:W<600?860:900}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.obj=Object.assign(V.obj||{}, {suc:'KM 7 Central'}); Object.keys(V.arts).forEach(k=>delete V.arts[k]); V.arts.vz={id:'vz',va:1,n:'Zetamol 500 unidad',u:1,bar:['7840000000017'],pvp:10000,costo:4000,cod:'2',frac:false,neg:'pvp'}; V.stk.vz=0; V.sold.vz=0; V.sucs=null; V.sucS={'Franco':{vz:{s:30,v:1}}}; V.transf=[]; V.sol=[]; V.tabs.forEach(t=>t.lines=[]); const t=V.tabs[0]; V.cur=t.id; t.cat='sd'; t.fp='ef'; t.lines=[{val:true,aid:'vz',pid:'caja',pt:'caja',n:'Zetamol 500 unidad',q:1,pvp:10000,cost:4000,uq:1}]; window.__vt.open(); });
 await p.waitForTimeout(1300); await p.click('#ventas [data-vt="lsuc"]'); await p.waitForTimeout(400);
 await p.click('#sucDlg [data-sno="KM 8"]'); await p.waitForTimeout(300);
 let t=await p.evaluate(()=>document.querySelector('#sucDlg').innerText);
 ok(/Solicitud a la sucursal KM 8/.test(t)&&/Sale de KM 8/i.test(t)&&/va a KM 7 Central/i.test(t),'la ficha dice a quién va y a dónde: de KM 8 → KM 7 Central');
 ok(/¿Cuánto pedís\?/.test(t)&&/¿Para qué es\?/.test(t)&&/¿Para cuándo/.test(t),'pregunta cantidad, para qué y para cuándo');
 ok(await p.evaluate(()=>window.__vt.st().sol.length)===0,'todavía no mandó nada');
 await p.fill('#sucDlg [data-fq]','3'); await p.check('#sucDlg input[name=sucfp][value=rep]'); await p.waitForTimeout(200); await p.check('#sucDlg input[name=sucfc][value=hora]'); await p.waitForTimeout(200);
 await p.click('#sucDlg [data-fok]'); await p.waitForTimeout(300);
 ok(/Poné la hora/.test(await p.evaluate(()=>document.getElementById('toast').textContent))&&await p.evaluate(()=>window.__vt.st().sol.length)===0,'sin hora no manda: pide la hora');
 await p.fill('#sucDlg [data-fh]','15:30'); await p.fill('#sucDlg [data-fn]','lo lleva Juan');
 if(process.env.SHOT) await p.screenshot({path:process.env.SHOT+'-form.png'});
 await p.click('#sucDlg [data-fok]'); await p.waitForTimeout(300);
 const o=await p.evaluate(()=>window.__vt.st().sol[0]);
 ok(o&&o.de==='KM 8'&&o.q===3&&o.tipo==='nou'&&o.para==='rep'&&o.cuando==='hoy a las 15:30'&&o.nota==='lo lleva Juan','guarda: KM 8, 3 UN, reposición, hoy 15:30, nota: '+JSON.stringify(o&&{de:o.de,q:o.q,para:o.para,cuando:o.cuando,nota:o.nota}));
 t=await p.evaluate(()=>document.querySelector('#sucDlg [data-fdone]').innerText);
 ok(/Solicitud enviada a KM 8/.test(t)&&/3 UN/.test(t)&&/Reposición/.test(t)&&/15:30/.test(t),'muestra «✅ Listo» con el resumen: '+t.replace(/\s+/g,' ').slice(0,140));
 if(process.env.SHOT) await p.screenshot({path:process.env.SHOT+'-ok.png'});
 await p.click('#sucDlg [data-fclose]'); await p.waitForTimeout(300);
 // ← Volver
 await p.click('#ventas [data-vt="lsuc"]'); await p.waitForTimeout(400); await p.click('#sucDlg [data-str="Franco"]'); await p.waitForTimeout(300);
 ok(/Transferir urgente desde Franco/.test(await p.evaluate(()=>document.querySelector('#sucDlg').innerText)),'transferir urgente también pasa por la ficha');
 await p.click('#sucDlg [data-fback]'); await p.waitForTimeout(300);
 ok(await p.$('#sucDlg [data-surg]')!==null&&(await p.evaluate(()=>window.__vt.st().transf.length))===0,'← Volver regresa a la lista sin transferir');
 // lista de solicitudes muestra para qué / cuándo
 await p.evaluate(()=>document.querySelectorAll('.vt-ov').forEach(o=>o.remove()));
 ok(!errs.length,'sin errores: '+errs.join(' | '));
 console.log(fail?'HAY FALLAS':'todo bien'); await b.close(); process.exit(fail?1:0); })();
