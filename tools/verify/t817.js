// v1662: 📝 Agenda de tareas — tipos (personal/esporádico/fugaz), rutinas, atrasadas pasan a hoy, hecho, mañana, borrar con doble confirmación; tarjetas (vence + aviso antes) y documentos que vencen
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:768},{width:360,height:780}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const dbl=async()=>{ for(let i=0;i<2;i++){ await p.waitForSelector('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.click('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.waitForTimeout(250);} };
 const H=await p.evaluate(()=>{ const d=new Date(); const f=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const y=new Date(d); y.setDate(d.getDate()-2); const t2=new Date(d); t2.setDate(d.getDate()+2);
   const T=window.__tes.st ? window.__tes.st() : null; return {hoy:f(d), ayer2:f(y), en2:f(t2), dia:d.getDate(), dia2:t2.getDate()}; });
 await p.evaluate((H)=>{ const T=window.__tes.st(); T.tar=[{tit:'TITULAR X',banco:'BANCO X',marca:'Visa',alias:'Oro',lim:1e7,deuda:3e6,min:500000,dia:H.dia2,cierre:H.dia,avi:3}]; T.docs=(T.docs||[]); T.docs.push({id:'dz',doc:'Cédula de identidad',suc:'Personal',det:'propia',vence:H.hoy,aviso:60,cada:120}); },H);
 await p.evaluate(()=>window.__agt.open()); await p.waitForTimeout(700); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 // fugaz rápida con Enter
 await p.click('#agenda [data-agq="fug"]'); await p.waitForTimeout(400); await p.fill('#agenda [data-agf="t"]','Llamar al técnico de la heladera'); await p.press('#agenda [data-agf="t"]','Enter'); await p.waitForTimeout(400);
 let L=await p.evaluate(()=>window.__agt.st().list.map(x=>x.tipo+':'+x.t+':'+x.f)); chk(L.length===1&&/^fug:Llamar/.test(L[0])&&L[0].endsWith(H.hoy),'fugaz de hoy '+L);
 chk(/Cargada el \d\d\/\d\d\/\d{4}[^<]* por [\s\S]* en (Notebook|Computadora|Celular|Mac)/.test(await p.evaluate(()=>document.querySelector('#agenda .agt-day').innerText)),'muestra cuándo, quién y en qué aparato');
 // esporádico atrasado (hace 2 días) → aparece hoy como atrasado
 await p.evaluate((H)=>{ const S=window.__agt.st(); S.list.push({id:'a1',t:'Pagar la patente',tipo:'esp',f:H.ayer2,pri:1,rep:'',ok:0}); S.list.push({id:'a2',t:'Leer la Biblia en familia',tipo:'per',f:H.ayer2,pri:2,rep:'d',okD:{}}); window.__agt.draw(); },H);
 let D=await p.evaluate((h)=>window.__agt.dia(h).map(x=>x.t.id+(x.late?'L':'')),H.hoy); chk(D.includes('a1L')&&D.includes('a2'),'atrasada pasa a hoy y rutina diaria '+D);
 chk((await p.$$('#agenda .agt-it.late')).length===1,'se pinta como atrasada');
 // marcar hecho la rutina de hoy
 await p.evaluate(()=>{ const c=document.querySelector('#agenda [data-agok="a2"]'); c.click(); }); await p.waitForTimeout(300);
 chk(await p.evaluate((h)=>!!window.__agt.st().list.find(x=>x.id==='a2').okD[h],H.hoy),'rutina hecha hoy');
 // pasar a mañana
 await p.click('#agenda [data-agmn="a1"]'); await p.waitForTimeout(300); chk(await p.evaluate(()=>window.__agt.st().list.find(x=>x.id==='a1').f)>H.hoy,'pasa a mañana');
 // tarjeta y documento
 const txt=await p.evaluate(()=>document.querySelector('#agenda .agt-day').innerText); chk(/En 2 día\(s\) vence BANCO X/.test(txt),'aviso de tarjeta 2 días antes: '+txt.slice(0,300)); chk(/HOY VENCE Cédula de identidad/.test(txt),'documento vence hoy'); chk(/Cierre de BANCO X/.test(txt),'cierre de tarjeta');
 // mostrar más / menos
 await p.evaluate((H)=>{ const T=window.__tes.st(); T.ag=(T.ag||[]); for(let i=0;i<9;i++) T.ag.push({id:'z'+i,f:H.ayer2,con:'PAGO '+i,m:1000,est:'pend'}); window.__agt.draw(); },H);
 const nb=await p.$('#agenda [data-agotros]'); chk(!!nb,'hay botón mostrar más'); if(nb){ const before=await p.evaluate(()=>document.querySelector('.agt-otros').innerText.split('\n').length); await nb.click(); await p.waitForTimeout(300); const after=await p.evaluate(()=>document.querySelector('.agt-otros').innerText.split('\n').length); chk(after>before,'mostrar más abre la lista '+before+'→'+after); }
 // filtro
 await p.click('#agenda [data-agfil="fug"]'); await p.waitForTimeout(250); chk(await p.evaluate((h)=>window.__agt.dia(h).every(x=>x.t.tipo==='fug'),H.hoy),'filtro fugaces'); await p.click('#agenda [data-agfil="all"]'); await p.waitForTimeout(250);
 // borrar con doble confirmación
 const id=await p.evaluate(()=>window.__agt.st().list[0].id); await p.click('#agenda [data-agdel="'+id+'"]'); await dbl(); await p.waitForTimeout(300); chk(await p.evaluate(()=>window.__agt.st().list.length===2),'borrada con doble confirmación');
 // sin scroll horizontal
 chk(await p.evaluate(()=>document.querySelector('#agenda').scrollWidth<=window.innerWidth+2),'sin scroll horizontal');
 await p.screenshot({path:'/tmp/claude-0/agt-'+vp.width+'.png',fullPage:false}); chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t817 '+vp.width:'❌ t817 '+vp.width); await b.close(); } })();
