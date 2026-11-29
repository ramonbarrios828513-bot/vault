// v1367 · 📚 Todos los meses: día por día con filas intercaladas, subtotal por semana, cierre de cada mes y total general
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(); const ds=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const f=d=>{const x=new Date(); x.setDate(x.getDate()+d); return ds(x);};
  T.chq=[{id:'a1',st:'pend',tipo:'cheque',cta:'Basa-G',num:'11',prov:'Prov Vencido',monto:5000000,fdeb:f(-3)},{id:'a2',st:'pend',tipo:'cheque',cta:'Basa-G',num:'12',prov:'Prov Uno',monto:2000000,fdeb:f(2)},{id:'a3',st:'pend',tipo:'cheque',cta:'Basa-G',num:'13',prov:'Prov Dos',monto:3000000,fdeb:f(40)}]; T.ag=[]; T.cos=[]; window.__tes.open(); });
 await p.waitForTimeout(600); await p.evaluate(()=>{ const b=document.querySelector('[data-tes="cal"]'); b&&b.click(); }); await p.waitForTimeout(500); await p.evaluate(()=>{ const b=document.querySelector('[data-calm="mes"]'); b&&b.click(); }); await p.waitForTimeout(600);
 const dbg=await p.evaluate(()=>({cal:document.querySelectorAll('[data-tes="cal"]').length, calm:[...document.querySelectorAll('[data-calm]')].map(b=>b.dataset.calm+(b.className)).join(','), cm:!!document.querySelector('.cm-wrap')})); console.log('   dbg',JSON.stringify(dbg)); const t=await p.evaluate(()=>{ const w=document.querySelector('.cm-wrap'); return w?w.innerText:''; }); const res=await p.evaluate(()=>{ const w=document.querySelector('.cm-res'); return w?w.innerText:''; });
 ok(/Prov Vencido/.test(t)&&/VENCIDO/.test(t)&&/Prov Uno/.test(t)&&/Prov Dos/.test(t),'lista todos los meses con el vencido');
 ok(/Semana del/.test(t)&&/Cierre de/.test(t)&&/TOTAL GENERAL/.test(t)&&/10\.000\.000/.test(t),'subtotal por semana, cierre de cada mes y total general (₲ 10.000.000)');
 ok(/TOTAL DE TODOS LOS MESES/.test(res),'resumen arriba con el total de cada mes');
 const cls=await p.evaluate(()=>[...document.querySelectorAll('.cm-t tr')].map(r=>r.className).join(',')); ok(/cm-late/.test(cls)&&/cm-w/.test(cls)&&/cm-m/.test(cls)&&(/cm-a/.test(cls)||/cm-b/.test(cls)),'colores: vencido rojo, semana verde, mes, filas intercaladas');
 await p.fill('[data-pcq]','dos'); await p.waitForTimeout(900); const t2=await p.evaluate(()=>document.querySelector('.cm-wrap').innerText); ok(/Prov Dos/.test(t2)&&!/Prov Uno/.test(t2),'el filtro busca por proveedor');
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/meses.png'});
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
