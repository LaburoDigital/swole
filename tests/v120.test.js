'use strict';
/* v120: bugs de la revisión externa (caché de otras apps, animaciones repetidas, contraste, zoom), Inicio y Entrenar más simples,
   misiones unidas a la Temporada, sin Spotify ni selector de color, y el botón para reportar un problema. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { cargarApp, RAIZ } = require('./cargar.js');

const lee = f => fs.readFileSync(path.join(RAIZ, f), 'utf8').replace(/\r\n/g, '\n');
const JS = fs.readdirSync(path.join(RAIZ, 'js')).map(f => lee('js/' + f)).join('\n');
const CSS = lee('app.css').replace(/\/\*[\s\S]*?\*\//g, '');

let ctx = null;
function app(extra) {
  if (!ctx) {
    ctx = cargarApp({ antes(s) { const orig = s.document.querySelector, cache = {}; s.document.querySelector = sel => cache[sel] || (cache[sel] = orig(sel)); } }).ctx;
    vm.runInContext(`var nn=0,ancho=false;matchMedia=q=>({matches:/min-width:900/.test(q)&&ancho,addEventListener(){}});function L(d,ex,s,o){db.logs.push(Object.assign({id:'l'+(++nn),date:addDays(today(),-d),name:'x',dur:50,entries:[{ex,sets:s.map(q=>({kg:q[0],reps:q[1],done:true}))}],prs:[]},o||{}));DATA_V++;}
      var USER0=Sync.user,REP0=Social.report;`, ctx);
  }
  const run = code => { const r = vm.runInContext(code, ctx); return r && typeof r === 'object' ? JSON.parse(JSON.stringify(r)) : r; };
  run('Sync.user=USER0;Social.report=REP0;ancho=false;S.modal=S.m2=S.social=null;S.lastErr=null;S.masT=0;S.sessOpen=false;S.todaySeed=0;db=normalize({profile:' + JSON.stringify(Object.assign({ sex: 'm', age: 25, height: 178, weight: 75, goal: 'recomp', nick: 'prueba', sports: [], week: {}, activity: 'auto' }, extra)) + '});MEMO=null;DATA_V++;');
  return run;
}
const texto = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const cuenta = (h, re) => (h.match(re) || []).length;
const RUT = `db.routines=[{id:'r1',name:'Empuje',days:[],items:[{ex:'bench',sets:3,reps:8},{ex:'ohp',sets:3,reps:8}]}];`;

/* ---------- bugs ---------- */
test('v120: al actualizarse, Swole solo borra sus propias cajas (la dirección se comparte con otras apps)', async () => {
  const L = {}, borradas = [], cajas = ['swole-v1', 'swole-v119', 'swole-img-1', 'jarvis-v7', 'pedido-listo-3'];
  const sb = { console, URL, Request: function () {}, fetch() {}, Promise, caches: { keys: async () => cajas.concat(actual), delete: async k => { borradas.push(k); }, open: async () => ({}) } };
  sb.self = { addEventListener: (n, f) => { L[n] = f; }, clients: { claim() {} }, location: {}, skipWaiting() {} };
  const actual = 'swole-v' + /const V = (\d+)/.exec(lee('sw.js'))[1];
  vm.runInNewContext(lee('sw.js'), sb);
  let p; L.activate({ waitUntil: x => { p = x; } }); await p;
  assert.ok(!borradas.includes(actual));
  assert.deepEqual(borradas.sort(), ['swole-v1', 'swole-v119']);
});

test('v120: ninguna animación está definida dos veces, y las que se usan existen', () => {
  const kf = [...CSS.matchAll(/@keyframes\s+([\w-]+)/g)].map(m => m[1]);
  assert.deepEqual(kf.filter((k, i) => kf.indexOf(k) !== i), []);
  assert.match(CSS, /\.ml\.elite\{[^}]*glow 2\.2s/);
  assert.match(CSS, /@keyframes glow\{[^@]*currentColor/, 'el brillo Élite usa su propio color');
  assert.match(CSS, /@keyframes grow\{from\{transform:scaleX\(0\)/, 'las barras acostadas crecen de costado');
});

test('v120: el texto blanco del botón principal se lee (4,5:1 o más) en todo el degradé', () => {
  const g = /--pri:linear-gradient\(135deg,(#[0-9A-F]{6}),(#[0-9A-F]{6})\)/i.exec(CSS);
  assert.ok(g);
  const lum = c => { const f = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), a = rgb(g[1]), b = rgb(g[2]);
  for (let t = 0; t <= 1; t += 0.1) { const k = 1.05 / (lum(a.map((v, i) => v + (b[i] - v) * t)) + 0.05); assert.ok(k >= 4.5, 'contraste ' + k.toFixed(2)); }
  const pri = [...CSS.matchAll(/^\.btn\.pri\{([^}]*)\}/gm)].filter(m => /background/.test(m[1]));
  assert.equal(pri.length, 1, 'una sola definición del botón principal');
  assert.match(pri[0][1], /background:var\(--pri\);color:#fff/);
});

test('v120: se puede agrandar la pantalla con los dedos', () => {
  const v = /<meta name="viewport" content="([^"]+)"/.exec(lee('index.html'))[1];
  assert.doesNotMatch(v, /maximum-scale|user-scalable/);
  assert.match(v, /viewport-fit=cover/);
});

/* ---------- Inicio ---------- */
test('v120: Inicio arranca con lo esencial y lo demás queda en "Ver más"', () => {
  const run = app(); run(RUT + `L(2,'bench',[[60,8],[60,8]]);L(9,'squat',[[80,8]]);`);
  const h = run('viewInicio()');
  assert.equal(cuenta(h, /class="card[ "]/g), 3, 'hoy, temporada y tu día (más la del rango)');
  assert.equal(cuenta(h, /class="lvl-hero/g), 1);
  assert.equal(cuenta(h, /class="btn pri/g), 1, 'un solo botón principal');
  assert.ok(h.indexOf('card today') < h.indexOf('lvl-hero'));
  assert.doesNotMatch(texto(h), /Recuperación Qué músculos/);
  run('ACTIONS.homeMore()');
  assert.equal(run('db.settings.homeMore'), true);
  const m = texto(run('viewInicio()'));
  assert.match(m, /Ver menos/); assert.match(m, /Recuperación/); assert.match(m, /Tu semana/);
  assert.ok(run('LOCAL_SET.includes("homeMore")'), 'es de este celu: no viaja a la nube');
  run('ACTIONS.homeMore();ancho=true');
  assert.match(texto(run('viewInicio()')), /Tu semana/, 'en la compu entra todo');
  assert.doesNotMatch(run('viewInicio()'), /homeMore/);
});

test('v120: la tarjeta de hoy ofrece lo que toca en cada caso', () => {
  const run = app();
  assert.equal(run('proximo().k'), 'nada');
  assert.match(run('hoyCard()'), /btn pri[^>]*data-a="genOpen"/);
  assert.match(run('hoyCard()'), /data-a="startFree"/);
  run(RUT);
  assert.equal(run('proximo().k'), 'sug');
  assert.match(run('hoyCard()'), /btn pri[^>]*data-a="todayGo"/);
  run('db.routines[0].days=[new Date().getDay()]');
  assert.equal(run('proximo().k'), 'plan');
  assert.match(run('hoyCard()'), /btn pri[^>]*data-a="startR" data-v="r1"/);
  run(`L(0,'bench',[[60,8]],{routineId:'r1',name:'Empuje'});`);
  assert.equal(run('proximo().k'), 'hecho');
  assert.match(texto(run('hoyCard()')), /Entrenaste hoy.*Empuje Hecho · 1 serie, 50 min/);
  run(`startSession(null)`);
  assert.equal(run('proximo().k'), 'act');
  assert.match(run('hoyCard()'), /data-a="sessOpen"/);
  run('db.active=null');
});

test('v120: tu día junta sueño, agua y creatina', () => {
  const run = app(); run(`L(2,'bench',[[60,8]]);`);
  let h = run('diaCard()');
  assert.equal(cuenta(h, /data-a="sleepSet"/g), 5);
  run(`ACTIONS.sleepSet('2');ACTIONS.water('1');ACTIONS.creaToggle(today())`);
  h = run('diaCard()');
  assert.match(texto(h), /Dormiste mal Si entrenás hoy, te bajo un poco la carga Agua 1 de \d+ vasos Creatina Tomada hoy/);
  assert.equal(cuenta(h, /data-a="sleepSet"/g), 1);
});

/* ---------- Temporada ---------- */
test('v120: la temporada muestra tus puntos y los retos aunque no tengas amigos; los puntos ganados siguen', () => {
  const run = app();
  run(`db.settings.ev=[{k:'mis',n:'Entrená 3 días',p:40,d:today()},{k:'pr',d:today()}];`);
  assert.equal(run('seasonStats().pts'), 55);
  const h = run('seasonCard()');
  assert.match(texto(h), /Temporada de .* 55 puntos este mes .*Retos de la semana 0 de 3/);
  assert.equal(cuenta(h, /class="mi( done)?"/g), 3);
  assert.doesNotMatch(texto(h), /[Mm]isi[oó]n/);
});

test('v120: cumplir un reto suma una sola vez por semana, con lo guardado de antes incluido', () => {
  const run = app({ week: { 1: { gym: 'solo' } } });
  run(`L(0,'bench',[[60,8]]);`);
  assert.equal(run('retos()[0].done'), true);
  run('checkRetos();checkRetos()');
  assert.equal(run(`db.settings.ev.filter(e=>e.k==='mis'&&/^Entrená/.test(e.n)).length`), 1);
  run(`db.settings.ev=[];db.settings.misDone={[weekStart()]:retos().map(m=>m.id)};checkRetos()`);
  assert.equal(run('db.settings.ev.length'), 0, 'lo ya cobrado no se cobra de nuevo');
});

/* ---------- Entrenar ---------- */
test('v120: la barra del entreno en curso no se repite donde ya hay un "Continuar", y los íconos sin caja no la ganan en claro', () => {
  const p = lee('js/pantallas.js'), i = p.indexOf('function renderPill(');
  assert.match(p.slice(i, p.indexOf('\n}', i)), /!\$\('#view \[data-a="sessOpen"\]'\)/);
  assert.ok(!/\[data-theme="?light"?\] \.ib\{/.test(CSS), 'en claro, .ib.flat sigue sin fondo');
});
test('v120: Entrenar tiene un botón claro para empezar y un solo lugar para crear rutinas', () => {
  const run = app(); run(`S.rtab='rut';`);
  let h = run('viewRutinas()');
  assert.match(texto(h), /Empezar ahora Entreno libre/);
  assert.equal(cuenta(h, /class="btn pri/g), 1);
  assert.equal(cuenta(h, /data-a="genOpen"/g), 1); assert.equal(cuenta(h, /data-a="newrOpen"/g), 1);
  run(RUT); h = run('viewRutinas()');
  assert.equal(cuenta(h, /class="btn pri/g), 1);
  assert.equal(cuenta(h, /data-a="newrOpen"/g), 1);
  assert.doesNotMatch(h, /data-a="(genOpen|progsOpen|newR|addTpl)"/);
  const n = run('newrHTML()');
  ['genOpen', 'progsOpen', 'newR'].forEach(a => assert.match(n, new RegExp('data-v="' + a + '"')));
  assert.equal(cuenta(n, /data-a="addTpl"/g), run('TPL.length'));
  run(`ACTIONS.newrOpen();ACTIONS.newrGo('genOpen')`);
  assert.equal(run('S.modal'), null); assert.equal(run('S.m2.t'), 'gen');
  run(`S.m2=null;ACTIONS.newrOpen();ACTIONS.newrGo('newR')`);
  assert.equal(run('S.modal.t'), 'routine');
  run(`S.modal={t:'newr'};ACTIONS.addTpl('0')`);
  assert.equal(run('S.modal'), null); assert.equal(run('db.routines.length'), 2);
});

/* ---------- lo que se fue ---------- */
test('v120: no queda nada de la conexión con Spotify ni del selector de color; abrir tu app de música sigue', () => {
  assert.doesNotMatch(JS, /SPOTIFY|accounts\.spotify|api\.spotify|ACCENTS|dataset\.accent|isVip/);
  assert.doesNotMatch(lee('index.html'), /spotify|scdn/i);
  assert.doesNotMatch(lee('info/privacidad.html'), /spotify/i);
  assert.doesNotMatch(CSS, /data-accent|\.acc-sw/);
  const run = app();
  assert.match(run('musicHTML()'), /data-a="musPick"/);
  run(`db.settings.musicApp='spotify';db.settings.accent='fuego'`);
  assert.match(run('musicHTML()'), /href="https:\/\/open\.spotify\.com\/"/);
  assert.doesNotMatch(run('viewPerfil()'), /Color de la app|data-a="accent"/);
});

/* ---------- reportar ---------- */
test('v120: reportar un problema: con cuenta lo manda con los datos del celu y sin pasarse del límite', async () => {
  const run = app();
  assert.match(run('viewPerfil()'), /data-a="contactOpen" data-v="bug"/);
  run(`var mandado=null;Sync.user=()=>({id:'u',email:'a@b.c'});Social.report=async o=>{mandado=o;};S.lastErr='x'.repeat(300);ACTIONS.contactOpen('bug')`);
  assert.match(run('reportHTML(S.m2.d)'), /data-a="reportGo"/);
  run('ACTIONS.reportGo()'); assert.equal(run('mandado'), null, 'vacío no se manda');
  run(`S.m2.d.note='a'.repeat(600);ACTIONS.reportGo()`);
  await new Promise(r => setImmediate(r));
  const m = run('mandado');
  assert.equal(m.kind, 'other'); assert.equal(m.reason, 'otro');
  assert.ok(m.note.length <= 500, String(m.note.length));
  assert.match(m.note, /\n\[v.* · .*error: x+\]$/);
  assert.doesNotMatch(m.note, /a@b\.c/);
});

test('v120: sin cuenta el reporte se comparte; el contacto común no lleva datos del celu', () => {
  const run = app();
  run(`Sync.user=()=>null;ACTIONS.contactOpen('bug')`);
  const h = run('reportHTML(S.m2.d)');
  assert.match(h, /data-a="reportShare"/); assert.doesNotMatch(h, /data-a="reportGo"/);
  run(`Sync.user=()=>({id:'u',email:'a@b.c'});ACTIONS.contactOpen()`);
  assert.doesNotMatch(run('reportHTML(S.m2.d)'), /Se agrega solo/);
  assert.equal(run(`repNote({kind:'other',note:'hola'})`), 'hola');
});
