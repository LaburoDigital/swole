'use strict';
/* v116 (Juan: "probá toda la app en busca de bugs de botones, tamaños y píxeles"): repaso de cada pantalla a 390 y 320 px.
   Acá quedan las causas de raíz, para que no vuelvan; lo visual se miró en capturas. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
const css = leer('app.css');

test('v116: Guardar rutina y Guardar cambios no pierden el color de botón principal', () => {
  /* desde la v117 el fondo es de la barra (.stick) y el botón va adentro: la clase nunca va en el botón mismo */
  for (const f of ['js/entreno.js', 'js/pantallas.js', 'js/progreso.js', 'js/extras.js']) assert.doesNotMatch(leer(f), /class="btn[^"]*\bstick\b/, f);
});

test('v116: la barra de descanso no se pasa del ancho y sus botones contrastan', () => {
  assert.match(css, /\.dock\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(css, /\.restb \.row \.btn:not\(\.pri\):not\(\.bad\)\{[^}]*color:var\(--bg\)/);
});

test('v116: el relleno cero es solo de la fila de comida, no de los menús', () => {
  assert.doesNotMatch(css, /(^|\})\.fd-row\{padding:0/m);
  assert.match(css, /button\.fd-row\{min-height:44px/);
});

test('v116: el cuerpo de espaldas mide lo mismo que el de frente y no tapa su nombre', () => {
  const src = leer('js/entreno.js');
  assert.match(src, /const figEsc=view=>view==='back'\?' scale\(1 \.8886\)':''/);
  assert.match(leer('js/progreso.js'), /figEsc\(view\)/);
});

test('v116: el primer ejercicio de la rutina no ofrece subir', () => {
  assert.match(leer('js/pantallas.js'), /data-a="rUp"[^>]*aria-label="Subir"'\+\(i\?'':' disabled'\)/);
});

test('v116: en una publicación propia, borrar y denunciar un comentario no quedan uno encima del otro', () => {
  assert.match(css, /\.cm-x\+\.cm-x\{right:\d+px\}/);
});

test('v116: en tema claro se lee el título de la carta y el botón de la foto', () => {
  assert.match(css, /\.carta-sheet h3\{color:#fff\}/);
  assert.match(css, /\.btn\.ph-btn\{color:var\(--text\)\}/);
});
