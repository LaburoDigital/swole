'use strict';
/* SW-13 etapa 1.5: los valores medibles de las fichas de técnica (.equipo/SW-13/tecnica/loteN.md), pasados a números para el test
   genérico (tests/tecnica3d.test.js). Medidas: las de M3.medir (convenciones.md). Cada medida es [mín, máx]; el test suma la tolerancia
   (±10° en los ángulos, ±0,1 en los anchos), salvo que la ficha diga otra cosa (tol).
   Fases: 'todo' (todo el recorrido), 'A' (u = 0), 'B' (u = 1) o un número (u). Por lado: L.x / R.x; sin lado, valen para los dos.
   Palabras de la ficha → números (las mismas para todos los lotes):
     columna neutra: lumbar y dorsal −5…5 · arco leve: −20…−10 · hollow leve: dorsal 0…15 · "redondeada": dorsal 15…30
     escápulas: retracción pro −25…−5 · protracción pro 5…25 · depresión elev −20…−3 · elevación elev 5…40 · neutras −5…5
     pelvis neutra −5…5 · retroversión (−) · anteversión (+) · cuello neutro −15…15 (respecto de la dorsal) */
const NEUTRA = { lumbar: [-5, 5], dorsal: [-5, 5] };
module.exports = {
  /* lote 3, #42: sentadilla con barra alta */
  squat: { lote: 'lote3 #42', todo: Object.assign({}, NEUTRA, { pelvis: [-5, 5], agarre: [1.2, 1.8], piesH: [1.0, 1.3], apertura: [15, 30], rodillaPie: [0, 10], cuello: [-30, 15] }),
    B: { cadera: [100, 135], rodilla: [110, 130], tronco: [30, 50] } },
  /* lote 1, #1: press plano con barra */
  bench: { lote: 'lote1 #1', todo: { lumbar: [-20, -10], dorsal: [-20, -10], pro: [-25, -5], elev: [-20, -3], agarre: [1.5, 2.0], rodilla: [80, 100] },
    /* B: la ficha decía 90–100; el jefe la corrigió (SW-13): con la barra en el pecho y el antebrazo vertical, el brazo queda ~30° por debajo
       del hombro y la flexión da 110–125. Los "90°" que se citan son vistos de frente */
    A: { codo: [0, 5] }, B: { codo: [110, 125], codoTorso: [45, 75] } },
  /* lote 1, #13: dominadas (prono) */
  pullup: { lote: 'lote1 #13', todo: { lumbar: [-5, 10], dorsal: [-5, 15], agarre: [1.2, 1.5], cuello: [-15, 15] },
    A: { codo: [0, 5], elev: [-10, 0] }, B: { codo: [120, 140], pro: [-25, -5], elev: [-20, -3] } },
  /* lote 1, #18: peso muerto */
  deadlift: { lote: 'lote1 #18', todo: Object.assign({}, NEUTRA, { pies: [0.9, 1.4], apertura: [0, 15], agarre: [1.0, 1.2], cuello: [-15, 15], codo: [0, 10] }),
    A: { rodilla: [60, 80], tronco: [45, 60] }, B: { cadera: [-5, 5], rodilla: [0, 5], tronco: [0, 5] } },
  /* lote 1, #12: fondos en paralelas (la versión de pecho) */
  dips: { lote: 'lote1 #12', todo: { lumbar: [-5, 5], dorsal: [-5, 15], elev: [-20, -3], agarre: [1.0, 1.2], cuello: [-15, 15] },
    A: { codo: [0, 5] }, B: { codo: [80, 100], codoTorso: [15, 45], tronco: [10, 30] } },
  /* lote 6, #105: planche completa (el ejemplo de Juan: "la espalda no está recta") */
  fullpl: { lote: 'lote6 #105 (y #104)', todo: { tronco: [85, 95], codo: [0, 5], hombro: [30, 45], pro: [10, 25], elev: [-20, -3], dorsal: [5, 15], lumbar: [-5, 5],
    pelvis: [-20, -10], cadera: [-10, 10], rodilla: [0, 10], agarre: [1.0, 1.2], muneca: [45, 100] },
    /* la ficha: los codos doblados no van, "menos de 5 de flexión" (sin tolerancia) */
    tol: { codo: 0 } },
  /* ===== lote 1 (EX 1–20; .equipo/SW-13/tecnica/lote1.md). En los press abajo con el antebrazo vertical, el codo va 110–125 (corrección del
     jefe para la banca, que vale igual para el inclinado, el declinado y las mancuernas: el brazo queda ~30° por debajo del hombro) ===== */
  incbench: { lote: 'lote1 #2', todo: { lumbar: [-20, -5], dorsal: [-20, -5], pro: [-25, -5], elev: [-20, -3], agarre: [1.4, 1.8], tronco: [45, 60] }, A: { codo: [0, 5] }, B: { codo: [110, 125], codoTorso: [45, 70] } },
  declbench: { lote: 'lote1 #7', todo: { lumbar: [-20, 0], dorsal: [-20, 0], pro: [-25, -5], elev: [-20, -3], agarre: [1.5, 2.0] }, A: { codo: [0, 5] }, B: { codo: [110, 125], codoTorso: [45, 70] } },
  dbpress: { lote: 'lote1 #3', todo: { lumbar: [-20, -5], dorsal: [-20, -5], pro: [-25, -5], elev: [-20, -3] }, A: { codo: [0, 10] }, B: { codo: [105, 125], codoTorso: [45, 70] } },
  incdbpress: { lote: 'lote1 #8', todo: { pro: [-25, -5], elev: [-20, -3], tronco: [45, 60] }, A: { codo: [0, 10] }, B: { codo: [105, 125], codoTorso: [45, 70] } },
  dbfly: { lote: 'lote1 #4', todo: { codo: [10, 30], pro: [-25, -5], elev: [-20, -3] }, A: { hombro: [80, 100] } },
  cablefly: { lote: 'lote1 #5', todo: { tronco: [10, 30], codo: [10, 30], pro: [-15, 0], lumbar: [-5, 5], dorsal: [-5, 5] } },
  pushup: { lote: 'lote1 #6', todo: { cadera: [-5, 5], agarre: [1.0, 1.3] }, A: { codo: [0, 5], pro: [5, 25] }, B: { codo: [90, 135], codoTorso: [30, 45], pro: [-25, -5] } },
  declpushup: { lote: 'lote1 #11', todo: { cadera: [-5, 5], codoTorso: [0, 45] }, A: { codo: [0, 5], pro: [5, 25] }, B: { codo: [90, 135], pro: [-25, -5] } },
  chestpress: { lote: 'lote1 #9', todo: { tronco: [0, 10], pro: [-25, -5], elev: [-20, -3], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [80, 100], codoTorso: [45, 70] }, B: { codo: [0, 15] } },
  pecdeck: { lote: 'lote1 #10', todo: { codo: [10, 20], pro: [-15, -3], elev: [-10, 0], lumbar: [-5, 5], dorsal: [-5, 5] } },
  latpull: { lote: 'lote1 #14', todo: { tronco: [10, 20], agarre: [1.3, 1.6] }, A: { codo: [0, 5], elev: [5, 40] }, B: { pro: [-25, -5], elev: [-20, -3] } },
  row: { lote: 'lote1 #15', todo: { tronco: [45, 75], rodilla: [15, 30], agarre: [1.2, 1.5], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [0, 5], pro: [3, 15] }, B: { pro: [-25, -5], codoTorso: [30, 60] } },
  dbrow: { lote: 'lote1 #16', todo: { tronco: [75, 90], giro: [-15, 15], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { 'R.codo': [0, 5], 'R.pro': [3, 15] }, B: { 'R.codoTorso': [10, 30], 'R.pro': [-25, -5] } },
  cablerow: { lote: 'lote1 #17', todo: { rodilla: [10, 30], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { tronco: [0, 15], pro: [5, 25] }, B: { tronco: [0, 10], pro: [-25, -5], elev: [-20, -3], codoTorso: [10, 25] } },
  facepull: { lote: 'lote1 #19', todo: { tronco: [0, 10], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [0, 5], pro: [0, 15] }, B: { codoTorso: [80, 90], pro: [-25, -5] } },
  shrug: { lote: 'lote1 #20', todo: { tronco: [0, 5], rodilla: [0, 10], codo: [0, 5], agarre: [1.0, 1.2], pro: [-5, 5], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { elev: [-10, 0] }, B: { elev: [20, 40] } },
  /* ===== lote 2 (EX 21–40; .equipo/SW-13/tecnica/lote2.md) ===== */
  chinup: { lote: 'lote2 #21', todo: { agarre: [0.9, 1.1], cuello: [-15, 15] }, A: { codo: [0, 5], elev: [-10, 0] }, B: { codo: [130, 150], pro: [-25, -5], elev: [-20, -3] } },
  assistpull: { lote: 'lote2 #22', todo: { agarre: [1.2, 1.5], tronco: [0, 10], rodilla: [80, 100] }, A: { codo: [0, 5] }, B: { pro: [-25, -5], elev: [-20, -3] } },
  machrow: { lote: 'lote2 #23', todo: { tronco: [0, 10], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [0, 5], pro: [5, 25] }, B: { pro: [-25, -5], elev: [-20, -3], codoTorso: [10, 30] } },
  pullover: { lote: 'lote2 #24', todo: { tronco: [15, 30], rodilla: [10, 20], codo: [5, 20], agarre: [0.8, 1.2], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { hombro: [150, 170] }, B: { hombro: [0, 20] } },
  ohp: { lote: 'lote2 #25', todo: { tronco: [0, 5], pelvis: [-5, 5], agarre: [1.1, 1.3], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codoTorso: [30, 60] }, B: { codo: [0, 5], elev: [3, 20], rot: [15, 60] } },
  dbohp: { lote: 'lote2 #26', todo: { tronco: [0, 10], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codoTorso: [60, 80] }, B: { codo: [0, 10] } },
  lateral: { lote: 'lote2 #27', todo: { tronco: [0, 15], codo: [10, 30], rodilla: [5, 15], elev: [-5, 5] }, B: { codoTorso: [80, 100] } },
  machpress: { lote: 'lote2 #28', todo: { lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [90, 110], agarre: [1.1, 1.4] }, B: { codo: [0, 15] } },
  frontraise: { lote: 'lote2 #29', todo: { tronco: [0, 5], codo: [5, 15], rodilla: [5, 10], elev: [-5, 5] }, B: { hombro: [80, 100] } },
  reardelt: { lote: 'lote2 #30', todo: { tronco: [60, 90], rodilla: [15, 30], codo: [10, 30], lumbar: [-5, 5], dorsal: [-5, 5] }, B: { pro: [-25, -5] } },
  uprightrow: { lote: 'lote2 #31', todo: { tronco: [0, 5], agarre: [1.0, 1.3] }, B: { codo: [100, 130], codoTorso: [0, 90], elev: [3, 25] } },
  curl: { lote: 'lote2 #32', todo: { tronco: [0, 5], hombro: [0, 20], agarre: [1.0, 1.2] }, A: { codo: [0, 10] }, B: { codo: [130, 145] } },
  dbcurl: { lote: 'lote2 #33', todo: { tronco: [0, 5], hombro: [0, 20] }, A: { codo: [0, 10] }, B: { codo: [120, 145] } },
  hammer: { lote: 'lote2 #34', todo: { tronco: [0, 5], hombro: [0, 20] }, A: { codo: [0, 10] }, B: { codo: [120, 140] } },
  pushdown: { lote: 'lote2 #35', todo: { tronco: [5, 15], codoTorso: [0, 15], hombro: [0, 15], elev: [-20, -3] }, A: { codo: [90, 120] }, B: { codo: [0, 5] } },
  skull: { lote: 'lote2 #36', todo: { hombro: [90, 110], agarre: [0.8, 1.0] }, A: { codo: [0, 5] }, B: { codo: [100, 130] } },
  wrist: { lote: 'lote2 #37', todo: { tronco: [20, 40], codo: [70, 100], agarre: [0.6, 0.9] }, A: { muneca: [40, 60] }, B: { muneca: [50, 70] } },
  preacher: { lote: 'lote2 #38', todo: { hombro: [40, 60], agarre: [1.0, 1.2], tronco: [0, 15] }, A: { codo: [10, 20] }, B: { codo: [100, 130] } },
  cablecurl: { lote: 'lote2 #39', todo: { tronco: [0, 5], hombro: [0, 20], agarre: [1.0, 1.2] }, A: { codo: [0, 10] }, B: { codo: [130, 145] } },
  ohtri: { lote: 'lote2 #40', todo: { tronco: [0, 5], hombro: [160, 180], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [0, 5] }, B: { codo: [120, 150] } },
  /* ===== lote 3 (EX 41–60; .equipo/SW-13/tecnica/lote3.md) ===== */
  kickback: { lote: 'lote3 #41', todo: { tronco: [60, 90], rodilla: [15, 30], hombro: [-20, 0], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { codo: [80, 100] }, B: { codo: [0, 5] } },
  frontsquat: { lote: 'lote3 #43', todo: { agarre: [1.0, 1.3], apertura: [15, 30], lumbar: [-5, 5], dorsal: [-15, 0] }, B: { tronco: [15, 30], rodilla: [115, 135] } },
  legpress: { lote: 'lote3 #44', todo: { tronco: [30, 50] }, A: { rodilla: [90, 110], cadera: [90, 120] }, B: { rodilla: [5, 10] } },
  legext: { lote: 'lote3 #45', todo: { cadera: [80, 100], tronco: [0, 10] }, A: { rodilla: [85, 95] }, B: { rodilla: [0, 5] } },
  legcurl: { lote: 'lote3 #46', todo: { cadera: [-5, 15] }, A: { rodilla: [0, 5] }, B: { rodilla: [100, 130] } },
  rdl: { lote: 'lote3 #47', todo: { rodilla: [15, 25], pro: [-15, 0], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { cadera: [-5, 5] }, B: { tronco: [60, 80], cadera: [90, 110] } },
  hipthrust: { lote: 'lote3 #48', A: { cadera: [70, 90] }, B: { cadera: [-5, 5], rodilla: [80, 100], pelvis: [-15, -3], tronco: [80, 100] } },
  seatlegcurl: { lote: 'lote3 #49', todo: { cadera: [80, 100], tronco: [0, 15] }, A: { rodilla: [0, 10] }, B: { rodilla: [90, 120] } },
  hipabd: { lote: 'lote3 #50', todo: { cadera: [80, 100], rodilla: [80, 100] }, A: { abdCadera: [0, 10] }, B: { abdCadera: [30, 45] } },
  hipadd: { lote: 'lote3 #51', todo: { cadera: [80, 100], rodilla: [80, 100] }, A: { abdCadera: [30, 45] }, B: { abdCadera: [0, 10] } },
  glutekick: { lote: 'lote3 #52', todo: { tronco: [10, 30], 'L.rodilla': [5, 15], 'R.rodilla': [0, 20], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { 'R.cadera': [10, 30] }, B: { 'R.cadera': [-20, -10] } },
  lunge: { lote: 'lote3 #53', todo: { tronco: [0, 10] }, A: { 'L.rodilla': [85, 100], 'L.cadera': [80, 100], 'R.rodilla': [80, 100] } },
  bulgarian: { lote: 'lote3 #54', B: { tronco: [10, 30], 'L.rodilla': [90, 110], 'L.cadera': [90, 110], 'R.rodilla': [90, 120] } },
  hacksquat: { lote: 'lote3 #55', todo: { tronco: [15, 30] }, A: { rodilla: [5, 10] }, B: { rodilla: [100, 120] } },
  goblet: { lote: 'lote3 #56', todo: { apertura: [15, 30] }, B: { tronco: [15, 30], rodilla: [120, 140] } },
  stepup: { lote: 'lote3 #57', A: { 'L.rodilla': [90, 100], tronco: [5, 15] }, B: { 'L.rodilla': [0, 10], 'L.cadera': [-5, 5], tronco: [0, 5] } },
  smithsquat: { lote: 'lote3 #58', B: { tronco: [5, 25], rodilla: [100, 120] } },
  calf: { lote: 'lote3 #59', todo: { rodilla: [0, 5], tronco: [0, 5] }, A: { tobillo: [10, 20] }, B: { tobillo: [-45, -30] } },
  seatedcalf: { lote: 'lote3 #60', todo: { rodilla: [80, 100] }, A: { tobillo: [10, 20] }, B: { tobillo: [-45, -30] } },
  /* ===== lote 4 (EX 61–77; .equipo/SW-13/tecnica/lote4.md). La cadera se mide respecto de la pelvis (si la columna se enrolla, no cambia) ===== */
  presscalf: { lote: 'lote4 #61', todo: { rodilla: [0, 5] }, A: { tobillo: [10, 20] }, B: { tobillo: [-45, -30] } },
  crunch: { lote: 'lote4 #62', todo: { lumbar: [-5, 5], rodilla: [80, 100] }, B: { tronco: [55, 70], dorsal: [20, 40] } },
  legraise: { lote: 'lote4 #63', todo: { agarre: [1.0, 1.3], rodilla: [0, 10], tronco: [0, 15] }, A: { cadera: [0, 5] }, B: { cadera: [90, 110], pelvis: [-25, -5] } },
  plank: { lote: 'lote4 #64', todo: { cadera: [-5, 5], codo: [80, 100], pelvis: [-15, -3], pro: [0, 15] } },
  cablecrunch: { lote: 'lote4 #65', todo: { cadera: [20, 40] }, A: { lumbar: [-5, 5], dorsal: [-5, 5] }, B: { tronco: [60, 80], lumbar: [15, 35], dorsal: [25, 45] } },
  abwheel: { lote: 'lote4 #66', todo: { codo: [0, 5], pelvis: [-15, -3] }, A: { cadera: [60, 90] }, B: { cadera: [0, 30], hombro: [150, 180] } },
  mtclimb: { lote: 'lote4 #67', todo: { codo: [0, 5] }, A: { 'L.cadera': [90, 120], 'L.rodilla': [90, 130] }, B: { 'R.cadera': [90, 120], 'R.rodilla': [90, 130] } },
  deadbug: { lote: 'lote4 #68', todo: { lumbar: [-5, 5], pelvis: [-15, 0] }, A: { cadera: [80, 100], rodilla: [80, 100], hombro: [80, 100] }, B: { 'L.hombro': [150, 180], 'R.cadera': [0, 20] } },
  russian: { lote: 'lote4 #69', todo: { tronco: [30, 50], rodilla: [70, 100] }, A: { giro: [-60, -30] }, B: { giro: [30, 60] } },
  hyper: { lote: 'lote4 #70', todo: { rodilla: [0, 10], lumbar: [-5, 5], dorsal: [-5, 5] }, A: { cadera: [70, 100] }, B: { cadera: [-5, 5], tronco: [35, 55] } },
  kneepush: { lote: 'lote4 #71', todo: { cadera: [-5, 5], rodilla: [60, 90] }, A: { pro: [5, 25] }, B: { codo: [90, 110], codoTorso: [30, 45], pro: [-25, -5] } },
  diamond: { lote: 'lote4 #72', todo: { cadera: [-5, 5], codoTorso: [10, 25] }, B: { codo: [100, 120] } },
  archerpush: { lote: 'lote4 #73', todo: { agarre: [2.0, 2.5], cadera: [-5, 5] }, B: { 'L.codo': [90, 110], 'R.codo': [0, 10] } },
  pppush: { lote: 'lote4 #74', todo: { pro: [10, 25], elev: [-20, -3], pelvis: [-20, -5], cadera: [-5, 5] }, A: { codo: [0, 5] }, B: { codo: [90, 110], codoTorso: [0, 20] } },
  oapush: { lote: 'lote4 #75', todo: { piesH: [1.5, 2.5], giro: [-20, -10] }, B: { 'L.codo': [90, 110], 'L.codoTorso': [10, 30] } },
  planchepush: { lote: 'lote4 #76', todo: { cadera: [0, 10], pelvis: [-20, -10], dorsal: [5, 20], pro: [10, 25], elev: [-20, -3], tronco: [85, 95] }, A: { codo: [0, 5] }, B: { codo: [85, 95], codoTorso: [0, 20] } },
  austrow: { lote: 'lote4 #77', todo: { cadera: [-5, 5], agarre: [1.2, 1.5] }, A: { codo: [0, 5], pro: [0, 15] }, B: { codo: [120, 150], codoTorso: [45, 60], pro: [-25, -5], elev: [-20, -3] } },
  /* lote 5 (qa, .equipo/SW-13/tecnica/lote5.md) */
  lpullup: { lote: 'lote5 #78', todo: { cadera: [80, 100], rodilla: [0, 5], tobillo: [-45, -30], pelvis: [-15, -10], agarre: [1.0, 1.2], elev: [-20, -3] }, A: { codo: [0, 5], hombro: [170, 180], tronco: [5, 15] }, B: { codo: [120, 140], hombro: [0, 20], tronco: [15, 25], pro: [-25, -5] } },
  archerpull: { lote: 'lote5 #79', todo: { agarre: [2.0, 2.5], cadera: [0, 10], rodilla: [0, 5], giro: [-15, 15], elev: [-20, -3] }, A: { codo: [0, 5] }, B: { 'L.codo': [110, 130], 'R.codo': [0, 15], 'R.codoTorso': [70, 90] } },
  muscleup: { lote: 'lote5 #80', todo: { agarre: [1.0, 1.2], elev: [-20, -3], cadera: [0, 60] }, A: { codo: [0, 5], hombro: [170, 180], cadera: [0, 15] }, '0.4': { codo: [90, 110], tronco: [20, 30], cadera: [20, 40] }, '0.52': { tronco: [30, 45], cadera: [30, 60] }, '0.65': { codo: [90, 100] }, B: { codo: [0, 5], hombro: [-10, 0], tronco: [10, 20], cadera: [0, 15] } },
  oapull: { lote: 'lote5 #81', todo: { giro: [0, 35], 'L.elev': [-20, -3] }, A: { 'L.codo': [0, 5], 'L.hombro': [170, 180] }, B: { 'L.codo': [130, 145], 'L.hombro': [0, 10], giro: [20, 35] } },
  benchdip: { lote: 'lote5 #82', todo: { agarre: [0.9, 1.1], elev: [-20, -3], codoTorso: [0, 30], lumbar: [-5, 5] }, A: { codo: [0, 5], hombro: [-10, 0], tronco: [0, 10], cadera: [60, 90] }, B: { codo: [85, 95], hombro: [-60, -45] } },
  ringdip: { lote: 'lote5 #83', todo: { agarre: [1.0, 1.2], elev: [-20, -3], codoTorso: [0, 30], cadera: [0, 10] }, A: { codo: [0, 5], hombro: [-10, 0] }, B: { codo: [90, 100], hombro: [-75, -60], tronco: [20, 30] } },
  airsquat: { lote: 'lote5 #84', todo: { piesH: [1.0, 1.2], apertura: [15, 30], rodillaPie: [0, 10], lumbar: [-5, 5] }, A: { cadera: [100, 120], rodilla: [110, 130], tobillo: [25, 35], tronco: [30, 45], hombro: [80, 100] }, B: { cadera: [0, 5], rodilla: [0, 5] } },
  shrimp: { lote: 'lote5 #85', todo: { 'L.rodillaPie': [0, 10], 'R.rodilla': [120, 140], 'R.cadera': [-10, 0] }, B: { 'L.rodilla': [110, 130], 'L.tobillo': [25, 35], 'L.cadera': [90, 110], tronco: [30, 45], 'L.hombro': [80, 100], lumbar: [-5, 5] } },
  pistol: { lote: 'lote5 #86', todo: { 'L.rodillaPie': [0, 10], 'R.rodilla': [0, 10] }, A: { 'R.cadera': [60, 90], hombro: [80, 100] }, B: { 'L.rodilla': [140, 155], 'L.cadera': [120, 140], 'L.tobillo': [35, 45], 'R.cadera': [90, 110], 'R.tobillo': [0, 15], tronco: [30, 45], lumbar: [10, 20] } },
  dragon: { lote: 'lote5 #87', todo: { 'L.rodillaPie': [0, 10], 'R.rodilla': [0, 10] }, B: { 'L.rodilla': [130, 150], 'L.tobillo': [35, 45], tronco: [20, 40], giro: [-20, -10], 'R.cadera': [30, 60], 'R.abdCadera': [-45, -30] } },
  /* posiciones sostenidas (A y B son la misma pose con un micro movimiento): todo va en "todo" */
  tucklsit: { lote: 'lote5 #88', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-10, 0], elev: [-20, -3], pro: [0, 15], cadera: [120, 135], rodilla: [130, 150], pelvis: [-20, -10], lumbar: [5, 20], dorsal: [0, 10] } },
  lsit: { lote: 'lote5 #89', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-10, 0], elev: [-20, -3], cadera: [85, 95], rodilla: [0, 5], tobillo: [-45, -30], tronco: [5, 15], pelvis: [-20, -10] } },
  vsit: { lote: 'lote5 #90', todo: { codo: [0, 5], hombro: [-60, -30], elev: [-20, -3], pro: [-25, -5], cadera: [130, 160], rodilla: [0, 5], tobillo: [-45, -30], tronco: [30, 50], pelvis: [-25, -15], dorsal: [0, 10] } },
  wallhs: { lote: 'lote5 #91', todo: { agarre: [0.9, 1.1], codo: [0, 5], hombro: [170, 180], elev: [5, 25], rot: [15, 45], tronco: [170, 180], lumbar: [-10, 0], pelvis: [-10, 0], cadera: [0, 5], rodilla: [0, 5], tobillo: [-45, -30], cuello: [0, 20] } },
  freehs: { lote: 'lote5 #92', todo: { agarre: [0.9, 1.1], codo: [0, 5], hombro: [175, 180], elev: [5, 25], rot: [15, 45], tronco: [175, 180], lumbar: [-5, 5], pelvis: [-10, -5], cadera: [0, 5], rodilla: [0, 5], tobillo: [-45, -30], cuello: [0, 20] } },
  hspu: { lote: 'lote5 #93', todo: { agarre: [0.9, 1.1], lumbar: [-15, 0], cadera: [0, 5], rodilla: [0, 5] }, A: { codo: [0, 5], hombro: [170, 180] }, B: { codo: [90, 110], hombro: [120, 140], codoTorso: [30, 45] } },
  freehspu: { lote: 'lote5 #94', todo: { agarre: [0.9, 1.1], lumbar: [-10, 0], cadera: [0, 5], rodilla: [0, 5] }, A: { codo: [0, 5], hombro: [170, 180] }, B: { codo: [90, 110], hombro: [120, 140], codoTorso: [30, 45], tronco: [170, 180] } },
  tuckfl: { lote: 'lote5 #95', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [80, 95], elev: [-20, -3], pro: [-25, -5], tronco: [85, 95], dorsal: [20, 30], lumbar: [5, 20], pelvis: [-25, -15], cadera: [120, 140], rodilla: [130, 150] } },
  advfl: { lote: 'lote5 #96', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [80, 95], elev: [-20, -3], pro: [-25, -5], tronco: [85, 95], dorsal: [0, 10], lumbar: [0, 10], pelvis: [-15, -5], cadera: [85, 95], rodilla: [85, 95] } },
  straddlefl: { lote: 'lote5 #97', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [80, 95], elev: [-20, -3], pro: [-25, -5], tronco: [85, 95], pelvis: [-20, -10], cadera: [-5, 5], abdCadera: [45, 60], rodilla: [0, 5], tobillo: [-45, -30], lumbar: [0, 5] } },
  /* lote 6 (qa, .equipo/SW-13/tecnica/lote6.md) */
  fullfl: { lote: 'lote6 #98', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [80, 95], elev: [-20, -3], pro: [-25, -5], tronco: [85, 95], cadera: [-5, 5], pelvis: [-20, -10], lumbar: [0, 5], dorsal: [0, 10], rodilla: [0, 5], tobillo: [-45, -30] } },
  onelegfl: { lote: 'lote6 #109', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [80, 95], elev: [-20, -3], pro: [-25, -5], tronco: [85, 95], pelvis: [-20, -10], lumbar: [0, 5], 'L.cadera': [-5, 5], 'L.rodilla': [0, 5], 'L.tobillo': [-45, -30], 'R.cadera': [110, 135], 'R.rodilla': [130, 150] } },
  tuckbl: { lote: 'lote6 #99', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-45, -30], elev: [-20, -3], pro: [-10, 5], tronco: [85, 95], dorsal: [0, 10], lumbar: [5, 20], pelvis: [-20, -10], cadera: [120, 140], rodilla: [130, 150] } },
  advbl: { lote: 'lote6 #111', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-45, -30], elev: [-20, -3], pro: [-10, 5], tronco: [85, 95], dorsal: [0, 10], lumbar: [0, 5], pelvis: [-10, 0], cadera: [85, 95], rodilla: [90, 120] } },
  straddlebl: { lote: 'lote6 #100', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-45, -30], elev: [-20, -3], pro: [-10, 5], tronco: [85, 95], pelvis: [-15, -5], lumbar: [0, 5], cadera: [-5, 5], abdCadera: [45, 60], rodilla: [0, 5], tobillo: [-45, -30] } },
  fullbl: { lote: 'lote6 #101', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-50, -35], elev: [-20, -3], pro: [-10, 5], tronco: [85, 95], pelvis: [-15, -5], lumbar: [0, 5], cadera: [-5, 5], rodilla: [0, 5], tobillo: [-45, -30] } },
  tuckpl: { lote: 'lote6 #102', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [35, 55], pro: [10, 25], elev: [-20, -3], tronco: [80, 95], dorsal: [15, 30], lumbar: [5, 20], pelvis: [-25, -15], cadera: [120, 140], rodilla: [130, 150] } },
  advpl: { lote: 'lote6 #103', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [35, 50], pro: [10, 25], elev: [-20, -3], tronco: [80, 95], dorsal: [5, 15], lumbar: [-5, 5], cadera: [85, 95], rodilla: [90, 120] } },
  straddlepl: { lote: 'lote6 #104', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [35, 50], pro: [10, 25], elev: [-20, -3], tronco: [85, 95], dorsal: [5, 15], lumbar: [-5, 5], pelvis: [-20, -10], cadera: [-5, 5], abdCadera: [45, 60], rodilla: [0, 5], tobillo: [-45, -30] } },
  pllean: { lote: 'lote6 #108', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [20, 45], pro: [10, 25], elev: [-20, -3], tronco: [70, 80], dorsal: [5, 15], lumbar: [-5, 5], pelvis: [-20, -10], cadera: [-5, 5], rodilla: [0, 5], tobillo: [-50, -30] } },
  onelegl: { lote: 'lote6 #112', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [-10, 0], elev: [-20, -3], pelvis: [-20, -10], 'L.cadera': [85, 95], 'L.rodilla': [0, 5], 'L.tobillo': [-45, -30], 'R.cadera': [110, 135], 'R.rodilla': [120, 150] } },
  /* la abducción de los codos (30–45) no se mide: con el brazo por encima de la cabeza codoTorso da 90 */
  pikepush: { lote: 'lote6 #106', todo: { agarre: [1.0, 1.2], lumbar: [-5, 5], rodilla: [0, 15] }, A: { codo: [0, 5], hombro: [150, 170], cadera: [80, 110], tronco: [130, 150] }, B: { codo: [90, 110], hombro: [120, 140] } },
  /* el cuervo lleva los codos doblados a propósito (no es la crane) */
  crow: { lote: 'lote6 #107', todo: { agarre: [0.9, 1.1], codo: [30, 60], hombro: [30, 50], pro: [10, 25], tronco: [60, 80], dorsal: [20, 40], pelvis: [-20, -10], cadera: [120, 140], rodilla: [120, 140] } },
  /* abajo con el codo a 130 y el antebrazo sobre la barra, el brazo da ~−50 con el tronco vertical: el tronco va ~15 atrás (la ficha lo permite) */
  russiandip: { lote: 'lote6 #113', todo: { agarre: [1.0, 1.2], elev: [-20, -3], codoTorso: [0, 30] }, A: { codo: [0, 5], hombro: [-10, 0], tronco: [0, 10] }, '0.5': { codo: [85, 95], hombro: [-70, -60] }, B: { codo: [120, 140], hombro: [-90, -70], tronco: [0, 15], cadera: [0, 20] } },
  impdip: { lote: 'lote6 #114', todo: { agarre: [1.0, 1.2], cadera: [0, 20], codoTorso: [0, 30], tronco: [0, 15] }, A: { codo: [90, 110], hombro: [-10, 0] }, B: { codo: [0, 5], elev: [-20, -3] } },
  boxpistol: { lote: 'lote6 #115', todo: { 'L.rodillaPie': [0, 10], 'R.rodilla': [0, 10], hombro: [80, 100] }, A: { 'L.rodilla': [90, 110], 'L.cadera': [90, 110], 'L.tobillo': [15, 25], 'R.cadera': [70, 90], tronco: [20, 40] }, B: { 'L.cadera': [0, 10], 'L.rodilla': [0, 10], tronco: [0, 10] } },
  skincat: { lote: 'lote6 #110', todo: { agarre: [1.0, 1.2], codo: [0, 5], lumbar: [-20, 20] }, A: { hombro: [170, 180], elev: [-20, -3], cadera: [0, 10] }, '0.2': { cadera: [120, 140], rodilla: [130, 150] }, B: { hombro: [-90, -45], elev: [-20, -3], cadera: [0, 90] } },
  // Banderas (decisión del jefe, lote 6): la abducción se mide contra el POSTE (brazoPoste: el brazo
  // hombro → mano contra la vertical, 0 hacia abajo y 180 hacia arriba), no contra el tronco, y la
  // separación de manos es la real con dos brazos rectos (antes decía 1,2–1,6, imposible). La vertical
  // va invertida (la app dice "casi vertical con los pies arriba") y de costado al poste (de frente se
  // leía abrazada y no se veían las manos): la mano de arriba es la R y está cerca de la vertical; la de
  // abajo cruza por delante de la cara, así que queda más abierta (35–50 en vez de 10–30). En la
  // encogida los hombros quedan uno encima del otro: la de arriba es la L.
  vflag: { lote: 'lote6 #116', todo: { agarre: [2.3, 2.7], codo: [0, 5], elev: [-20, -3], tronco: [165, 180], cadera: [-10, 10], rodilla: [0, 5], 'R.brazoPoste': [140, 160], 'L.brazoPoste': [35, 50] } },
  tuckflag: { lote: 'lote6 #117', todo: { agarre: [3.6, 4.0], codo: [0, 5], elev: [-20, -3], tronco: [80, 95], cadera: [110, 135], rodilla: [120, 150], 'L.brazoPoste': [150, 170], 'R.brazoPoste': [10, 30] } },
  // Lote 7. Banderas horizontales: brazos contra el poste y agarre como la encogida (decisión del jefe, lote 6).
  straddleflag: { lote: 'lote7 #118', todo: { agarre: [3.6, 4.0], codo: [0, 5], elev: [-20, -3], tronco: [80, 95], cadera: [-10, 10], abdCadera: [45, 60], rodilla: [0, 5], tobillo: [-45, -30], 'L.brazoPoste': [150, 170], 'R.brazoPoste': [10, 30] } },
  flag: { lote: 'lote7 #119', todo: { agarre: [3.6, 4.0], codo: [0, 5], elev: [-20, -3], tronco: [80, 95], cadera: [-10, 10], abdCadera: [0, 5], rodilla: [0, 5], tobillo: [-45, -30], 'L.brazoPoste': [150, 170], 'R.brazoPoste': [10, 30] } },
  // El codo baja parejo con u ('0.5' en el medio): el último tramo (de 40 a 0) no puede ir de golpe.
  negpull: { lote: 'lote7 #120', todo: { agarre: [1.35, 2.0], elev: [-20, -3], cadera: [0, 15] }, A: { codo: [120, 140], hombro: [0, 20] }, '0.5': { codo: [60, 80] }, '0.8': { codo: [25, 40] }, B: { codo: [0, 5], hombro: [170, 180] } },
  hollow: { lote: 'lote7 #121', todo: { pelvis: [-25, -15], lumbar: [-5, 5], dorsal: [15, 25], pro: [5, 20], hombro: [170, 180], codo: [0, 5], cadera: [20, 40], rodilla: [0, 5], tobillo: [-45, -30] } },
  // Palmada: A y B son el "Abajo"; las fases por u como en el visor (Empuje 0–0,3, Vuelo 0,3–0,5, Caída 0,5–0,7, Bajada 0,7–1).
  // Palmada (jefe, lote 7): queda a 30/10; desde ahí el pecho se ve 17 (<20) y se ven el tríceps y los hombros: excepción aprobada.
  clappush: { lote: 'lote7 #122', todo: { cadera: [-5, 10], lumbar: [-10, 5], tronco: [70, 85] }, A: { codo: [90, 110], codoTorso: [30, 60], agarre: [1.0, 1.3] }, '0.3': { codo: [0, 5], agarre: [1.0, 1.3] }, '0.4': { codo: [0, 20], hombro: [60, 90], agarre: [0, 0.3] }, '0.55': { codo: [15, 40], agarre: [1.0, 1.3] }, '0.7': { codo: [15, 40] }, B: { codo: [90, 110], codoTorso: [30, 60] } },
  // Sissy: el tobillo de la ficha (−20 a −40) es el del "Arriba", en puntas. Abajo la tibia va casi horizontal y el talón sube más
  // (el tobillo a 7,5 del piso), así que contra la tibia el pie da +15: ahí no se mide.
  sissy: { lote: 'lote7 #123', todo: { cadera: [-5, 5], lumbar: [-5, 5], pies: [0.8, 1.0] }, A: { tobillo: [-40, -20], rodilla: [0, 5] }, B: { rodilla: [90, 130], tronco: [30, 60] } },
  // Salto al cajón (solo de ida): A la carga, 0.3 el despegue en puntas, B arriba del cajón (los dos pies a la vez, en media sentadilla).
  boxjump: { lote: 'lote7 #124', todo: { lumbar: [-5, 5], codo: [0, 10] }, A: { rodilla: [50, 80], cadera: [60, 90], tronco: [30, 45], hombro: [-60, -30] }, '0.3': { tobillo: [-40, -30], rodilla: [0, 10], cadera: [0, 10], hombro: [150, 180] }, B: { rodilla: [50, 90], cadera: [50, 90], tronco: [20, 40], hombro: [80, 100] } },
  // Sentadilla con salto: los pies a 1,0 de los hombros (1,8 de la cadera); 0.65 el despegue; B arriba, en el aire. La caída es el
  // impulso al revés (el visor va de 1 a 0).
  jumpsquat: { lote: 'lote7 #125', todo: { pies: [1.7, 1.9], lumbar: [-5, 5], codo: [0, 10] }, A: { rodilla: [70, 100], cadera: [70, 100], tronco: [30, 45], hombro: [-60, -30] }, '0.65': { rodilla: [0, 10], cadera: [0, 10], hombro: [150, 180] }, B: { tobillo: [-45, -30], rodilla: [0, 10], cadera: [0, 10] } },
  kbswing: { lote: 'lote7 #126', todo: { codo: [0, 5], agarre: [0.3, 0.5], pies: [1.8, 2.3], lumbar: [-10, 10] }, A: { cadera: [70, 100], rodilla: [15, 30], tobillo: [0, 10], tronco: [50, 75] }, B: { cadera: [-5, 5], rodilla: [0, 5], hombro: [70, 90] } },
  // Nórdico (aprobado por el jefe, lote 7): abajo la rodilla queda en ~28 (dentro de la tolerancia de 0–20): con la mano en el piso y el codo a 30–60, el cuerpo no
  // baja más; para la rodilla en 0–20 las manos tendrían que ir muy adelante de los hombros.
  nordic: { lote: 'lote7 #127', todo: { cadera: [-5, 10], lumbar: [-5, 5] }, A: { rodilla: [85, 95], tronco: [0, 5] }, '0.5': { rodilla: [40, 60] }, B: { rodilla: [0, 20], codo: [30, 60] } },
  // Copenhague larga (tobillo en el banco), sobre el antebrazo derecho: el codo derecho bajo el hombro (codoTorso ~90).
  copenhagen: { lote: 'lote7 #128', todo: { tronco: [85, 95], giro: [-5, 5], lumbar: [-5, 5], 'L.cadera': [-5, 5], 'L.rodilla': [0, 5], 'R.rodilla': [0, 10], 'R.codoTorso': [80, 100], 'R.codo': [80, 100] } },
  pallof: { lote: 'lote7 #129', todo: { giro: [-5, 5], lumbar: [-5, 5], rodilla: [10, 20], cadera: [5, 15], agarre: [0.2, 0.4], pies: [1.7, 1.9] }, A: { codo: [110, 130], hombro: [20, 40] }, B: { codo: [0, 5], hombro: [85, 95] } },
  // Balón medicinal: el balón cuelga 6,5 más allá de las manos (equipo con "sigue"), así abajo toca el piso delante de los pies.
  medslam: { lote: 'lote7 #130', todo: { agarre: [0.7, 0.9], pies: [1.8, 2.2], lumbar: [-10, 5], codo: [0, 15] }, A: { hombro: [170, 180], cadera: [-5, 10], rodilla: [0, 10] }, B: { cadera: [60, 90], rodilla: [40, 70], tronco: [50, 70], dorsal: [10, 20] } },
  // Paseo del granjero: camina en el lugar como una vuelta entera (D.ciclo). La pierna que pasa dobla la rodilla hasta ~32 (los 0–30 de la
  // ficha son con ±10): con el pie apenas despegado del piso no se puede pasar con menos.
  farmer: { lote: 'lote7 #131', todo: { codo: [0, 5], hombro: [-5, 5], codoTorso: [5, 15], tronco: [0, 5], dorsal: [0, 15], pelvis: [-5, 5], pro: [-10, 0], elev: [-10, 0], cadera: [-10, 20], rodilla: [0, 30] } },
  // Isométrico de cuello, la dirección frontal (la que muestra el dibujo): la palma izquierda en la frente; la cámara de atrás, del lado de esa mano.
  neckiso: { lote: 'lote7 #132', todo: { tronco: [0, 5], cuello: [-5, 5], 'L.hombro': [80, 100], 'R.hombro': [-5, 10], elev: [-5, 5], pro: [-5, 5] } },
  // Sentadilla española: la banda va fija (con la tibia vertical y el tobillo quieto la rodilla no se mueve), por fuera de las rodillas y
  // cruzando por detrás. A y B: dos alturas del sostén (rodilla 70 y 80).
  spansq: { lote: 'lote7 #133', todo: { pies: [0.8, 1.0], apertura: [0, 10], tobillo: [0, 10], rodilla: [70, 90], cadera: [70, 90], tronco: [10, 30], lumbar: [-5, 5] } },
  // Elevación de tibial: el pie gira sobre el talón (fijo en el piso). Con la cabeza de este muñeco (radio 7,5) la nuca toca la pared
  // con el cuello flexionado ~29 (la ficha no lo pide neutro; lo que pide es la cabeza, los hombros y la cola apoyados).
  tibraise: { lote: 'lote7 #134', todo: { tronco: [10, 20], rodilla: [0, 10], cadera: [0, 10] }, A: { tobillo: [-20, -10] }, B: { tobillo: [15, 25] } },
  // Gemelo a una pierna: con la punta arriba el pie se apoya en el borde por la base de los dedos; con la punta abajo, en la punta.
  slcalf: { lote: 'lote7 #135', todo: { tronco: [0, 5], 'L.rodilla': [0, 5], 'L.cadera': [-5, 5], 'R.cadera': [-5, 5], 'R.rodilla': [70, 100] }, A: { 'L.tobillo': [15, 25] }, B: { 'L.tobillo': [-45, -35] } },
  // Equilibrio a una pierna: la cámara de atrás y al costado, donde se ven la rodilla arriba y el gemelo de la pierna de apoyo (de frente
  // se pintaba el de la libre).
  slbal: { lote: 'lote7 #136', todo: { tronco: [0, 5], pelvis: [-5, 5], 'L.rodilla': [5, 15], 'L.cadera': [-5, 5], 'L.apertura': [0, 10], 'R.cadera': [80, 100], 'R.rodilla': [80, 100], hombro: [0, 20], codoTorso: [10, 30] } },
  // Rodilla a la pared: la pared va donde toca la rodilla con el tobillo a 39; con el pie de este muñeco (7 del tobillo a la punta) la
  // punta queda a ~7 de la pared (~15 cm, no 10): se priorizó el tobillo de la prueba. Las manos a 19 del centro (más juntas, el codo pasa de 150).
  kneewall: { lote: 'lote7 #137', todo: { tronco: [10, 20], 'L.apertura': [0, 15], 'L.rodillaPie': [0, 10] }, B: { 'L.tobillo': [35, 45], 'L.rodilla': [60, 90] } },
  // Puente a una pierna: la cabeza apoyada con el cuello flexionado ~34 (el cuerpo sube a ~17 del piso). La apertura del pie no se mide
  // boca arriba (el marco de medir es el del pecho).
  slbridge: { lote: 'lote8 #138', todo: { 'L.rodilla': [80, 100], 'L.cadera': [-5, 0], 'R.cadera': [-5, 0], 'R.rodilla': [0, 5], 'R.tobillo': [-20, 0], pelvis: [-10, 0], lumbar: [-10, 10] } },
  // Plancha lateral: con el brazo de apoyo a plomo quedaría a ~75 del tronco (el cuerpo sube ~15); el codo va ~2 más hacia la cabeza
  // que el hombro (dentro de los 10 de la ficha) y queda a ~85. El otro brazo, estirado arriba en línea (abducción 170–180).
  sidepl: { lote: 'lote8 #139', todo: { cadera: [-5, 5], rodilla: [0, 5], lumbar: [-5, 5], cuello: [-10, 10], 'R.codoTorso': [80, 100], 'L.codo': [0, 10] } },
  // Bird dog: con este muñeco el brazo es más largo que el muslo más la rodilla y el tronco sube ~16 hacia la cabeza; cadera (82) y
  // hombro (85) quedan dentro de los ±10 de 90, con la rodilla a 100 para que la tibia quede en el piso.
  birddog: { lote: 'lote8 #140', todo: { lumbar: [-5, 5], pelvis: [-5, 5], 'L.cadera': [80, 100], 'L.rodilla': [80, 100], 'R.hombro': [80, 100], 'R.codo': [0, 5], 'L.codo': [0, 5] }, A: { 'L.hombro': [80, 100], 'R.cadera': [80, 100], 'R.rodilla': [80, 100] }, B: { 'L.hombro': [160, 180], 'R.cadera': [-5, 0], 'R.rodilla': [0, 5], 'R.tobillo': [0, 10] } },
  // Curl-up: con la cabeza de este muñeco (radio 7,5) apoyada, el cuello queda en ~15 de flexión, y va en bloque (no cambia entre
  // abajo y arriba). Arriba los hombros suben ~1,6 (≈3,5 cm): la dorsal a 12 y el tronco rota 4 sobre la pelvis (la dorsal sola
  // no levanta los hombros: el motor mantiene la cuerda del tronco). Cadera 43 y rodilla 107: con el pie apoyado no dan las dos en rango.
  curlup: { lote: 'lote8 #141', todo: { lumbar: [-5, 5], pelvis: [-10, 0], cuello: [-10, 10], 'L.cadera': [45, 60], 'L.rodilla': [80, 100], 'R.cadera': [-5, 5], 'R.rodilla': [0, 5] }, A: { dorsal: [0, 5] }, B: { dorsal: [5, 15] } },
  // Biering-Sørensen: B, el tronco cede 3 (el sostén respira).
  biering: { lote: 'lote8 #142', todo: { tronco: [85, 95], cadera: [-5, 5], rodilla: [0, 5], lumbar: [-5, 5], pelvis: [-5, 5], cuello: [-10, 10] } },
  // Colgado activo: la barra a 114 (no a 100 como en las dominadas): con las piernas estiradas los pies quedaban a ras del piso
  // y se leía parado agarrado a la barra. B: las escápulas bajan 4 más y el cuerpo sube ~0,6.
  deadhang: { lote: 'lote8 #143', todo: { agarre: [1.0, 1.2], codo: [0, 5], hombro: [170, 180], elev: [-15, -5], pelvis: [-10, 0], cadera: [0, 10], rodilla: [0, 5] } },
  // Rotación externa con banda: el codo fijo (la pista del codo apunta al codo de la ficha); el ángulo del codo va de ~94 a ~83
  // porque el brazo tiene 6 de abducción. Adentro 40 de rotación interna, afuera 60 de externa.
  extrot: { lote: 'lote8 #144', todo: { giro: [-5, 5], 'R.codo': [80, 100], 'R.codoTorso': [0, 10], 'R.hombro': [-5, 10], 'R.elev': [-10, 0], tronco: [0, 5], pies: [1.7, 1.9] } },
  // Deslizamiento en la pared: la espalda, la cola y la cabeza contra la pared, rodillas a 15. W = abducción 85 (codoTorso) con el codo a 90;
  // Y = el brazo hombro → mano a ~160 de la vertical (brazoPoste: codoTorso no mide arriba de 90) con el codo a ~15.
  wallslide: { lote: 'lote8 #145', todo: { rodilla: [10, 20], tronco: [0, 10], pelvis: [-10, 0] }, A: { codoTorso: [80, 90], codo: [80, 100] }, B: { brazoPoste: [150, 170], codo: [0, 20] } },
  // Salto vertical con contramovimiento (solo de ida): A parado, 0.22 la carga, 0.46 el despegue, 0.6 arriba en el aire, B la caída sostenida.
  cmj: { lote: 'lote8 #146', todo: { pies: [0.8, 1.0], lumbar: [-5, 5], codo: [0, 10] }, '0.22': { rodilla: [60, 90], cadera: [60, 90], tronco: [30, 45], hombro: [-60, -30] }, '0.46': { tobillo: [-35, -25], rodilla: [0, 10], cadera: [0, 10], hombro: [160, 180] }, '0.6': { tobillo: [-45, -30], rodilla: [0, 5], cadera: [0, 5], hombro: [160, 180] }, B: { rodilla: [40, 80], cadera: [40, 80], tronco: [20, 40] } },
  // Salto en largo (solo de ida): 0.2 la carga, 0.44 el despegue (el cuerpo inclinado 40), 0.58 el vuelo con las rodillas al pecho,
  // B la caída sostenida con los dos pies a la vez. La tabla lleva la z del tobillo en el piso y la de la cadera en el aire.
  broadjump: { lote: 'lote8 #147', todo: { pies: [1.7, 1.9], lumbar: [-5, 5], codo: [0, 10] }, '0.2': { hombro: [-70, -45], cadera: [70, 100], rodilla: [60, 90], tronco: [45, 60] }, '0.44': { rodilla: [0, 10], cadera: [0, 10], tronco: [35, 45], hombro: [120, 160], tobillo: [-40, -20] }, '0.58': { cadera: [60, 90], rodilla: [60, 100] }, B: { rodilla: [60, 90], cadera: [60, 90], tronco: [30, 45], hombro: [60, 100] } },
  // Saltitos de tobillo (en bucle): A y B el contacto en la parte delantera del pie (el talón a ~0,8 del piso), 0.5 arriba (la punta a ~4).
  // Cámara de atrás (120/8) por el gemelo.
  pogo: { lote: 'lote8 #148', todo: { rodilla: [0, 15], cadera: [0, 10], tronco: [0, 5], hombro: [0, 15], codo: [30, 90], pies: [0.8, 1.0] }, A: { tobillo: [0, 10] }, '0.5': { tobillo: [-45, -30] } },
  // Saltos de patinador (en bucle): A sobre la izquierda, 0.125 el despegue, 0.25 en el aire, 0.375 cae sobre la derecha, 0.5 el espejo de A.
  // La pierna libre cruza por detrás (aducción 30, cadera −2 contra el tronco). Cámara 3/4 de frente.
  skater: { lote: 'lote8 #149', todo: { hombro: [30, 60], lumbar: [-5, 5] }, A: { 'L.rodilla': [40, 70], 'L.cadera': [40, 70], tronco: [20, 40], 'R.abdCadera': [-40, -20], 'R.cadera': [-20, 0], 'R.rodilla': [30, 60] }, '0.125': { 'L.rodilla': [0, 20], 'L.cadera': [0, 20] }, '0.375': { 'R.rodilla': [20, 60] }, '0.5': { 'R.rodilla': [40, 70], 'R.cadera': [40, 70], tronco: [20, 40], 'L.abdCadera': [-40, -20], 'L.cadera': [-20, 0], 'L.rodilla': [30, 60] } },
  // Burpee (solo de ida): A parado, 0.2 la sentadilla con las manos en el piso (el tronco se busca para que la mano llegue casi estirada),
  // 0.33–0.45 la plancha alta (el tronco se busca para que el brazo llegue con la mano 5 delante del hombro), 0.6–0.7 los pies adentro,
  // 0.85 la carga, B en el aire con los brazos arriba.
  burpee: { lote: 'lote8 #150', todo: { lumbar: [-5, 5] }, A: { rodilla: [0, 5], cadera: [0, 5] }, '0.2': { cadera: [100, 130], rodilla: [110, 140], codo: [0, 10] }, '0.4': { cadera: [-10, 5], rodilla: [0, 10], hombro: [80, 95], codo: [0, 10] }, '0.65': { cadera: [100, 130] }, '0.93': { hombro: [160, 180], rodilla: [0, 10] }, B: { hombro: [160, 180], tobillo: [-45, -30] } },
  // Saltar la soga (en bucle): A el contacto en la parte delantera del pie, 0.5 arriba (la punta a ~2 del piso) con la soga debajo.
  // La soga es equipo nuevo del motor ('soga'): gira con u. Cámara de atrás (125/8) por el gemelo.
  jumprope: { lote: 'lote8 #151', todo: { rodilla: [5, 20], cadera: [0, 10], tronco: [0, 5], codo: [30, 60], hombro: [0, 20] }, A: { tobillo: [0, 10] }, '0.5': { tobillo: [-45, -30] } },
  // Caminata de oso (en bucle, al trote, en el lugar): 0.25 la mano izquierda y el pie derecho a mitad del apoyo. Las rodillas a ~2,5 del piso.
  // El tronco queda a ~78 (no 85–95): con estos brazos y muslos, el hombro queda más alto que la cadera; pasa con ±10.
  bearcrawl: { lote: 'lote8 #152', todo: { tronco: [85, 95], lumbar: [-5, 5], pelvis: [-5, 5] }, '0.25': { 'L.hombro': [85, 95], 'L.codo': [0, 10], 'R.cadera': [85, 95], 'R.rodilla': [90, 100], 'R.tobillo': [20, 40] }, '0.75': { 'R.hombro': [85, 95], 'L.cadera': [85, 95], 'L.rodilla': [90, 100], 'L.tobillo': [20, 40] } },
  // Skipping (en bucle): A la rodilla izquierda arriba y el brazo derecho adelante; 0.5 el espejo. El apoyo en la punta (el talón a ~3 del piso).
  highknees: { lote: 'lote8 #153', todo: { tronco: [0, 10], codo: [80, 100], lumbar: [-5, 5] }, A: { 'L.cadera': [80, 100], 'L.rodilla': [80, 110], 'L.tobillo': [0, 15], 'R.rodilla': [0, 15], 'R.cadera': [-10, 0], 'R.hombro': [40, 70], 'L.hombro': [-50, -30] }, '0.5': { 'R.cadera': [80, 100], 'R.rodilla': [80, 110], 'R.tobillo': [0, 15], 'L.rodilla': [0, 15], 'L.cadera': [-10, 0], 'L.hombro': [40, 70], 'R.hombro': [-50, -30] } },
  // Sprint (aceleración, en bucle): A el despegue de la izquierda (la extensión triple) con la rodilla derecha arriba y adelante, la tibia como el tronco; 0.5 el espejo.
  // La cadera de la pierna que avanza queda a ~99 contra el tronco (la ficha pide 60–90, pasa con ±10): más baja, el pie que avanza toca el piso antes que la punta del que despega.
  sprint: { lote: 'lote8 #154', todo: { tronco: [30, 45], lumbar: [-5, 5], codo: [70, 100] }, A: { 'L.cadera': [-20, -10], 'L.rodilla': [0, 15], 'L.tobillo': [-40, -20], 'R.cadera': [60, 90], 'R.rodilla': [90, 120], 'R.tobillo': [0, 15], 'L.hombro': [60, 90], 'R.hombro': [-60, -40] }, '0.5': { 'R.cadera': [-20, -10], 'R.rodilla': [0, 15], 'R.tobillo': [-40, -20], 'L.cadera': [60, 90], 'L.rodilla': [90, 120], 'L.tobillo': [0, 15], 'R.hombro': [60, 90], 'L.hombro': [-60, -40] } },
};
