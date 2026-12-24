'use strict';
/* v123: un color por dato, pocas tarjetas llenas y la barra de abajo al borde de la pantalla. */
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { RAIZ } = require('./cargar.js');
const lee = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const CSS = lee('app.css').replace(/\/\*[\s\S]*?\*\//g, '');
const vars = t => Object.fromEntries([...t.matchAll(/(--[\w-]+):([^;}]+)/g)].map(x => [x[1], x[2].trim()]));
const bloque = re => { const m = re.exec(CSS); assert.ok(m, 'falta ' + re); return vars(m[1]); };
const claro = Object.assign(bloque(/(?:^|\n):root\{(--lleno:[^}]*)\}/), bloque(/^\s*:root\{([^}]*)\}/)), oscuro = Object.assign({}, claro, bloque(/:root\[data-theme="dark"\]\{([^}]*--bg[^}]*)\}/));
const ver = (t, v) => { let x = v[0] === '#' ? v : t[v]; for (let i = 0; i < 6 && /^var\(/.test(x); i++) x = t[x.slice(4, -1)]; assert.match(x, /^#[0-9a-f]{3,6}$/i, v); return x.length === 4 ? '#' + [...x.slice(1)].map(c => c + c).join('') : x; };
const lum = h => { const f = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
const con = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

test('v123: cada dato tiene su color y se lee en claro y en oscuro', () => {
  for (const [n, t] of [['claro', claro], ['oscuro', oscuro]]) {
    for (const v of ['--ok', '--ama-t', '--nar-t']) assert.ok(con(ver(t, v), ver(t, '--surf')) >= 4.5, n + ': ' + v + ' como texto da ' + con(ver(t, v), ver(t, '--surf')).toFixed(2));
    for (const v of ['--agu', '--sue', '--ros', '--ok-r']) assert.ok(con(ver(t, v), ver(t, '--dato-i')) >= 4.5, n + ': la tinta sobre ' + v);
    assert.ok(con(ver(t, '--mus'), ver(t, '--surf')) >= 3, n + ': los músculos se distinguen');
  }
});

test('v123: en las tarjetas llenas se lee todo, y son solo tres', () => {
  for (const [n, t] of [['claro', claro], ['oscuro', oscuro]])
    for (const c of ['lleno', 'lleno-d', 'lleno-v']) {
      const v = Object.assign({}, t, bloque(new RegExp('\\n\\.' + c + '\\{([^}]*)\\}')));
      for (const k of ['--text', '--mut', '--ok']) assert.ok(con(ver(v, k), ver(v, '--surf')) >= 4.5, n + ' .' + c + ' ' + k + ' da ' + con(ver(v, k), ver(v, '--surf')).toFixed(2));
    }
  const js = lee('js/pantallas.js') + lee('js/progreso.js') + lee('js/extras.js') + lee('js/datos.js');
  assert.equal((js.match(/class="[^"]*\blleno(-[dv])?\b/g) || []).length, 4, 'hoy, próximo rango, temporada y lo que mejoraste');
});

test('v123: la barra de abajo llega al borde y debajo de los botones queda solo el área del sistema', () => {
  assert.match(CSS, /:root\{--nb:max\(7px,env\(safe-area-inset-bottom,0px\)\)\}/, 'Android y navegador');
  assert.match(CSS, /@supports \(-webkit-touch-callout:none\)\{:root\{--nb:max\(7px,calc\(env\(safe-area-inset-bottom,0px\) - 13px\)\)\}\}/, 'iPhone: hasta arriba de la rayita');
  assert.match(CSS, /\.nav\{padding:7px [^}]*var\(--nb\)/);
  for (const m of CSS.matchAll(/(?:^|[}\s])\.nav\{([^}]*)\}/g)) assert.doesNotMatch(m[1], /margin:0 12px|margin-bottom:[1-9]/, 'sin hueco debajo de la barra');
  const ext = lee('js/extras.js');
  assert.match(ext, /const colorBorde=/, 'la franja del iPhone toma el color de lo que está apoyado en el borde');
  assert.match(CSS, /html\.ios-corto #app\{background:var\(--bg\)\}/, 'y no se ve a través de la app');
});

test('v123: con "Reducir movimiento" el logo y la tilde de compartir quedan dibujados', () => {
  assert.match(CSS, /prefers-reduced-motion:reduce\)\{\.lbar,\.sh-c,\.sh-k\{stroke-dashoffset:0!important\}\.lpl\{transform:none!important\}\}/);
});
