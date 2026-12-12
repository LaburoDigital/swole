'use strict';
/* SW-13 etapa 1: el macaco en 3D (js/macaco3d.js y js/macaco3d-ej.js). Prototipo: sentadilla, banca, dominadas, peso muerto y fondos,
   detrás de una bandera por ejercicio (M3.ON). Pruebas del encargo: largos, límites y apoyos en 3D, que se vea un principal desde la
   cámara elegida, que nada se salga del dibujo y la cámara registrada. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { appConPerfil } = require('./cargar.js');
const { visiblesPrincipales } = require('./raster.js');
const app = appConPerfil(), g = app.g, MK = g('MK'), MKD = g('MKD'), M3 = g('M3'), EX = g('EX');
const D3 = id => M3.de(MKD[id]);

/* la cámara de cada uno: en diagonal y algo elevada (Juan: "ni de frente ni de costado: en diagonal, al medio"). Dominadas y peso muerto
   van en la diagonal de atrás: ahí se leen los dorsales, y la cadera con los glúteos y los isquios */
const CAMARA = { squat: [35, 15], bench: [130, 30], pullup: [150, 15], deadlift: [125, 20], dips: [35, 15], fullpl: [65, 12],
  /* lote 1. Flexiones a la altura del piso: desde arriba el pecho mira al piso y lo tapa el brazo (Juan: elevada "si hace falta") */
  incbench: [130, 25], declbench: [125, 25], dbpress: [130, 30], incdbpress: [130, 25], dbfly: [30, 18], cablefly: [35, 12], pushup: [50, 0], declpushup: [55, 20],
  chestpress: [40, 15], pecdeck: [40, 20], latpull: [40, 12], row: [125, 15], dbrow: [-125, 20], cablerow: [55, 15], facepull: [-140, 12], shrug: [150, 15],
  /* lote 2 */
  chinup: [35, 10], assistpull: [150, 12], machrow: [60, 15], pullover: [-60, 12], ohp: [35, 10], dbohp: [35, 10], lateral: [30, 10], machpress: [35, 10], frontraise: [55, 10], reardelt: [150, 18], uprightrow: [35, 10], curl: [50, 10], dbcurl: [50, 10], hammer: [50, 10], pushdown: [130, 10], skull: [30, 18], wrist: [55, 15], preacher: [60, 15], cablecurl: [50, 10], ohtri: [60, 15],
  /* lote 3 */
  kickback: [65, 25], frontsquat: [35, 15], legpress: [85, 12], legext: [60, 12], legcurl: [65, 15], rdl: [125, 15], hipthrust: [120, 10], seatlegcurl: [60, 5], hipabd: [120, 30], hipadd: [25, 30], glutekick: [-60, 12], lunge: [65, 10], bulgarian: [65, 12], hacksquat: [60, 15], goblet: [35, 15], stepup: [60, 12], smithsquat: [35, 15], calf: [150, 10], seatedcalf: [120, 12],
  /* lote 4 */
  presscalf: [60, 5], crunch: [65, 15], legraise: [60, 10], plank: [55, 5], cablecrunch: [65, 12], abwheel: [60, 5], mtclimb: [55, 12], deadbug: [120, 30], russian: [30, 25], hyper: [60, 12], kneepush: [50, 0], diamond: [30, 18], archerpush: [35, 10], pppush: [60, 20], oapush: [30, 12], planchepush: [65, 12], austrow: [60, 15],
  lpullup: [60, 10], archerpull: [-150, 40], muscleup: [60, 10], oapull: [35, 10], benchdip: [120, 10], ringdip: [35, 12], airsquat: [35, 15], shrimp: [-60, 12], pistol: [60, 12], dragon: [140, 15],
  tucklsit: [60, 30], lsit: [30, 12], vsit: [25, 35], wallhs: [60, 10], freehs: [60, 10], hspu: [60, 10], freehspu: [60, 10], tuckfl: [115, 5], advfl: [115, 5], straddlefl: [125, 20],
  /* lote 6 */
  fullfl: [115, 5], onelegfl: [115, 5], tuckbl: [120, 25], advbl: [120, 25], straddlebl: [125, 25], fullbl: [120, 25], tuckpl: [65, 12], advpl: [65, 12], straddlepl: [60, 15], pllean: [65, 12],
  onelegl: [30, 12], pikepush: [60, 12], crow: [60, 15], russiandip: [60, 12], impdip: [120, 12], boxpistol: [60, 12], skincat: [60, 10], vflag: [135, 10], tuckflag: [150, 8], straddleflag: [150, 8], flag: [150, 8], negpull: [35, 10], hollow: [60, 15], clappush: [30, 10], sissy: [60, 10], boxjump: [60, 10], jumpsquat: [60, 10], kbswing: [60, 10], nordic: [60, 10], copenhagen: [115, 25], pallof: [35, 12], medslam: [60, 10], farmer: [60, 10], neckiso: [120, 10], spansq: [60, 10], tibraise: [65, 8], slcalf: [125, 10], slbal: [120, 8], kneewall: [115, 8], slbridge: [120, 10], sidepl: [60, 15], birddog: [120, 15], curlup: [60, 25], biering: [60, 25], deadhang: [35, 10], extrot: [35, 25], wallslide: [30, 10], cmj: [60, 8], broadjump: [60, 8], pogo: [120, 8], skater: [30, 10], burpee: [60, 10], jumprope: [125, 8], bearcrawl: [60, 12], highknees: [60, 8], sprint: [60, 8] };

test('bandera: van en 3D los que tienen cámara (desde el lote 8, los 154); los demás y con d3: false, el dibujo de siempre', () => {
  assert.deepEqual([...M3.ON].sort(), Object.keys(CAMARA).sort());
  for (const e of EX.filter(x => MKD[x.id])) {
    const s = MK.svg(MKD[e.id], { u: .5, noGrip: 1 });
    if (M3.ON.includes(e.id)) { assert.match(s, /class="tq mk mk-fr mk3/, e.id + ' tendría que ir en 3D'); assert.equal(MK.vistaDe(MKD[e.id]), '3d'); }
    else assert.doesNotMatch(s, /mk3/, e.id + ' no tiene que cambiar');
  }
  /* con la bandera apagada (d3: false) vuelve el dibujo de siempre */
  for (const id of M3.ON) assert.doesNotMatch(MK.svg(MKD[id], { u: .5, noGrip: 1, d3: false }), /mk3/);
});

test('cámara registrada de los 5 (yaw, pitch): en diagonal (ni de frente ni de costado) y algo elevada', () => {
  for (const [id, [yaw, pitch]] of Object.entries(CAMARA)) {
    const c = D3(id).cam;
    assert.deepEqual([c.yaw, c.pitch], [yaw, pitch], id);
    const y = Math.abs(((c.yaw % 180) + 180) % 180);
    /* casi de costado, aprobado por el jefe: la prensa (la rampa a 45° se lee en diagonal) y los soportes en paralelas del lote 5 (L-sit
       encogido, L-sit y V-sit: de 3/4 elevada se leían sentados en un banquito; de costado se ven las paralelas, los brazos rectos y la L) */
    if (!['legpress'].includes(id)) assert.ok(y >= 25 && y <= 155 && Math.abs(y - 90) >= 25, id + ': ni de frente ni de costado (yaw ' + c.yaw + ')');
    assert.ok(c.pitch >= 0 && c.pitch <= 40, id + ': a lo sumo algo elevada (pitch ' + c.pitch + ')');
  }
});

test('3D: los huesos mantienen su largo, los límites articulares y los apoyos en todos los cuadros', () => {
  for (const id of M3.ON) {
    const r = M3.check3(D3(id), 60);
    assert.deepEqual([...r.largo], [], id + ': largos');
    assert.deepEqual([...r.mal], [], id + ': límites');
    assert.deepEqual([...r.apoyo], [], id + ': apoyos');
  }
});

test('3D: el validador detecta lo que tiene que detectar (rodilla de más, mano que no llega, pie en el aire)', () => {
  const D = JSON.parse(JSON.stringify(D3('squat')));
  D.B.L.A = [9, 8, 0];                                   /* el pie levantado */
  D.B.R.G = [-60, 70, 0]; delete D.B.R.barra;            /* la mano lejos de la barra */
  const r = M3.check3(D);
  assert.ok(r.apoyo.some(m => /pie L no está en el piso/.test(m)), 'pie en el aire');
  assert.ok(r.apoyo.some(m => /mano R no llega/.test(m)), 'mano que no llega');
  const D2 = JSON.parse(JSON.stringify(D3('squat'))); D2.B.P = [0, 8, -4];   /* la cadera casi en el piso: rodilla y cadera de más */
  assert.ok(M3.check3(D2).mal.length > 0, 'límites');
});

test('3D: las manos en la barra o en las paralelas y los pies en el piso', () => {
  for (const id of M3.ON) {
    const D = D3(id);
    for (let i = 0; i <= 20; i++) {
      const J = M3.jointsAt(D, i / 20);
      for (const sd of ['L', 'R']) {
        if (D.barra) { const c = J.bar.c, ax = J.bar.ax, G = J['G' + sd], v = [G[0] - c[0], G[1] - c[1], G[2] - c[2]], t = v[0] * ax[0] + v[1] * ax[1] + v[2] * ax[2];
          assert.ok(Math.hypot(v[0] - ax[0] * t, v[1] - ax[1] * t, v[2] - ax[2] * t) < .1, id + ': la mano ' + sd + ' fuera de la barra'); }
        if (id === 'pullup') assert.ok(Math.abs(J['G' + sd][1] - 100) < .1, 'dominadas: la mano en la barra fija');
        if (id === 'dips') assert.ok(Math.abs(J['G' + sd][1] - 58) < .1 && Math.abs(Math.abs(J['G' + sd][0]) - 10) < .1, 'fondos: la mano en la paralela');
        if ((D.apoyo || []).includes('pies')) assert.ok(Math.abs(J['L' + sd][1]) < .6, id + ': el pie ' + sd + ' en el piso');
      }
      if (id === 'bench') for (const j of ['P', 'N']) assert.ok(Math.abs(J[j][1] - (D.banco + 5.5)) < .2, 'banca: la espalda sobre el banco');
    }
  }
});

test('flexiones: la punta de los pies apoya en el piso o sobre el cajón, en todos los cuadros (diseño A1: el cajón suelto)', () => {
  for (const id of ['pushup', 'declpushup', 'plank', 'diamond', 'archerpush', 'pppush', 'oapush']) {
    const D = D3(id), caj = (D.eq || []).find(e => e.t === 'losa');
    for (let i = 0; i <= 40; i++) {
      const J = M3.jointsAt(D, i / 40);
      for (const sd of ['L', 'R']) {
        const T = J['T' + sd], alto = caj ? caj.c[1] + caj.med[1] : 0;
        assert.ok(Math.abs(T[1] - alto) < .8, id + ': la punta ' + sd + ' a ' + T[1].toFixed(1) + ' de alto (la superficie está a ' + alto + ')');
        if (caj) assert.ok(Math.abs(T[2] - caj.c[2]) < caj.med[2] && Math.abs(T[0] - caj.c[0]) < caj.med[0], id + ': la punta ' + sd + ' fuera del cajón');
      }
    }
  }
});

test('sentadilla: la barra va detrás de la nuca, sobre el trapecio, y las manos la agarran detrás del cuello (lo que Juan veía raro)', () => {
  const D = D3('squat');
  for (const u of [0, .5, 1]) {
    const J = M3.jointsAt(D, u), dt = (p, q, n) => (p[0] - q[0]) * n[0] + (p[1] - q[1]) * n[1] + (p[2] - q[2]) * n[2];
    assert.ok(dt(J.bar.c, J.N, J.fwdC) < -4, 'la barra detrás del cuello');
    assert.ok(Math.abs(dt(J.bar.c, J.N, J.up)) < 4, 'a la altura del trapecio');
    for (const sd of ['L', 'R']) assert.ok(dt(J['G' + sd], J.N, J.fwdC) < -3, 'la mano ' + sd + ' detrás del cuello');
  }
  /* en el dibujo (cámara recomendada, de frente en diagonal): el tramo del medio de la barra se pinta antes que la cabeza y el torso */
  const s = MK.svg(MKD.squat, { u: 0, noGrip: 1 }), els = s.match(/<(line|circle|path|polygon)\b[^>]*>/g);
  const iH = els.findIndex(t => /class="tq-h"/.test(t)), iT = els.findIndex(t => /class="mk-tr"/.test(t));
  const H = els[iH].match(/cx="([-\d.]+)"/)[1];
  const barras = els.map((t, i) => [t, i]).filter(([t]) => /tq-bar3/.test(t)).map(([t, i]) => { const n = k => +t.match(new RegExp(' ' + k + '="([-\\d.]+)"'))[1]; return { i, x: (n('x1') + n('x2')) / 2 }; });
  const medio = barras.sort((a, b) => Math.abs(a.x - H) - Math.abs(b.x - H))[0];
  assert.ok(medio.i < iH && medio.i < iT, 'el medio de la barra queda tapado por el cuello y la cabeza');
});

/* las excepciones aprobadas por el jefe (las mismas que NO_SE_VE en tests/musculos.test.js) */
const NO_SE_VE_3D = ['declpushup'];   /* v112: cada músculo solo de frente a la cámara: en la flexión declinada el pecho mira al piso (v111 lo había sacado) */   /* L-sit, tuck y V-sit: desde SW-13 diseño M1, de 3/4 adelante se ve el abdomen */
test('3D: se ve al menos un músculo principal desde la cámara recomendada', () => {
  for (const id of M3.ON.filter(x => !NO_SE_VE_3D.includes(x))) {
    const e = EX.find(x => x.id === id), v = visiblesPrincipales(MK, MKD[id]), mx = Math.max(0, ...e.p.map(m => v[m] || 0));
    assert.ok(mx >= 20, id + ': ' + JSON.stringify(v));
  }
});

test('3D: nada se sale del dibujo, ni con la cámara recomendada ni girando (yaw de 0 a 330, pitch de 0 a 60)', () => {
  const nums = s => [...s.replace(/<g class="mk-grip"[\s\S]*?<\/g>/, '').matchAll(/ (?:x1|y1|x2|y2|cx|cy)="([-\d.]+)"|points="([^"]+)"| d="([^"]+)"/g)]
    .flatMap(m => (m[1] ? [m[1]] : (m[2] || m[3]).match(/-?\d+(?:\.\d+)?/g)).map(Number));
  for (const id of M3.ON) {
    const cams = [null]; for (let y = 0; y < 360; y += 30) for (const p of [0, 30, 60]) cams.push({ yaw: y, pitch: p });
    for (const cam of cams) for (const u of [0, .5, 1]) {
      const v = nums(MK.svg(MKD[id], { u, noGrip: 1, cam: cam || undefined }));
      assert.ok(Math.min(...v) >= 0 && Math.max(...v) <= 120, id + ' ' + JSON.stringify(cam) + ' u=' + u + ': ' + Math.min(...v) + '…' + Math.max(...v));
    }
  }
});

/* el rendimiento por cuadro va aparte, en tests/rendimiento3d.serie.js, que npm test corre solo después de estos (en paralelo con los
   otros archivos, la carga de la máquina lo hacía fallar con un ejercicio distinto cada vez) */
test('3D: la ficha anima los cuadros', () => {
  for (const id of M3.ON) assert.match(MK.svg(MKD[id], {}), /<animate attributeName="(x1|cx|d|points)"/, id + ': la ficha no se mueve');
});

test('visor: girar cambia la cámara (con su propia caché) y "Vista recomendada" la devuelve', () => {
  const VIS = g('VIS'), A = g('ACTIONS'), visFig = g('visFig');
  A.visor('squat');
  const s0 = visFig('squat', .5);
  VIS.cam = { yaw: 150, pitch: 30 }; VIS.camK = ':150,30';
  const s1 = visFig('squat', .5);
  assert.notEqual(s0, s1, 'la vista girada es otra');
  assert.match(s1, /vista de atrás/);
  A.visCam(); assert.equal(VIS.cam, null); assert.equal(VIS.camK, '');
  assert.equal(visFig('squat', .5), s0, 'vuelve a la recomendada');
  const h = g('visorHTML')({ d: { id: 'squat' } });
  assert.match(h, /vis-stage vis-3d/); assert.match(h, /data-a="visCam"/); assert.match(h, /Girá con el dedo/);
  /* uno en plano: con el lote 8 los 154 van en 3D, así que se saca el sprint de la bandera un momento y se vuelve a poner */
  const M3v = g('M3'), i = M3v.ON.indexOf('sprint'); assert.ok(i >= 0);
  M3v.ON.splice(i, 1);
  try { assert.doesNotMatch(g('visorHTML')({ d: { id: 'sprint' } }), /vis-3d/, 'los planos no giran'); } finally { M3v.ON.splice(i, 0, 'sprint'); }
});

/* jefe (lote 2, pushdown a −150): el test de movimiento invisible medía el dibujo plano. En 3D se mide en la cámara recomendada:
   - lo que más se mueve en 3D (la mano, el codo, el pie, la rodilla, la cabeza o la cadera) recorre en pantalla al menos el 40 % de su
     recorrido real (no va hacia quien mira);
   - el tramo que lo lleva (antebrazo y mano, pierna y pie, o el torso) se ve: al menos 30 unidades² sin tapar en el principio, el medio y
     el final (con el cuerpo delante, los 5 cuadros parecen iguales) */
test('3D: movimiento invisible medido en la cámara recomendada (recorrido en pantalla y el tramo que se mueve, sin tapar)', () => {
  const { areasVisibles } = require('./raster.js'), mal = [];
  for (const id of M3.ON) {
    if (EX.find(e => e.id === id).time) continue;
    const D = D3(id), c = M3.camara(D.cam), Js = []; for (let i = 0; i <= 20; i++) Js.push(M3.jointsAt(D, i / 20));
    let best = null;
    for (const k of ['GL', 'GR', 'EL', 'ER', 'AL', 'AR', 'KL', 'KR', 'H', 'N', 'P']) if (Js[0][k]) {
      let d3 = 0, d2 = 0;
      for (let i = 1; i < Js.length; i++) { const p = Js[i - 1][k], q = Js[i][k]; d3 += Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); const P = c.pr(p, [0, 0, 0]), Q = c.pr(q, [0, 0, 0]); d2 += Math.hypot(Q[0] - P[0], Q[1] - P[1]); }
      if (!best || d3 > best.d3) best = { k, d3, d2 };
    }
    if (best.d3 < 3) continue;
    if (best.d2 / best.d3 < .4) mal.push(id + ': ' + best.k + ' recorre en pantalla el ' + Math.round(best.d2 / best.d3 * 100) + ' %');
    const cls = /^[GE]/.test(best.k) ? /mk-(fa|hd)\b/ : /^[AK]/.test(best.k) ? /mk-(sh|ft)\b/ : /mk-(tr)\b/;
    for (const u of [0, .5, 1]) { const ar = areasVisibles(MK.svg(MKD[id], { u, noGrip: 1 }), cls), v = Object.values(ar).reduce((s, x) => s + x, 0); if (v < 30) mal.push(id + ': en u=' + u + ' se ve ' + Math.round(v) + ' del tramo que mueve ' + best.k); }
  }
  assert.deepEqual(mal, []);
});

test('v107 (Juan: "cosas se transparentan y se ponen negras de la nada"): el lado lejano se aclara de a poco al girar, y el centro del disco tiene color', () => {
  /* girando de 2 en 2 grados, la opacidad del muslo de cada lado no salta más de 0,05 entre un cuadro y el siguiente (antes, de 1 a 0,8 de golpe) */
  for (const id of ['squat', 'bench', 'russian']) {
    let prev = null;
    for (let yaw = 0; yaw <= 360; yaw += 2) {
      const s = MK.svg(MKD[id], { u: .5, noGrip: 1, raw: 1, cam: { yaw, pitch: 15 } });
      /* sin estilo, la clase mk-far del css lo deja al 80 % */
      const ops = [...s.matchAll(/class="mk-th([^"]*)"(?: style="opacity:([\d.]+)")?/g)].map(m => m[2] ? +m[2] : /mk-far/.test(m[1]) ? .8 : 1);
      if (prev && ops.length === prev.length) ops.forEach((o, i) => assert.ok(Math.abs(o - prev[i]) <= .05 + 1e-9, id + ' yaw ' + yaw + ': el muslo pasa de ' + prev[i] + ' a ' + o));
      prev = ops;
    }
  }
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'app.css'), 'utf8');
  assert.match(css, /\.tq-hub\{fill:/, 'el centro del disco tiene color (sin clase se pinta negro)');
});

/* v111 (Juan: "los músculos aparecen a manchas sueltas"; "que nada se transparente ni se ponga negro") y v112 (Juan: "el abdomen se ve a
   través de la espalda"; "cada músculo se vea solo cuando su cara mira a la cámara"): sin músculos apagados ni partes aclaradas; de frente
   se ve el cuádriceps y no el isquio, de atrás al revés; el abdomen no aparece de espaldas; y desde la cámara recomendada están todos los
   al menos un principal en algún momento del recorrido */
test('v112: cada músculo solo de frente a la cámara; sin transparencias ni músculos apagados', () => {
  let n = 0;
  for (const e of EX) { const D = MKD[e.id]; if (!D || !M3.de(D)) continue;
    for (let yaw = 0; yaw < 360; yaw += 30) {
      const s = MK.svg(D, { u: .5, raw: 1, cam: { yaw, pitch: 15 } });
      assert.doesNotMatch(s, /mk-m0|mk-far|mk-lejos/, e.id + ' yaw ' + yaw + ': músculo apagado o parte aclarada');
      assert.doesNotMatch(s, /class="mk-(?:tr|th|sh|ua|fa|hd|ft)[^"]*"[^>]*opacity/, e.id + ' yaw ' + yaw + ': parte del cuerpo con opacidad');
      n++; }
    const todos = [0, .25, .5, .75, 1].map(u => MK.svg(D, { u, raw: 1 })).join('');
    assert.ok(e.p.some(m => new RegExp('mk-mp m-' + m + '"').test(todos)) || e.p.includes('cardio'), e.id + ': ningún principal se ve desde la cámara recomendada'); }
  assert.ok(n >= 154 * 12, 'recorrió ' + n + ' cuadros');
  const S = yaw => MK.svg(MKD.squat, { u: .5, raw: 1, cam: { yaw, pitch: 15 } });
  assert.match(S(0), /m-cuadriceps"/); assert.doesNotMatch(S(0), /m-isquios"/, 'de frente no se ve el isquio');
  assert.match(S(180), /m-isquios"/); assert.doesNotMatch(S(180), /m-cuadriceps"|m-abs"/, 'de atrás no se ven el cuádriceps ni el abdomen');
});

/* v112 (Juan: "en press plano los muslos y las rodillas salen gris oscuro; las rodillas se cambian y se superponen al moverse"): la animación
   de la ficha, congelada en cada cuadro de la ida, muestra exactamente los elementos de ese cuadro (mismas formas y posiciones) y, en cada
   par que se toca en la pantalla, en el mismo orden de pintado que el cuadro dibujado solo */
test('v112: la animación de la ficha respeta el orden de pintado de cada cuadro', () => {
  const ESQ = g('ESQ'), attr = (t, a) => (t.match(new RegExp(' ' + a + '="([^"]*)"')) || [])[1];
  const forma = t => { const n = a => +attr(t, a), w = (n('stroke-width') || 0) / 2; if (attr(t, 'x1') != null) return [n('x1'), n('y1'), n('x2'), n('y2'), w];
    if (/^<circle/.test(t)) return [n('cx'), n('cy'), n('cx'), n('cy'), n('r') + w]; return null; };
  const dp = (x, y, s) => { const vx = s[2] - s[0], vy = s[3] - s[1], l = vx * vx + vy * vy, k = l ? Math.max(0, Math.min(1, ((x - s[0]) * vx + (y - s[1]) * vy) / l)) : 0; return Math.hypot(x - s[0] - k * vx, y - s[1] - k * vy); };
  const toca = (a, b) => { const p = forma(a), q = forma(b); if (!p || !q) return false; const o = (ax, ay, bx, by, cx, cy) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (o(p[0], p[1], p[2], p[3], q[0], q[1]) * o(p[0], p[1], p[2], p[3], q[2], q[3]) < 0 && o(q[0], q[1], q[2], q[3], p[0], p[1]) * o(q[0], q[1], q[2], q[3], p[2], p[3]) < 0) return true;
    return Math.min(dp(p[0], p[1], q), dp(p[2], p[3], q), dp(q[0], q[1], p), dp(q[2], q[3], p)) < p[4] + q[4] - .3; };
  /* el valor de una animación en el momento t (discreta: el último cambio antes de t; continua: el valor en ese momento exacto) */
  const enT = (anims, nombre, t, base) => { const a = anims.find(x => x.n === nombre); if (!a) return base; const kt = a.kt.map(Number);
    if (a.disc) { let v = a.v[0]; kt.forEach((k, i) => { if (k <= t + 1e-6) v = a.v[i]; }); return v; }
    const i = kt.findIndex(k => Math.abs(k - t) < 1e-4); assert.ok(i >= 0, 'falta el momento ' + t + ' en ' + nombre); return a.v[i]; };
  const anims = h => [...h.matchAll(/<animate attributeName="([^"]+)"(?: calcMode="(discrete)")? values="([^"]*)" keyTimes="([^"]*)"/g)].map(m => ({ n: m[1], disc: !!m[2], v: m[3].split(';'), kt: m[4].split(';') }));
  for (const id of ['bench', 'squat', 'pullup', 'deadlift', 'pushup', 'muscleup', 'russian', 'dips']) {
    const D = M3.de(MKD[id]), musc = MK.muscDe(MKD[id], id), s = MK.svg(MKD[id], { noGrip: 1 }), body = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const grupos = /^<g visibility=/.test(body) ? [...body.matchAll(/<g visibility="(\w+)">((?:<animate attributeName="visibility"[^>]*\/>)?)([\s\S]*?)<\/g>(?=<g visibility=|$)/g)].map(m => ({ ini: m[1], an: anims(m[2]), h: m[3] })) : [{ ini: 'visible', an: [], h: body }];
    for (let i = 0; i <= 12; i++) {
      const t = .45 * i / 12, G = grupos.filter(x => enT(x.an, 'visibility', t, x.ini) === 'visible');
      assert.equal(G.length, 1, id + ' cuadro ' + i + ': se ven ' + G.length + ' grupos');
      const A = [...G[0].h.matchAll(/<(line|circle|ellipse|polygon|path)\b([^>]*?)(?:\/>|>([\s\S]*?)<\/\1>)/g)].map(m => { const an = anims(m[3] || ''); let tag = '<' + m[1] + m[2] + '/>';
        if (enT(an, 'visibility', t, / visibility="hidden"/.test(m[2]) ? 'hidden' : 'visible') === 'hidden') return null;
        tag = tag.replace(' visibility="hidden"', ''); for (const a of an) if (a.n !== 'visibility') tag = tag.replace(new RegExp(' ' + a.n + '="[^"]*"'), ' ' + a.n + '="' + enT(an, a.n, t) + '"'); return tag; }).filter(Boolean);
      const E = M3.cuadroEls(D, ESQ.ease(i / 12), { musc }).flatMap(p => p.els);
      { const sa = new Set(A), se = new Set(E), sobra = A.filter(x => !se.has(x)), falta = E.filter(x => !sa.has(x));
        assert.ok(!sobra.length && !falta.length && A.length === E.length, id + ' cuadro ' + i + ': no son los mismos elementos (de más: ' + sobra.slice(0, 2).join(' ') + ' · faltan: ' + falta.slice(0, 2).join(' ') + ' · ' + A.length + ' contra ' + E.length + ')'); }
      const pos = new Map(A.map((x, k) => [x, k]));
      for (let x = 0; x < E.length; x++) for (let y = x + 1; y < E.length; y++) if (toca(E[x], E[y]))
        assert.ok(pos.get(E[x]) < pos.get(E[y]), id + ' cuadro ' + i + ': orden cambiado entre ' + attr(E[x], 'class') + ' y ' + attr(E[y], 'class'));
    }
  }
});

/* v112 (Juan: "el círculo del piso queda afuera del cuerpo"): el piso va centrado debajo del cuerpo en todos los ejercicios */
test('v112: el piso centrado debajo del cuerpo', () => {
  for (const id of M3.ON) { const D = M3.de(MKD[id]); M3.encuadre(D); const P = (D.eq || []).find(e => e.t === 'piso'); if (!P) continue;
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (let i = 0; i <= 12; i++) { const J = M3.jointsAt(D, i / 12); for (const k of ['P', 'N', 'H', 'KL', 'KR', 'AL', 'AR', 'TL', 'TR']) if (J[k]) { x0 = Math.min(x0, J[k][0]); x1 = Math.max(x1, J[k][0]); z0 = Math.min(z0, J[k][2]); z1 = Math.max(z1, J[k][2]); } }
    assert.ok(Math.hypot(P.c[0] - (x0 + x1) / 2, P.c[2] - (z0 + z1) / 2) < 8, id + ': el piso no está debajo del cuerpo');
  }
});
