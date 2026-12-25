/* Saca de la app (repo swole) las poses de los ejercicios del prototipo como posiciones de articulaciones, más los aparatos.
   Uso: node tools/sacar-poses.js <carpeta del repo swole> src/poses.json */
const { cargarApp } = require(process.argv[2] + '/tests/cargar.js');
const a = cargarApp(); const M3 = a.g('M3'), MKD = a.g('MKD'), ex = a.g('exById');
const IDS = ['squat', 'frontsquat', 'bench', 'incbench', 'pullup', 'chinup','pushup','crunch','airsquat','pistol','freehspu','fullpl','burpee','benchdip','sentado','dormido','levanta','parado','fullfl'];
const K = ['P', 'M', 'N', 'H', 'CL', 'CR', 'SL', 'SR', 'EL', 'ER', 'WL', 'WR', 'GL', 'GR', 'HL', 'HR', 'KL', 'KR', 'AL', 'AR', 'LL', 'LR', 'TL', 'TR'];
const r = v => Array.isArray(v) ? v.map(x => typeof x === 'number' ? Math.round(x * 1000) / 1000 : r(x)) : v;
const out = {};
const HASTA={freehspu:.8};
const PROPIAS=require('../propias.js');
for (const id of IDS) {
  const D = PROPIAS[id] || M3.de(MKD[id], id); const fr = [];
  for (let i = 0; i <= 48; i++) {
    const J = M3.jointsAt(D, i / 48*(HASTA[id]||1)), f = {};
    for (const k of K) if (J[k]) f[k] = r(J[k]);
    for (const k of ['left', 'pu', 'leftC', 'up', 'fwdC', 'fwd', 'face']) if (J[k]) f[k] = r(J[k]);
    if (J.bar) f.bar = { c: r(J.bar.c), ax: r(J.bar.ax) };
    fr.push(f);
  }
  const e = ex(id)||{n:id,p:[],s:[]};
  out[id] = { n: e.n, p: e.p || e.m, s: e.s, cam: D.cam, banco: D.banco ?? null, barra: D.barra || null, grip: (MKD[id]||{}).grip || null,
    eq: JSON.parse(JSON.stringify(D.eq || (MKD[id]||{}).eq || [])), frames: fr };
}
require('fs').writeFileSync(process.argv[3], JSON.stringify(out));
for (const id of IDS) { const o = out[id]; console.log(id, o.n, '| p:', JSON.stringify(o.p), 's:', JSON.stringify(o.s), '| eq:', o.eq.map(q => q.t).join(','), '| grip', JSON.stringify(o.grip), '| keys', Object.keys(o.frames[0]).join(' ')); }
