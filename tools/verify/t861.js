// v1720 · Saldos diarios: después de las 17 h el aviso mira el próximo día de cobro (atrasados + lo de mañana) contra el saldo; antes de las 17, hoy
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const hr of [10,20]) { const {b,p,errs}=await setup({vp:{width:390,height:844}});
 const r=await p.evaluate((hr)=>{ const T=window.__tes.st(), d=new Date(); d.setHours(hr,0,0,0); const RealDate=Date; const fixed=d.getTime(); window.Date=class extends RealDate{ constructor(...a){ if(a.length) super(...a); else super(fixed); } static now(){ return fixed; } };
   const f=(x)=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const H=f(new Date()); let n=new Date(fixed); do { n.setDate(n.getDate()+1); } while(n.getDay()===0||n.getDay()===6); const M=f(n); let y=new Date(fixed); y.setDate(y.getDate()-3); const Y=f(y);
   T.cfg=T.cfg||{}; T.cfg.ventaDia=20000000; T.sal.push({cta:'Basa-G',f:H,h:'00:01',m:21516485}); T.chq.push({id:'s1',prov:'ATRASADO',cta:'Basa-G',num:'1',monto:34992459,co:Y,st:'pend'}); T.chq.push({id:'s2',prov:'MANANA',cta:'Basa-G',num:'2',monto:12977338,co:M,st:'pend'});
   if(T.cfg&&T.cfg.ctaOff) delete T.cfg.ctaOff['Basa-G']; window.__tes.ui.tab='sal'; window.__tes.open(); return {H,M,dow:new Date().getDay()}; },hr);
 await p.waitForTimeout(1200);
 const tx=await p.evaluate(()=>{ const k=[...document.querySelectorAll('#tesoreria .tes-falta')].find(x=>x.closest('.tes-kp, div')&&/FALTA/.test(x.innerText)); return k?k.innerText.replace(/\s+/g,' '):''; });
 const habil=r.dow>0&&r.dow<6;
 if (hr===10 && habil) ok(/HOY FALTA DEPOSITAR ₲ 13\.475\.974/.test(tx),'10 h: HOY falta 13.475.974 (solo atrasados) · '+tx.slice(0,120));
 if (hr===20 && habil) ok(/Venta promedio que entra: ₲ 20\.000\.000/.test(tx)&&/sigue faltando ₲ 6\.453\.312/.test(tx),'20 h: venta promedio de mañana y cuánto sigue faltando · '+tx.slice(-160));
 if (hr===20 && habil) ok(/PARA MAÑANA .* FALTA DEPOSITAR ₲ 26\.453\.312/.test(tx)&&/vencen el/i.test(tx),'20 h: PARA MAÑANA falta 26.453.312 (atrasados + mañana) · '+tx.slice(0,160));
 if (!habil) ok(/FALTA DEPOSITAR/.test(tx),'fin de semana: muestra el próximo cobro · '+tx.slice(0,120));
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t861':'✅ t861'); })();
