'use strict';
/* v115 (Juan: "se perdió la animación de los ejercicios"): desde la v113 la ficha animada quedaba quieta y el visor abría en pausa con
   "Menos animaciones" o con "Reducir movimiento" del iPhone. Ahora el muñeco se mueve siempre: mostrar cómo se hace es el contenido.
   (El visor se prueba en visor.test.js; acá, que el bucle de la ficha no mire esas opciones.) */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');

test('v115: la ficha animada no se frena con Menos animaciones ni Reducir movimiento', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'macaco3d.js'), 'utf8');
  const paso = src.slice(src.indexOf('function animPaso('), src.indexOf('/* si una página nueva trae fichas animadas'));
  assert.ok(paso.length > 100, 'encontré el bucle de la ficha');
  assert.doesNotMatch(paso, /calmMotion|reduced-motion|settings\.calm/);
  assert.match(paso, /animU\(R\.D,now\/1000\)/);
});

test('v115: el visor no abre en pausa por Menos animaciones', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'visor.js'), 'utf8');
  assert.doesNotMatch(src, /VIS\.play=!calmMotion\(\)/);
});
