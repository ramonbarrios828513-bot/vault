// v1519 · Al juntar aparatos nunca se pierden días cargados en modo normal, aunque otro aparato viejo mande una copia en auditoría o vacía
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1000,height:700}});
 const r=await p.evaluate(()=>{ const M=window.__memcMerge, mk=(e)=>({pla:{emps:[e],cfg:{}},__mt:{pla:e.mt}}), dd=o=>JSON.stringify(o.pla.emps[0].days['2026-11']||{})+' aud='+JSON.stringify(o.pla.emps[0].aud||null);
  const mine={'2':{e:'08:00',s:'23:00'},'3':{e:'09:32',s:'23:00'}};
  const L={id:'x',n:'M',mt:2000,days:{'2026-11':mine},con:{},audT:{'2026-11':1000},audO:{'2026-11':0}};
  const out=[];
  // A: aparato viejo, copió audT/audO, prendió auditoría con días de auditoría, más nuevo
  const RA={id:'x',n:'M',mt:3000,days:{'2026-11':{'2':{e:'07:00'}}},con:{},aud:{'2026-11':1},audSw:{'2026-11':{days:null,con:null}},audT:{'2026-11':1000},audO:{'2026-11':0}};
  out.push('A '+dd(M(mk(L),mk(RA))));
  // B: aparato viejo sin audT/audO
  const RB={id:'x',n:'M',mt:3000,days:{'2026-11':{'2':{e:'07:00'}}},con:{},aud:{'2026-11':1},audSw:{'2026-11':{days:null,con:null}}};
  out.push('B '+dd(M(mk(L),mk(RB))));
  // C: copia vieja de la nube SIN días (antes de cargar), más nueva
  const RC={id:'x',n:'M',mt:3000,days:{'2026-11':{}},con:{}};
  out.push('C '+dd(M(mk(L),mk(RC))));
  return out.join('\n'); });
 const exp='{"2":{"e":"08:00","s":"23:00"},"3":{"e":"09:32","s":"23:00"}} aud=null'; const ok=r.split('\n').every(l=>l.slice(2)===exp); console.log(r); console.log(ok?'TODO OK':'FALLÓ'); await b.close(); process.exit(ok?0:1); })();
