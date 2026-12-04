// v1515 · Carga continua: clic solo en la entrada del primer día; al completar la salida pasa solo a la entrada del día siguiente y ese día queda donde estaba el anterior (la pantalla sube sola); revisa horas, cursor, que no se pise nada y la velocidad
const setup=require('./rvlib.js');
(async()=>{ const {b,p,errs}=await setup({vp:{width:1093,height:560},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 const H=[['0800','1603','1706','2300'],['0932','1656','1756','2300'],['635','1544','1716','2300'],['8','16','17','23'],['1745','1900','2000','2300']];
 const days=await p.evaluate(()=>[...document.querySelectorAll('#planilla .pl-tb > .pl-r[data-d]')].filter(r=>!r.classList.contains('pl-dom')&&!r.classList.contains('pl-fer')&&!r.classList.contains('pl-lk')&&r.querySelector('input[data-k="e"]')&&!r.querySelector('input[data-k="e"]').disabled).map(r=>r.dataset.d));
 const fmt=v=>{ v=String(v); if(v.length<=2) return v.padStart(2,'0')+':00'; if(v.length===3) return '0'+v[0]+':'+v.slice(1); return v.slice(0,2)+':'+v.slice(2); };
 const exp={}, issues=[]; let maxKey=0,sumKey=0,nKey=0;
 const first='#planilla .pl-r[data-d="'+days[0]+'"] input[data-k="e"]'; await p.evaluate((s)=>document.querySelector(s).scrollIntoView({block:'center'}),first); await p.waitForTimeout(300); await p.click(first);
 let prevTop=null;
 for (let n=0;n<days.length;n++) { const d=days[n], set=H[(+d)%H.length]; exp[d]=set.map(fmt);
  const rt=await p.evaluate((d)=>Math.round(document.querySelector('#planilla .pl-tb > .pl-r[data-d="'+d+'"]').getBoundingClientRect().top),d);
  if (prevTop!=null && Math.abs(rt-prevTop)>60) issues.push('día '+d+': quedó en '+rt+'px y el anterior estaba en '+prevTop+'px');
  if (rt<60||rt>480) issues.push('día '+d+': fuera de la vista ('+rt+'px)');
  prevTop=rt;
  const k=['e','sd','vd','s'];
  for (let j=0;j<4;j++){ const f=await p.evaluate(()=>{ const a=document.activeElement; return a.dataset.k+'@'+(a.closest('.pl-r')||{dataset:{}}).dataset.d; }); if(f!==k[j]+'@'+d){ issues.push('día '+d+' '+k[j]+': el cursor estaba en '+f); }
   for (const ch of set[j]) { const t=Date.now(); await p.keyboard.type(ch); const dt=Date.now()-t; maxKey=Math.max(maxKey,dt); sumKey+=dt; nKey++; await p.waitForTimeout(90); }
   if (set[j].length<=2) await p.keyboard.press('Enter');
   await p.waitForTimeout(400); }
 }
 await p.waitForTimeout(1500);
 const got=await p.evaluate(()=>{ const P=window.__pla.st(), E=P.emps.find(e=>e.id===P.cur.emp); return E.days['2026-11']||{}; });
 for (const d of Object.keys(exp)) { const g=got[d]||{}, v=[g.e,g.sd,g.vd,g.s]; exp[d].forEach((x,i)=>{ if(v[i]!==x) issues.push('día '+d+' '+['e','sd','vd','s'][i]+': quedó «'+(v[i]||'vacío')+'» y debía ser «'+x+'»'); }); }
 console.log('días:',days.length,'| teclas:',nKey,'| ms por tecla prom:',Math.round(sumKey/nKey),'máx:',maxKey);
 console.log(issues.length?issues.slice(0,40).join('\n'):'SIN PROBLEMAS'); console.log('errores JS:',errs.slice(0,3).join(' | ')||'ninguno');
 await b.close(); process.exit(issues.length?1:0); })();
