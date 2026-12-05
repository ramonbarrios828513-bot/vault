// 🗺️ Revisor del mapa: todo tiene que colgar de la varilla principal (tools/mapa/mapa.json).
// Uso: node tools/mapa/revisar.js /home/claude/work.html   → sale con error si algo quedó suelto.
const fs = require('fs'), path = require('path');
const app = fs.readFileSync(process.argv[2] || path.join(__dirname, '../../index.html'), 'utf8');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'mapa.json'), 'utf8'));
const dir = path.join(__dirname, '../verify');
let mal = 0; const no = (m) => { mal++; console.log('✘ ' + m); }, si = (m) => console.log('✔ ' + m);

// 1) módulos: los que existen en la app vs los del mapa
const enApp = [...new Set([...app.matchAll(/window\.__([a-zA-Z]+) *= *\{ *open/g)].map(x => x[1]))];
const nuevos = enApp.filter(m => !M.modulos.includes(m)), idos = M.modulos.filter(m => !enApp.includes(m));
nuevos.length ? no('módulos que no están en el mapa: ' + nuevos.join(', ')) : si(enApp.length + ' módulos, todos en el mapa');
if (idos.length) no('en el mapa pero ya no están en la app (pasarlos a «aislado»): ' + idos.join(', '));

// 2) lo aislado no puede volver a aparecer
M.aislado.forEach(a => a.marcas.forEach(k => { if (app.includes(k)) no('volvió a aparecer algo aislado (' + a.desde + ' · ' + a.que + '): ' + k); }));
si('lo aislado sigue aislado (' + M.aislado.length + ')');

// 3) versiones iguales en todos lados
const v = (re) => (app.match(re) || [])[1];
const V = [v(/__APPB = (\d+)/), v(/VBUILD = (\d+)/), v(/'v(\d+) · /)];
new Set(V).size === 1 && V[0] ? si('versión ' + V[0] + ' igual en todos lados') : no('versiones distintas: ' + V.join(' / '));

// 4) pruebas: cada una dice qué versión/regla vigila y no depende de Excel ni de lo aislado
const T = fs.readdirSync(dir).filter(f => /^t\d+\.js$/.test(f));
let sinV = [], xl = [], ret = [];
T.forEach(f => { const s = fs.readFileSync(path.join(dir, f), 'utf8'), h = s.split('\n').slice(0, 3).join('\n');
  if (!/^\/\/ .{10,}/m.test(h)) sinV.push(f);
  if (/r\.xlsx|__pla\.impX/.test(s)) xl.push(f);
  if (M.pruebasRetiradas[f.replace('.js', '')]) ret.push(f); });
sinV.length ? no('pruebas que no dicen qué regla vigilan (primera línea // …): ' + sinV.join(', ')) : si(T.length + ' pruebas, todas dicen qué regla vigilan');
xl.length ? no('pruebas que todavía cargan Excel en la planilla: ' + xl.join(', ')) : si('ninguna prueba carga Excel en la planilla');
if (ret.length) no('pruebas retiradas que volvieron: ' + ret.join(', '));
['rvlib.js', 'rvlib2.js'].forEach(f => { const s = fs.readFileSync(path.join(dir, f), 'utf8'); if (/r\.xlsx|impX/.test(s)) no(f + ' todavía carga Excel'); });

// 5) privacidad: nombres que nunca van en el repositorio (lista privada, fuera del repo)
const priv = '/tmp/claude-0/privado.txt';
if (fs.existsSync(priv)) { const N = fs.readFileSync(priv, 'utf8').split('\n').map(x => x.trim()).filter(Boolean);
  const files = T.map(f => path.join(dir, f)).concat([path.join(__dirname, 'MAPA.md'), path.join(__dirname, 'mapa.json')]);
  const hit = []; files.forEach(f => { const s = fs.readFileSync(f, 'utf8'); N.forEach(n => { if (s.includes(n)) hit.push(path.basename(f)); }); });
  hit.length ? no('datos privados en el repositorio: ' + [...new Set(hit)].join(', ')) : si('sin datos privados en pruebas ni mapa'); }

console.log(mal ? '\n⛔ ' + mal + ' cosa(s) suelta(s): colgarlas del mapa o aislarlas antes de publicar.' : '\n✅ Todo cuelga de la varilla principal.');
process.exit(mal ? 1 : 0);
