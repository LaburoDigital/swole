'use strict';
/* v125: movimiento. Una sola familia de curvas, salidas más cortas que las entradas, nada que se repita solo, la barra del entreno
   y el historial que no se cruza al cerrar una ventana y tocar una pestaña enseguida. */
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { appConPerfil, cargarApp } = require('./cargar.js');
const R = path.join(__dirname, '..'), css = fs.readFileSync(R + '/app.css', 'utf8'), lee = f => fs.readFileSync(R + '/js/' + f, 'utf8');

test('v125: las curvas salen de las variables (menos la caída de los papelitos)', () => {
  const sueltas = css.split('\n').filter(l => !l.startsWith(':root{--e-out')).join('\n').match(/cubic-bezier\([^)]*\)/g) || [];
  assert.deepEqual(sueltas, ['cubic-bezier(.25,.6,.4,1)']);
  for (const f of ['pantallas.js', 'visor.js', 'extras.js']) assert.ok(!/cubic-bezier/.test(lee(f)), f);
});

test('v125: las hojas salen más rápido de lo que entran', () => {
  const ms = re => +(css.match(re) || [])[1] * 1000;
  const entra = ms(/\n\.msheet\{animation:shUp (\.\d+)s/), sale = ms(/\.mback\.leaving \.msheet\{animation:shDown (\.\d+)s/);
  assert.ok(entra > 0 && sale > 0 && sale < entra, entra + ' ' + sale);
  const espera = +(lee('pantallas.js').match(/if\(still\(\)\)el\.innerHTML='';\},(\d+)\)/) || [])[1];
  assert.ok(espera >= sale && espera <= sale + 40, 'el nodo se borra apenas termina: ' + espera);
});

test('v125: la barra del entreno cuenta series de trabajo y carga un disco por ejercicio', () => {
  const { g } = appConPerfil(), s = (done, w) => ({ kg: 60, reps: 8, done, w });
  const a = { entries: [{ ex: 'bench', sets: [s(true, 1), s(true), s(false)] }, { ex: 'squat', sets: [s(false)] }, { ex: 'pullup', sets: [s(true, 1)] }] };
  assert.deepEqual(JSON.parse(JSON.stringify(g('barraDatos')(a))), [{ n: 2, d: 1 }, { n: 1, d: 0 }, { n: 1, d: 1 }]);
  const h = g('barraHTML')(a); assert.equal((h.match(/<i /g) || []).length, 6, 'uno por ejercicio, a cada lado'); assert.match(h, /role="progressbar"/);
  assert.equal(g('barraHTML')({ entries: [] }), '');
  for (const n of [1, 6, 7, 12, 30]) for (const m of g('barraHTML')({ entries: Array(n).fill(a.entries[0]) }).matchAll(/--h:(\d+)px/g)) assert.ok(+m[1] >= 14 && +m[1] <= 30);
});

test('v125: cerrar una hoja depende de la velocidad del dedo o de la distancia', () => {
  const c = appConPerfil().g('cierraHoja');
  assert.ok(c(150, 0) && c(60, .8)); assert.ok(!c(60, .1) && !c(10, 2) && !c(150, -.6), 'si vuelve para arriba no cierra');
});

test('v125: mientras un "volver" está en camino no se suma otro paso al historial', () => {
  const p = lee('pantallas.js'), i = p.indexOf('function syncLayers()'), f = p.slice(i, p.indexOf("window.addEventListener('popstate'", i));
  const corte = f.indexOf('if(ignorePop>0)return;'); assert.ok(corte > 0 && corte < f.indexOf('history.pushState') && corte < f.indexOf('history.go('));
  assert.match(p, /if\(ignorePop>0\)\{ignorePop=0;clearTimeout\(popT\);syncLayers\(\);return;\}/);
});

/* un elemento de mentira que anota lo que se le anima */
function pieza(reg) {
  return { children: [], style: {}, dataset: {}, offsetWidth: 300, animate(k, o) { reg.push({ k, o }); return { cancel() {} }; }, matches: () => false, closest: () => null,
    querySelectorAll: () => [], getAnimations: () => [], getBoundingClientRect: () => ({ left: 0, top: 100, width: 300, height: 400, bottom: 500 }), parentElement: { matches: () => false } };
}
const conAjuste = (reduce, calm) => {
  const { g, ctx } = cargarApp({ antes(sb) { sb.matchMedia = q => ({ matches: reduce && /reduce/.test(q), addEventListener() {}, addListener() {} }); } });
  require('node:vm').runInContext('db.settings.calm=' + !!calm, ctx); return g('Mov');
};

test('v125: el motor de movimiento va en index.html y en la copia sin red, con las curvas de app.css', () => {
  const m = lee('movimiento.js'), html = fs.readFileSync(R + '/index.html', 'utf8'), sw = fs.readFileSync(R + '/sw.js', 'utf8');
  assert.ok(html.indexOf('js/movimiento.js') > 0 && html.indexOf('js/movimiento.js') < html.indexOf('js/pantallas.js')); assert.match(sw, /movimiento/);
  assert.ok(!/cubic-bezier/.test(m));
  for (const c of ['out', 'sheet', 'salto']) { assert.ok(m.includes("'" + c + "'"), c); assert.ok(css.includes('--e-' + c + ':'), '--e-' + c + ' en app.css'); }
  for (const p of m.match(/\b(?:width|height|top|left|margin|padding):\s*(?:0|\[)/g) || []) assert.fail('solo se animan transform, opacidad y recorte: ' + p);
});

test('v125: con «Menos animaciones» no se mueve nada y con «Reducir movimiento» solo hay fundidos', () => {
  const abre = (reduce, calm) => { const reg = [], M = conAjuste(reduce, calm); M.abre({}, pieza(reg)); return reg; };
  assert.equal(abre(false, true).length, 0); assert.equal(abre(true, true).length, 0, 'manda el ajuste de la app');
  const r = abre(true, false); assert.equal(r.length, 1);
  for (const { k, o } of r) { assert.ok(o.duration <= 200); for (const f of k) assert.deepEqual(Object.keys(f), ['opacity']); }
  const reg = [], M = conAjuste(true, false); assert.ok(M.cierra({}, pieza(reg)) <= 200); for (const { k } of reg) for (const f of k) assert.deepEqual(Object.keys(f), ['opacity']);
  assert.equal(conAjuste(false, true).cierra({}, pieza([])), 0, 'sin animación no se espera');
});

test('v125: cambiar una lista corre el cambio una sola vez, se anime o no', () => {
  for (const [r, c] of [[false, false], [true, false], [false, true]]) { let n = 0; conAjuste(r, c).cambia(Object.assign(pieza([]), { id: 'picker' }), () => { n++; }); assert.equal(n, 1); }
});

test('v125: la lista de ejercicios sale por tandas y no pierde ni repite ninguno', () => {
  const { g } = appConPerfil(), l = g('filterEx')('', 'Todos'), h = g('exResults')();
  const filas = [...h.matchAll(/data-a="exInfo"[^>]*data-v="([^"]+)"|data-v="([^"]+)"[^>]*data-a="exInfo"/g)].map(m => m[1] || m[2]), resto = h.match(/data-resto="([^"]*)"/)[1].split(' ');
  assert.equal(filas.length, g('EX_1')); assert.ok(l.length > 100);
  assert.deepEqual([...filas, ...resto], [...l].map(e => e.id));
});

test('v125: las tarjetas que crecen existen en la pantalla que las abre', () => {
  const m = lee('movimiento.js').match(/SUBE=\{([^}]+)\}/)[1], todo = ['pantallas.js', 'entreno.js', 'extras.js'].map(lee).join('');
  for (const [, a] of m.matchAll(/(\w+):'/g)) assert.ok(todo.includes('data-a="' + a + '"'), a);
});

/* la segunda mitad del motor: lo que se dibuja, los esqueletos, las páginas y las escenas */
test('v125: lo que espera para dibujarse nunca queda invisible con «Menos animaciones» ni con «Reducir movimiento»', () => {
  for (const [r, c] of [[true, false], [false, true]]) {
    const M = conAjuste(r, c), cl = [], n = Object.assign(pieza([]), { classList: { add: x => cl.push(x), remove() {} } });
    M.dibuja({ querySelectorAll: () => [n] }, 'view', true); assert.deepEqual(cl, []);
  }
  assert.match(lee('movimiento.js'), /!IO\|\|nada\(\)\|\|poco\(\)\|\|carga\(\)/, 'sin IntersectionObserver tampoco se esconde');
});

test('v125: mientras algo se baja hay un esqueleto, no la palabra «Cargando…»', () => {
  assert.doesNotMatch(lee('progreso.js'), /Cargando…<\/p>/);
  const h = appConPerfil().g('esqHTML')(4); assert.equal((h.match(/<i>/g) || []).length, 4); assert.match(h, /role="status" aria-label="Cargando"/);
  assert.match(css, /\.esq i::after/);
});

test('v125: el mes, el día y el ejercicio llevan su número para saber de qué lado entran', () => {
  const { g } = appConPerfil(), n = m => +g('monthGrid')(new Date(...m), () => '').match(/data-pasa="mes:(\d+)"/)[1];
  assert.equal(n([2027, 0, 1]) - n([2026, 11, 1]), 1, 'diciembre y enero son vecinos');
  assert.match(lee('datos.js'), /data-pasa="dia:/); assert.match(lee('pantallas.js'), /data-pasa="serie:/);
});

test('v125: el tema cambia siempre, aunque no se pueda animar, y los aros no se vuelven a dibujar en cada cambio', () => {
  let n = 0; for (const [r, c] of [[false, false], [true, false], [false, true]]) conAjuste(r, c).tema(() => { n++; }); assert.equal(n, 3);
  assert.doesNotMatch(css, /ringIn/); assert.match(lee('movimiento.js'), /d\.theme=db\.settings\.theme/);
});

test('v125: abrir una ventana no rearma la pantalla de atrás: dos dibujos iguales se reconocen aunque cambie el número de la insignia', () => {
  const V = appConPerfil().g('VIEWS'), n = h => h.replace(/\b(b[ms]x)\d+/g, '$1');
  for (const t of ['inicio', 'entrenar', 'niveles', 'nutri', 'perfil']) assert.equal(n(V[t]()), n(V[t]()), t);
  assert.ok(lee('pantallas.js').includes("hh=h.replace(/\\b(b[ms]x)\\d+/g,'$1')"));
});

test('v125: el mapita de las filas lejanas se dibuja después, y sin IntersectionObserver sale siempre', () => {
  const { g, ctx } = appConPerfil(), run = c => require('node:vm').runInContext(c, ctx), ex = "exById('bench')";
  assert.match(run('exRow(' + ex + ')'), /<div class="mini"><svg/);
  assert.match(run('MAPA_LUEGO=true;var __h=exRow(' + ex + ');MAPA_LUEGO=false;__h'), /<div class="mini" data-mm="bench"><\/div>/);
  assert.match(lee('entreno.js'), /luego='IntersectionObserver' in window/); assert.match(css, /\.mini\[data-mm\]\{aspect-ratio:/); g('exRow');
});
