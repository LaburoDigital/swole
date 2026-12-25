'use strict';
/* v117 (Juan, en su iPhone con Safari, "Armame una rutina"): la barra con "Siguiente" era una caja flotante con la mitad izquierda vacía, tapaba
   las tarjetas y asomaban filas por debajo; el encabezado cortaba el subtítulo. Una sola barra para todas las hojas. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { cargarApp } = require('./cargar.js');
const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
const css = leer('app.css');

const PERFIL = { sex: 'm', age: 25, height: 178, weight: 75, goal: 'recomp', nick: 'prueba', sports: [], week: {}, activity: 'auto' };
function app() {
  const a = cargarApp({ antes(s) { const orig = s.document.querySelector, cache = {}; s.document.querySelector = sel => cache[sel] || (cache[sel] = orig(sel)); } });
  const run = code => vm.runInContext(code, a.ctx);
  run('db.profile=' + JSON.stringify(PERFIL));
  run('db.routines=[{id:"r1",name:"Mía",days:[1],items:[{ex:"bench",sets:3,reps:8}]}]');
  return run;
}
/* la barra es lo último de la hoja: si algo viene después, al bajar queda debajo de ella */
const alFinal = h => /<div class="(g2 )?stick">(<button(?:(?!<div).)*<\/button>)+<\/div>$/s.test(h);

test('v117: el paso 1 tiene un solo botón a todo el ancho, sin media barra vacía', () => {
  const run = app(), h = run('ACTIONS.genOpen();genHTML(S.m2.d)');
  assert.match(h, /<div class="stick"><button class="btn pri wide" data-a="genStep" data-v="2">Siguiente<\/button><\/div>$/);
  assert.doesNotMatch(h, /<span><\/span><button class="btn pri"/);
});

test('v117: en todas las hojas con barra, la barra es lo último', () => {
  const run = app();
  run('ACTIONS.genOpen()');
  for (const n of [1, 2, 3]) assert.ok(alFinal(run('S.m2.d.step=' + n + ';genHTML(S.m2.d)')), 'armar rutina, paso ' + n);
  assert.ok(alFinal(run('S.m2.d.plan=genPlan(S.m2.d);S.m2.d.step=4;genHTML(S.m2.d)')), 'armar rutina, paso 4');
  assert.ok(alFinal(run('routineHTML(JSON.parse(JSON.stringify(db.routines[0])))')), 'editar rutina');
  assert.ok(alFinal(run('logEditHTML({name:"x",dur:50,entries:[]})')), 'editar entrenamiento');
  assert.ok(alFinal(run('ACTIONS.markOpen("bench");markHTML(S.m2.d)')), 'cargar marca');
});

test('v117: la barra llega al borde de abajo, a todo el ancho y con fondo liso; nada asoma por debajo', () => {
  assert.match(css, /\.oneh \.msheet \.stick,\.oneh \.sess \.sess-fin\{position:sticky;bottom:0;/);
  assert.match(css, /\.oneh \.msheet \.stick\{margin:10px -18px 0;[^}]*background:var\(--surf\)\}/);
  assert.match(css, /\.oneh \.msheet:has\(> \.mbody > \.stick\)\{padding-bottom:0;/);
  assert.doesNotMatch(css, /\.stick\{[^}]*(border-radius|bottom:calc|bottom:12px)/);
});

test('v117: cambiar de ventana o de paso arranca de arriba; redibujar la misma conserva el scroll', () => {
  const run = app(), id = c => run('hojaId(' + c + ')');
  assert.equal(id('{t:"gen",d:{step:1,sports:[]}}'), id('{t:"gen",d:{step:1,sports:["futbol"]}}'));
  assert.notEqual(id('{t:"gen",d:{step:1}}'), id('{t:"gen",d:{step:2}}'));
  assert.notEqual(id('{t:"ex",id:"bench"}'), id('{t:"ex",id:"squat"}'));
  assert.notEqual(id('{t:"progs",d:{}}'), id('{t:"gen",d:{step:1}}'));
  assert.match(leer('js/pantallas.js'), /\(misma\?keepScroll:keepX\)\(el,/);
});

test('v117: al terminar el descanso se vuelve a medir lo que tapa la barra flotante', () => {
  assert.match(leer('js/pantallas.js'), /function endRest\(alarm\)\{[^\n]*Mov\.flota\(\$\('#restbar'\),''\);ajustaDock\(\);/);
});

test('v117: el título de la carta no queda pegado encima de la carta al bajar', () => {
  assert.match(css, /\.carta-sheet \.mh-bar\{position:relative;background:transparent\}/);
});

test('v117: en la bienvenida "Siguiente" queda pegado abajo (suelto con el teclado abierto) y cada paso arranca de arriba', () => {
  assert.match(css, /\.onb-foot\{position:sticky;bottom:0;[^}]*max\(20px,env\(safe-area-inset-bottom,0px\)\)[^}]*background:var\(--bg\)\}/);
  assert.match(css, /html\.kb \.onb-foot\{position:static\}/);
  const run = app();
  assert.notEqual(run('hojaId({t:"onb",step:5,d:{}})'), run('hojaId({t:"onb",step:6,d:{}})'));
});
