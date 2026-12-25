/* Reglas del cuerpo: lo que un cuerpo real no puede hacer, medido sobre el maniquí. Se usan de dos maneras:
   1) al armar cada cuadro: las manos se apoyan en la barra por fuera (la palma toca la barra y cada falange se cierra hasta tocarla),
   2) para revisar: revisar() recorre un ejercicio cuadro por cuadro y devuelve todo lo que rompe una regla (tools: npm run reglas).
   Rangos articulares de referencia (adulto activo; AAOS / Norkin & White, Measurement of Joint Motion):
   codo 0–150°, rodilla 0–155°, cadera flexión hasta ~125° (con la pelvis, ~135° en sentadilla profunda) y extensión 20°,
   muñeca flexión 80° / extensión 70° (en el agarre frontal llega a ~90° con carga: se tolera 95°), desvío radial 20° / cubital 35°,
   tobillo dorsiflexión 20° (en sentadilla con peso ~35–40°) / flexión plantar 50°, columna: entre vértebras vecinas poco. */
import * as THREE from 'three';
import { centroMasa } from './balanceo.js';

export const RANGOS = {
  codo: [-5, 150], rodilla: [-5, 155], cadera: [-20, 135],
  munecaFlex: [-95, 85],          /* negativo = extensión (hacia el dorso de la mano) */
  munecaDesvio: [-25, 40],        /* radial (−) / cubital (+), con tolerancia de unos grados */
  munecaGiro: 35,                 /* la mano no gira sobre el antebrazo en la muñeca (pronar/supinar lo hace el antebrazo entero) */
  tobillo: [-50, 42],             /* negativo = punta abajo; positivo = rodilla adelante del pie */
  columna: 30, cuello: 45,        /* cuánto se dobla cada tramo respecto del de abajo */
  rodillaPie: 2.5,                /* con el pie apoyado, la rodilla sigue la punta del pie: hacia adentro de esa línea, máx. 2,5 cm */
  piePlano: 6,                    /* con el pie apoyado, la planta queda plana (grados) */
  equilibrio: [1.5, 9],           /* cm: de pie, el centro de masa sobre los pies (hasta 1,5 cm fuera del talón o la punta);
                                     colgado, a lo sumo 9 cm adelante o atrás de la barra (el balanceo lo corre un poco) */
};
export const MARGEN = { barra: -.3, cuerpo: -1.2 };   /* cm: cuánto puede «hundirse» la malla (piel blanda / redondeo de la malla) */

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
const nombre = b => b.name.replace(/^mixamorig:?/, '');

/* distancia mínima entre el segmento ab y la recta (P0, ax) */
export function distSegRecta(a, b, P0, ax) {
  const pa = v1.subVectors(a, P0), pb = v2.subVectors(b, P0);
  pa.addScaledVector(ax, -pa.dot(ax)); pb.addScaledVector(ax, -pb.dot(ax));
  const d = v3.subVectors(pb, pa), L = d.lengthSq(), t = L < 1e-12 ? 0 : Math.max(0, Math.min(1, -pa.dot(d) / L));
  return Math.sqrt(pa.lengthSq() + 2 * t * pa.dot(d) + t * t * L);
}
/* distancia mínima entre dos segmentos */
export function distSegSeg(p1, q1, p2, q2) {
  const d1 = new THREE.Vector3().subVectors(q1, p1), d2 = new THREE.Vector3().subVectors(q2, p2), r = new THREE.Vector3().subVectors(p1, p2);
  const a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r); let s, t;
  if (a < 1e-12 && e < 1e-12) return r.length();
  if (a < 1e-12) { s = 0; t = Math.min(1, Math.max(0, f / e)); }
  else {
    const c = d1.dot(r);
    if (e < 1e-12) { t = 0; s = Math.min(1, Math.max(0, -c / a)); }
    else {
      const b = d1.dot(d2), den = a * e - b * b;
      s = den > 1e-12 ? Math.min(1, Math.max(0, (b * f - c * e) / den)) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = Math.min(1, Math.max(0, -c / a)); } else if (t > 1) { t = 1; s = Math.min(1, Math.max(0, (b - c) / a)); }
    }
  }
  return p1.clone().addScaledVector(d1, s).sub(p2.clone().addScaledVector(d2, t)).length();
}

/* cada hueso como un tramo (de su articulación a la siguiente) con un grosor medido en la malla */
export const TRAMO = {};
for (const l of ['Left', 'Right']) {
  Object.assign(TRAMO, {
    [l + 'Arm']: l + 'ForeArm', [l + 'ForeArm']: l + 'Hand', [l + 'Hand']: l + 'HandMiddle1',
    [l + 'UpLeg']: l + 'Leg', [l + 'Leg']: l + 'Foot', [l + 'Foot']: l + 'ToeBase', [l + 'ToeBase']: l + 'Toe_End',
  });
  for (const d of ['Index', 'Middle', 'Ring', 'Pinky', 'Thumb']) for (let k = 1; k <= 3; k++) TRAMO[l + 'Hand' + d + k] = l + 'Hand' + d + (k + 1);
}
Object.assign(TRAMO, { Hips: 'Spine', Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head', Head: 'HeadTop_End' });
export const GROSOR = {};
export const VERT = {};   /* los vértices de la malla que mueve cada hueso (para medir contra la barra) */
export let palmaEn = () => .012;

/* se mide en la pose de fábrica: el grosor de cada tramo (percentil 75 de la distancia de su piel al tramo) y el de la palma */
export function calibrar(B, piel) {
  const P = {}, dist = {};
  for (const k in B) P[k] = B[k].getWorldPosition(new THREE.Vector3());
  const h = P.LeftHand, dir = P.LeftHandMiddle1.clone().sub(h).normalize(), palmaN = new THREE.Vector3(0, -1, 0), bins = [];
  const p = new THREE.Vector3();
  for (const m of piel) {
    const g = m.geometry, POS = g.attributes.position, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight;
    for (let i = 0; i < POS.count; i++) {
      let mx = 0, hb = 0; for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (w > mx) { mx = w; hb = SI.getComponent(i, j); } }
      const nb = nombre(m.skeleton.bones[hb]);
      p.fromBufferAttribute(POS, i); m.applyBoneTransform(i, p); p.applyMatrix4(m.matrixWorld);
      (VERT[nb] = VERT[nb] || []).push([m, i]);
      if (TRAMO[nb] && P[TRAMO[nb]]) (dist[nb] = dist[nb] || []).push(distSegSeg(p, p, P[nb], P[TRAMO[nb]]));
      if (nb === 'LeftHand') {
        const a = p.clone().sub(h).dot(dir), k = Math.round(a * 100);
        if (k >= 0 && k < 14) bins[k] = Math.max(bins[k] ?? -1, p.clone().sub(h).dot(palmaN));
      }
    }
  }
  /* los dedos con el percentil 95 (tocan la barra con cualquier parte); el resto con el 75 (el borde de la malla es blando) */
  for (const k in dist) { const d = dist[k].sort((a, b) => a - b); GROSOR[k] = d[Math.floor(d.length * (/Hand./.test(k) ? .95 : .75))]; }
  palmaEn = k => { const i = Math.round(k * 100); let m = 0; for (let j = i - 1; j <= i + 1; j++) if (bins[j] != null) m = Math.max(m, bins[j]); return m || .012; };
}

/* gira el hueso b (alrededor de eje, en el mundo) lo más que pueda hasta ang sin que su tramo entre en la barra.
   Rápido: cada prueba arma solo la matriz de ese hueso (el padre ya está en su lugar) y mira dónde cae su hijo */
const _pq = new THREE.Quaternion(), _q = new THREE.Quaternion(), _w0 = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
export function cerrarHastaTocar(b, hijo, eje, ang, barra, ponerMundo, holgura = .001) {
  const n = nombre(b), lim = barra.r + (GROSOR[n] || .008) + holgura, par = b.parent;
  par.matrixWorld.decompose(_a, _pq, _b); _pq.invert();
  b.getWorldQuaternion(_w0).normalize();
  const poner = t => { b.quaternion.copy(_pq).multiply(_q.setFromAxisAngle(eje, ang * t).multiply(_w0)); b.updateMatrix(); b.matrixWorld.multiplyMatrices(par.matrixWorld, b.matrix); };
  const libre = t => {
    poner(t); _a.setFromMatrixPosition(b.matrixWorld); _b.copy(hijo.position).applyMatrix4(b.matrixWorld);
    return distSegRecta(_a, _b, barra.P, barra.ax) >= lim;
  };
  let res = 0;
  if (!libre(0)) {
    res = 0;
    for (let i = 1; i <= 24; i++) if (libre(-i / 12)) { let o = -i / 12, m = -(i - 1) / 12; for (let j = 0; j < 6; j++) { const x = (o + m) / 2; if (libre(x)) o = x; else m = x; } res = o; break; }
  } else {
    let ok = 0, malo = null;
    for (let i = 1; i <= 12; i++) { if (libre(i / 12)) ok = i / 12; else { malo = i / 12; break; } }
    if (malo !== null) { for (let i = 0; i < 6; i++) { const m = (ok + malo) / 2; if (libre(m)) ok = m; else malo = m; } }
    res = ok;
  }
  poner(res); b.updateMatrixWorld(true); return res * ang;
}

/* lo más metido en la barra (m, negativo = adentro) de los vértices de esos huesos. paso > 1 mira uno de cada «paso» vértices;
   corte: si alguno queda más adentro que eso, deja de buscar (para decidir rápido si una posición sirve) */
const pv = new THREE.Vector3();
export function hundido(huesos, barra, paso = 1, corte = -Infinity) {
  let min = Infinity;
  for (const h of huesos) { const L = VERT[h] || []; for (let k = 0; k < L.length; k += paso) {
    const [m, i] = L[k];
    pv.fromBufferAttribute(m.geometry.attributes.position, i); m.applyBoneTransform(i, pv); pv.applyMatrix4(m.matrixWorld);
    pv.sub(barra.P); pv.addScaledVector(barra.ax, -pv.dot(barra.ax)); const d = pv.length() - barra.r;
    if (d < min) { min = d; if (min < corte) return min; }
  } }
  return min;
}

/* ---------- revisar un cuadro ---------- */
const P_ = b => b.getWorldPosition(new THREE.Vector3());
const ang = (a, b) => THREE.MathUtils.radToDeg(a.angleTo(b));
const deg = THREE.MathUtils.radToDeg;
/* partes que no se pueden tocar entre sí (cápsulas: tramo + grosor) */
const PARES = [];
for (const l of ['Left', 'Right']) {
  for (const a of ['ForeArm', 'Hand']) for (const b of ['Spine', 'Spine1', 'Spine2', 'Head', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg']) PARES.push([l + a, b]);
  PARES.push([l + 'Arm', 'Head'], [l + 'Arm', 'LeftUpLeg'], [l + 'Arm', 'RightUpLeg']);
}
PARES.push(['LeftUpLeg', 'RightUpLeg'], ['LeftLeg', 'RightLeg'], ['LeftFoot', 'RightFoot'], ['LeftForeArm', 'RightForeArm'], ['LeftHand', 'RightHand']);
/* el cuerpo en la pose de fábrica, para comparar el tobillo y el pie */
const FAB = {};
export function guardarFabrica(B) {
  for (const l of ['Left', 'Right']) {
    FAB[l + 'tob'] = P_(B[l + 'Foot']).sub(P_(B[l + 'Leg'])).angleTo(P_(B[l + 'ToeBase']).sub(P_(B[l + 'Foot'])));
    const f = P_(B[l + 'ToeBase']).sub(P_(B[l + 'Foot'])); FAB[l + 'pie'] = Math.asin(f.y / f.length());
  }
}
/* devuelve cada medida del cuadro ([regla, valor]) y lo que se pasa del límite ([regla, valor, mín, máx]) */
export function revisarCuadro(B, REPOSO, e, barra) {
  const R = RANGOS, med = [], malo = [];
  const chk = (regla, v, lo, hi) => { med.push([regla, +v.toFixed(1)]); if (v < lo || v > hi) malo.push([regla, +v.toFixed(1), lo, hi]); };
  const up = P_(B.Spine1).sub(P_(B.Hips)).normalize(), left = P_(B.LeftUpLeg).sub(P_(B.RightUpLeg)).normalize(), fwd = new THREE.Vector3().crossVectors(left, up).normalize();
  for (const l of ['Left', 'Right']) {
    const S = P_(B[l + 'Arm']), E = P_(B[l + 'ForeArm']), W = P_(B[l + 'Hand']), M = P_(B[l + 'HandMiddle1']);
    const Hp = P_(B[l + 'UpLeg']), K = P_(B[l + 'Leg']), A = P_(B[l + 'Foot']), T = P_(B[l + 'ToeBase']);
    chk(l + ' codo', ang(E.clone().sub(S), W.clone().sub(E)), ...R.codo);
    chk(l + ' rodilla', ang(K.clone().sub(Hp), A.clone().sub(K)), ...R.rodilla);
    const th = K.clone().sub(Hp); chk(l + ' cadera', ang(up.clone().negate(), th) * Math.sign(th.dot(fwd) || 1), ...R.cadera);
    /* muñeca, en el marco del antebrazo (su propio «lado palma» y su bisagra): flexión hacia la palma (+) / extensión (−),
       desvío (hacia el pulgar o el meñique) y giro (la mano girada respecto del antebrazo: eso lo hace el antebrazo, no la muñeca) */
    const fa = W.clone().sub(E).normalize(), hd = M.clone().sub(W).normalize();
    const enMundo = (k, v) => v.applyQuaternion(B[k].getWorldQuaternion(new THREE.Quaternion()).multiply(REPOSO[k].clone().invert()));
    const pf = enMundo(l + 'ForeArm', new THREE.Vector3(0, -1, 0)); pf.addScaledVector(fa, -pf.dot(fa)).normalize();
    const sf = new THREE.Vector3().crossVectors(fa, pf);
    chk(l + ' muñeca flex/ext', deg(Math.atan2(hd.dot(pf), hd.dot(fa))), ...R.munecaFlex);
    chk(l + ' muñeca desvío', Math.abs(deg(Math.asin(Math.max(-1, Math.min(1, hd.dot(sf)))))), 0, R.munecaDesvio[1]);
    const ph = enMundo(l + 'Hand', new THREE.Vector3(0, -1, 0)), sh = new THREE.Vector3().crossVectors(hd, ph); sh.addScaledVector(fa, -sh.dot(fa)).normalize();
    chk(l + ' muñeca giro', ang(sh, sf), 0, R.munecaGiro);
    chk(l + ' tobillo', deg(FAB[l + 'tob'] - A.clone().sub(K).angleTo(T.clone().sub(A))), ...R.tobillo);
    if (e.apoyo.includes('A')) {
      const f = T.clone().sub(A); chk(l + ' pie plano', Math.abs(deg(Math.asin(f.y / f.length()) - FAB[l + 'pie'])), 0, R.piePlano);
      const kh = K.clone().sub(A).setY(0), fh = f.clone().setY(0);
      if (ang(K.clone().sub(Hp), A.clone().sub(K)) > 20) {
        /* la rodilla, vista de arriba, sobre la línea de la punta del pie: cuánto se corre hacia adentro (cm, + = valgo) */
        const fd = fh.clone().normalize(); const fuera = new THREE.Vector3(fd.z, 0, -fd.x);
        if (fuera.dot(left) * (l === 'Left' ? 1 : -1) < 0) fuera.negate();
        chk(l + ' rodilla hacia adentro del pie (cm)', -kh.dot(fuera) * 100, -Infinity, R.rodillaPie);
      }
    }
  }
  const sp = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck'].map(k => P_(B[k]));
  for (let i = 1; i < 4; i++) chk('columna ' + i, ang(sp[i].clone().sub(sp[i - 1]), sp[i + 1].clone().sub(sp[i])), 0, R.columna);
  chk('cuello', ang(sp[4].clone().sub(sp[3]), P_(B.HeadTop_End).sub(P_(B.Head))), 0, R.cuello);
  /* equilibrio: el centro de masa (masas de Dempster, ver balanceo.js) sobre los pies o debajo de la barra, adelante/atrás */
  const J = { N: P_(B.Neck), H: P_(B.Head), P: P_(B.Hips) };
  for (const [l, s] of [['Left', 'L'], ['Right', 'R']]) Object.assign(J, { ['S' + s]: P_(B[l + 'Arm']), ['E' + s]: P_(B[l + 'ForeArm']), ['W' + s]: P_(B[l + 'Hand']), ['G' + s]: P_(B[l + 'HandMiddle1']),
    ['H' + s]: P_(B[l + 'UpLeg']), ['K' + s]: P_(B[l + 'Leg']), ['A' + s]: P_(B[l + 'Foot']), ['L' + s]: P_(B[l + 'Foot']), ['T' + s]: P_(B[l + 'ToeBase']) });
  const cm = centroMasa(J);
  if (e.equilibrio === 'pies') {
    /* a lo largo del pie: desde el talón (un poco detrás del tobillo) hasta la punta */
    let lo = Infinity, hi = -Infinity; const fd = new THREE.Vector3();
    for (const l of ['Left', 'Right']) fd.add(P_(B[l + 'Toe_End'] || B[l + 'ToeBase']).sub(P_(B[l + 'Foot'])).setY(0));
    fd.normalize();
    for (const l of ['Left', 'Right']) {
      const A = P_(B[l + 'Foot']), T = P_(B[l + 'Toe_End'] || B[l + 'ToeBase']), largo = T.clone().sub(A).setY(0).length();
      lo = Math.min(lo, A.dot(fd) - .3 * largo); hi = Math.max(hi, T.dot(fd));
    }
    const x = cm.dot(fd), fuera = x < lo ? lo - x : x > hi ? x - hi : 0;
    chk('centro de masa fuera de los pies (cm)', fuera * 100, 0, R.equilibrio[0]);
  } else if (e.equilibrio === 'barra' && barra) {
    const ax = barra.ax.clone().normalize(), d = cm.clone().sub(barra.P); d.addScaledVector(ax, -d.dot(ax)); d.y = 0;
    chk('centro de masa vs barra (cm)', d.length() * 100, 0, R.equilibrio[1]);
  }
  /* nada del cuerpo se atraviesa (cápsulas) */
  for (const [a, b] of PARES) {
    const d = distSegSeg(P_(B[a]), P_(B[TRAMO[a]]), P_(B[b]), P_(B[TRAMO[b]])) - GROSOR[a] - GROSOR[b];
    if (d * 100 < MARGEN.cuerpo) malo.push(['choque ' + a + '/' + b, +(d * 100).toFixed(1), MARGEN.cuerpo, Infinity]);
  }
  /* la barra no atraviesa nada (malla entera, manos incluidas) */
  if (barra) {
    let min = Infinity, quien = '';
    for (const k in VERT) { const h = hundido([k], barra); if (h < min) { min = h; quien = k; } }
    chk('barra (cm, ' + quien + ')', min * 100, MARGEN.barra, Infinity);
  }
  return { med, malo };
}
