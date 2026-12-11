'use strict';
/* SW-13 etapa 1.5: técnica por ejercicio en 3D.
   - El test genérico: cada ejercicio en 3D (M3.ON) que tiene ficha (tests/fichas3d.js) cumple sus valores medibles en cada fase (±10° o lo
     que diga la ficha). Las excepciones van con su motivo y las aprueba el jefe.
   - El motor: la columna en tramos, la pelvis, las escápulas, la muñeca ("palma" y "mano") y la barra colgada, con sus límites;
     M3.medir y M3.exportPose en 3D. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { appConPerfil } = require('./cargar.js');
const FICHAS = require('./fichas3d.js'), { revisar } = require('./fichas3d-revisar.js');
const { g } = appConPerfil(), M3 = g('M3'), MKD = g('MKD'), ESQ = g('ESQ');
const D3 = id => M3.de(MKD[id]);

/* lo que la ficha pide y el dibujo no puede dar, con su motivo; las aprueba el jefe */
const EXCEPCIONES = {
  dragon: { 'B cadera': 'dragon pistol (lote5 #87): abajo la cadera queda a ~12 del piso, así que la pierna libre tiene que salir casi horizontal para no tocarlo; con el tronco 30 adelante eso es ~112 de flexión respecto de la pelvis, no 30–60 (la ficha dice que sus valores son de consenso). Aprobada por el jefe (lote 5)' },
  hspu: { 'B hombro': 'con la espalda a la pared y las manos a ~8 de ella, la cabeza adelante de las manos (el triángulo) y los antebrazos casi verticales dejan el brazo detrás del tronco (~−60, como abajo en unas paralelas); los 120–140 de flexión pedirían la cabeza detrás de las manos, dentro de la pared. Aprobada por el jefe (lote 5)' },
  freehspu: { 'B hombro': 'igual que la flexión de vertical en pared (lote5 #93–94): '+'con la espalda a la pared y las manos a ~8 de ella, la cabeza adelante de las manos (el triángulo) y los antebrazos casi verticales dejan el brazo detrás del tronco (~−60, como abajo en unas paralelas); los 120–140 de flexión pedirían la cabeza detrás de las manos, dentro de la pared. Aprobada por el jefe (lote 5)' },
  pikepush: { 'B hombro': 'flexión en pica (lote6 #106): abajo, con la cabeza adelante de las manos (el triángulo), los antebrazos casi verticales y los codos hacia atrás, el brazo queda a ~80 del tronco; los 120–140 pedirían los codos adelante, hacia la cabeza (lo mismo que en la flexión de vertical, lote 5 #93). Aprobada por el jefe (lote 6)' }
};

test('técnica 3D: cada ejercicio en 3D cumple los valores de su ficha (salvo las excepciones aprobadas, con motivo)', () => {
  const mal = [];
  for (const id of M3.ON) {
    assert.ok(FICHAS[id], id + ' está en 3D y no tiene ficha en tests/fichas3d.js');
    const ex = EXCEPCIONES[id] || {};
    for (const m of revisar(M3, D3(id), FICHAS[id])) {
      const k = Object.keys(ex).find(e => { const [f, med] = e.split(' '); return m.startsWith(f + ' ') && new RegExp('\\) ' + med + '( [LR])?:').test(m); });
      if (!k) mal.push(id + ': ' + m);
    }
  }
  assert.deepEqual(mal, []);
  for (const [id, e] of Object.entries(EXCEPCIONES)) for (const [k, motivo] of Object.entries(e)) assert.ok(motivo.length > 40, id + ' ' + k + ': la excepción necesita motivo');
});

test('técnica 3D: el revisor detecta una pose fuera de su ficha', () => {
  const D = JSON.parse(JSON.stringify(D3('fullpl')));
  D.A.columna = { lumbar: 0, dorsal: -10 }; D.B.columna = { lumbar: 0, dorsal: -10 };   /* la espalda hundida: lo que la planche no debe mostrar */
  assert.ok(revisar(M3, D, FICHAS.fullpl).some(m => / dorsal: -10/.test(m)), 'la dorsal hundida tiene que saltar');
  const S = JSON.parse(JSON.stringify(D3('squat'))); S.B.L.barra = S.B.R.barra = S.A.L.barra = S.A.R.barra = 22;
  S.fases.forEach(f => { f.L.barra = f.R.barra = 22; });
  assert.ok(revisar(M3, S, FICHAS.squat).some(m => / agarre: /.test(m)), 'el agarre ancho tiene que saltar');
});

test('motor 3D: la columna en 2 tramos (lumbar 12, dorsal 18) mantiene la cuerda del tronco y los largos', () => {
  const base = { P: [0, 40, 0], up: [0, 1, 0], fwd: [0, 0, 1], L: {}, R: {} };
  for (const [l, d] of [[0, 0], [20, 15], [-15, -10], [0, 30]]) {
    const J = M3.joints(Object.assign({}, base, { columna: { lumbar: l, dorsal: d } }));
    const lr = Math.hypot(...J.M.map((v, i) => v - J.P[i])), dr = Math.hypot(...J.N.map((v, i) => v - J.M[i]));
    assert.ok(Math.abs(lr - M3.LUM) < 1e-6 && Math.abs(dr - M3.DOR) < 1e-6, 'largos');
    assert.ok(Math.abs(J.N[0]) < 1e-6 && Math.abs(J.N[2]) < 1e-6, 'la cuerda sigue en up (el tronco no se inclina por redondear)');
    /* redondear (flexión) deja el medio de la espalda detrás de la cuerda; arquear, delante */
    if (d > 0) assert.ok(J.M[2] < -.1, 'redondeada: el medio va hacia atrás'); if (d < 0) assert.ok(J.M[2] > .1, 'arqueada: el medio va hacia adelante');
  }
  const m = M3.medir({ A: Object.assign({}, base, { columna: { lumbar: 5, dorsal: 12 }, pelvis: -10, cuello: 8 }), B: Object.assign({}, base, { columna: { lumbar: 5, dorsal: 12 }, pelvis: -10, cuello: 8 }) }, 0);
  assert.equal(m.lumbar, 5); assert.equal(m.dorsal, 12); assert.equal(m.pelvis, -10); assert.ok(Math.abs(m.cuello - 8) < 1e-6);
});

test('motor 3D: las escápulas mueven el hombro (protracción adelante, elevación arriba, rotación sube el acromion)', () => {
  const base = { P: [0, 40, 0], up: [0, 1, 0], fwd: [0, 0, 1], L: {}, R: {} }, S = k => M3.joints(Object.assign({}, base, { escapulas: k })).SL;
  const n = S({}), pro = S({ pro: 20 }), ret = S({ pro: -20 }), ele = S({ elev: 20 }), dep = S({ elev: -10 }), rot = S({ rot: 40 });
  assert.ok(pro[2] > n[2] + 2 && ret[2] < n[2] - 2, 'protracción y retracción');
  assert.ok(ele[1] > n[1] + 2 && dep[1] < n[1] - 1, 'elevación y depresión');
  assert.ok(rot[1] > n[1] + 1, 'la rotación hacia arriba sube el hombro');
  const J = M3.joints(Object.assign({}, base, { escapulas: { pro: 15 } }));
  assert.ok(Math.abs(Math.hypot(...J.SL.map((v, i) => v - J.CL[i])) - 9) < 1e-6, 'la clavícula mide lo mismo');
});

test('motor 3D: los límites nuevos (columna, pelvis, escápulas, giro) los marca el validador', () => {
  const D = JSON.parse(JSON.stringify(D3('squat')));
  D.B.columna = { lumbar: 60, dorsal: 0 }; D.B.pelvis = 40; D.B.escapulas = { pro: 40, elev: 50 }; D.B.giro = 60;
  const mal = M3.check3(D).mal.join(' | ');
  for (const k of ['columna lumbar', 'pelvis', 'protracción', 'elevación', 'giro']) assert.match(mal, new RegExp(k), k);
});

test('motor 3D: la mano con dirección propia (manos planas en el piso) y la barra en la palma o colgada', () => {
  /* planche: la mano plana, apoyada, con la muñeca en extensión y el brazo estirado */
  const P = D3('fullpl'), J = M3.jointsAt(P, 0), m = M3.medir(P, 0);
  for (const sd of ['L', 'R']) { assert.ok(Math.abs(J['G' + sd][1] - .8) < .05, 'la mano en el piso'); assert.ok(m[sd].muneca > 35, 'la muñeca en extensión'); assert.ok(m[sd].codo < 5, 'el codo trabado'); }
  /* peso muerto: la barra cuelga de los brazos estirados y abajo apoya los discos en el piso */
  const DL = D3('deadlift');
  for (let i = 0; i <= 20; i++) assert.ok(M3.medir(DL, i / 20).L.codo < 10, 'los brazos estirados en todo el recorrido');
  const r = Math.max(...DL.barra.discos.map(d => d[1]));
  assert.ok(Math.abs(M3.jointsAt(DL, 0).bar.c[1] - r) < .3, 'abajo, los discos en el piso');
  /* banca: la barra en el talón de la mano; la mano igual se dibuja entera */
  const B = M3.jointsAt(D3('bench'), 1);
  assert.ok(Math.abs(Math.hypot(...B.GL.map((v, i) => v - B.WL[i])) - 1.5) < 1e-6 && B.GdL, 'palma 1,5 y mano dibujada');
});

test('exportPose 3D: 19 huesos (con las clavículas), cuaterniones unitarios, la local compuesta con la del padre da la del mundo', () => {
  const nombres = [...M3.HUESOS3.map(h => h[0])];
  assert.equal(nombres.length, 19); assert.ok(nombres.includes('shoulder.L') && nombres.includes('shoulder.R'));
  const qMul = ESQ.qMul;
  for (const id of M3.ON) for (const u of [0, .5, 1]) {
    const p = M3.exportPose(id, u);
    assert.equal(p.vista, '3d'); assert.deepEqual([...Object.keys(p.huesos)].sort(), nombres.slice().sort());
    for (const [n, h] of Object.entries(p.huesos)) {
      for (const q of [h.q, h.qLocal]) assert.ok(Math.abs(Math.hypot(...q) - 1) < 1e-3, id + ' ' + n + ': no unitario');
      const padre = M3.HUESOS3.find(x => x[0] === n)[1];
      if (padre) { const c = qMul(p.huesos[padre].q, h.qLocal), s = Math.sign(c[3] * h.q[3]) || 1; assert.ok(c.every((v, i) => Math.abs(v * s - h.q[i]) < 2e-3), id + ' ' + n + ': local × padre ≠ mundo'); }
      if (h.lim) assert.ok(h.ang >= h.lim[0] - .5 && h.ang <= h.lim[1] + .5, id + ' ' + n + ' ' + h.ang + ' fuera de ' + h.lim);
    }
    assert.equal(p.raiz.pos.length, 3); assert.ok(p.raiz.pos[1] > 0, 'la cadera sobre el piso');
  }
});
