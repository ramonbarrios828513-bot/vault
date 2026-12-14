// v1677: agenda — ✨ entender (nlp), hechas al 📦 archivo, 🧠 tu día, 📊 semana, ⚙️ avisos, 🔁 detectar rutinas, 🎙️ dictar (sin micrófono → ayuda)
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:768},{width:360,height:780}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const H=await p.evaluate(()=>{ const f=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const d=new Date(); const a=n=>{const y=new Date(d); y.setDate(d.getDate()+n); return f(y);}; return {hoy:f(d),man:a(1),pas:a(2),m7:a(-7),m14:a(-14),dow:d.getDay()}; });
 await p.evaluate(()=>window.__agt.open()); await p.waitForTimeout(600); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 const N=await p.evaluate(()=>{ const n=window.__agt.nlp; return [n('mañana a las 9 llamar al banco Basa'), n('pasado mañana a las 3 de la tarde reunión con el contador'), n('todos los lunes revisar cheques'), n('surgió buscar repuesto de la heladera, urgente'), n('el 20 pagar la universidad'), n('a las 10 y media de la mañana hoy ir al banco'), n('mañana a la mañana llevar a los chicos')]; });
 chk(N[0].f===H.man&&N[0].h==='09:00'&&N[0].t==='Llamar al banco Basa','n0 '+JSON.stringify(N[0]));
 chk(N[1].f===H.pas&&N[1].h==='15:00'&&N[1].tipo==='esp'&&/^Reunión con el contador$/.test(N[1].t),'n1 '+JSON.stringify(N[1]));
 chk(N[2].rep==='w'&&/Revisar cheques/.test(N[2].t),'n2 '+JSON.stringify(N[2]));
 chk(N[3].tipo==='fug'&&N[3].pri===1&&/^Buscar repuesto de la heladera$/.test(N[3].t),'n3 '+JSON.stringify(N[3]));
 chk(/-20$/.test(N[4].f)&&N[4].f>=H.hoy&&/Pagar la universidad/.test(N[4].t),'n4 '+JSON.stringify(N[4]));
 chk(N[5].f===H.hoy&&N[5].h==='10:30'&&N[5].t==='Ir al banco','n5 '+JSON.stringify(N[5]));
 chk(N[6].f===H.man&&!N[6].h&&N[6].t==='Llevar a los chicos','n6 '+JSON.stringify(N[6]));
 // ✨ entender llena el formulario
 await p.fill('#agenda [data-agf="t"]','mañana a las 9 llamar al banco Basa, urgente'); await p.click('#agenda [data-agnlp]'); await p.waitForTimeout(400);
 const fv=await p.evaluate(()=>{ const g=k=>document.querySelector('#agenda [data-agf="'+k+'"]').value; return [g('t'),g('f'),g('h'),g('pri')]; }); chk(fv[0]==='Llamar al banco Basa'&&fv[1]===H.man&&fv[2]==='09:00'&&fv[3]==='1','form '+fv);
 await p.click('#agenda [data-agadd]'); await p.waitForTimeout(300); chk(await p.evaluate(()=>window.__agt.st().list.some(x=>x.t==='Llamar al banco Basa'&&x.h==='09:00')),'agregada');
 // hechas se van del día y quedan en el archivo
 await p.evaluate((H)=>{ const S=window.__agt.st(); S.list.push({id:'h1',t:'Comprar pan',tipo:'per',f:H.hoy,pri:2,rep:'',ok:0,c:Date.now()}); window.__agt.ui.day=H.hoy; window.__agt.draw(); },H);
 await p.evaluate(()=>document.querySelector('#agenda [data-agok="h1"]').click()); await p.waitForTimeout(300);
 chk(!(await p.$('#agenda .agt-day [data-agok="h1"]')),'la hecha sale del día'); chk(!!(await p.$('#agenda [data-agshok]')),'botón ver hechas');
 await p.click('#agenda [data-agv="arch"]'); await p.waitForTimeout(300); chk(/Comprar pan/.test(await p.evaluate(()=>document.querySelector('#agenda .agt-pan').innerText)),'está en el archivo');
 await p.evaluate(()=>document.querySelector('#agenda .agt-pan [data-agok="h1"]').click()); await p.waitForTimeout(300); chk(await p.evaluate(()=>!window.__agt.st().list.find(x=>x.id==='h1').ok),'↩️ vuelve a pendiente desde el archivo');
 // tu día
 chk(/Tu día/.test(await p.evaluate(()=>document.querySelector('#agenda .agt-hoy').innerText)),'tu día');
 // semana
 await p.click('#agenda [data-agv="sem"]'); await p.waitForTimeout(300); chk(/Semana cumplida/.test(await p.evaluate(()=>document.querySelector('#agenda .agt-pan').innerText)),'semana');
 // avisos
 await p.click('#agenda [data-agv="av"]'); await p.waitForTimeout(300); await p.selectOption('#agenda [data-agav="re"]','15'); await p.waitForTimeout(200); chk(await p.evaluate(()=>JSON.parse(localStorage.getItem('agt-av')).re===15),'avisos guardados');
 // rutina: 2 anteriores iguales el mismo día de semana
 await p.evaluate((H)=>{ const S=window.__agt.st(); S.list.push({id:'q1',t:'Reunión con encargados',tipo:'esp',f:H.m14,pri:2,rep:'',ok:1}); S.list.push({id:'q2',t:'Reunión con encargados',tipo:'esp',f:H.m7,pri:2,rep:'',ok:1}); window.__agt.ui.view=''; window.__agt.draw(); },H);
 await p.fill('#agenda [data-agf="t"]','Reunión con encargados'); await p.fill('#agenda [data-agf="f"]',H.hoy); await p.click('#agenda [data-agadd]'); await p.waitForTimeout(800);
 chk(!!(await p.$('.agt-mov [data-rs="si"]')),'propone rutina'); if(await p.$('.agt-mov [data-rs="si"]')){ await p.click('.agt-mov [data-rs="si"]'); await p.waitForTimeout(300); chk(await p.evaluate(()=>window.__agt.st().list.filter(x=>x.t==='Reunión con encargados'&&x.rep==='w').length===1),'quedó rutina semanal'); }
 // dictar sin micrófono → ayuda (no rompe)
 await p.evaluate(()=>{ delete window.webkitSpeechRecognition; delete window.SpeechRecognition; window.webkitSpeechRecognition=undefined; }); await p.click('#agenda [data-agmic]'); await p.waitForTimeout(300); chk(await p.evaluate(()=>document.activeElement && document.activeElement.dataset.agf==='t'),'sin micrófono enfoca el campo');
 chk(await p.evaluate(()=>document.querySelector('#agenda').scrollWidth<=window.innerWidth+2),'sin scroll horizontal');
 await p.evaluate(()=>{ window.__agt.ui.view=''; window.__agt.draw(); document.querySelector('#agenda').scrollTop=0; window.scrollTo(0,0); }); await p.screenshot({path:'/tmp/claude-0/agt826-'+vp.width+'.png'});
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t826 '+vp.width:'❌ t826 '+vp.width); await b.close(); } })();
