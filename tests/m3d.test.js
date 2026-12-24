'use strict';
/* El muñeco 3D (js/m3d.js, m3d/, tools/m3d/): los archivos armados, la lista de músculos y la caja del service worker. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const vm = require('vm');
const crypto = require('crypto');
const { appConPerfil, RAIZ } = require('./cargar.js');
const { g } = appConPerfil();
const ARCH = g('M3D_ARCH'), EJ = g('M3D_EJ'), EX = g('EX'), ids = Object.keys(EJ), M3 = path.join(RAIZ, 'm3d');
const lista = a => [...a];
const abrir = f => { const b = zlib.gunzipSync(fs.readFileSync(path.join(M3, f))), n = b.readUInt32LE(0); return { c: JSON.parse(b.subarray(4, 4 + n).toString()), largo: b.length - 4 - n }; };

test('muñeco 3D: la lista y los archivos de m3d/ coinciden, con su huella', () => {
  assert.deepEqual(fs.readdirSync(M3).sort(), Object.keys(ARCH).sort());
  assert.deepEqual(Object.keys(ARCH).sort(), ['motor.js', 'cuerpo.bin', ...ids.map(i => i + '.bin')].sort());
  for (const [f, h] of Object.entries(ARCH)) assert.equal(crypto.createHash('sha1').update(fs.readFileSync(path.join(M3, f))).digest('hex').slice(0, 8), h, f + ': cambió sin volver a correr hornear.js');
});

test('muñeco 3D: cada archivo se abre entero y pesa poco', () => {
  for (const f of Object.keys(ARCH).filter(x => x.endsWith('.bin'))) { const { c, largo } = abrir(f); for (const [k, [d, n]] of Object.entries(c.b)) assert.ok(d + n <= largo, f + ': el bloque ' + k + ' está cortado'); }
  for (const id of ids) assert.ok(fs.statSync(path.join(M3, id + '.bin')).size < 20000, id);
  assert.ok(fs.statSync(path.join(M3, 'cuerpo.bin')).size < 200000);
});

test('muñeco 3D: el modelo original no está en el repo (la licencia no deja repartirlo suelto)', () => {
  const malos = [], ver = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.name === 'node_modules' || e.name === '.git') continue; const p = path.join(d, e.name); if (e.isDirectory()) ver(p); else if (/\.(glb|gltf|fbx|vrm|obj|dae|blend)$/i.test(e.name)) malos.push(p); } };
  ver(RAIZ); assert.deepEqual(malos, []);
});

test('muñeco 3D: cada ejercicio tiene fases y dibujo de respaldo, y sus músculos son de la app', () => {
  const VF = g('VFASES'), MKD = g('MKD'), MUSC = g('MUSC'), M = g('M3D');
  for (const id of ids) {
    assert.ok(EX.some(e => e.id === id) && VF[id] && MKD[id], id);
    const m = M.musc(id), p = lista(m.p), s = lista(m.s); assert.ok(p.length, id);
    for (const k of [...p, ...s]) assert.ok(MUSC[k], id + ': ' + k);
    assert.ok(!p.some(k => s.includes(k)), id + ': un músculo en las dos listas');
    const h = g('techCard')(EX.find(e => e.id === id)); assert.ok(h.includes('data-m3d="' + id + '"') && h.includes('<svg'), id + ': falta el lugar o la figura de respaldo');
  }
  assert.ok(!g('techCard')(EX.find(e => e.id === 'legpress')).includes('data-m3d'), 'los demás siguen con su figura');
});

test('muñeco 3D: no cambia las listas que cuentan para el volumen y el rango', () => {
  const b = EX.find(e => e.id === 'bench'), s = JSON.stringify(b); g('techCard')(b); assert.equal(JSON.stringify(b), s);
});

test('service worker: el muñeco se guarda al usarlo, queda entre versiones y tira el archivo viejo', async () => {
  const oye = {}, cajas = new Map(), bajadas = [];
  const caja = n => { if (!cajas.has(n)) cajas.set(n, new Map()); const m = cajas.get(n); return { match: async r => m.get(r.url), put: async (r, x) => { m.set(r.url, x); }, keys: async () => [...m.keys()].map(url => ({ url })), delete: async r => m.delete(r.url), addAll: async () => {} }; };
  const s = { URL, Promise, console, setTimeout, clearTimeout, location: { origin: 'https://x' },
    fetch: async r => { bajadas.push(r.url); return { ok: true, clone() { return this; }, url: r.url }; },
    caches: { open: async n => caja(n), keys: async () => [...cajas.keys()], delete: async n => cajas.delete(n), match: async () => undefined } };
  s.self = { location: s.location, addEventListener: (t, f) => { oye[t] = f; }, clients: { claim() {} }, skipWaiting() {} };
  vm.createContext(s); vm.runInContext(fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8'), s);
  const pedir = async u => { let r; const w = []; oye.fetch({ request: { url: u, method: 'GET', mode: 'cors', headers: { get: () => null } }, respondWith: p => { r = p; }, waitUntil: p => w.push(p) }); assert.ok(r, 'lo atiende el service worker'); await r; await Promise.all(w); };
  await pedir('https://x/swole/m3d/squat.bin?h=1'); await pedir('https://x/swole/m3d/squat.bin?h=1');
  assert.equal(bajadas.length, 1, 'la segunda vez sale de lo guardado');
  await pedir('https://x/swole/m3d/bench.bin?h=1'); await pedir('https://x/swole/m3d/squat.bin?h=2');
  assert.deepEqual([...cajas.get('swole-m3d-1').keys()].sort(), ['https://x/swole/m3d/bench.bin?h=1', 'https://x/swole/m3d/squat.bin?h=2']);
  cajas.set('swole-v1', new Map()); const w = []; oye.activate({ waitUntil: p => w.push(p) }); await Promise.all(w);
  assert.ok(cajas.has('swole-m3d-1') && !cajas.has('swole-v1'));
});
