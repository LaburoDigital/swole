'use strict';
/* SW-12 parte C: arreglos de la comida (qa-comida.md y diseno-comida.md).
   - C5: la búsqueda entiende plurales, sinónimos y no le importan las tildes (las búsquedas comunes encuentran su alimento).
   - C6: los alimentos propios y los escaneados se corrigen y se borran.
   - Bajos de qa: editar mantiene la unidad, topes razonables, el código del producto cargado a mano, creatina solo hasta hoy y
     Nutrición vuelve a hoy. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { appConPerfil, RAIZ } = require('./cargar.js');

/* las búsquedas comunes (las de qa en .equipo/SW-12/busquedas-qa.json, si están; si no, estas) → el alimento que tiene que salir primero */
const COMUNES = [
  ['huevo', 'huevo'], ['huevos', 'huevo'], ['huevo duro', 'huevo'], ['clara', 'clara'], ['claras de huevo', 'clara'],
  ['pollo', 'pech'], ['pechuga', 'pech'], ['pechugas de pollo', 'pech'], ['muslo', 'muslo'], ['muslos de pollo', 'muslo'],
  ['milanesa', 'milc'], ['milanesas', 'milc'], ['milanesa de pollo', 'milp'], ['milanesas de pollo', 'milp'], ['napolitana', 'milnapo'],
  ['carne', 'picada'], ['bife', 'bife'], ['bistec', 'bife'], ['carne picada', 'picada'], ['asado', 'asado'], ['vacío', 'vacio'],
  ['cerdo', 'bondiola'], ['bondiola', 'bondiola'], ['hamburguesa', 'hamb'], ['hamburguesas', 'hamb'], ['chorizo', 'chori'], ['chorizos', 'chori'],
  ['jamón', 'jamon'], ['jamon', 'jamon'], ['atún', 'atun'], ['atun', 'atun'], ['salmón', 'salmon'], ['merluza', 'merluza'], ['pescado', 'atun'],
  ['proteína', 'whey'], ['whey', 'whey'], ['leche', 'leche'], ['leche descremada', 'lechedes'], ['yogur', 'yogur'], ['yogurt', 'yogur'],
  ['yoghurt', 'yogur'], ['yogures', 'yogur'], ['yogur griego', 'griego'], ['queso', 'rallado'], ['muzzarella', 'muzza'], ['mozzarella', 'muzza'],
  ['queso rallado', 'rallado'], ['dulce de leche', 'ddl'], ['manteca', 'manteca'], ['mantequilla', 'manteca'], ['arroz', 'arroz'],
  ['arroz integral', 'arrozi'], ['fideos', 'fideos'], ['pasta', 'fideos'], ['spaghetti', 'fideos'], ['ñoquis', 'noquis'], ['noquis', 'noquis'],
  ['papa', 'papa'], ['papas', 'papa'], ['patata', 'papa'], ['papas fritas', 'fritas'], ['puré', 'pure'], ['puré de papas', 'pure'],
  ['batata', 'batata'], ['boniato', 'batata'], ['camote', 'batata'], ['pan', 'lactal'], ['pan integral', 'panint'], ['galletas de arroz', 'arrozt'],
  ['avena', 'avena'], ['granola', 'granola'], ['polenta', 'polenta'], ['choclo', 'choclo'], ['elote', 'choclo'], ['lentejas', 'lentejas'],
  ['garbanzos', 'garbanzo'], ['porotos', 'porotos'], ['frijoles', 'porotos'], ['wrap', 'wrap'], ['empanada', 'empa'], ['empanadas', 'empa'],
  ['pizza', 'pizza'], ['tarta', 'tarta'], ['tortilla de papa', 'tortilla'], ['sandwich', 'sandjq'], ['sushi', 'sushi'], ['pancho', 'pancho'],
  ['salchicha', 'pancho'], ['banana', 'banana'], ['bananas', 'banana'], ['plátano', 'banana'], ['platano', 'banana'], ['manzana', 'manzana'],
  ['manzanas', 'manzana'], ['naranja', 'naranja'], ['mandarina', 'mandarina'], ['frutilla', 'frutilla'], ['frutillas', 'frutilla'], ['fresa', 'frutilla'],
  ['fresas', 'frutilla'], ['uvas', 'uva'], ['pera', 'pera'], ['durazno', 'durazno'], ['kiwi', 'kiwi'], ['palta', 'palta'], ['aguacate', 'palta'],
  ['ensalada', 'ensp'], ['tomate', 'tomate'], ['tomates', 'tomate'], ['zanahoria', 'zanahoria'], ['brócoli', 'brocoli'], ['brocoli', 'brocoli'],
  ['zapallo', 'zapallo'], ['calabaza', 'zapallo'], ['espinaca', 'espinaca'], ['aceite', 'aceite'], ['maní', 'mani'], ['mani', 'mani'],
  ['cacahuate', 'mani'], ['mantequilla de maní', 'pmani'], ['nueces', 'nuez'], ['nuez', 'nuez'], ['almendras', 'almendra'], ['mayonesa', 'mayo'],
  ['ketchup', 'ketchup'], ['medialuna', 'medialuna'], ['medialunas', 'medialuna'], ['facturas', 'medialuna'], ['alfajor', 'alfajor'], ['alfajores', 'alfajor'],
  ['galletitas', 'agua'], ['chocolate', 'choco'], ['helado', 'helado'], ['miel', 'miel'], ['azúcar', 'azucar'], ['mermelada', 'mermelada'],
  ['barra de cereal', 'barrac'], ['barra de proteína', 'barrap'], ['gaseosa', 'gaseosa'], ['coca', 'gaseosa'], ['coca cola', 'gaseosa'],
  ['refresco', 'gaseosa'], ['jugo', 'jugo'], ['jugo de naranja', 'jugo'], ['café', 'cafel'], ['café con leche', 'cafel'], ['cerveza', 'cerveza'],
  ['cervezas', 'cerveza'], ['vino', 'vino']
];
const { g } = appConPerfil(), foodSearch = g('foodSearch');
const qa = path.join(RAIZ, '.equipo/SW-12/busquedas-qa.json');
const LISTA = fs.existsSync(qa) ? JSON.parse(fs.readFileSync(qa, 'utf8')) : COMUNES;

test('búsqueda (C5): las búsquedas comunes encuentran su alimento (plurales, sinónimos, sin tildes)', () => {
  assert.ok(LISTA.length >= 111, 'son ' + LISTA.length + ' búsquedas');
  const mal = [];
  for (const [q, id] of LISTA) { const ok = [].concat(id), r = foodSearch(q).slice(0, 5).map(f => f.id); /* sin esperado: no tiene que traer nada ("té", "mate", "agua") */if (ok.length ? !r.some(x => ok.includes(x)) : r.length) mal.push(q + ' → ' + (r.join(',') || 'nada') + ' (esperaba ' + ok.join(' o ') + ')'); }
  assert.deepEqual(mal, []);
});
test('búsqueda (C5): cada palabra empieza una palabra del nombre ("mate" no trae "Tomate") y la palabra entera va primero', () => {
  assert.ok(!foodSearch('mate').some(f => f.id === 'tomate'));
  assert.equal(foodSearch('pan')[0].n.startsWith('Pan '), true, '"pan" muestra primero un pan, no el pancho');
  assert.equal(foodSearch('huevos')[0].id, 'huevo');
  assert.equal(foodSearch('PLÁTANOS')[0].id, 'banana');
});

function app() {
  const a = appConPerfil(), A = a.g('ACTIONS'), S = a.g('S'), db = a.g('db');
  return { a, A, S, db };
}
test('alimentos propios (C6): se crean, se corrigen (mismo id) y se borran con deshacer', () => {
  const { a, A, S, db } = app();
  A.foodOpen('des'); A.foodNew(); Object.assign(S.m2.d.nf, { n: 'Barrita X', k: '180', p: '8', c: '20', f: '6' }); A.foodNewSave();
  const f = db.foods.find(x => x.n === 'Barrita X'); assert.ok(f, 'se creó');
  assert.equal(S.m2.d.sel, f.id);
  A.foodFEdit(); assert.equal(S.m2.d.step, 'new'); assert.equal(S.m2.d.nf.edit, f.id);
  const mb = a.g('modalBody')(S.m2, true);
  assert.match(mb, /Corregir alimento/, 'el título dice Corregir alimento (jefe)'); assert.doesNotMatch(mb, /Alimento propio/);
  assert.match(mb, /Guardar cambios/);
  S.m2.d.nf.k = '200'; A.foodNewSave();
  assert.equal(db.foods.filter(x => x.n === 'Barrita X').length, 1, 'corregir no duplica');
  assert.equal(db.foods.find(x => x.id === f.id).k, 200);
  A.foodFDel(); assert.ok(!db.foods.some(x => x.id === f.id), 'se borró');
  a.g('S').undo(); assert.ok(db.foods.some(x => x.id === f.id), 'deshacer lo devuelve');
});
test('código de barras (B3): un producto cargado a mano guarda su código (el próximo escaneo lo encuentra)', () => {
  const { A, S, db } = app();
  A.foodOpen('des'); S.m2.d.step = 'bar'; S.m2.d.bar = { code: '7791234567890', err: 'No encontré ese producto' };
  A.foodNew(); Object.assign(S.m2.d.nf, { n: 'Galletas Y', k: '450' }); A.foodNewSave();
  assert.ok(db.foods.some(x => x.id === 'b7791234567890'));
});
test('topes (B2): un alimento de más de 900 kcal cada 100 g no se guarda; una entrada enorme pide confirmar; la proteína no es negativa', () => {
  const { A, S, db } = app();
  A.foodOpen('des'); A.foodNew(); Object.assign(S.m2.d.nf, { n: 'Imposible', k: '5000' }); A.foodNewSave();
  assert.ok(!db.foods.some(x => x.n === 'Imposible'));
  const n0 = db.meals.length;
  A.foodOpen('des'); A.foodPick('arroz'); S.m2.d.unit = -1; S.m2.d.qty = '99999'; A.foodSave();
  assert.equal(db.meals.length, n0, 'la primera vez solo avisa');
  A.foodSave(); assert.equal(db.meals.length, n0 + 1, 'tocando otra vez, se guarda');
  A.foodOpen('des'); A.foodQuick(); Object.assign(S.m2.d.qk, { k: '300', p: '-20' }); A.foodQuickSave();
  assert.equal(db.meals[db.meals.length - 1].p, 0);
});
test('editar (B1): una comida anotada en unidades se abre en esa unidad y con su cantidad', () => {
  const { A, S, db } = app();
  A.foodOpen('des'); A.foodPick('banana'); S.m2.d.qty = '1,5'; A.foodSave();
  const e = db.meals[db.meals.length - 1]; assert.match(e.u, /unidades/);
  A.foodEdit(e.id); assert.equal(S.m2.d.unit, 0); assert.equal(S.m2.d.qty, 1.5);
  A.foodUnit('-1'); assert.equal(S.m2.d.qty, 180, 'a gramos convierte'); A.foodUnit('0'); assert.equal(S.m2.d.qty, 1.5, 'y de vuelta a unidades');
});
test('creatina (B4) y día (B5): no se marca un día que no pasó; al volver a Nutrición el día es hoy', () => {
  const { a, A, S, db } = app(), today = a.g('today'), addDays = a.g('addDays');
  A.creaToggle(addDays(today(), 1)); assert.ok(!db.creatine[addDays(today(), 1)]);
  A.creaToggle(today()); assert.ok(db.creatine[today()]);
  a.g('goTab')('nutri'); S.fd = addDays(today(), -1); a.g('goTab')('inicio'); a.g('goTab')('nutri');
  assert.equal(S.fd, null);
});
test('hoja de agregar (C3, C4): el buscador va arriba con la foto y el código; sin historial, los comunes; "¿No está?" al final', () => {
  const { a, A, S } = app();
  A.foodOpen('des');
  const h = a.g('foodHTML')(S.m2.d), iB = h.indexOf('id="foodQ"'), iC = h.indexOf('Comunes'), iN = h.indexOf('¿No está en la lista?');
  assert.ok(iB >= 0 && iB < iC && iC < iN, 'buscador → comunes → ¿No está?');
  assert.match(h, /data-a="barOpen" aria-label="Escanear código de barras"/); assert.match(h, /aria-label="Foto del plato"/);
  assert.doesNotMatch(h, /<p class="fd-sec">Todos<\/p>/, 'el abecedario completo va detrás de un toque');
  const css = fs.readFileSync(path.join(RAIZ, 'app.css'), 'utf8');
  for (const sel of ['.fd-ib{', '.fd-units .chip,.fd-meals .chip{min-height:44px', '.fd-amt .ib{width:44px;height:44px}', '.fd-add{min-height:44px']) assert.ok(css.includes(sel), sel);
});

test('Nutrición (C1, Juan dijo que sí): Comidas → agua y creatina → peso → objetivo plegado → medidas y fotos', () => {
  const { a, A, S } = app();
  const h = a.g('viewNutri')(), pos = k => h.indexOf(k);
  const orden = ['<h3>Comidas</h3>', '<h3>Agua y creatina</h3>', '<h3>Peso corporal</h3>', '<b>Tu objetivo</b>'];
  for (let i = 1; i < orden.length; i++) assert.ok(pos(orden[i - 1]) >= 0 && pos(orden[i - 1]) < pos(orden[i]), orden[i - 1] + ' antes que ' + orden[i]);
  assert.doesNotMatch(h, /class="day[^"]*"[^>]*data-a="creaToggle"/, 'el mes de la creatina va plegado');
  assert.doesNotMatch(h, /data-a="goal"/, 'el detalle del objetivo va plegado');
  assert.match(h, /data-a="creaToggle" data-v="[^"]+" aria-pressed/, 'la creatina de hoy, a un toque');
  A.crMes(); A.objOpen(); const h2 = a.g('viewNutri')();
  assert.match(h2, /class="day[^"]*"[^>]*data-a="creaToggle"/); assert.match(h2, /data-a="goal"/);
});
test('el + agrega directo (C2, Juan dijo que sí): con la porción de la última vez (o una unidad) y con deshacer; el nombre abre la cantidad', () => {
  const { a, A, S, db } = app();
  A.foodOpen('des');
  const row = a.g('foodRow')(a.g('foodById')('banana'));
  assert.match(row, /class="fd-name" data-a="foodPick" data-v="banana"/); assert.match(row, /class="ib fd-mas" data-a="foodMas" data-v="banana" aria-label="Agregar 1 unidad de Banana/);
  const n0 = db.meals.length; A.foodMas('banana');
  assert.equal(db.meals.length, n0 + 1); assert.equal(db.meals[n0].g, 120); assert.equal(db.meals[n0].m, 'des');
  assert.equal(S.m2 && S.m2.t, 'food', 'la hoja queda abierta para sumar más');
  S.undo(); assert.equal(db.meals.length, n0, 'deshacer lo saca');
  /* la próxima vez, la porción de la última vez */
  A.foodPick('banana'); S.m2.d.qty = '2'; A.foodSave(); A.foodOpen('alm'); A.foodMas('banana');
  assert.equal(db.meals[db.meals.length - 1].g, 240);
});

/* SW-12, vuelta de diseno (B7–B10) y aviso arriba con una hoja abierta (jefe) */
test('vasos en filas parejas (B7): 11 vasos van en 6 columnas (6 + 5), 8 o menos en una fila', () => {
  const { a, db } = app(), t = a.g('today')();
  const cols = () => +(a.g('viewNutri')().match(/class="glasses" style="[^"]*grid-template-columns:repeat\((\d+),1fr\)/) || [])[1];
  db.water[t] = 11; const n = Math.max(a.g('waterGoal')(), 11); assert.equal(cols(), Math.ceil(n / 2));
  db.water[t] = 0; const w = a.g('waterGoal')(); assert.equal(cols(), w > 8 ? Math.ceil(w / 2) : w);
});
test('la fila del + (B10): después de agregar muestra ✓ y "anotado", ×2 si se repite; deshacer lo saca', () => {
  const { a, A, S } = app(), row = () => a.g('foodRow')(a.g('foodById')('banana'));
  A.foodOpen('des'); A.foodMas('banana');
  assert.match(row(), /fd-mas ok/); assert.match(row(), /· anotado</);
  A.foodMas('banana'); assert.doesNotMatch(row(), /×2/, 'dos toques rápidos (menos de 0,4 s) anotan una vez');
  a.g('globalThis').__reloj = 500; A.foodMas('banana'); assert.match(row(), /anotado ×2/);
  S.undo(); assert.match(row(), /· anotado</); assert.doesNotMatch(row(), /×2/);
  a.g('globalThis').__reloj = 2500; assert.doesNotMatch(row(), /fd-mas ok/, 'el ✓ dura 1,5 s'); assert.match(row(), /anotado/);
  a.g('globalThis').__reloj = 0;
});
test('aviso (jefe): con una hoja abierta va arriba, debajo de la zona del reloj; sin hoja, abajo', () => {
  const { a, A, S } = app(), doc = a.g('document'), cls = new Set();
  const el = { classList: { toggle: (c, on) => on ? cls.add(c) : cls.delete(c), add: (...c) => c.forEach(x => cls.add(x)), remove: (...c) => c.forEach(x => cls.delete(x)) }, appendChild() {}, addEventListener() {}, set textContent(v) {} };
  const q0 = doc.querySelector; doc.querySelector = s => s === '#toast' ? el : q0(s);
  try {
    A.foodOpen('des'); a.g('toast')('hola'); assert.ok(cls.has('arriba'), 'con la hoja abierta, arriba');
    S.m2 = null; S.modal = null; a.g('toast')('hola'); assert.ok(!cls.has('arriba'), 'sin hoja, abajo');
  } finally { doc.querySelector = q0; }
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'app.css'), 'utf8');
  assert.match(css, /\.toast\.arriba\{top:calc\(env\(safe-area-inset-top,0px\) \+ 8px\);bottom:auto/);
});
/* SW-12 (qa B1, jefe): con el + directo importa el PRIMERO. Con varias palabras va primero lo que tiene todas (o lo más parecido) */
test('búsqueda de varias palabras: el primero es el que tiene todas las palabras ("papas fritas" nunca trae primero Papa hervida)', () => {
  const primero = q => (foodSearch(q)[0] || {}).id, CASOS = [['papas fritas', 'fritas'], ['papa frita', 'fritas'], ['lechuga', 'ensalada'],
    ['ensalada de lechuga', 'ensalada'], ['pechuga de pollo', 'pech'], ['arroz integral', 'arrozi'], ['leche descremada', 'lechedes'],
    ['huevo duro', 'huevo'], ['huevos revueltos', 'huevo'], ['pan integral', 'panint'], ['yogur griego', 'griego'], ['dulce de leche', 'ddl'],
    ['jugo de naranja', 'jugo'], ['carne picada', 'picada'], ['batata al horno', 'batata'], ['milanesa de pollo', 'milp'],
    ['pollo al horno', 'pech'], ['pollo a la plancha', 'pech'], ['pescado al horno', 'merluza'], ['pescado', 'merluza'], ['coca zero', 'zero'], ['coca light', 'zero']];
  const mal = CASOS.filter(([q, id]) => primero(q) !== id).map(([q, id]) => q + ' → ' + primero(q) + ' (esperaba ' + id + ')');
  assert.deepEqual(mal, []);
});
