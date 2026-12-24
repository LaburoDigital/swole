'use strict';
/* v124 (Juan): Élite es el tope, ningún ejercicio con el propio peso se traba antes, y las variantes difíciles valen más que muchas
   repeticiones de una fácil. También las correcciones de los ejercicios y el orden del árbol. */
const test = require('node:test'), assert = require('node:assert/strict'), vm = require('vm');
const { appConPerfil, cargarApp } = require('./cargar.js');
const { g } = appConPerfil(), EX = g('EX'), exById = g('exById'), levelVal = g('levelVal'), e1 = g('e1'), lvlName = g('lvlName'), perfil = g('db').profile;
const con = p => Object.assign(perfil, { sex: 'm', age: 25, weight: 75 }, p);
const niv = (id, r) => { const ex = exById(id); return levelVal(ex, e1(ex, 0, r)); }, nom = (id, r) => lvlName(niv(id, r));

test('v124: la tabla que aprobó Juan (hombre de 75 kg, 25 años)', () => {
  con({});
  for (const [id, r, n] of [['pushup', 10, 'Plata III'], ['pushup', 50, 'Diamante I'], ['pushup', 100, 'Diamante III'], ['pushup', 200, 'Élite'], ['archerpush', 5, 'Campeón I'], ['oapush', 1, 'Campeón II'],
    ['pullup', 10, 'Plata III'], ['pullup', 30, 'Campeón I'], ['pullup', 50, 'Campeón III'], ['pullup', 60, 'Élite'], ['archerpull', 5, 'Campeón II'], ['oapull', 1, 'Campeón III'], ['dips', 80, 'Élite'],
    ['pistol', 1, 'Oro I'], ['lsit', 10, 'Platino III'], ['kneepush', 50, 'Platino III'], ['muscleup', 1, 'Diamante I']]) assert.equal(nom(id, r), n, id + ' ' + r);
  assert.equal(niv('pushup', 5000), niv('pushup', 10000), 'pasado Élite da lo mismo');
});

test('v124: con el propio peso todos llegan a Élite, sin bajar nunca por hacer más, dentro de lo que la app deja cargar', () => {
  for (const p of [{}, { sex: 'f', weight: 58 }, { age: 16, weight: 60 }, { sex: 'x', age: 60, weight: 100 }, { weight: 50 }]) {
    con(p);
    for (const ex of EX.filter(e => g('hasRank')(e) && (e.sk || e.bw))) {
      const tope = ex.time ? 900 : 300; let v0 = -1;
      for (let r = 1; r <= tope; r++) { const v = levelVal(ex, e1(ex, 0, r)); assert.ok(v >= v0 - 1e-9 && v <= 18, ex.id + ' con ' + r); v0 = v; }
      assert.equal(v0, 18, ex.id + ' no llega a Élite ' + JSON.stringify(p));
    }
  }
});

test('v124: 100 flexiones valen menos que 5 arqueras, y esas menos que 1 a un brazo, para cualquier edad, peso y sexo', () => {
  for (const sex of ['m', 'f', 'x']) for (const age of [13, 16, 25, 45, 70]) for (const weight of [40, 60, 80, 120]) {
    con({ sex, age, weight }); const q = JSON.stringify({ sex, age, weight });
    assert.ok(niv('pushup', 100) < niv('archerpush', 5) && niv('archerpush', 5) < niv('oapush', 1), q);
    for (let r = 1; r <= 300; r += 7) { assert.ok(niv('kneepush', r) <= niv('pushup', r), 'de rodillas no vale más: ' + r + ' ' + q); assert.ok(niv('tucklsit', r) <= niv('lsit', r), 'L-sit encogido no vale más ' + r); }
  }
});

test('v124: pasadas las 50, cada flexión suma cada vez menos', () => {
  con({}); const s = [[10, 30], [30, 50], [50, 100], [100, 150], [150, 200]].map(([a, b]) => (niv('pushup', b) - niv('pushup', a)) / (b - a));
  for (let i = 1; i < s.length; i++) assert.ok(s[i] < s[i - 1], 'tramo ' + i + ': ' + s.map(x => x.toFixed(3)));
});

test('v124: las dominadas supinas valen lo mismo que las comunes (no tenían tabla y 10 daban Bronce)', () => {
  con({}); for (const r of [1, 10, 25, 40]) assert.ok(Math.abs(niv('chinup', r) - niv('pullup', r)) < 1e-9, r + ' reps');
});

test('v124: lo que pide cada nivel en dominadas y fondos se cumple con esas repeticiones', () => {
  con({}); for (const id of ['pullup', 'chinup', 'dips']) for (let L = 0; L <= 18; L++) {
    const m = /^(\d+) repeticiones/.exec(g('needTxt')(exById(id), L)); if (!m) continue;
    assert.ok(niv(id, +m[1]) >= L - 1e-6, id + ' ' + m[0] + ' no llega a ' + lvlName(L));
  }
});

test('v124: el orden del árbol, y el muscle-up solo cuenta si lo hiciste', () => {
  const T = id => g('TREE').find(b => b.f === id).ids.map(x => x.split(':')[0]);
  assert.ok(T('legs').indexOf('boxpistol') < T('legs').indexOf('shrimp'));
  assert.ok(T('pull').indexOf('muscleup') < T('pull').indexOf('archerpull'));
  const a = cargarApp(), run = c => vm.runInContext(c, a.ctx);
  run('db.profile={sex:"m",age:25,height:178,weight:75,goal:"recomp",nick:"p",sports:[],week:{},activity:"auto"};db.tests=[{id:"a",date:today(),ex:"archerpull",kg:0,reps:12}];DATA_V++;');
  assert.equal(run('(()=>{const f=findNode("muscleup");return nodeDone(f.b,f.i);})()'), false);
  assert.equal(run('(()=>{const f=findNode("lpullup");return nodeDone(f.b,f.i);})()'), true, 'las más fáciles de la misma línea sí');
});

test('v124: correcciones de los ejercicios', () => {
  const E = exById, cues = id => g('XT')[id].cues.join(' ');
  for (const id of ['squat', 'smithsquat', 'airsquat']) assert.ok(E(id).s.includes('aductores') && !E(id).s.includes('isquios'), id);
  { const m = g('M3D').musc('squat'); assert.ok(m.p.includes('aductores') && !m.s.includes('isquios'), 'el muñeco dice lo mismo que la ficha'); }
  assert.ok(E('deadlift').p.includes('cuadriceps') && !E('deadlift').s.includes('cuadriceps'));
  for (const id of ['tuckbl', 'advbl', 'straddlebl', 'fullbl']) { assert.deepEqual([...E(id).p], ['hombros', 'pecho', 'biceps'], id); assert.ok(E(id).s.includes('dorsales')); assert.match(cues(id), /escápulas neutras/); }
  assert.ok(!E('lsit').p.includes('oblicuos'));
  assert.doesNotMatch(E('impdip').d, /codos se separen/); assert.doesNotMatch(E('pikepush').d, /entre las manos/); assert.doesNotMatch(cues('tuckfl'), /espalda plana/);
  for (const ex of EX) { assert.doesNotMatch(ex.d, /[Pp]reviene|[Dd]escomprime/, ex.id); for (const m of ex.p) assert.ok(!ex.s.includes(m), ex.id + ' repite ' + m); }
});

/* ---------- El árbol (Juan: "no puede ser que lista y árbol sea lo mismo") ---------- */
const conMarcas = l => { const a = cargarApp(), run = c => vm.runInContext(c, a.ctx);
  run('db.profile={sex:"m",age:25,height:178,weight:75,goal:"recomp",nick:"p",sports:[],week:{},activity:"auto"};db.tests=' + JSON.stringify(l.map(([ex, reps], i) => ({ id: 'm' + i, date: '2026-12-20', ex, kg: 0, reps }))) + ';DATA_V++;'); return run; };

test('v124: el árbol dibuja todas las habilidades una sola vez, cada una más arriba que la que la abre', () => {
  const A = g('ARBOL'), P = g('PADRE'), B = g('BROTE'), ids = g('TREE').flatMap(b => b.ids.map(x => x.split(':')[0])), en = A.flatMap(a => Object.keys(a.at));
  assert.deepEqual([...en].sort(), [...ids].sort()); assert.equal(new Set(en).size, en.length);
  for (const a of A) for (const id of Object.keys(a.at)) { assert.ok(exById(id), id);
    for (const p of [...P[id], ...(B[id] ? [B[id]] : [])]) { assert.ok(a.at[p], id + ' sale de ' + p + ', que está en otro árbol'); assert.ok(a.at[p][1] < a.at[id][1], id + ' tiene que ir arriba de ' + p); } }
  const hijos = g('hijosDe'); assert.ok(hijos('pushup').length >= 3 && hijos('pullup').length >= 4 && hijos('plank').length >= 3, 'hay bifurcaciones de verdad');
});

test('v124: en el celu más angosto y en uno común, los círculos del árbol no se pisan', () => {
  for (const [W, m0, d] of [[284, 33, 46], [324, 33, 46], [354, 38, 54]]) for (const a of g('ARBOL')) { const l = Object.entries(a.at).map(([id, [x, y]]) => [id, m0 + (W - 2 * m0) * x / 4, y * 116]);
    l.forEach(([i, x, y], k) => l.slice(k + 1).forEach(([j, x2, y2]) => assert.ok(Math.hypot(x - x2, y - y2) >= d + 2, a.k + ' ' + W + ': ' + i + ' y ' + j))); }
});

test('v124: los caminos se abren por separado y una más difícil solo prueba las que tiene debajo', () => {
  const run = conMarcas([['oapush', 10], ['nordic', 5], ['lsit', 30]]), hecha = id => run('hecha("' + id + '")');
  for (const id of ['archerpush', 'diamond', 'pushup', 'slbridge', 'plank']) assert.ok(hecha(id), id);
  for (const id of ['pppush', 'airsquat', 'hollow', 'fullpl']) assert.ok(!hecha(id), id + ' no se puede dar por hecha');
  const r2 = conMarcas([['pullup', 10], ['dips', 10]]);
  assert.deepEqual(JSON.parse(r2('JSON.stringify(["muscleup","tuckfl","skincat","lpullup","archerpull"].map(x=>nodoVe(x).est))')), ['avail', 'avail', 'avail', 'lock', 'lock']);
  assert.match(r2('arbolCard(nodoVe("archerpull"))'), /Antes: <b>Dominadas en L/);
  assert.deepEqual(JSON.parse(r2('JSON.stringify(lineaDe("planchepush"))')), ['crow', 'pllean', 'tuckpl', 'advpl', 'straddlepl', 'fullpl', 'planchepush']);
});

test('v124: el árbol se ve como árbol y la lista como lista', () => {
  const run = conMarcas([['pushup', 34], ['pullup', 12]]);
  run('ACTIONS.treeOpen();S.modal.k="tiron";S.modal.sel="muscleup"'); const t = run('treeWrap(S.modal)'), l = run('S.modal.view="lista";S.modal.sel=null;treeWrap(S.modal)');
  assert.match(t, /class="ar-r"/); assert.match(t, /ar-h0/); assert.ok(!/undefined|NaN/.test(t + l));
  assert.match(l, /Te toca ahora/); assert.doesNotMatch(l, /ar-r|ar-n/); assert.doesNotMatch(t, /Te toca ahora/);
  assert.match(run('caminosCard()'), new RegExp(' de ' + run('arbolTot().n') + ' habilidades'));
  assert.doesNotMatch(run('Object.keys(SK_LBL).join()'), /agarre|core|rod|isq/);
});

/* ---- Juan probó la copia en el iPhone: el texto de abajo del visor y las imágenes raras ---- */
test('visor: las claves están todas a la vista, primero las de cada fase y después las generales, sin caja con scroll', () => {
  const g = appConPerfil().g, vis = g('visorHTML'), XT = g('XT'), VF = g('VFASES'), esc = g('esc');
  for (const id of Object.keys(g('MKD')).filter(i => VF[i] && XT[i])) {
    const h = vis({ d: { id } });
    for (const c of XT[id].cues) assert.equal(h.split('>' + esc(c) + '<').length, 2, id + ': ' + c);
    assert.ok(!h.includes('id="visCues"'), id);
    if (h.includes('class="vis-cues"') && h.includes('class="vis-todo"')) assert.ok(h.indexOf('class="vis-cues"') < h.indexOf('class="vis-todo"'), id);
  }
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'app.css'), 'utf8');
  assert.ok(!/\.vis-cues\{[^}]*overflow/.test(css) && !/\.vis-cues\{[^}]*mask/.test(css));
});
test('dibujos: la plataforma de las asistidas sube con las rodillas, el atril del banco Scott queda debajo de los brazos y las palancas llegan a las manos', () => {
  const g = appConPerfil().g, M3 = g('M3'), MKD = g('MKD'), de = id => M3.de(MKD[id]);
  const asis = de('assistpull').eq.find(e => e.t === 'losa'); assert.deepEqual([...asis.rel], ['KL', 'KR']);
  const J = M3.joints(de('preacher').A), pad = de('preacher').eq.filter(e => e.t === 'losa').slice(-2);
  for (const p of pad) { const n = p.ejes[1]; assert.ok(n[1] > 0 && n[2] > 0, 'mira hacia arriba y adelante');
    const s = (J.EL[1] - p.c[1]) * n[1] + (J.EL[2] - p.c[2]) * n[2]; assert.ok(s > 1.5 && s < 7, 'el codo apoya: ' + s); }
  for (const id of ['chestpress', 'machpress']) for (const m of ['GL', 'GR']) assert.ok(de(id).eq.some(e => e.t === 'linea' && e.rel === m), id + ' ' + m);
});
