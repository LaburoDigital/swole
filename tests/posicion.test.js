'use strict';
/* SW-12 (encargo, parte A): que el dibujo muestre la posición y su apoyo, y la barra en la espalda donde va.
   - Acostado u horizontal: hay algo debajo que lo sostiene (banco, piso, barra de la que cuelga…).
   - La barra en la espalda (sentadilla, Smith) apoya en el trapecio, debajo de la nuca y detrás del torso; la del frente (sentadilla
     frontal), en los deltoides, debajo del mentón. El disco no tapa la cara (Juan: "no me gusta que esté tan arriba la barra"). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { appConPerfil } = require('./cargar.js');
const { g } = appConPerfil(), MK = g('MK'), MKD = g('MKD');

const APOYOS = ['floor', 'piso', 'tbench', 'block', 'poli', 'pullbar', 'ring', 'post', 'wall', 'plat', 'lever'];
test('posición: con el cuerpo horizontal (acostado, en plancha, colgado) hay algo dibujado que lo sostiene', () => {
  for (const [id, D] of Object.entries(MKD)) {
    let horizontal = false;
    for (let i = 0; i <= 4; i++) { const P = MK.frame(D, i / 4).P, a = Math.abs(Math.atan2(P.N[1] - P.P[1], P.N[0] - P.P[0]) * 180 / Math.PI); if (Math.min(a, 180 - a) < 30) horizontal = true; }
    if (horizontal) assert.ok((D.eq || []).some(e => APOYOS.includes(e.t)), id + ': horizontal y sin nada que lo sostenga');
  }
});

test('posición: las aperturas se ven acostadas en el banco (3/4 desde el costado, con el banco y el piso en perspectiva)', () => {
  const D = MKD.dbfly;
  assert.ok(D.v === 'front' && D.yaw && !D.back, 'en 3/4');
  assert.ok(D.eq.some(e => e.t === 'poli'), 'el banco en perspectiva');
  assert.ok(D.eq.some(e => e.t === 'piso'), 'el piso en perspectiva');
  /* el torso queda acostado: la cadera y el cuello a la misma altura más o menos (no parado) */
  for (const u of [0, .5, 1]) { const P = MK.frame(D, u).P; assert.ok(Math.abs(P.N[1] - P.P[1]) < Math.abs(P.N[0] - P.P[0]), 'acostado en u=' + u); }
});

test('barra en la espalda: debajo de la nuca y detrás del torso; adelante, debajo del mentón; el disco no tapa la cara', () => {
  const casos = { squat: -1, smithsquat: -1, frontsquat: 1 };   /* -1: atrás del torso; 1: adelante */
  for (const [id, lado] of Object.entries(casos)) {
    const D = MKD[id], j = D.eq.findIndex(e => e.t === 'bar'), r = D.eq[j].r || 6.5;
    for (let i = 0; i <= 10; i++) {
      const R = MK.frame(D, i / 10), c = R.eq[j].at, P = R.P, b = [P.N[0] - P.P[0], P.N[1] - P.P[1]], L = Math.hypot(...b), u = [b[0] / L, b[1] / L];
      const adelante = [-R.d * u[1], R.d * u[0]], v = [c[0] - P.N[0], c[1] - P.N[1]];
      const arriba = v[0] * u[0] + v[1] * u[1], frente = v[0] * adelante[0] + v[1] * adelante[1];
      assert.ok(arriba <= -3, id + ': la barra no queda debajo de la base del cuello (' + arriba.toFixed(1) + ') en u=' + i / 10);
      assert.ok(frente * lado >= 3, id + ': la barra no queda ' + (lado < 0 ? 'detrás' : 'adelante') + ' del torso en u=' + i / 10);
      assert.ok(Math.hypot(c[0] - P.H[0], c[1] - P.H[1]) >= r + 7.5, id + ': el disco tapa la cabeza en u=' + i / 10);
    }
  }
});
