// v1734 · ⏱️ urgencia al pedir a otra sucursal: puede esperar = más días de stock; urgente = la más cercana; urgente = donde está el delivery. Y se puede «📨 Solicitar igual» a cualquier sucursal, no solo a la central
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 const init=(S,K)=>p.evaluate(([S,K])=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.obj=Object.assign(V.obj||{}, {suc:'KM 7 Central'}); Object.keys(V.arts).forEach(k=>delete V.arts[k]); V.arts.vz={id:'vz',va:1,n:'Zetamol 500 unidad',u:1,bar:['7840000000017'],pvp:10000,costo:4000,cod:'2',frac:false,neg:'pvp'}; V.stk.vz=0; V.sold.vz=0; V.sucs=null; V.sucS=S; V.transf=[]; V.sol=[]; V.dlvSuc=''; V.tabs.forEach(t=>t.lines=[]); const t=V.tabs[0]; V.cur=t.id; t.cat='sd'; t.fp='ef'; t.lines=[{val:true,aid:'vz',pid:'caja',pt:'caja',n:'Zetamol 500 unidad',q:1,pvp:10000,cost:4000,uq:1}]; window.__vt.open(); },[S,K]);
 const dlg=async()=>{ await p.waitForTimeout(1300); await p.click('#ventas [data-vt="lsuc"]'); await p.waitForTimeout(400); };
 const rows=()=>p.evaluate(()=>[...document.querySelectorAll('#sucDlg tr')].slice(1).map(t=>t.innerText.replace(/\s+/g,' ')));
 const km=async(n,v)=>{ await p.fill('#sucDlg [data-sk="'+n+'"]',String(v)); await p.dispatchEvent('#sucDlg [data-sk="'+n+'"]','change'); await p.waitForTimeout(200); };
 // Franco: 30 días (lejos, 12 km) · KM 8: 10 días (cerca, 1 km) · KM 11: 15 días (5 km)
 await init({'Franco':{vz:{s:30,v:1}},'KM 8':{vz:{s:20,v:2}},'KM 11':{vz:{s:30,v:2}}}); await dlg();
 await km('Franco',12); await km('KM 8',1); await km('KM 11',5);
 let R=await rows(); ok(/^⭐ Franco/.test(R[0]),'📅 puede esperar: la de más días de stock (Franco), aunque esté lejos: '+R[0]);
 await p.check('#sucDlg input[name=sucurg][value=cerca]'); await p.waitForTimeout(250);
 R=await rows(); ok(/^⭐ KM 8/.test(R[0]),'🚨 urgente: la más cercana (KM 8, 1 km): '+R[0]);
 await p.check('#sucDlg input[name=sucurg][value=dlv]'); await p.waitForTimeout(250);
 ok(await p.$('#sucDlg [data-sdl]')!==null && /Elegí en qué sucursal está el delivery/.test(await p.evaluate(()=>document.querySelector('#sucDlg').innerText)),'🛵 pide en qué sucursal está el delivery');
 await p.selectOption('#sucDlg [data-sdl]','KM 11'); await p.waitForTimeout(250);
 R=await rows(); ok(/^⭐ KM 11/.test(R[0]),'🛵 delivery en KM 11: sale de KM 11: '+R[0]);
 // nadie tiene: igual se puede pedir a cualquier sucursal, no solo a la central
 await p.evaluate(()=>document.querySelectorAll('.vt-ov').forEach(o=>o.remove()));
 await init({}); await dlg(); R=await rows();
 ok(R.length>=3&&R.every(x=>/Solicitar igual/.test(x)),'sin stock cargado: cada sucursal tiene «📨 Solicitar igual»');
 ok(await p.$('#sucDlg [data-scen]')!==null,'la central sigue como una opción más');
 await p.click('#sucDlg [data-sno="Franco"]'); await p.waitForTimeout(400); await p.click('#sucDlg [data-fok]'); await p.waitForTimeout(300); await p.click('#sucDlg [data-fclose]'); await p.waitForTimeout(300); 
 const s=await p.evaluate(()=>{ const q=window.__vt.st().sol[0]; return q&&(q.de+':'+q.tipo); }); ok(/^Franco:nou/.test(s||''),'la solicitud va a Franco (la sucursal confirma): '+s);
 ok(!errs.length,'sin errores: '+errs.join(' | '));
 console.log(fail?'HAY FALLAS':'todo bien'); await b.close(); process.exit(fail?1:0); })();
