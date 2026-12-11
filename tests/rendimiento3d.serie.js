'use strict';
/* SW-13: el rendimiento del 3D por cuadro. Va en su propio archivo y npm test lo corre solo, después de los *.test.js: en paralelo con
   la suite entera, la carga de la máquina hacía fallar un ejercicio distinto en cada corrida (dbpress 8,25 ms, glutekick 8,66 ms).
   Por ejercicio: 5 repeticiones de 10 cuadros. La MEDIANA de las 5 (ms por cuadro) tiene que dar menos de 8, y el peor cuadro suelto
   menos de 16 (un cuadro a 60 fps). Solo, en la compu de Juan, la mediana da ~2–5 ms. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { appConPerfil } = require('./cargar.js');
const app = appConPerfil(), g = app.g, MKD = g('MKD'), M3 = g('M3');
const REPS = 5, CUADROS = 10, TOPE_MEDIANA = 8, TOPE_PEOR = 16;
const mediana = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const ms = t0 => Number(process.hrtime.bigint() - t0) / 1e6;

test('3D: rinde (mediana de 5 repeticiones < 8 ms por cuadro; el peor cuadro < 16 ms)', () => {
  const lentos = [], peores = [];
  for (const id of M3.ON) {
    const D = M3.de(MKD[id]); M3.svgCuadro(D, .3, {}); /* el primero arma las cachés */
    const reps = []; let peor = 0;
    for (let k = 0; k < REPS; k++) {
      let tot = 0;
      for (let i = 0; i < CUADROS; i++) { const t0 = process.hrtime.bigint(); M3.svgCuadro(D, (k * CUADROS + i) / (REPS * CUADROS), { musc: { p: [], s: [] } }); const t = ms(t0); tot += t; peor = Math.max(peor, t); }
      reps.push(tot / CUADROS);
    }
    const med = mediana(reps);
    if (med >= TOPE_MEDIANA) lentos.push(id + ': mediana ' + med.toFixed(2) + ' ms por cuadro');
    if (peor >= TOPE_PEOR) peores.push(id + ': el peor cuadro ' + peor.toFixed(2) + ' ms');
  }
  assert.deepEqual(lentos, [], 'por encima de ' + TOPE_MEDIANA + ' ms de mediana');
  assert.deepEqual(peores, [], 'un cuadro por encima de ' + TOPE_PEOR + ' ms');
});
