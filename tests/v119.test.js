'use strict';
/* v119: la progresión ya viene puesta, "Desafiar" 1 contra 1, "+2 FUE" en la carta y el Camino al próximo rango. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { cargarApp, RAIZ } = require('./cargar.js');

/* una sola carga para todo el archivo (los js/ del 3D tardan en Node); cada prueba arranca con los datos en cero */
let ctx = null;
function app(perfil) {
  if (!ctx) {
    ctx = cargarApp({ antes(s) { const orig = s.document.querySelector, cache = {}; s.document.querySelector = sel => cache[sel] || (cache[sel] = orig(sel)); } }).ctx;
    /* L(días atrás, ejercicio, [[kg,reps,rir?],…], extra) agrega un entreno */
    vm.runInContext(`var nn=0;function L(d,ex,s,o){db.logs.push(Object.assign({id:'l'+(++nn),date:addDays(today(),-d),name:'x',dur:50,entries:[{ex,sets:s.map(q=>({kg:q[0],reps:q[1],rir:q[2]==null?undefined:q[2],done:true}))}],prs:[]},o||{}));DATA_V++;}`, ctx);
  }
  const run = code => { const r = vm.runInContext(code, ctx); return r && typeof r === 'object' ? JSON.parse(JSON.stringify(r)) : r; };
  run('__reloj=0;S.modal=S.m2=S.social=null;db=normalize({profile:' + JSON.stringify(Object.assign({ sex: 'm', age: 25, height: 178, weight: 75, goal: 'recomp', nick: 'prueba', sports: [], week: {}, activity: 'auto' }, perfil)) + '});MEMO=null;DATA_V++;');
  return run;
}
const texto = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const RUT = `db.routines=[{id:'r1',name:'Empuje',days:[],items:[{ex:'bench',sets:3,reps:8}]}];`;

/* ---------- progresión ---------- */
test('v119: el entreno arranca con la meta ya puesta en las series, sin tocar nada', () => {
  const run = app(); run(RUT + `L(3,'bench',[[60,8],[60,8],[60,8]],{routineId:'r1'});startSession('r1');`);
  assert.deepEqual(run('db.active.entries[0].sets.map(s=>[+s.kg,+s.reps,!!s.done])'), [[62.5, 8, false], [62.5, 8, false], [62.5, 8, false]]);
  assert.match(texto(run('goalBox(db.active.entries[0],0)')), /Ya puesta · \+2,5 kg 62,5 kg × 8 reps Repetir la última/);
});

test('v119: "Repetir la última" vuelve a lo anterior y otro toque repone la meta; las series hechas no se tocan', () => {
  const run = app(); run(RUT + `L(3,'bench',[[60,8],[60,8],[60,8]],{routineId:'r1'});startSession('r1');db.active.entries[0].sets[0].done=true;`);
  run(`ACTIONS.goalTog('',{dataset:{e:'0'}})`);
  assert.deepEqual(run('db.active.entries[0].sets.map(s=>+s.kg)'), [62.5, 60, 60]);
  run(`ACTIONS.goalTog('',{dataset:{e:'0'}})`);
  assert.deepEqual(run('db.active.entries[0].sets.map(s=>+s.kg)'), [62.5, 62.5, 62.5]);
});

test('v119: si no completaste, repite el peso; si te sobraba, sube doble; si llegaste al fallo, suma una repetición', () => {
  let run = app(); run(`L(3,'bench',[[60,8],[60,7],[60,6]])`);
  assert.deepEqual(run(`goalFor('bench',8,null,3).sets.map(s=>[s.kg,s.reps])`), [[60, 8], [60, 8], [60, 8]]);
  run = app(); run(`L(3,'bench',[[60,8,3],[60,8,4],[60,8,3]])`);
  assert.equal(run(`goalFor('bench',8,null,3).kg`), 65);
  run = app(); run(`L(3,'bench',[[60,8,0],[60,8,0],[60,8,0]])`);
  assert.deepEqual(run(`(g=>[g.kg,g.reps])(goalFor('bench',8,null,3))`), [60, 9]);
});

test('v119: la pirámide conserva su forma', () => {
  const run = app(); run(`L(3,'bench',[[50,8],[60,8],[70,8]])`);
  assert.deepEqual(run(`goalFor('bench',8,null,3).sets.map(s=>s.kg)`), [52.5, 62.5, 72.5]);
});

test('v119: parte de la misma rutina, no del último día con otras repeticiones', () => {
  const run = app(); run(`L(6,'bench',[[80,5],[80,5],[80,5]],{routineId:'pesada'});L(2,'bench',[[60,12],[60,12],[60,12]],{routineId:'volumen'})`);
  assert.equal(run(`goalFor('bench',5,'pesada',3).kg`), 82.5);
  assert.equal(run(`goalFor('bench',12,'volumen',3).kg`), 62.5);
});

test('v119: una semana liviana no baja el peso de la siguiente', () => {
  const run = app(); run(`L(9,'bench',[[80,5],[80,5]]);L(2,'bench',[[72.5,5],[72.5,5]],{light:1})`);
  assert.equal(run(`goalFor('bench',5,null,2).kg`), 82.5);
});

test('v119: después de más de 4 semanas vuelve con el mismo peso', () => {
  const run = app(); run(`L(40,'bench',[[80,5],[80,5]])`);
  const g = run(`goalFor('bench',5,null,2)`);
  assert.equal(g.kg, 80); assert.match(g.why, /volvés después de 6 semanas/);
});

test('v119: el plan "cambiar repeticiones" no rebota ni se acumula entre un entreno y el otro', () => {
  const run = app();
  run(`L(5,'bench',[[80,5],[80,5]]);db.settings.fix={bench:{k:'reps',from:addDays(today(),-3),until:addDays(today(),18)}};DATA_V++;`);
  const a = run(`goalFor('bench',5,null,2)`); assert.equal(a.reps, 10); assert.equal(a.kg, 67.5);
  run(`L(1,'bench',[[67.5,10],[67.5,10]])`);
  const b = run(`goalFor('bench',5,null,2)`); assert.equal(b.reps, 10); assert.equal(b.kg, 70);
});

test('v119: sin historia no inventa una meta; dominadas y tiempo suben de a poco', () => {
  const run = app();
  assert.equal(run(`goalFor('bench',8,null,3)`), null);
  run(`L(2,'pullup',[[0,8],[0,7],[0,6]]);L(2,'plank',[[0,40],[0,30]])`);
  assert.deepEqual(run(`goalFor('pullup',8,null,3).sets.map(s=>s.reps)`), [9, 8, 7]);
  assert.deepEqual(run(`goalFor('plank',40,null,2).sets.map(s=>s.reps)`), [45, 35]);
});

test('v119: la meta se cumple con todas las series, no con la primera', () => {
  const run = app(); run(RUT + `L(3,'bench',[[60,8],[60,8],[60,8]],{routineId:'r1'});startSession('r1');`);
  run('db.active.entries[0].sets[0].done=true'); assert.equal(run('goalMet(db.active.entries[0])'), false);
  run('db.active.entries[0].sets.forEach(s=>s.done=true)'); assert.equal(run('goalMet(db.active.entries[0])'), true);
  run('db.active.entries[0].sets[2].reps=6'); assert.equal(run('goalMet(db.active.entries[0])'), false);
});

test('v119: si dormiste mal, va más liviano y sin meta', () => {
  const run = app(); run(RUT + `L(3,'bench',[[60,8],[60,8],[60,8]],{routineId:'r1'});db.settings.sleep={[today()]:1};startSession('r1');`);
  assert.equal(run('db.active.entries[0].goal||null'), null);
  assert.ok(run('db.active.entries[0].sets.every(s=>+s.kg<60)'));
});

/* ---------- carta ---------- */
test('v119: la carta muestra lo que subiste en 7 días y no lo que ya tenías', () => {
  const run = app(); run(`L(20,'bench',[[60,5]]);L(20,'squat',[[90,5]]);`);
  assert.deepEqual(run('cardUps()'), {});
  run(`L(1,'bench',[[80,5]])`);
  const u = run('cardUps()'); assert.ok(u.EMP > 0); assert.equal(u.PIE, undefined);
  assert.match(texto(run('upsHTML(cardUps())')), new RegExp('Tu carta subió .*\\+' + u.EMP + ' EMP'));
  assert.equal(run('upsHTML({})'), '');
});

/* ---------- camino al próximo rango ---------- */
/* una marca que sube `paso` kg por semana durante n semanas, con un poco de ruido */
const serie = (ex, kg0, paso, n) => `for(let i=0;i<${n};i++)L((${n}-1-i)*7+1,'${ex}',[[${kg0}+${paso}*i+(i%2?.5:-.5),5]]);`;

test('v119: con una suba pareja estima un rango de meses, y el real cae adentro', () => {
  const run = app(); run(serie('bench', 70, 0.5, 14));
  const r = run(`ritmo('bench')`); assert.equal(r.k, 'ok');
  const paso = run(`e1(exById('bench'),1,5)`) * 0.5;
  const [a, b] = run(`(r=>semanasA(r,r.base+${paso}*10))(ritmo('bench'))`);
  assert.ok(a <= 10 && b >= 10, `10 semanas debería estar entre ${a} y ${b}`);
  assert.ok(b > a);
  assert.match(texto(run(`llegada(exById('bench'),Math.floor(curV(exById('bench')))+1).txt`)), /^A este ritmo (llegás a |falta más de un año)/);
});

test('v119: una marca suelta muy alta casi no mueve la estimación', () => {
  const run = app(); run(serie('bench', 70, 0.5, 14)); const r0 = run(`ritmo('bench').rap`);
  run(`L(30,'bench',[[95,5]])`); const r1 = run(`ritmo('bench').rap`);
  assert.ok(Math.abs(r1 - r0) / r0 < 0.5, r0 + ' → ' + r1);
});

test('v119: si no hay con qué estimar, lo dice y no da fecha', () => {
  const run = app(), ll = () => run(`llegada(exById('bench'),Math.floor(curV(exById('bench')))+1)`);
  assert.equal(ll(), null);
  run(`L(2,'bench',[[60,5]])`); assert.match(ll().txt, /Con 3 entrenos más te estimo/); assert.ok(!ll().ok);
  const q = app(); q(serie('bench', 70, 0, 10)); assert.match(q(`llegada(exById('bench'),12)`).txt, /viene pareja/);
  const v = app(); v(`for(let i=0;i<8;i++)L(40+i*7,'bench',[[80-i,5]])`); assert.match(v(`llegada(exById('bench'),12)`).txt, /más de 4 semanas/);
});

test('v119: los meses se leen bien, también al cruzar de año', () => {
  const run = app(); run(`{const D=Date;globalThis.Date=class extends D{constructor(...a){if(a.length)super(...a);else super(2026,10,10,12);}};globalThis.__D=D;}`);
  try {
  assert.equal(run('mesesTxt([1,2])'), 'este mes');
  assert.equal(run('mesesTxt([4,5])'), 'en diciembre');
  assert.equal(run('mesesTxt([17,22])'), 'entre marzo y abril');
  assert.equal(run('mesesTxt([17,null])'), 'no antes de marzo');
  assert.equal(run('mesesTxt([50,52])'), 'entre octubre y noviembre de 2027');
  } finally { run('globalThis.Date=__D;0'); }
});

test('v119: la barra parte del próximo nivel, da el mismo rango que daría la marca y no guarda nada', () => {
  const run = app(); run(serie('bench', 70, 0.5, 14) + `L(3,'squat',[[100,5]]);L(3,'deadlift',[[120,5]]);`);
  const antes = run('JSON.stringify([db.logs,db.tests,db.goals])');
  const L0 = run(`levelIdx(exById('bench'),bestE1('bench').e)`);
  const d = run(`Object.assign({id:'bench'},simNew('bench'))`);
  assert.equal(run(`levelIdx(exById('bench'),e1(exById('bench'),${d.v},${d.reps}))`), L0 + 1);
  const m = run(`simLims(exById('bench'),${JSON.stringify(d)})`), top = JSON.stringify(Object.assign({}, d, { v: m.hi }));
  const sim = run(`(e=>{const r=rangosCon({bench:e});return[r.gl.Pecho.v,r.ov.v||r.ov.L];})(simE(exById('bench'),${top}))`);
  const html = run(`simOut(${top})`); assert.match(html, /cam-r up/);
  assert.equal(run('JSON.stringify([db.logs,db.tests,db.goals])'), antes);
  run(`db.tests=[{id:'t',date:today(),ex:'bench',kg:${m.hi},reps:${d.reps}}];DATA_V++;`);
  assert.deepEqual(run(`[groupLevels().Pecho.v,overall().v||overall().L]`), sim);
});

test('v119: la ventana abre en todos los ejercicios con rango, con y sin marca, sin números rotos', () => {
  for (const con of [false, true]) {
    const mal = app()(`(()=>{const mal=[];for(const ex of EX){if(!hasRank(ex))continue;db.logs=[];if(${con})L(2,ex.id,[[ex.sk||ex.bw?0:40,5]]);else DATA_V++;
      const h=caminoHTML(Object.assign({id:ex.id},simNew(ex.id)));if(!h||/NaN|undefined|Infinity|null/.test(h))mal.push(ex.id);}return mal.join(' ');})()`);
    assert.equal(mal, '');
  }
});

test('v119: un objetivo ya pasado no se muestra como pendiente', () => {
  const run = app(); run(`L(2,'bench',[[100,5]]);db.goals=[{id:'g',ex:'bench',L:3,v0:1,since:today()}];`);
  assert.equal(run('goalAct().length'), 0);
  assert.match(texto(run('goalsCard()')), /Cumplidos .*¡Cumplido el/);
  assert.equal(run('goalsCard(true)'), '');
});

/* ---------- desafíos ---------- */
const SOC = `S.social={me:{user_id:'me',nick:'Yo'},friends:[{user_id:'u1',nick:'Sofi'},{user_id:'u2',nick:'Leo'}],req:[],posts:[],comps:[
 {id:'d1',name:'1 contra 1',metric:'w',end_day:addDays(today(),3),owner:'me',swole_comp_member:[{user_id:'me',nick:'Yo',joined:true,score:2},{user_id:'u1',nick:'Sofi',joined:true,score:1}]},
 {id:'t1',name:'Verano',metric:'w',end_day:addDays(today(),3),owner:'me',swole_comp_member:[{user_id:'me',nick:'Yo',joined:true,score:2},{user_id:'u1',nick:'Sofi',joined:true,score:1},{user_id:'u2',nick:'Leo',joined:true,score:1}]}]};`;
test('v119: un desafío es un torneo de dos; con uno en curso no se abre otro con la misma persona', () => {
  const run = app(); run(SOC);
  assert.equal(run('!!duelOf(S.social.comps[0])'), true);
  assert.equal(run('!!duelOf(S.social.comps[1])'), false);
  assert.match(run(`duelBtn({user_id:'u1'})`), /Ver el desafío en curso/);
  assert.match(run(`duelBtn({user_id:'u2'})`), /Desafiar/);
  assert.equal(run(`duelBtn({user_id:'otro'})`), '');
});

/* ---------- limpieza ---------- */
test('v119: lo viejo no quedó dando vueltas y el archivo nuevo entra sin conexión', () => {
  const lee = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
  const js = fs.readdirSync(path.join(RAIZ, 'js')).map(f => lee('js/' + f)).join('\n');
  for (const n of ['radialHTML', 'rtLayout', 'nextRankHint', 'goalUse', 'stdForOld', 'feedOld']) assert.ok(!js.includes(n), n);
  assert.doesNotMatch(lee('app.css'), /\.rt-node|#rtSvg|\.goal-sug/);
  assert.match(lee('index.html'), /js\/camino\.js\?v=/);
  assert.match(lee('sw.js'), /\bcamino\b/);

});
