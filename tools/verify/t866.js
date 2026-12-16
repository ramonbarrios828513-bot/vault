// v1727 · Cheques a cubrir: rango desde–hasta, por fecha (día por día con acumulado y falta) o por cuenta; PDF propio válido; WhatsApp y correo
const setup=require('./rvlib.js'), fs=require('fs'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 const D=await p.evaluate(()=>{ window.__OPEN=[]; window.open=(u)=>{ window.__OPEN.push(u); return null; }; const T=window.__tes.st(), f=(x)=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'), add=(n)=>{const d=new Date(); d.setDate(d.getDate()+n); return f(d);};
  T.sal.push({cta:'Basa-G',f:f(new Date()),h:'00:01',m:21516485}); if(T.cfg.ctaOff) delete T.cfg.ctaOff['Basa-G'];
  T.chq.push({id:'k1',prov:'DISTRIMED',cta:'Basa-G',num:'15566089',monto:23241900,co:add(-3),st:'pend'}); let d1=new Date(); do{d1.setDate(d1.getDate()+1);}while(d1.getDay()===0||d1.getDay()===6); let d2=new Date(d1); do{d2.setDate(d2.getDate()+1);}while(d2.getDay()===0||d2.getDay()===6);
  T.chq.push({id:'k2',prov:'SANTA RITA',cta:'Basa-G',num:'15566101',monto:10012838,co:f(d1),st:'pend'}); T.chq.push({id:'k3',prov:'LEO FARMA',cta:'Basa-G',num:'15603583',monto:6533267,co:f(d2),st:'pend'});
  return {d1:f(d1), d2:f(d2)}; });
 const X=await p.evaluate((D)=>{ const x=window.__cc2.data(D.d1,D.d2,'fecha',true); return {G:x.G.map(g=>[g.t,g.sum,g.acc,g.fal]), tot:x.tot}; },D);
 ok(X.G.length===3&&/ATRASADOS/.test(X.G[0][0])&&X.G[2][2]===39788005&&X.G[2][3]===39788005-21516485,'por fecha: atrasados + 2 días, acumulado y falta día por día '+JSON.stringify(X.G.map(g=>g[2])));
 const C=await p.evaluate((D)=>window.__cc2.data(D.d1,D.d2,'cta',true).G.length,D); ok(C===1,'por cuenta: un grupo por banco');
 const pdf=await p.evaluate(async(D)=>{ const bl=window.__cc2.pdf(window.__cc2.data(D.d1,D.d2,'fecha',true)); const u=new Uint8Array(await bl.arrayBuffer()); return Array.from(u); },D);
 const buf=Buffer.from(pdf); fs.writeFileSync('/tmp/claude-0/cc2_'+vp.width+'.pdf',buf); const s=buf.toString('latin1');
 ok(s.startsWith('%PDF-1.4')&&/%%EOF$/.test(s)&&/DISTRIMED/.test(s)&&/FALTA DEPOSITAR/.test(s),'PDF válido con los cheques y el falta');
 await p.evaluate(()=>{ window.__tes.ui.tab='res'; window.__tes.open(); }); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const b=document.querySelector('[data-tx2="chqhoy"]'); if(b) b.click(); }); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.getElementById('cc2Ov')),'se abre el cuadro');
 await p.evaluate(()=>{ const b=document.querySelector('#cc2Ov [data-cq="7"]'); b&&b.click(); }); await p.waitForTimeout(300);
 ok(/3 cheque\(s\)/.test(await p.evaluate(()=>document.getElementById('cc2Ov').innerText)),'«Próximos 7 días» muestra 3 cheques con atrasados');
 await p.evaluate(()=>{ navigator.canShare=undefined; const b=document.querySelector('#cc2Ov [data-chh="wa"]'); b&&b.click(); }); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>window.__OPEN.some(u=>/^https:\/\/wa\.me\/\?text=/.test(u))),'WhatsApp con el resumen (y PDF descargado)');
 await p.evaluate(()=>{ const b=document.querySelector('#cc2Ov [data-chh="mail"]'); b&&b.click(); }); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>window.__OPEN.some(u=>/^mailto:/.test(u))),'correo con el resumen');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'sin desborde horizontal');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t866':'✅ t866'); })();
