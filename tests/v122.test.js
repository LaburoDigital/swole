'use strict';
/* v122: look nuevo. Colores planos, un durazno solo para el botón principal, una palabra en cursiva por título y números que giran. */
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { RAIZ } = require('./cargar.js');
const lee = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const CSS = lee('app.css').replace(/\/\*[\s\S]*?\*\//g, ''), HTML = lee('index.html'), PANT = lee('js/pantallas.js');

const bloque = re => { const m = re.exec(CSS); assert.ok(m, 'falta ' + re); return Object.fromEntries([...m[1].matchAll(/(--[\w-]+):([^;]+);/g)].map(x => [x[1], x[2].trim()])); };
const claro = bloque(/^\s*:root\{([^}]*)\}/), oscuro = Object.assign({}, claro, bloque(/:root\[data-theme="dark"\]\{([^}]*--bg[^}]*)\}/)), sistema = Object.assign({}, claro, bloque(/prefers-color-scheme:dark\)\{:root:not\(\[data-theme="light"\]\)\{([^}]*--bg[^}]*)\}/));
const ver = (t, v) => { let x = t[v]; for (let i = 0; i < 5 && /^var\(/.test(x); i++) x = t[x.slice(4, -1)]; return x; };
const lum = h => { const f = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
const con = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

test('v122: los colores se definen una vez por tema y se leen en claro y en oscuro', () => {
  assert.equal([...CSS.matchAll(/--bg:/g)].length, 3, 'claro, oscuro elegido y oscuro del sistema');
  assert.deepEqual(sistema, oscuro, 'el oscuro del sistema y el elegido son el mismo');
  for (const [n, t] of [['claro', claro], ['oscuro', oscuro]]) {
    for (const [a, b] of [['--text', '--bg'], ['--text', '--surf'], ['--text', '--raise'], ['--mut', '--bg'], ['--mut', '--surf'], ['--mut', '--raise'], ['--acc', '--surf'], ['--bad', '--surf'], ['--hot', '--surf'], ['--pri-ink', '--pri'], ['--acc-ink', '--acc']])
      assert.ok(con(ver(t, a), ver(t, b)) >= 4.5, n + ': ' + a + ' sobre ' + b + ' da ' + con(ver(t, a), ver(t, b)).toFixed(2));
    for (const f of ['--on', '--noche', '--noche2']) assert.ok(con('#FFFFFF', ver(t, f)) >= 4.5, n + ': blanco sobre ' + f);
  }
});

test('v122: sin luces de fondo ni degradés en botones, tarjetas y barras', () => {
  assert.doesNotMatch(CSS + HTML, /bgfx|aurora/);
  for (const m of CSS.matchAll(/([^{}]+)\{([^{}]*gradient\([^{}]*)\}/g))
    if (/(^|[\s,])\.(btn|card|nav|nav-ind|fab|lvl-hero|gen-cta|seg|chip|bar|msheet|mback|pg)[\w.:()-]*$/.test(m[1].trim()) && !/mask/.test(m[2]) && !/::before$/.test(m[1].trim())) assert.fail(m[1].trim());
  const pri = [...CSS.matchAll(/^\.btn\.pri\{([^}]*)\}/gm)].filter(m => /background/.test(m[1]));
  assert.equal(pri.length, 1, 'una sola definición del botón principal');
  assert.match(pri[0][1], /background:var\(--pri\);color:var\(--pri-ink\)/);
});

test('v122: cada título de pantalla lleva una sola palabra en cursiva', () => {
  const t = [...PANT.matchAll(/<h1 class="pg">(.*?)<\/h1>/g)].map(m => m[1]).filter(x => !/saludo/.test(x));
  assert.ok(t.length >= 4);
  for (const x of t) { assert.equal((x.match(/<em>/g) || []).length, 1, x); assert.match(x, /<em>[^\s<]+<\/em>/, x); }
  assert.match(PANT, /'<h1 class="pg">'\+saludo\(p\.nick\)\+'<\/h1>|<h1 class="pg">'\+saludo\(p\.nick\)/);
  assert.match(HTML, /family=Instrument\+Serif:ital@1&family=Manrope/);
});

test('v122: los números giran, y con menos movimiento quedan quietos', () => {
  const i = PANT.indexOf('function countUp('), f = PANT.slice(i, PANT.indexOf('\n}', i));
  assert.match(f, /prefers-reduced-motion/); assert.match(f, /settings\.calm/);
  assert.match(f, /textContent=txt/, 'al terminar queda el texto original');
  assert.match(CSS, /prefers-reduced-motion:reduce\)\{#view\.enter \*,#view\.funde>\*,\.odo u\{animation:none!important\}\}/);
});
