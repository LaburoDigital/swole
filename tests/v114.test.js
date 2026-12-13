'use strict';
/* v114 (Juan probó la v113 en el iPhone):
   - en "Armame una rutina" la barra de abajo (Siguiente) tapaba "¿Qué días entrenás?": la barra queda por encima de la zona segura y abajo
     de la lista hay lugar para ella;
   - la app lo ponía "en pausa" (semana de descarga) sola cada 5 semanas: ahora la semana liviana es solo si la pone a mano;
   - sin rutinas, Inicio ya no muestra un entreno del día: ofrece armar una rutina; al borrar una rutina se va también de los días planeados. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { cargarApp } = require('./cargar.js');

const PERFIL = { sex: 'm', age: 25, height: 178, weight: 75, goal: 'recomp', nick: 'prueba', sports: [], week: {}, activity: 'auto' };
function app() {
  const a = cargarApp({ antes(s) { const orig = s.document.querySelector, cache = {}; s.document.querySelector = sel => cache[sel] || (cache[sel] = orig(sel)); } });
  const run = code => vm.runInContext(code, a.ctx);
  run('db.profile=' + JSON.stringify(PERFIL));
  return { run };
}

test('v114: la barra de abajo de una hoja queda arriba de la zona segura y deja lugar abajo de la lista', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'app.css'), 'utf8');
  assert.match(css, /\.oneh \.msheet \.stick\{bottom:calc\(12px \+ env\(safe-area-inset-bottom,0px\)\)\}/);
  assert.match(css, /\.oneh \.msheet \.mbody:has\(> \.stick\)::after\{content:"";display:block;height:calc\(12px \+ env\(safe-area-inset-bottom,0px\)\)\}/);
  assert.match(css, /\.oneh \.msheet:has\(> \.mbody > \.stick\)\{padding-bottom:8px\}/);
});

test('v114: ninguna rutina pasa sola a semana liviana; se pone y se saca a mano y dura 7 días', () => {
  const { run } = app();
  /* una rutina armada por la app hace 4 y hace 9 semanas: antes caía en descarga sola */
  for (const sem of [4, 9]) {
    run('db.routines=[{id:"g1",name:"A medida",gen:1,since:addDays(today(),-' + (sem * 7 + 2) + '),days:[1,3,5],items:[{ex:"bench",sets:4,reps:8}]}]');
    assert.equal(run('blockWeek(db.routines[0])'), null, 'semana ' + sem);
    assert.doesNotMatch(run('routineCard(db.routines[0])'), /Semana liviana<\/span>|descarga/);
  }
  run('startSession("g1")');
  assert.equal(run('!!db.active.deload'), false);
  run('db.active=null;ACTIONS.rLight("g1")');
  assert.equal(run('db.routines[0].dl'), run('today()'));
  assert.equal(run('blockWeek(db.routines[0]).deload'), true);
  assert.match(run('routineCard(db.routines[0])'), /Semana liviana/);
  run('db.routines[0].dl=addDays(today(),-7)');
  assert.equal(run('blockWeek(db.routines[0])'), null, 'a los 7 días se termina sola');
  run('db.routines[0].dl=today();ACTIONS.rLight("g1")');
  assert.equal(run('db.routines[0].dl'), undefined, 'tocar de nuevo la saca');
});

test('v114: sin rutinas, Inicio ofrece armar una (no un entreno del día); borrar la rutina la saca de los días planeados', () => {
  const { run } = app();
  run('db.routines=[{id:"r1",name:"Mía",days:[0,1,2,3,4,5,6],items:[{ex:"bench",sets:3,reps:8}]}];db.plan[today()]=["r1"];db.plan[addDays(today(),1)]=["r1"];');
  assert.equal(run('plannedFor(today()).length'), 1);
  run('ACTIONS.rDelGo("r1")');
  assert.equal(run('db.routines.length'), 0);
  assert.equal(run('Object.keys(db.plan).length'), 0);
  assert.equal(run('plannedFor(today()).length'), 0);
  assert.equal(run('todayGoHTML()'), '');
  const h = run('todayCard()');
  assert.match(h, /data-a="genOpen"/);
  assert.match(h, /Armame una rutina/);
  assert.doesNotMatch(h, /data-a="todayGo"/);
  assert.match(run('viewInicio()'), /data-a="genOpen"[^>]*>[^<]*<[^>]*>[^<]*<\/svg> Armame una rutina|Todavía no tenés una rutina/);
});
