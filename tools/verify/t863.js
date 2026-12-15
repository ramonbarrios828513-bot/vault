// v1723 · Panel: con el saldo real cargado HOY los atrasados no bloquean («sin dato»); pasadas las 17 h DISPONIBLE y FALTA miran mañana; el pico de 30 días arranca en el próximo cobro
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 const hr=await p.evaluate(()=>{ const T=window.__tes.st(); T.cfg.ventaDia=20000000; const f=(x)=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const ago=(n)=>{const d=new Date(); d.setDate(d.getDate()-n); return f(d);};
  T.sal.push({cta:'Basa-G',f:f(new Date()),h:'00:01',m:21516485}); if(T.cfg.ctaOff) delete T.cfg.ctaOff['Basa-G']; T.chq.push({id:'x1',prov:'ATR',cta:'Basa-G',num:'1',monto:34992459,co:ago(5),st:'pend'}); let n=new Date(); do{n.setDate(n.getDate()+1);}while(n.getDay()===0||n.getDay()===6); T.chq.push({id:'x2',prov:'MAN',cta:'Basa-G',num:'2',monto:12977338,co:f(n),st:'pend'});
  window.__tes.ui.tab='pan'; window.__tes.open(); return new Date().getHours(); });
 await p.waitForTimeout(1500);
 const t=await p.evaluate(()=>[...document.querySelectorAll('#tesoreria .tes-kp > *')].slice(0,8).map(x=>x.innerText.replace(/\s+/g,' ')).join(' || '));
 ok(!/sin dato/.test(t),'con el saldo de hoy cargado no dice «sin dato»');
 if (hr>=17) { ok(/DISPONIBLE DE VERDAD PARA MAÑANA .* −26\.453\.312/i.test(t),'disponible para mañana −26.453.312'); ok(/FALTA DEPOSITAR PARA MAÑANA .* 26\.453\.312/i.test(t),'falta depositar para mañana 26.453.312'); ok(!/Peor día: (lun|mar|mié|jue|vie|sáb|dom) \d\d\/\d\d · con venta/.test(t)||!new RegExp('Peor día: \\S+ '+String(new Date().getDate()).padStart(2,'0')+'/').test(t),'el pico no cae «hoy» pasadas las 17 h'); }
 else ok(/DISPONIBLE DE VERDAD/.test(t)&&/−13\.475\.974/.test(t),'antes de las 17: disponible −13.475.974');
 ok(!errs.length,'sin errores '+errs.join('|')); console.log(bad?'❌ t863':'✅ t863'); await b.close(); })();
