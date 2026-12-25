'use strict';
/* v125: movimiento. Una sola familia de curvas, salidas más cortas que las entradas, nada que se repita solo, la barra del entreno
   y el historial que no se cruza al cerrar una ventana y tocar una pestaña enseguida. */
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { appConPerfil } = require('./cargar.js');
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
