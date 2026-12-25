/* Swole · prototipo del muñeco 3D (three.js + maniquí X Bot de Mixamo). Piloto: sentadilla, press de banca y dominadas, con una variante cada uno.
   Las poses son las mismas de la app (js/macaco3d-ej.js): se sacan como posiciones de articulaciones (tools/sacar-poses.js) y acá
   se pasan al esqueleto del maniquí: cada hueso apunta hacia su articulación siguiente y gira según la bisagra del codo o la rodilla.
   Los músculos se pintan sin texturas: cada vértice sabe de qué hueso depende (pesos del esqueleto) y hacia dónde mira; con eso se arman
   las zonas (cuádriceps = muslo de frente, dorsal = costado de la espalda, etc.). Qué se pinta, cómo se agarra y las fuentes: ejercicios.js.
   Mundo: x = izquierda de la figura, y = arriba, z = adelante (en la pose de fábrica). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import POSES from './poses.json';
import { EJ, GRUPOS, MUSCULOS, FUENTES } from './ejercicios.js';
import { centroMasa, seguir, wPendulo } from './balanceo.js';
import { calibrar, cerrarHastaTocar, palmaEn, hundido, guardarFabrica, revisarCuadro } from './reglas.js';

const ACENTO = new THREE.Color('#7A66FF'), SUAVE = new THREE.Color('#B4A9FF');
const PERIODO = 2.8, RAD = THREE.MathUtils.degToRad;

const $ = s => document.querySelector(s);
const lienzo = $('#lienzo'), caja = $('#visor');
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);

/* ---------- escena ---------- */
const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
render.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
render.toneMapping = THREE.NeutralToneMapping;
render.toneMappingExposure = 1.05;
const escena = new THREE.Scene();
const pm = new THREE.PMREMGenerator(render);
escena.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
escena.environmentIntensity = 0.55;
const camara = new THREE.PerspectiveCamera(28, 1, 0.05, 100);
const luz = new THREE.DirectionalLight(0xffffff, 2.2); luz.position.set(2, 4, 3); escena.add(luz);
const contra = new THREE.DirectionalLight(0x9d8cff, 1.6); contra.position.set(-3, 2.5, -3); escena.add(contra);
escena.add(new THREE.HemisphereLight(0xdfe3ff, 0x1a1d33, 0.5));

const rig = new THREE.Group(); escena.add(rig);
const sombra = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.55, 'rgba(0,0,0,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1; escena.add(m); return m;
})();
const aro = new THREE.Mesh(new THREE.RingGeometry(0.985, 1, 96), new THREE.MeshBasicMaterial({ color: 0x7A66FF, transparent: true, opacity: .22, depthWrite: false }));
aro.rotation.x = -Math.PI / 2; aro.position.y = 0.002; escena.add(aro);

/* ---------- el maniquí ---------- */
const B = {};               // huesos por nombre corto (Hips, LeftArm…)
const REPOSO = {};          // rotación de mundo de cada hueso en la pose de fábrica
const REPOSO_BASE = {};     // la base (dirección + referencia) de cada hueso en la pose de fábrica
let piel = [], H = 1, escala = 1;
const REPOSO_ALTO = {}, LARGO_APP = {}, LARGO = {}, REPOSO_LOCAL = {};

/* qué hueso apunta a cuál, y con qué referencia gira (ver base()) */
const CADENA = [
  ['Spine', 'Spine1', 'pelvis'], ['Spine1', 'Spine2', 'pecho'], ['Spine2', 'Neck', 'pecho'], ['Neck', 'Head', 'pecho'], ['Head', 'HeadTop_End', 'pecho'],
];
for (const l of ['Left', 'Right']) CADENA.push(
  [l + 'Shoulder', l + 'Arm', 'clav'], [l + 'Arm', l + 'ForeArm', 'brazo'], [l + 'ForeArm', l + 'Hand', 'brazo'], [l + 'Hand', l + 'HandMiddle1', 'brazo'],
  [l + 'UpLeg', l + 'Leg', 'pierna'], [l + 'Leg', l + 'Foot', 'pierna'], [l + 'Foot', l + 'ToeBase', 'pierna']);
/* referencia de giro en la pose de fábrica (T con las palmas abajo, mirando a +z): ver las cuentas en ejeBrazo/ejePierna */
const REF_REPOSO = { pelvis: [1, 0, 0], pecho: [1, 0, 0], clav: [0, 1, 0], pierna: [1, 0, 0], brazoLeft: [0, -1, 0], brazoRight: [0, 1, 0] };

const tmpM = new THREE.Matrix4(), tq = new THREE.Quaternion(), tq2 = new THREE.Quaternion();
/* la rotación cuyo eje y es dir y cuyo eje x es ref (enderezada) */
function base(dir, ref, out) {
  const y = dir.clone().normalize(), x = ref.clone().sub(y.clone().multiplyScalar(ref.dot(y)));
  if (x.lengthSq() < 1e-8) x.set(1, 0, 0).sub(y.clone().multiplyScalar(y.x));
  x.normalize(); const z = new THREE.Vector3().crossVectors(x, y);
  tmpM.makeBasis(x, y, z); return (out || new THREE.Quaternion()).setFromRotationMatrix(tmpM);
}
const pos = b => b.getWorldPosition(new THREE.Vector3());

async function cargarModelo() {
  const gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const buf = await (window.__glb || fetch('xbot.glb').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); }));
  const g = await gl.parseAsync(buf, '');
  rig.add(g.scene);
  g.scene.traverse(o => {
    if (o.isBone) B[o.name.replace(/^mixamorig:?/, '')] = o;
    if (o.isSkinnedMesh) { piel.push(o); o.frustumCulled = false; }
  });
  g.scene.updateMatrixWorld(true);
  for (const k in B) { REPOSO[k] = B[k].getWorldQuaternion(new THREE.Quaternion()); REPOSO_LOCAL[k] = B[k].quaternion.clone(); }
  for (const [b, h, r] of CADENA) {
    const ref = r === 'brazo' ? REF_REPOSO['brazo' + (b.startsWith('Left') ? 'Left' : 'Right')] : REF_REPOSO[r];
    REPOSO_BASE[b] = base(pos(B[h]).sub(pos(B[b])), V(ref));
  }
  for (const l of ['Left', 'Right']) { LARGO[l + 'Arm'] = pos(B[l + 'ForeArm']).distanceTo(pos(B[l + 'Arm'])); LARGO[l + 'ForeArm'] = pos(B[l + 'Hand']).distanceTo(pos(B[l + 'ForeArm'])); }
  REPOSO_ALTO.pie = pos(B.LeftFoot).y - Math.min(pos(B.LeftToe_End).y, 0);
  REPOSO_BASE.Hips = base(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0));
  H = pos(B.HeadTop_End).y - pos(B.LeftToe_End).y;
  /* escala: el largo de la pierna del maniquí sobre el de la figura de la app */
  const f0 = POSES.squat.frames[0];
  LARGO_APP.pierna = V(f0.HL).distanceTo(V(f0.KL)) + V(f0.KL).distanceTo(V(f0.AL)); LARGO_APP.brazo = V(f0.SL).distanceTo(V(f0.EL)) + V(f0.EL).distanceTo(V(f0.WL));
  const pierna = pos(B.LeftLeg).distanceTo(pos(B.LeftUpLeg)) + pos(B.LeftFoot).distanceTo(pos(B.LeftLeg));
  escala = pierna / (V(f0.HL).distanceTo(V(f0.KL)) + V(f0.KL).distanceTo(V(f0.AL)));
  /* materiales: gris de maniquí, articulaciones grafito; los músculos en el shader */
  for (const m of piel) {
    const esJunta = /Joints/i.test(m.name) || /Joints/i.test(m.material.name);
    m.material = materialMusculos(esJunta ? { color: 0x2b2f42, roughness: .45, metalness: .3 } : undefined);
    m.userData.junta = esJunta;
  }
  prepararZonas();
  calibrar(B, piel); guardarFabrica(B);
}

/* ---------- músculos ---------- */
/* mus.x = trabaja más (violeta de la app); mus.y = también ayuda (1) o estabiliza (0,5), en violeta suave */
const uni = { cP: { value: ACENTO.clone() }, cS: { value: SUAVE.clone() }, uE: { value: 0.15 } };
function materialMusculos(o = { color: 0xc9ccd8, roughness: .5, metalness: .05 }) {
  const m = new THREE.MeshStandardMaterial(o);
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = 'attribute vec2 mus;\nvarying vec2 vMus;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMus = mus;');
    sh.fragmentShader = 'uniform vec3 cP;\nuniform vec3 cS;\nuniform float uE;\nvarying vec2 vMus;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, cS, vMus.y * .72);\ndiffuseColor.rgb = mix(diffuseColor.rgb, cP, vMus.x * .95);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += cP * vMus.x * uE + cS * vMus.y * uE * .35;');
  };
  return m;
}
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* entre a y b, con bordes suaves de ancho f */
const entre = (a, b, x, f = .015) => sm(a - f, a + f, x) * (1 - sm(b - f, b + f, x));
const TRONCO = new Set(['abs', 'oblicuos', 'lumbar', 'trapSup', 'dorsales']);
let ZONAS = null; // por malla: { músculo: Float32Array }
/* Las zonas se miden en la pose de fábrica (T, palmas abajo, mirando a +z), con y = altura sobre la cadera / alto total
   (hombro ≈ 0,22; cuello ≈ 0,26; rodilla ≈ −0,29) y ax = distancia al centro / alto total (hombro ≈ 0,086). */
function prepararZonas() {
  const hipY = pos(B.Hips).y;
  const brazoL = pos(B.LeftArm), brazoR = pos(B.RightArm);
  ZONAS = new Map();
  for (const m of piel) {
    /* en las articulaciones (grafito) solo se pintan las del tronco: la cintura (abdomen, oblicuos, lumbar) y el cuello (trapecio) */
    const soloTronco = m.userData.junta;
    const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight;
    const huesos = m.skeleton.bones.map(b => b.name.replace(/^mixamorig:?/, '').replace(/^(Left|Right)/, ''));
    const n = P.count, z = {}; for (const k in MUSCULOS) z[k] = new Float32Array(n);
    /* el lugar y la normal de cada vértice en la pose de fábrica, con el esqueleto aplicado (los datos vienen en otro sistema) */
    const p = new THREE.Vector3(), nn = new THREE.Vector3(), q = new THREE.Vector3(), o = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      o.fromBufferAttribute(P, i); p.copy(o); m.applyBoneTransform(i, p); p.applyMatrix4(m.matrixWorld);
      nn.fromBufferAttribute(N, i); q.copy(o).addScaledVector(nn, o.length() * .002 + 1e-3); m.applyBoneTransform(i, q); q.applyMatrix4(m.matrixWorld);
      nn.subVectors(q, p).normalize();
      const w = {}; for (let j = 0; j < 4; j++) { const h = huesos[SI.getComponent(i, j)], v = SW.getComponent(i, j); if (v) w[h] = (w[h] || 0) + v; }
      const W = k => w[k] || 0, fr = sm(.05, .45, nn.z), at = sm(.05, .45, -nn.z), y = (p.y - hipY) / H, ax = Math.abs(p.x) / H;
      const dBrazo = Math.min(p.distanceTo(brazoL), p.distanceTo(brazoR)) / H;
      const adentro = -Math.sign(p.x) * nn.x, afuera = -adentro;          // la cara interna / externa del muslo o del torso
      const tronco = W('Spine') + W('Spine1') + W('Spine2') + W('Hips');
      /* piernas */
      z.cuadriceps[i] = W('UpLeg') * fr * sm(.0, .05, -y) * (1 - .8 * sm(.35, .7, adentro));
      z.isquios[i] = W('UpLeg') * at * sm(.1, .14, -y) * (1 - .7 * sm(.35, .7, adentro));
      z.aductores[i] = W('UpLeg') * sm(.15, .5, adentro) * entre(.03, .21, -y, .025) * (1 - sm(.55, .85, -nn.z));
      z.gluteos[i] = (W('Hips') + W('UpLeg')) * at * (1 - sm(.1, .14, -y)) * (1 - sm(.03, .06, y)) * (1 - sm(.4, .8, adentro));
      z.gemelos[i] = W('Leg') * sm(-.1, .4, -nn.z) * entre(.30, .45, -y, .02);
      /* tronco: atrás, del centro hacia afuera y de abajo hacia arriba */
      z.lumbar[i] = (W('Spine') + W('Hips') + W('Spine1')) * at * entre(.03, .125, y, .02) * (1 - sm(.045, .06, ax));
      /* trapecio medio e inferior + romboides: el rombo del centro, angosto abajo (T12) y ancho entre los omóplatos */
      const lim = .022 + Math.max(0, y - .12) * .32;
      z.trapMed[i] = (W('Spine2') + W('Spine1') + W('Shoulder') * .7) * at * entre(.115, .245, y, .015) * (1 - sm(lim - .006, lim + .006, ax));
      /* dorsal ancho y redondo mayor: todo el resto de la espalda media y baja, hasta el costado y la axila */
      z.dorsales[i] = Math.min(1, tronco + W('Shoulder') * .5) * sm(.1, .5, Math.max(-nn.z, afuera * .9)) * (1 - sm(.35, .7, nn.y))
        * entre(.035, .215, y, .015) * (y > .12 ? sm(lim, lim + .012, ax) : sm(.038, .05, ax)) * (1 - sm(.125, .14, ax));
      z.trapSup[i] = (W('Neck') + W('Shoulder') + W('Spine2') * .6) * sm(-.1, .35, Math.max(nn.y, -nn.z)) * (1 - sm(.1, .4, nn.z))
        * entre(.235, .31, y, .015) * (1 - sm(.085, .1, ax));
      z.abs[i] = (W('Spine') + W('Spine1') + W('Hips')) * fr * sm(-.01, .02, y) * (1 - sm(.15, .17, y)) * (1 - sm(.05, .065, ax));
      z.oblicuos[i] = (W('Spine') + W('Spine1') + W('Hips') * .7) * sm(.15, .55, afuera) * (1 - sm(.2, .5, -nn.z))
        * entre(.0, .15, y, .02) * sm(.035, .05, ax);
      /* pecho: la porción clavicular es el tercio de arriba (bajo la clavícula), la esternal el resto */
      const pec = (W('Spine2') + W('Spine1') + W('Shoulder')) * sm(.2, .6, nn.z) * (1 - sm(.11, .13, ax));
      z.pecho[i] = pec * entre(.15, .21, y, .012);
      z.pechoAlto[i] = pec * entre(.21, .275, y, .012);
      /* hombro: el deltoides envuelve la articulación; adelante, arriba (lateral en la T) y atrás */
      const delt = (W('Arm') + W('Shoulder') * .6) * (1 - sm(.055, .08, dBrazo)) * sm(.035, .06, ax - .07);
      z.deltAnt[i] = delt * sm(.2, .6, nn.z);
      z.deltLat[i] = delt * sm(.3, .7, nn.y) * (1 - sm(.4, .7, Math.abs(nn.z)));
      z.deltPost[i] = delt * sm(.2, .6, -nn.z);
      /* brazo (palmas abajo en la T: el bíceps mira adelante, el tríceps atrás) */
      const lejos = sm(.05, .08, dBrazo);
      z.triceps[i] = W('Arm') * sm(.05, .45, -nn.z) * lejos;
      z.biceps[i] = W('Arm') * sm(.05, .45, nn.z) * lejos;
      z.antebrazos[i] = W('ForeArm') * (.45 + .55 * sm(-.2, .6, -nn.y));
    }
    for (const k in z) for (let i = 0; i < n; i++) z[k][i] = soloTronco && !TRONCO.has(k) ? 0 : Math.min(1, z[k][i]);
    ZONAS.set(m, z);
    g.setAttribute('mus', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  }
}
function pintar(id, solo) {
  const e = EJ[id].m;
  for (const [m, z] of ZONAS) {
    const a = m.geometry.attributes.mus, arr = a.array;
    for (let i = 0; i < arr.length / 2; i++) {
      let pp = 0, ss = 0, ee = 0;
      if (solo) pp = z[solo][i];
      else { for (const k of e.p) pp = Math.max(pp, z[k][i]); for (const k of e.s) ss = Math.max(ss, z[k][i]); for (const k of e.e) ee = Math.max(ee, z[k][i]); }
      arr[i * 2] = pp; arr[i * 2 + 1] = Math.max(ss, ee * .5) * (1 - pp);
    }
    a.needsUpdate = true;
  }
}

/* ---------- la barra ---------- */
const acero = new THREE.MeshStandardMaterial({ color: 0xd9dbe3, metalness: .9, roughness: .25 });
const barra = (() => {
  const g = new THREE.Group();
  const disco = new THREE.MeshStandardMaterial({ color: 0x23263a, metalness: .2, roughness: .55 });
  const borde = new THREE.MeshStandardMaterial({ color: 0x7A66FF, metalness: .2, roughness: .4, emissive: 0x2a1f80, emissiveIntensity: .4 });
  const cil = (r, l, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 32), m); c.rotation.z = Math.PI / 2; return c; };
  g.add(cil(.014, 2.2, acero));
  for (const s of [-1, 1]) {
    const d = cil(.225, .05, disco); d.position.x = s * .8; g.add(d);
    const d2 = cil(.19, .035, disco); d2.position.x = s * .85; g.add(d2);
    const b = new THREE.Mesh(new THREE.TorusGeometry(.225, .006, 8, 64), borde); b.rotation.y = Math.PI / 2; b.position.x = s * (.8 - .026); g.add(b);
    const tope = cil(.03, .03, acero); tope.position.x = s * .895; g.add(tope);
  }
  g.visible = false; escena.add(g); return g;
})();

/* ---------- aparatos: banco plano, banco inclinado y barra fija, con las medidas de la app ---------- */
const equipo = new THREE.Group(); escena.add(equipo);
const MAT_EQ = {
  marco: new THREE.MeshStandardMaterial({ color: 0x2b2f42, roughness: .45, metalness: .5 }),
  tapizado: new THREE.MeshStandardMaterial({ color: 0x343a5c, roughness: .7, metalness: .05 }),
};
let piezas = [];          // { mesh, t, a, b } en coordenadas de la app
let eqOff = new THREE.Vector3(), eqLift = 0;
function armarEquipo(id) {
  for (const p of piezas) { equipo.remove(p.mesh); p.mesh.geometry.dispose(); }
  piezas = [];
  const e = EJ[id];
  for (const it of POSES[id].eq || []) {
    if (it.t === 'linea') {
      const a = it.a.slice(), b = it.b.slice();
      const vertical = Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-6;
      /* la barra fija: los parantes bajan hasta el piso */
      if (e.fija && vertical) { if (a[1] < b[1]) a[1] = 0; else b[1] = 0; }
      const esBarra = e.fija && !vertical;
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, esBarra ? 28 : 16), esBarra ? acero : MAT_EQ.marco);
      piezas.push({ mesh: m, t: 'linea', a, b, r: it.w / 2 * (esBarra ? .75 : 1) });
    } else if (it.t === 'caja') {
      piezas.push({ mesh: new THREE.Mesh(new RoundedCaja(), MAT_EQ.tapizado), t: 'caja', a: it.a, b: it.b });
    } else if (it.t === 'losa') {
      piezas.push({ mesh: new THREE.Mesh(new RoundedCaja(), MAT_EQ.tapizado), t: 'losa', c: it.c, ejes: it.ejes, med: it.med });
    }
  }
  for (const p of piezas) equipo.add(p.mesh);
}
function RoundedCaja() { return new THREE.BoxGeometry(1, 1, 1); }
const Y = new THREE.Vector3(0, 1, 0);
/* las piezas en el mundo: app × escala + corrimiento; lo que en la app toca el piso, toca el piso */
function colocarEquipo() {
  const w = a => { const v = V(a).multiplyScalar(escala).add(eqOff); if (a[1] === 0) v.y = 0; return v; };
  for (const p of piezas) {
    const m = p.mesh;
    if (p.t === 'linea') {
      const A = w(p.a), Bv = w(p.b), d = Bv.clone().sub(A), l = d.length();
      m.position.copy(A).add(Bv).multiplyScalar(.5); m.quaternion.setFromUnitVectors(Y, d.normalize());
      m.scale.set(p.r * escala, l, p.r * escala);
    } else if (p.t === 'caja') {
      const A = w(p.a), Bv = w(p.b);
      m.position.copy(A).add(Bv).multiplyScalar(.5); m.quaternion.identity();
      m.scale.set(Math.abs(Bv.x - A.x), Math.abs(Bv.y - A.y), Math.abs(Bv.z - A.z));
    } else {
      m.position.copy(w(p.c));
      /* la tercera dirección se rehace (en la app viene invertida y la rotación saldría espejada) */
      const ex = V(p.ejes[0]), ey = V(p.ejes[1]); tmpM.makeBasis(ex, ey, new THREE.Vector3().crossVectors(ex, ey)); m.quaternion.setFromRotationMatrix(tmpM);
      m.scale.set(p.med[0] * 2 * escala, p.med[1] * 2 * escala, p.med[2] * 2 * escala);
    }
  }
}

/* ---------- pasar una pose de la app al esqueleto ---------- */
const lerpA = (a, b, t) => a && b ? [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] : (a || b);
const VECTORES = ['left', 'pu', 'leftC', 'up', 'fwdC', 'fwd', 'face'];
/* algunas poses de la app vienen en dos cuadros (arriba y abajo, de golpe): esas se recorren de una a la otra */
const dosCuadros = id => POSES[id]._dos ?? (POSES[id]._dos = new Set(POSES[id].frames.map(f => JSON.stringify(f))).size <= 2);
let uPose = 0, idPose = '';   /* ejercicio y momento de la última pose (para recordar el pulgar de cada momento) */
function poseEn(id, u, fase) {
  if (EJ[id].colgado) balanceDe(id);   /* (se arma antes: usa poseCruda y pisaría el momento recordado) */
  const J = poseCruda(id, u);
  if (EJ[id].colgado) colgar(J, id, fase ?? faseDe(u));
  return J;
}
/* la pose de la app, sin el balanceo (colgado, todavía sin inclinar) */
function poseCruda(id, u) {
  uPose = u; idPose = id;
  const F = POSES[id].frames;
  let a, b, t;
  if (dosCuadros(id)) { a = F[0]; b = F[F.length - 1]; t = u; }
  else { const x = u * (F.length - 1), i = Math.min(F.length - 2, Math.floor(x)); t = x - i; a = F[i]; b = F[i + 1]; }
  const J = {};
  for (const k in a) if (k !== 'bar') J[k] = V(lerpA(a[k], b[k], t));
  for (const k of VECTORES) if (J[k]) J[k].normalize();
  if (a.bar) { J.barC = V(lerpA(a.bar.c, b.bar.c, t)); J.barAx = V(lerpA(a.bar.ax, b.bar.ax, t)).normalize(); }
  /* banca: la barra no baja derecho; arranca sobre los hombros y baja en diagonal hacia los pies hasta tocar la parte baja del pecho
     (la curva en J de la técnica). trayecto = cuánto se corre hacia los pies abajo (unidades de la app) */
  if (EJ[id].trayecto && J.barC) J.barC.addScaledVector(J.up, -EJ[id].trayecto * u);
  /* pecho = cuánto más baja la barra hacia el pecho abajo de todo (unidades de la app), para que lo toque como en la técnica */
  if (EJ[id].pecho && J.barC) J.barC.addScaledVector(J.fwdC, -EJ[id].pecho * u);
  /* sentadillas: la rodilla sigue la línea de la punta del pie (vista de arriba, la rodilla queda sobre esa línea, nunca hacia adentro).
     Se gira la pierna alrededor de la línea cadera–tobillo (el largo de cada hueso no cambia) hasta que la rodilla quede sobre el pie */
  if (EJ[id].rodillaPie) for (const s of ['L', 'R']) {
    const H = J['H' + s], K = J['K' + s], A = J['A' + s], ax = A.clone().sub(H).normalize();
    const c = H.clone().addScaledVector(ax, K.clone().sub(H).dot(ax)), off = K.clone().sub(c);
    const pie = J['T' + s].clone().sub(A).setY(0).normalize(), afuera = new THREE.Vector3(pie.z, 0, -pie.x);
    if (afuera.dot(J.left) * (s === 'L' ? 1 : -1) < 0) afuera.negate();
    const lado = k => k.clone().sub(A).dot(afuera);   /* cuánto se corre la rodilla afuera (+) o adentro (−) de la línea del pie */
    if (lado(K) >= 0 || off.length() < 1e-3) continue;
    let mejor = K.clone(), m = lado(K);
    for (let g = -60; g <= 60; g += 1) { const k = c.clone().add(off.clone().applyAxisAngle(ax, RAD(g))); const v = lado(k); if (Math.abs(v) < Math.abs(m) && k.clone().sub(K).dot(J.fwdC) > -2) { m = v; mejor = k; } }
    K.copy(mejor);
  }
  return J;
}
/* Dominadas: el cuerpo no sube derecho. Abajo cuelga casi vertical; al subir se inclina hacia atrás (pecho a la barra, la cabeza pasa por
   detrás de la barra y las piernas quedan un poco adelante). Todo gira alrededor de la barra (las manos no se mueven) y se corre hacia
   atrás. Unidades de la app (1 ≈ 2,3 cm). */
/* Colgado, las piernas van derechas y juntas (la app las trae dobladas con los pies atrás): rodilla casi estirada, los pies relajados
   con la punta un poco hacia abajo. Se miden en el mundo, después de inclinar el cuerpo; cuánto van adelante (adel, grados) lo decide
   el equilibrio (ver colgar). rodilla = flexión (grados); punta = cuánto baja la punta del pie (grados). */
const PIERNAS = { adel0: 2, ext: 6, rodilla: 3, punta: 45 };   /* adel0: lo mínimo que van adelante; ext: cuánto se extiende la cadera (grados) */
function piernasDerechas(J, C, adel) {
  const abajo = new THREE.Vector3(0, -1, 0), fw = new THREE.Vector3(0, 0, 1);
  const dir = ang => abajo.clone().multiplyScalar(Math.cos(RAD(ang))).add(fw.clone().multiplyScalar(Math.sin(RAD(ang))));
  for (const s of ['L', 'R']) {
    const H = J['H' + s], K = J['K' + s], A = J['A' + s], T = J['T' + s], L = J['L' + s];
    const muslo = K.distanceTo(H), canilla = A.distanceTo(K), pie = T.distanceTo(A), talon = L.distanceTo(A);
    const x = v => v.x;    /* el ancho de cada articulación queda como en la app (piernas juntas) */
    const nK = H.clone().add(dir(adel).multiplyScalar(muslo)); nK.x = x(K);
    const nA = nK.clone().add(dir(adel - C.rodilla).multiplyScalar(canilla)); nA.x = x(A);
    const canD = nA.clone().sub(nK).normalize(), canF = fw.clone().sub(canD.clone().multiplyScalar(fw.dot(canD))).normalize();
    const punta = RAD(90 - C.punta);   /* ángulo entre la canilla y el pie */
    const nT = nA.clone().add(canD.clone().multiplyScalar(Math.cos(punta) * pie)).add(canF.clone().multiplyScalar(Math.sin(punta) * pie)); nT.x = x(T);
    const nL = nA.clone().add(canD.clone().multiplyScalar(.35 * talon)).add(canF.clone().multiplyScalar(-.94 * talon)); nL.x = x(L);
    K.copy(nK); A.copy(nA); T.copy(nT); L.copy(nL);
  }
}
const COLG = { th0: 4, th1: 22, s0: .5, s1: 7, hasta: .72, vuelta: .55, pasa: .8, barraY: 100 };   /* cada ejercicio puede cambiarlo (EJ.incl) */
/* Colgado, con balanceo (ver balanceo.js). Por cada momento del ciclo:
   - el torso se inclina atrás lo que hace falta para que la cabeza pase por detrás de la barra (sube hasta «hasta»); cuando el mentón
     ya pasó (desde «pasa») el pecho vuelve hacia la barra y la inclinación baja a 1 − «vuelta». Sigue al objetivo con algo de retraso;
   - las piernas acompañan (abdomen firme: van un poco adelante cuando el torso va atrás), también con retraso;
   - equilibrio: el cuerpo entero gira alrededor de la barra hasta que el centro de masa queda debajo de ella. No lo hace al instante:
     es un péndulo amortiguado, así que cuando la postura cambia rápido se mece un poco y se acomoda.
   Resultado: al subir los pies se adelantan, arriba el cuerpo se vuelve a pegar a la barra y la cabeza dibuja una U de costado. */
const BAL_N = 280, BAL = {};
const TORSO = { w: 7, z: .7 }, PIERNA = { w: 9, z: .55 }, PENDULO = { z: .6, activo: 30 };
function balanceDe(id) {
  if (BAL[id]) return BAL[id];
  const C = { ...COLG, ...EJ[id].incl }, CP = { ...PIERNAS, ...EJ[id].piernas };
  const us = [], fObj = [];
  for (let i = 0; i < BAL_N; i++) { const u = facil(animU(i / BAL_N)); us.push(u); fObj.push(sm(0, C.hasta, u) - C.vuelta * sm(C.pasa, 1, u)); }
  const f = seguir(fObj, PERIODO, TORSO.w, TORSO.z);
  const com = new THREE.Vector3(), cruda = us.map(u => poseCruda(id, u));
  const copia = J => { const o = {}; for (const k in J) o[k] = J[k].clone(); return o; };
  const armar = (i, adel, extra = 0) => { const J = copia(cruda[i]); inclinarColgado(J, f[i], C, extra); piernasDerechas(J, CP, adel); return J; };
  /* piernas: con el cuerpo firme (abdomen y glúteos apretados) siguen al torso: cuando se inclina atrás van adelante, con la cadera
     apenas extendida (CP.ext grados), casi en línea con el tronco */
  const aObj = f.map((_, i) => { const J = armar(i, 0), dy = J.N.y - J.P.y, dz = J.N.z - J.P.z; return Math.max(CP.adel0, THREE.MathUtils.radToDeg(Math.atan2(-dz, dy)) - CP.ext); });
  const a = seguir(aObj, PERIODO, PIERNA.w, PIERNA.z);
  /* péndulo: el giro que dejaría el centro de masa debajo de la barra, y el cuerpo que lo sigue con su propia frecuencia.
     El centro de masa se mide en el muñeco mismo (sus huesos tienen otros largos que la app y el cuerpo se corre para llegar a la barra):
     se arma la pose en algunos momentos del ciclo y se interpola el resto */
  const NB = 32, rB = [], LB = [], guarda = bajoMin, br = barraFija();
  for (let k = 0; k < NB; k++) {
    const i = Math.round(k * BAL_N / NB) % BAL_N; uPose = us[i]; idPose = id;
    aplicarPose(armar(i, a[i]), id);
    const c = comHuesos(), d = c.clone().sub(br.P); d.addScaledVector(br.ax, -d.dot(br.ax));
    rB.push(Math.atan2(d.z, -d.y)); LB.push(-d.y / escala);
  }
  bajoMin = guarda;
  const interp = (A, i) => { const x = i * NB / BAL_N, k = Math.floor(x) % NB, t = x - Math.floor(x); return A[k] + (A[(k + 1) % NB] - A[k]) * t; };
  const rObj = [], w = [];
  for (let i = 0; i < BAL_N; i++) { rObj.push(interp(rB, i)); w.push(wPendulo(interp(LB, i), PENDULO.activo)); }
  const r = seguir(rObj, PERIODO, w, PENDULO.z);
  return (BAL[id] = { f, a, r, C, CP, fObj, aObj, rObj });
}
/* el centro de masa del muñeco tal como está (masas de Dempster sobre sus huesos) */
function comHuesos() {
  const P = k => pos(B[k]), Jb = { N: P('Neck'), H: P('Head'), P: P('Hips') };
  for (const [l, s] of [['Left', 'L'], ['Right', 'R']]) Object.assign(Jb, { ['S' + s]: P(l + 'Arm'), ['E' + s]: P(l + 'ForeArm'), ['W' + s]: P(l + 'Hand'), ['G' + s]: P(l + 'HandMiddle1'), ['H' + s]: P(l + 'UpLeg'), ['K' + s]: P(l + 'Leg'), ['A' + s]: P(l + 'Foot'), ['L' + s]: P(l + 'Foot'), ['T' + s]: P(l + 'ToeBase') });
  return centroMasa(Jb);
}
/* la barra fija del aparato (punto y dirección, en el mundo) */
function barraFija() { const p = piezas.find(q => q.t === 'linea' && Math.abs(q.a[1] - q.b[1]) < 1e-6); return { P: V(p.a).multiplyScalar(escala).add(eqOff), ax: V(p.b).sub(V(p.a)).normalize(), r: p.r * escala }; }
/* el momento del ciclo (0…1) en que la subida pasa por u (para las revisiones que piden una pose por u) */
function faseDe(u) { let lo = 0, hi = .45; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (facil(animU(m)) < u) lo = m; else hi = m; } return (lo + hi) / 2; }
function colgar(J, id, fase) {
  const b = balanceDe(id), x = (((fase % 1) + 1) % 1) * BAL_N, i = Math.floor(x) % BAL_N, j = (i + 1) % BAL_N, t = x - Math.floor(x);
  const L = k => b[k][i] + (b[k][j] - b[k][i]) * t;
  inclinarColgado(J, L('f'), b.C, L('r'));
  piernasDerechas(J, b.CP, L('a'));
}
function inclinarColgado(J, f, C, extra = 0) {
  const a = -RAD(C.th0 + (C.th1 - C.th0) * f) + extra, c = Math.cos(a), sn = Math.sin(a), corr = C.s0 + (C.s1 - C.s0) * f;
  const giro = (v, punto) => {
    const y = punto ? v.y - C.barraY : v.y, z = v.z, y2 = y * c - z * sn, z2 = y * sn + z * c;
    v.y = punto ? y2 + C.barraY : y2; v.z = punto ? z2 - corr : z2;
  };
  for (const k in J) {
    if (/^[GW][LR]$/.test(k) || k === 'barC' || k === 'barAx') continue;   /* las manos y las muñecas quedan en la barra */
    giro(J[k], !VECTORES.includes(k));
  }
}
/* eje de la bisagra (codo o rodilla); con el miembro casi recto usa una referencia del cuerpo para no girar de golpe */
function bisagra(arriba, abajo, resp) {
  const c = new THREE.Vector3().crossVectors(arriba, abajo), l = c.length(), r = resp.clone().normalize();
  if (l < 1e-4) return r;
  c.normalize(); if (c.dot(r) < 0 && l < .3) c.negate();
  const w = sm(.05, .35, l); return r.multiplyScalar(1 - w).add(c.multiplyScalar(w)).normalize();
}
/* hacia dónde mira la palma: adelante (prono), hacia la cara (supino), hacia los pies (acostado) o al techo (frontal) */
function palmaDe(e, J) {
  if (e.palma === 'atras') return J.fwdC.clone().negate();
  if (e.palma === 'pies') return J.up.clone().negate();
  if (e.palma === 'arriba') return J.up.clone();
  return J.fwdC.clone();
}
let bajoMin = Infinity, ultMuneca = null;   // el punto más bajo del cuerpo (para que colgado no toque el piso)
function aplicarPose(J, id) {
  if (EJ[id].mundo) return aplicarMundo(J, id);
  rig.position.set(0, 0, 0); rig.updateMatrixWorld(true);
  const objetivo = {};
  const dir = (a, b) => new THREE.Vector3().subVectors(J[b], J[a]).normalize();
  for (const [l, s] of [['Left', 'L'], ['Right', 'R']]) {
    const th = dir('H' + s, 'K' + s), sh = dir('K' + s, 'A' + s), pie = dir('L' + s, 'T' + s), ejeP = bisagra(th, sh, new THREE.Vector3().crossVectors(pie, th));
    objetivo[l + 'Shoulder'] = [dir('C' + s, 'S' + s), J.up];
    objetivo[l + 'UpLeg'] = [th, ejeP]; objetivo[l + 'Leg'] = [sh, ejeP]; objetivo[l + 'Foot'] = [dir('A' + s, 'T' + s), ejeP];
  }
  objetivo.Spine = [dir('P', 'M'), J.left]; objetivo.Spine1 = [dir('M', 'N'), J.leftC]; objetivo.Spine2 = [dir('M', 'N'), J.leftC];
  objetivo.Neck = [dir('N', 'H'), J.leftC]; objetivo.Head = [dir('N', 'H'), J.leftC];
  /* la cadera: lugar y giro */
  const hips = B.Hips;
  const qh = base(J.pu, J.left).multiply(REPOSO_BASE.Hips.clone().invert()).multiply(REPOSO.Hips);
  ponerMundo(hips, qh);
  const ph = J.P.clone().multiplyScalar(escala); hips.position.copy(hips.parent.worldToLocal(ph)); hips.updateMatrixWorld(true);
  const e = EJ[id];
  if (e.colgado) eqOff.set(0, eqLift, 0);
  const esBrazo = b => /(Arm|ForeArm|Hand)$/.test(b);
  for (const [b] of CADENA) { if (!esBrazo(b)) orientar(b, objetivo[b]); }
  /* los pies: si apoya la planta el pie queda plano y solo gira hacia donde apunta; colgado, van como en la app */
  for (const [l, s] of [['Left', 'L'], ['Right', 'R']]) {
    if (e.apoyo.includes('A')) {
      ponerMundo(B[l + 'Foot'], girarEnPiso(dir('A' + s, 'T' + s), J.fwdC).multiply(REPOSO[l + 'Foot']));
      B[l + 'ToeBase'].quaternion.copy(REPOSO_LOCAL[l + 'ToeBase']); B[l + 'ToeBase'].updateMatrixWorld(true);
    }
  }
  /* barra fija: la mano no se mueve sobre la barra en todo el recorrido (dedos por encima, palma adelante o hacia la cara);
     lo que cambia al subir es el ángulo de la muñeca, no el agarre */
  const palmaN = e.fija ? new THREE.Vector3(0, 0, e.palma === 'atras' ? -1 : 1) : palmaDe(e, J);
  /* dónde va cada muñeca (antes de correr el cuerpo) y la dirección de los dedos */
  let barC = null, barAx = null;
  if (e.barra && J.barC) {
    /* la barra libre: en el mismo lugar respecto del cuello que en la app */
    barC = pos(B.Neck).add(new THREE.Vector3().subVectors(J.barC, J.N).multiplyScalar(escala));
    if (!e.rack) barC.add(J.fwdC.clone().multiplyScalar(-.01 * H));
    /* frontal: la barra apoya arriba de los deltoides delanteros, contra el cuello (sobre la articulación del hombro y delante) */
    else barC = pos(B.LeftArm).add(pos(B.RightArm)).multiplyScalar(.5).add(J.fwdC.clone().multiplyScalar(RACK.fwd)).add(J.up.clone().multiplyScalar(RACK.up));
    barAx = J.barAx.clone();
  }
  const muneca = {}, dedos = {}, barraDe = {};
  for (const s of ['L', 'R']) {
    const G = J['G' + s], Wm = J['W' + s];
    if (e.rack) {
      /* agarre de frontal: la barra apoya en los hombros; los dedos (de la segunda falange en adelante) por debajo, palma al techo,
         la muñeca doblada hacia atrás delante de la barra y los codos altos y adelante */
      const P = barC.clone().add(barAx.clone().multiplyScalar(G.clone().sub(J.barC).dot(barAx) * escala));
      const lado = J.left.clone().multiplyScalar(s === 'L' ? 1 : -1), hombro = pos(B[s === 'L' ? 'LeftArm' : 'RightArm']);
      P.add(lado.clone().multiplyScalar(hombro.clone().sub(P).dot(lado) + RACK.ancho));    /* manos apenas por fuera de los hombros */
      dedos[s] = J.fwdC.clone().negate().add(J.up.clone().multiplyScalar(RACK.du)).normalize();
      barraDe[s] = { P: P.clone(), ax: barAx.clone(), r: .014 };
      muneca[s] = apoyarPalma(P, dedos[s], palmaN, RACK.k, .014).add(J.fwdC.clone().multiplyScalar(RACK.mf)).add(J.up.clone().multiplyScalar(RACK.mu));
    } else if (barC || e.fija) {
      /* la barra (libre o fija) cruza la palma justo debajo de los nudillos (8 cm sobre la muñeca) y queda delante de la palma;
         en la banca va más abajo, en la base de la palma, con la muñeca firme sobre el antebrazo (enPalma) */
      const P = barC ? barC.clone().add(barAx.clone().multiplyScalar(G.clone().sub(J.barC).dot(barAx) * escala))
        : G.clone().multiplyScalar(escala).add(eqOff);
      dedos[s] = e.fija ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3().subVectors(G, Wm).normalize();
      const fb = piezas.find(q => q.t === 'linea' && Math.abs(q.a[1] - q.b[1]) < 1e-6), r = barC ? .014 : fb ? fb.r * escala : .022;
      barraDe[s] = { P: P.clone(), ax: barAx ? barAx.clone() : new THREE.Vector3(1, 0, 0), r };
      muneca[s] = apoyarPalma(P, dedos[s], palmaN, e.enPalma ?? .08, r);
    } else {
      dedos[s] = new THREE.Vector3().subVectors(G, Wm).normalize();
      muneca[s] = null;
    }
  }
  /* apoyo: los pies quedan donde los pone la app; colgado, el cuerpo cuelga de las manos */
  if (e.apoyo.length) {
    const obj = new THREE.Vector3(), act = new THREE.Vector3(); let n = 0;
    for (const s of ['L', 'R']) { obj.add(J['A' + s].clone().multiplyScalar(escala)); act.add(pos(B[s === 'L' ? 'LeftFoot' : 'RightFoot'])); n++; }
    rig.position.copy(obj.sub(act).divideScalar(n));
  } else {
    /* cuánto correr el cuerpo para que, con el brazo como en la app, la muñeca llegue a la barra */
    const d = new THREE.Vector3();
    for (const [l, s] of [['Left', 'L'], ['Right', 'R']]) {
      const S = pos(B[l + 'Arm']), brazo = new THREE.Vector3().subVectors(J['W' + s], J['S' + s]);
      const largo = Math.min(brazo.length() * escala, (LARGO[l + 'Arm'] + LARGO[l + 'ForeArm']) * .97);
      d.add(muneca[s].clone().sub(S.add(brazo.normalize().multiplyScalar(largo))));
    }
    rig.position.copy(d.multiplyScalar(.5));
  }
  ultMuneca = muneca;
  rig.updateMatrixWorld(true);
  if (barC && e.apoyo.length) { barC.add(rig.position); for (const s of ['L', 'R']) { muneca[s].add(rig.position); barraDe[s].P.add(rig.position); } }
  /* los brazos: llegan (IK de dos huesos) a la muñeca, con el codo hacia donde lo pone la app */
  for (const [l, s] of [['Left', 'L'], ['Right', 'R']]) {
    const S = pos(B[l + 'Arm']), a = LARGO[l + 'Arm'], b2 = LARGO[l + 'ForeArm'];
    let T = muneca[s] || S.clone().add(new THREE.Vector3().subVectors(J['W' + s], J['S' + s]).multiplyScalar(escala));
    let E, W, ua, fa;
    /* barra fija: la mano puede quedar un poco en diagonal sobre la barra, siguiendo al antebrazo (si no, la muñeca se dobla de costado):
       se resuelve el brazo, se mide el antebrazo y se vuelve a resolver con la mano inclinada */
    for (let vuelta = 0; vuelta < (e.fija ? 2 : 1); vuelta++) {
    if (vuelta === 1) {
      const incl = Math.max(-.45, Math.min(.45, fa.x / Math.max(.3, fa.y) * .6));
      dedos[s] = new THREE.Vector3(0, 1, 0).addScaledVector(new THREE.Vector3(1, 0, 0), incl).normalize();
      T = muneca[s] = apoyarPalma(barraDe[s].P, dedos[s], palmaN, e.enPalma ?? .08, barraDe[s].r);
    }
    const st = T.clone().sub(S); let d = st.length(); st.normalize(); d = Math.min(d, (a + b2) * .999);
    let polo;
    if (e.rack) polo = J.fwdC.clone().add(J.up.clone().multiplyScalar(-RACK.pd)).add(J.left.clone().multiplyScalar((s === 'L' ? 1 : -1) * RACK.pl));
    /* colgado: el codo siempre hacia el mismo lado (prona: afuera y un poco atrás; supina: adelante); con el brazo casi estirado
       la pose de la app no alcanza para saber hacia dónde va y el codo saltaba de un lado al otro al llegar abajo */
    else if (e.codo) polo = J.left.clone().multiplyScalar((s === 'L' ? 1 : -1) * e.codo[0]).add(J.fwdC.clone().multiplyScalar(e.codo[1])).add(J.up.clone().multiplyScalar(-(e.codo[2] || 0)));
    else {
      const fs = J['S' + s], fe = new THREE.Vector3().subVectors(J['E' + s], fs), fw = new THREE.Vector3().subVectors(J['W' + s], fs).normalize();
      polo = fe.sub(fw.clone().multiplyScalar(fe.dot(fw)));
    }
    polo.sub(st.clone().multiplyScalar(polo.dot(st)));
    if (polo.lengthSq() < 1e-6) polo.copy(J.fwdC).negate(); polo.normalize();
    const x = (a * a - b2 * b2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x));
    E = S.clone().add(st.clone().multiplyScalar(x)).add(polo.multiplyScalar(h)); W = S.clone().add(st.clone().multiplyScalar(d));
    ua = E.clone().sub(S).normalize(); fa = W.clone().sub(E).normalize();
    }
    const eje = bisagra(ua, fa, new THREE.Vector3().crossVectors(ua, J.fwdC));
    /* pronar o supinar lo hace el antebrazo (el radio gira sobre el cúbito), no la muñeca: el antebrazo gira hacia donde mira la palma
       (GIRO_ANTEBRAZO del giro; el resto queda en el codo y la muñeca, que en el maniquí son esferas) */
    /* se alinea la bisagra de la muñeca (el eje de flexión de la mano: dedos × palma) con la del antebrazo; sirve aunque la mano
       esté muy doblada hacia atrás (frontal), donde la palma queda casi paralela al antebrazo */
    const bis = new THREE.Vector3().crossVectors(dedos[s], palmaN); bis.addScaledVector(fa, -bis.dot(fa));
    const quiere = new THREE.Vector3().crossVectors(bis, fa); if (l !== 'Left') quiere.negate();
    let ejeA = eje;
    if (quiere.lengthSq() > 1e-6) {
      quiere.normalize(); const e0 = eje.clone().addScaledVector(fa, -eje.dot(fa)).normalize();
      const th = Math.atan2(new THREE.Vector3().crossVectors(e0, quiere).dot(fa), e0.dot(quiere));
      ejeA = e0.applyAxisAngle(fa, th * GIRO_ANTEBRAZO);
    }
    orientar(l + 'Arm', [ua, eje]); orientar(l + 'ForeArm', [fa, ejeA]);
    /* la mano: los dedos hacia la barra y la palma según el agarre */
    const dm = dedos[s];
    orientar(l + 'Hand', [dm, l === 'Left' ? palmaN : palmaN.clone().negate()]);
    cerrarDedos(l, dm, palmaN, e.agarre, barraDe[s]);   /* también sin agarre: si no, al cambiar de ejercicio los dedos quedan cerrados */
  }
  rig.updateMatrixWorld(true);
  let bajo = Infinity; for (const k of ['LeftToe_End', 'RightToe_End', 'LeftFoot', 'RightFoot', 'LeftHandMiddle1', 'RightHandMiddle1']) bajo = Math.min(bajo, pos(B[k]).y);
  const suelo = .012 * H;
  if (e.colgado) {
    /* colgado: la barra fija no se mueve; si los pies tocaran el piso, se sube todo junto (eqLift se calcula al elegir) */
    bajoMin = Math.min(bajoMin, bajo);
  } else {
    /* que nada quede debajo del piso; el banco va con el cuerpo */
    rig.position.y += suelo - bajo; rig.updateMatrixWorld(true);
    if (barC) barC.y += suelo - bajo;
    eqOff.copy(rig.position);
  }
  if (barC) {
    barra.visible = true; barra.position.copy(barC);
    barra.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), barAx);
  } else barra.visible = false;
  colocarEquipo();
}

/* modo mundo: el cuerpo donde dice la pose de la app; manos y pies llegan (dos huesos) a su lugar exacto en el piso o la barra */
const PALMA_ALTO = .03, TOBILLO = {};
function dosHuesos(S, T, a, b, polo) {
  const st = T.clone().sub(S); let d = Math.min(st.length(), (a + b) * .9985); st.normalize();
  polo = polo.clone().addScaledVector(st, -polo.dot(st)); if (polo.lengthSq() < 1e-8) polo.set(0, 0, 1).addScaledVector(st, -st.z); polo.normalize();
  const x = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x));
  const E = S.clone().addScaledVector(st, x).addScaledVector(polo, h), W = S.clone().addScaledVector(st, d);
  return { E, W, ua: E.clone().sub(S).normalize(), fa: W.clone().sub(E).normalize() };
}
function aplicarMundo(J, id) {
  const e = EJ[id], mu = e.mundo, L2 = [['Left', 'L'], ['Right', 'R']];
  rig.position.set(0, 0, 0); rig.updateMatrixWorld(true); eqOff.set(0, 0, 0);
  const dir = (a, b) => new THREE.Vector3().subVectors(J[b], J[a]).normalize();
  const ob = {};
  ob.Spine = [dir('P', 'M'), J.left]; ob.Spine1 = [dir('M', 'N'), J.leftC]; ob.Spine2 = [dir('M', 'N'), J.leftC];
  ob.Neck = [dir('N', 'H'), J.leftC]; ob.Head = [dir('N', 'H'), J.leftC];
  for (const [l, s] of L2) ob[l + 'Shoulder'] = [dir('C' + s, 'S' + s), J.up];
  ponerMundo(B.Hips, base(J.pu, J.left).multiply(REPOSO_BASE.Hips.clone().invert()).multiply(REPOSO.Hips));
  B.Hips.position.copy(B.Hips.parent.worldToLocal(J.P.clone().multiplyScalar(escala))); B.Hips.updateMatrixWorld(true);
  for (const b of ['Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder']) orientar(b, ob[b]);
  if (!TOBILLO.y) TOBILLO.y = REPOSO_ALTO.pie;
  /* dónde va cada mano y cada pie */
  const fin = {}, muslo = pos(B.LeftLeg).distanceTo(pos(B.LeftUpLeg)), canilla = pos(B.LeftFoot).distanceTo(pos(B.LeftLeg));
  const cerca = (y, a, b) => 1 - sm(a, b, y);
  for (const [l, s] of L2) {
    const W = J['W' + s].clone().multiplyScalar(escala), G = J['G' + s], A = J['A' + s].clone().multiplyScalar(escala);
    const o = fin[s] = { W, A, wm: 0, wp: 0 };
    o.dedos = new THREE.Vector3().subVectors(G, J['W' + s]).normalize(); o.palma = palmaDe(e, J);
    if (mu.manos === 'piso') {
      const w = o.wm = cerca(G.y, 1.6, 7);
      const h = new THREE.Vector3(o.dedos.x, 0, o.dedos.z); if (h.lengthSq() > 1e-4) { h.normalize(); o.dedos.lerp(h, w).normalize(); }
      if (mu.dedos) o.dedos.lerp(new THREE.Vector3(mu.dedos[0] * (s === 'L' ? 1 : -1), 0, mu.dedos[1]).normalize(), w).normalize();
      o.palma.lerp(new THREE.Vector3(0, -1, 0), w).normalize(); W.y += (PALMA_ALTO - W.y) * w;
    } else if (mu.manos === 'barra') {
      o.wm = 1; o.dedos.set(0, 1, 0); o.palma.set(0, 0, 1);
      const fb = piezas.find(q => q.t === 'linea' && Math.abs(q.a[1] - q.b[1]) < 1e-6), r = fb ? fb.r * escala : .022;
      o.barra = { P: G.clone().multiplyScalar(escala), ax: new THREE.Vector3(1, 0, 0), r }; W.copy(apoyarPalma(o.barra.P, o.dedos, o.palma, .08, r));
    }
    const plano = J['L' + s].y < .8 && J['T' + s].y < .8;
    o.planta = plano ? 1 : cerca(Math.min(J['L' + s].y, J['T' + s].y), .3, 3) * (mu.pies === 'planta' ? 1 : 0);
    o.wp = mu.pies === 'punta' ? 1 : cerca(Math.min(J['L' + s].y, J['T' + s].y), .3, 4);
    if (o.planta) A.y += (TOBILLO.y - A.y) * o.planta;
  }
  /* se corre el cuerpo para repartir la diferencia de largos entre el maniquí y la figura de la app */
  const corr = new THREE.Vector3(); let wt = 0;
  for (const [l, s] of L2) {
    const o = fin[s];
    if (o.wm) { const v = new THREE.Vector3().subVectors(J['W' + s], J['S' + s]), app = 28.5, k = Math.min(.998, v.length() / LARGO_APP.brazo) * (LARGO[l + 'Arm'] + LARGO[l + 'ForeArm']); corr.addScaledVector(o.W.clone().sub(pos(B[l + 'Arm'])).sub(v.normalize().multiplyScalar(k)), o.wm); wt += o.wm; }
    if (o.wp) { const v = new THREE.Vector3().subVectors(J['A' + s], J['H' + s]), k = Math.min(.998, v.length() / LARGO_APP.pierna) * (muslo + canilla); corr.addScaledVector(o.A.clone().sub(pos(B[l + 'UpLeg'])).sub(v.normalize().multiplyScalar(k)), o.wp); wt += o.wp; }
  }
  if (wt) rig.position.copy(corr.divideScalar(Math.max(1, wt)));
  if (mu.alto) rig.position.y += mu.alto; rig.updateMatrixWorld(true);
  for (const [l, s] of L2) {
    const o = fin[s];
    /* pierna */
    { const S = pos(B[l + 'UpLeg']), polo = new THREE.Vector3().subVectors(J['K' + s], J['H' + s]), ha = dir('H' + s, 'A' + s); polo.addScaledVector(ha, -polo.dot(ha));
      const T = o.wp || o.planta ? S.clone().lerp(o.A, 1) : S.clone().add(new THREE.Vector3().subVectors(J['A' + s], J['H' + s]).multiplyScalar((muslo + canilla) / LARGO_APP.pierna));
      if ((o.wp || o.planta) && o.wp < 1) { const libre = S.clone().add(new THREE.Vector3().subVectors(J['A' + s], J['H' + s]).multiplyScalar((muslo + canilla) / LARGO_APP.pierna)); T.lerp(libre, 1 - o.wp); }
      if (polo.lengthSq() < .3) polo.copy(J.fwd).addScaledVector(ha, -J.fwd.dot(ha));
      const r = dosHuesos(S, T, muslo, canilla, polo), pie = dir('L' + s, 'T' + s), eje = bisagra(r.ua, r.fa, new THREE.Vector3().crossVectors(pie, r.ua));
      orientar(l + 'UpLeg', [r.ua, eje]); orientar(l + 'Leg', [r.fa, eje]);
      orientar(l + 'Foot', [dir('A' + s, 'T' + s), eje]);
      if (o.planta > .5) ponerMundo(B[l + 'Foot'], girarEnPiso(dir('A' + s, 'T' + s), J.fwdC).multiply(REPOSO[l + 'Foot']));
      B[l + 'ToeBase'].quaternion.copy(REPOSO_LOCAL[l + 'ToeBase']);
      if (mu.pies === 'punta') { B[l + 'ToeBase'].quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), mu.punta ?? -.9)); }
      B[l + 'ToeBase'].updateMatrixWorld(true);
    }
    /* brazo */
    { const S = pos(B[l + 'Arm']), a = LARGO[l + 'Arm'], b2 = LARGO[l + 'ForeArm'], libre = S.clone().add(new THREE.Vector3().subVectors(J['W' + s], J['S' + s]).multiplyScalar((a + b2) / LARGO_APP.brazo));
      const T = libre.lerp(o.W, o.wm), sw = dir('S' + s, 'W' + s), polo = new THREE.Vector3().subVectors(J['E' + s], J['S' + s]); polo.addScaledVector(sw, -polo.dot(sw));
      if (polo.lengthSq() < .3) polo.copy(J.fwdC).negate();
      const r = dosHuesos(S, T, a, b2, polo), eje = bisagra(r.ua, r.fa, new THREE.Vector3().crossVectors(r.ua, J.fwdC));
      let palma = o.palma, dm = o.dedos.clone(); if (!o.wm) { dm = r.fa.clone(); palma = mu.palmaLibre ? V(mu.palmaLibre) : J.left.clone().multiplyScalar(s === 'L' ? -1 : 1); }
      const bis = new THREE.Vector3().crossVectors(dm, palma); bis.addScaledVector(r.fa, -bis.dot(r.fa));
      const quiere = new THREE.Vector3().crossVectors(bis, r.fa); if (l !== 'Left') quiere.negate(); let ejeA = eje;
      if (quiere.lengthSq() > 1e-6) { quiere.normalize(); const e0 = eje.clone().addScaledVector(r.fa, -eje.dot(r.fa)).normalize(), th = Math.atan2(new THREE.Vector3().crossVectors(e0, quiere).dot(r.fa), e0.dot(quiere)); ejeA = e0.applyAxisAngle(r.fa, th * GIRO_ANTEBRAZO); }
      orientar(l + 'Arm', [r.ua, eje]); orientar(l + 'ForeArm', [r.fa, ejeA]); orientar(l + 'Hand', [dm, l === 'Left' ? palma : palma.clone().negate()]);
      cerrarDedos(l, dm, palma, o.wm > .5 && mu.manos === 'piso' ? 0 : e.agarre || .25, o.barra);
      if (o.wm > .01 && mu.manos === 'piso') { const t1 = B[l + 'HandThumb1'], q0 = t1.getWorldQuaternion(new THREE.Quaternion()), y0 = pos(B[l + 'HandThumb3']).y; let sg = 1;
        ponerMundo(t1, new THREE.Quaternion().setFromAxisAngle(dm, .1).multiply(q0)); t1.updateMatrixWorld(true); if (pos(B[l + 'HandThumb3']).y < y0) sg = -1;
        ponerMundo(t1, new THREE.Quaternion().setFromAxisAngle(dm, sg * .62 * o.wm).multiply(q0)); t1.updateMatrixWorld(true); }
    }
  }
  rig.updateMatrixWorld(true); barra.visible = false; ultMuneca = {}; colocarEquipo();
  let bajo = Infinity; for (const k in B) bajo = Math.min(bajo, pos(B[k]).y); bajoMin = Math.min(bajoMin, bajo);
}
/* el giro (solo alrededor de la vertical) que lleva el frente de fábrica (+z) a la dirección d vista desde arriba */
function girarEnPiso(d, resp) {
  const h = new THREE.Vector3(d.x, 0, d.z);
  if (h.lengthSq() < 1e-6) h.set(resp.x, 0, resp.z);
  if (h.lengthSq() < 1e-6) h.set(0, 0, 1);
  return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), h.normalize());
}
function orientar(b, o) {
  if (!o) return;
  ponerMundo(B[b], base(o[0], o[1]).multiply(REPOSO_BASE[b].clone().invert()).multiply(REPOSO[b]));
}
/* agarrar la barra: cada falange gira hacia la palma */
const DEDOS = ['Index', 'Middle', 'Ring', 'Pinky'];
/* Regla de contacto: la palma se apoya sobre la barra (nunca adentro): la muñeca va a k de la barra a lo largo de los dedos y
   separada lo que mide la palma ahí, más el radio de la barra */
function apoyarPalma(P, dedos, palma, k, r) {
  palma = palma.clone().addScaledVector(dedos, -palma.dot(dedos)).normalize();   /* la palma real queda perpendicular a los dedos */
  return P.clone().addScaledVector(dedos, -k).addScaledVector(palma, -(r + palmaEn(k) + .005));
}
/* hasta dónde se puede doblar cada falange (rad): nudillo ~90°, medio ~105°, punta ~75° */
const MAX_FALANGE = [0, 1.57, 1.8, 1.3];
function cerrarDedos(l, dir, palma, ang, barra) {
  const eje = new THREE.Vector3().crossVectors(dir, palma).normalize(), q = new THREE.Quaternion();
  /* cada cuadro arranca de los dedos estirados (si no, el giro se suma cuadro a cuadro) */
  for (const d of DEDOS) for (let k = 1; k <= 3; k++) { const b = B[l + 'Hand' + d + k]; if (b) b.quaternion.copy(REPOSO_LOCAL[l + 'Hand' + d + k]); }
  B[l + 'Hand'].updateMatrixWorld(true);
  for (const d of DEDOS) for (let k = 1; k <= 3; k++) {
    const b = B[l + 'Hand' + d + k]; if (!b) continue;
    /* con barra: cada falange se cierra hasta tocarla (rodea la barra, no la atraviesa) */
    if (barra && ang) { cerrarHastaTocar(b, B[l + 'Hand' + d + (k + 1)], eje, MAX_FALANGE[k] * Math.min(1, ang / 1.35), barra, ponerMundo); continue; }
    q.setFromAxisAngle(eje, ang * (k === 1 ? .55 : .75));
    ponerMundo(b, q.multiply(b.getWorldQuaternion(new THREE.Quaternion())));
  }
  /* el pulgar: abierto si no agarra; si agarra, gira hacia el lado de la palma y se cierra sobre la barra */
  for (let k = 1; k <= 3; k++) { const b = B[l + 'HandThumb' + k]; if (b) { b.quaternion.copy(REPOSO_LOCAL[l + 'HandThumb' + k]); b.updateMatrixWorld(true); } }
  if (!ang || !B[l + 'HandThumb2']) return;
  const v = pos(B[l + 'HandThumb2']).sub(pos(B[l + 'HandThumb1']));
  const signo = Math.sign(new THREE.Vector3().crossVectors(dir, v).dot(palma)) || 1;
  /* con barra: se busca el pulgar más cerrado alrededor de la barra que no la atraviese (se mide con la malla) */
  if (barra) {
    const pul = [1, 2, 3].map(k => l + 'HandThumb' + k), t1 = B[l + 'HandThumb1'], q1 = t1.quaternion.clone();
    let mejor = null, mh = -Infinity;
    const poner = f => {
      t1.quaternion.copy(q1); for (const k of [2, 3]) B[l + 'HandThumb' + k].quaternion.copy(REPOSO_LOCAL[l + 'HandThumb' + k]); t1.updateMatrixWorld(true);
      ponerMundo(t1, q.setFromAxisAngle(dir, signo * PULGAR.gira * ang * f).multiply(t1.getWorldQuaternion(new THREE.Quaternion())));
      for (const k of [2, 3]) {
        const b = B[l + 'HandThumb' + k], d = pos(B[l + 'HandThumb' + (k + 1)] || b).sub(pos(b)).normalize();
        cerrarHastaTocar(b, B[l + 'HandThumb' + (k + 1)], new THREE.Vector3().crossVectors(d, palma).normalize(), PULGAR.cierra * 2 * ang, barra, ponerMundo);
      }
      return hundido(pul, barra, 1, 0);   /* corta apenas encuentra un vértice adentro */
    };
    /* la búsqueda se hace una vez por ejercicio, mano y momento del recorrido (cada 1/50); después se reusa lo elegido */
    const clave = idPose + l + Math.round(uPose * 50), ya = PULGAR_ELEGIDO.get(clave);
    if (ya !== undefined && poner(ya) >= 0) return;   /* lo elegido sirve también acá: listo (si no, se vuelve a buscar) */
    for (const f of [1, .9, .8, .7, .6, .5, .4, .3, .2, .1, 0, -.15, -.3, -.5, -.7, -.9, -1.1, -1.3, -1.5, -1.8, -2.1]) { const h = poner(f); if (h >= 0) { PULGAR_ELEGIDO.set(clave, f); return; } if (h > mh) { mh = h; mejor = f; } }
    poner(mejor); PULGAR_ELEGIDO.set(clave, mejor);   /* si ninguna sale limpia, la que menos se mete */
    return;
  }
  q.setFromAxisAngle(dir, signo * PULGAR.gira * ang);
  ponerMundo(B[l + 'HandThumb1'], q.multiply(B[l + 'HandThumb1'].getWorldQuaternion(new THREE.Quaternion())));
  for (const k of [2, 3]) {
    const b = B[l + 'HandThumb' + k], d = pos(B[l + 'HandThumb' + (k + 1)] || b).sub(pos(b)).normalize();
    const e2 = new THREE.Vector3().crossVectors(d, palma).normalize();
    q.setFromAxisAngle(e2, PULGAR.cierra * ang);
    ponerMundo(b, q.multiply(b.getWorldQuaternion(new THREE.Quaternion())));
  }
}
const GIRO_ANTEBRAZO = .8;
const PULGAR_ELEGIDO = new Map();
const PULGAR = { gira: .7, cierra: .35 };
/* frontal, buscado con las reglas (tools/reglas.js): la barra sobre los deltoides, los dedos debajo (k = 7,5 cm de la muñeca),
   la muñeca doblada ~90° hacia atrás (el máximo real) y los codos lo más altos que deja eso (~45° bajo la horizontal en el maniquí) */
const RACK = { fwd: .115, up: .11, ancho: .05, k: .075, mf: 0, mu: 0, du: .3, pd: 0, pl: .5 };   /* codos altos: el brazo queda a ~25° de la horizontal */
function ponerMundo(b, qMundo) {
  b.parent.getWorldQuaternion(tq2); b.quaternion.copy(tq2.invert().multiply(qMundo)); b.updateMatrixWorld(true);
}

/* ---------- cámara ---------- */
/* No vuelve sola. «Recentrar» vuelve a la vista del ejercicio. Los gestos, más abajo. */
let actual = 'squat', t = 0, play = true, centro = new THREE.Vector3(), radio = 1;
const vista = { yaw: 0, pitch: .3, zoom: 1 }, PITCH_MIN = RAD(-8), PITCH_MAX = RAD(82), ZOOM_MIN = .35, ZOOM_MAX = 2.2;
function vistaInicial() { const c = EJ[actual].cam || POSES[actual].cam; return { yaw: RAD(c.yaw), pitch: RAD(Math.max(10, c.pitch)), zoom: 1 }; }
function encuadrar(id) {
  const cuerpo = new THREE.Box3(), caja3 = new THREE.Box3();
  eqLift = 0; bajoMin = Infinity;
  for (let x = 0; x < 1; x += .05) {
    aplicarPose(poseEn(id, facil(animU(x)), x), id);
    for (const k in B) cuerpo.expandByPoint(pos(B[k]));
  }
  /* colgado: si en algún momento los pies bajan del piso, se sube todo (barra incluida) */
  if (EJ[id].colgado && bajoMin < .02 * H) { eqLift = .02 * H - bajoMin; cuerpo.translate(new THREE.Vector3(0, eqLift, 0)); }
  cuerpo.expandByScalar(.07 * H); caja3.copy(cuerpo);
  const c = cuerpo.getCenter(new THREE.Vector3());
  /* la barra y los aparatos entran, pero sin agrandar de más el encuadre del cuerpo */
  if (EJ[id].barra) caja3.expandByPoint(c.clone().setX(c.x - .75)).expandByPoint(c.clone().setX(c.x + .75));
  aplicarPose(poseEn(id, 0), id); equipo.updateMatrixWorld(true);
  for (const p of piezas) { const bb = new THREE.Box3().setFromObject(p.mesh); bb.min.x = Math.max(bb.min.x, c.x - .75); bb.max.x = Math.min(bb.max.x, c.x + .75); bb.min.y = Math.max(bb.min.y, cuerpo.min.y - .1); caja3.union(bb); }
  caja3.getCenter(centro); radio = caja3.getSize(new THREE.Vector3()).length() / 2;
  const tam = Math.max(cuerpo.max.x - cuerpo.min.x, cuerpo.max.z - cuerpo.min.z) * 1.25;
  sombra.scale.set(tam, tam * .8, 1); sombra.position.set(c.x, .003, c.z);
  aro.scale.setScalar(tam * .5); aro.position.set(c.x, .002, c.z);
}
function ponerCamara() {
  const d = radio / Math.sin(RAD(camara.fov / 2)) * (camara.aspect < 1 ? .97 / Math.min(1, camara.aspect * 1.2) : .82) * vista.zoom;
  camara.position.set(centro.x + Math.sin(vista.yaw) * Math.cos(vista.pitch) * d, centro.y + Math.sin(vista.pitch) * d, centro.z + Math.cos(vista.yaw) * Math.cos(vista.pitch) * d);
  camara.lookAt(centro);
}
/* el mismo recorrido que la ficha de la app: 2,8 s, ida hasta 0,45, pausa arriba, vuelta desde 0,55 */
const animU = x => x < .45 ? x / .45 : x < .55 ? 1 : 1 - (x - .55) / .45;
const facil = u => u * u * (3 - 2 * u);

function tam() {
  const r = caja.getBoundingClientRect(); render.setSize(r.width, r.height, false);
  camara.aspect = r.width / r.height; camara.updateProjectionMatrix(); pedir();
}
new ResizeObserver(tam).observe(caja);

let ultimo = 0, raf = 0;
function cuadro(now) {
  raf = 0; if (window.__quieto) return; const dt = ultimo ? Math.min(.05, (now - ultimo) / 1000) : 0; ultimo = now;
  if (play) t = (t + dt) % PERIODO;
  const u = facil(animU(t / PERIODO));
  aplicarPose(poseEn(actual, u, t / PERIODO), actual);
  uni.uE.value = .12 + .22 * u;
  ponerCamara(); render.render(escena, camara);
  if (play) pedir();
}
function pedir() { if (!raf && !document.hidden) raf = requestAnimationFrame(cuadro); }
document.addEventListener('visibilitychange', () => { ultimo = 0; pedir(); });

/* Gestos. En la página: deslizar de costado gira el muñeco; arriba y abajo mueve la página (el navegador se queda con ese gesto);
   un toque abre la vista 360°. En la vista 360° (pantalla completa): un dedo gira para cualquier lado, dos dedos acercan; no vuelve sola. */
const dedosEnPantalla = new Map(); let gesto = null, toque = null;
const pleno = () => caja.classList.contains('pleno');
const movida = () => caja.classList.toggle('movida', Math.abs(vista.yaw - vistaInicial().yaw) > .02 || Math.abs(vista.pitch - vistaInicial().pitch) > .02 || Math.abs(vista.zoom - 1) > .02);
function empezarGesto() {
  const p = [...dedosEnPantalla.values()];
  gesto = p.length >= 2 ? (pleno() ? { dos: true, dist: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1, zoom: vista.zoom } : null)
    : p.length === 1 ? { dos: false, x: p[0].x, y: p[0].y, yaw: vista.yaw, pitch: vista.pitch } : null;
}
lienzo.addEventListener('pointerdown', e => {
  dedosEnPantalla.set(e.pointerId, { x: e.clientX, y: e.clientY });
  toque = dedosEnPantalla.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null;
  caja.classList.add('girando'); empezarGesto();
  /* en la página no se captura el dedo: si sube o baja, la página tiene que poder moverse */
  if (pleno() || e.pointerType === 'mouse') try { lienzo.setPointerCapture(e.pointerId); } catch (_) { /* sin captura igual anda */ }
});
lienzo.addEventListener('pointermove', e => {
  if (!dedosEnPantalla.has(e.pointerId)) return;
  dedosEnPantalla.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (toque && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) > 10) toque = null;
  if (!gesto) return;
  const w = caja.clientWidth || 300, h = caja.clientHeight || 400;
  if (gesto.dos) {
    const p = [...dedosEnPantalla.values()], dist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
    vista.zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, gesto.zoom * gesto.dist / dist));
  } else {
    vista.yaw = gesto.yaw - (e.clientX - gesto.x) / w * Math.PI * 1.3;
    if (pleno()) vista.pitch = Math.min(PITCH_MAX, Math.max(PITCH_MIN, gesto.pitch + (e.clientY - gesto.y) / h * Math.PI * .9));
  }
  movida(); pedir();
});
const soltar = e => {
  if (!dedosEnPantalla.has(e.pointerId)) return;
  dedosEnPantalla.delete(e.pointerId);
  /* un toque corto, sin moverse, en la página: abre la vista 360° */
  if (e.type === 'pointerup' && toque && !pleno() && performance.now() - toque.t < 500) abrir360();
  if (e.type !== 'pointerup') toque = null;
  empezarGesto();
  if (!dedosEnPantalla.size) caja.classList.remove('girando');
};
lienzo.addEventListener('pointerup', soltar); lienzo.addEventListener('pointercancel', soltar); lienzo.addEventListener('lostpointercapture', soltar);
lienzo.addEventListener('wheel', e => { if (!pleno()) return; e.preventDefault(); vista.zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, vista.zoom * Math.exp(e.deltaY * .0015))); movida(); pedir(); }, { passive: false });
/* Safari: en la vista 360° el pellizco del sistema (gesturestart) no tiene que achicar la página */
for (const ev of ['gesturestart', 'gesturechange']) lienzo.addEventListener(ev, e => { if (pleno()) e.preventDefault(); });
lienzo.addEventListener('keydown', e => {
  const k = e.key; let ok = true;
  if (k === 'ArrowLeft') vista.yaw += .3; else if (k === 'ArrowRight') vista.yaw -= .3;
  else if (k === 'Enter' || k === ' ') { if (!pleno()) abrir360(); }
  else if (!pleno()) ok = false;
  else if (k === 'ArrowUp') vista.pitch = Math.min(PITCH_MAX, vista.pitch + .2); else if (k === 'ArrowDown') vista.pitch = Math.max(PITCH_MIN, vista.pitch - .2);
  else if (k === '+' || k === '=') vista.zoom = Math.max(ZOOM_MIN, vista.zoom / 1.15); else if (k === '-') vista.zoom = Math.min(ZOOM_MAX, vista.zoom * 1.15);
  else if (k === '0' || k === 'Home') Object.assign(vista, vistaInicial()); else ok = false;
  if (ok) { e.preventDefault(); movida(); pedir(); }
});
$('#recentrar').addEventListener('click', () => { Object.assign(vista, vistaInicial()); movida(); pedir(); });

/* la vista 360°: el mismo visor a pantalla completa. Se cierra con «Cerrar», con Escape o con el gesto de volver del iPhone */
function abrir360() {
  if (pleno()) return;
  caja.classList.add('pleno'); document.documentElement.classList.add('bloqueado');
  lienzo.setAttribute('aria-roledescription', 'vista 360°'); $('#abrir360').hidden = true; $('#cerrar360').hidden = false;
  if (history.pushState) history.pushState({ v360: 1 }, '');
  $('#cerrar360').focus({ preventScroll: true }); tam();
}
function cerrar360(desdeHistorial) {
  if (!pleno()) return;
  caja.classList.remove('pleno'); document.documentElement.classList.remove('bloqueado');
  $('#abrir360').hidden = false; $('#cerrar360').hidden = true;
  /* en la página se gira solo de costado: vuelve la altura y la distancia del ejercicio */
  const v = vistaInicial(); vista.pitch = v.pitch; vista.zoom = 1; movida();
  if (!desdeHistorial && history.state && history.state.v360) history.back();
  tam(); lienzo.focus({ preventScroll: true });
}
$('#abrir360').addEventListener('click', abrir360);
$('#cerrar360').addEventListener('click', () => cerrar360(false));
addEventListener('popstate', () => cerrar360(true));
addEventListener('keydown', e => { if (e.key === 'Escape') cerrar360(false); });

/* ---------- interfaz ---------- */
const FUENTES_DE = { sentadilla: [0, 1], banca: [2, 3], dominadas: [4] };
const grupoDe = id => GRUPOS.find(g => g.vars.includes(id));
const lista = ks => ks.map(k => MUSCULOS[k]).join(', ');
function elegir(id) {
  actual = id; t = 0;
  const e = EJ[id], g = grupoDe(id);
  if(!g){armarEquipo(id);pintar(id);encuadrar(id);Object.assign(vista,vistaInicial());return;}
  document.querySelectorAll('[data-grupo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.grupo === g.id ? 'true' : 'false'));
  const vars = $('#variantes'); vars.textContent = '';
  for (const v of g.vars) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = EJ[v].corto; b.dataset.ej = v;
    b.setAttribute('aria-pressed', v === id ? 'true' : 'false'); b.addEventListener('click', () => { if (v !== actual) elegir(v); });
    vars.append(b);
  }
  $('#titulo').textContent = e.n;
  $('#prin').textContent = lista(e.m.p); $('#secu').textContent = lista(e.m.s); $('#esta').textContent = lista(e.m.e);
  const tec = $('#tecnica'); tec.textContent = '';
  for (const [k, v] of e.tec) { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; tec.append(dt, dd); }
  $('#porque').textContent = e.por;
  const f = $('#fuentes'); f.textContent = '';
  for (const i of FUENTES_DE[g.id]) { const li = document.createElement('li'), a = document.createElement('a'); a.href = FUENTES[i][1]; a.textContent = FUENTES[i][0]; a.target = '_blank'; a.rel = 'noopener'; li.append(a); f.append(li); }
  lienzo.setAttribute('aria-label', e.n + ' en 3D. Trabajan sobre todo ' + lista(e.m.p) + '; también ayudan ' + lista(e.m.s) + '; estabilizan ' + lista(e.m.e) + '.');
  armarEquipo(id); pintar(id); encuadrar(id);
  Object.assign(vista, vistaInicial()); movida();
  if (history.replaceState) history.replaceState(null, '', '?ej=' + id + (location.search.includes('dbg') ? '&dbg' : ''));
  ultimo = 0; pedir();
}
document.querySelectorAll('[data-grupo]').forEach(b => b.addEventListener('click', () => { const g = GRUPOS.find(x => x.id === b.dataset.grupo); if (!g.vars.includes(actual)) elegir(g.vars[0]); }));
const bPlay = $('#play');
bPlay.addEventListener('click', () => {
  play = !play; bPlay.setAttribute('aria-label', play ? 'Pausa' : 'Reproducir'); bPlay.dataset.on = play ? '1' : '0'; ultimo = 0; pedir();
});

const t0 = performance.now();
cargarModelo().then(() => {
  const pedido = new URLSearchParams(location.search).get('ej');
  tam(); elegir(EJ[pedido] ? pedido : 'squat');
  caja.classList.add('listo');
  window.__listo = Math.round(performance.now() - t0);
}).catch(err => { console.error(err); $('#estado').textContent = 'No se pudo cargar el muñeco. Recargá la página.'; caja.classList.add('error'); });

/* ---------- solo para revisar (con ?dbg) ---------- */
if (new URLSearchParams(location.search).has('dbg')) window.__dbg = {
  /* primer plano de un hueso (o del centro) en un momento y ángulo dados */
  foto(id, u, hueso, yaw, pitch, dist, fase) {   /* fase (opcional) = momento del ciclo entero; entonces u sale de ahí */
    window.__quieto = true; play = false; if (actual !== id) elegir(id);
    aplicarPose(fase == null ? poseEn(id, u) : poseEn(id, facil(animU(fase)), fase), id);
    const c = hueso ? pos(B[hueso]) : centro.clone(), y = RAD(yaw), p = RAD(pitch);
    camara.position.set(c.x + Math.sin(y) * Math.cos(p) * dist, c.y + Math.sin(p) * dist, c.z + Math.cos(y) * Math.cos(p) * dist);
    camara.lookAt(c); render.render(escena, camara);
  },
  /* pinta un solo músculo (o vuelve al ejercicio con null) */
  zona(k) { pintar(actual, k || undefined); },
  /* la pose de fábrica, para revisar las zonas */
  reposo(yaw = 0, pitch = 0, dist = 3.2) {
    window.__quieto = true; rig.position.set(0, 0, 0); barra.visible = false; equipo.visible = false;
    for (const k in B) B[k].quaternion.copy(REPOSO_LOCAL[k]);
    rig.updateMatrixWorld(true);
    const c = new THREE.Vector3(0, H * .5, 0), y = RAD(yaw), p = RAD(pitch);
    camara.position.set(c.x + Math.sin(y) * Math.cos(p) * dist, c.y + Math.sin(p) * dist, c.z + Math.cos(y) * Math.cos(p) * dist);
    camara.lookAt(c); render.render(escena, camara);
  },
  /* la mano izquierda: hacia dónde van los dedos y la palma, y dónde está respecto de la barra */
  mano(id, u) {
    aplicarPose(poseEn(id, u), id); const r = v => v.toArray().map(x => +x.toFixed(2));
    const M = pos(B.LeftHand), dedosV = pos(B.LeftHandMiddle1).sub(M).normalize();
    const palmaV = new THREE.Vector3(0, -1, 0).applyQuaternion(B.LeftHand.getWorldQuaternion(new THREE.Quaternion()).multiply(REPOSO.LeftHand.clone().invert()));
    return { dedos: r(dedosV), palma: r(palmaV), muneca: r(M), barra: barra.visible ? r(barra.position) : null, codo: r(pos(B.LeftForeArm)), hombro: r(pos(B.LeftArm)) };
  },
  /* cuánto le falta a la barra para tocar el cuerpo (negativo = lo atraviesa), cuadro por cuadro, y con qué hueso */
  choque(id, paso = .05) {
    window.__quieto = true; if (actual !== id) elegir(id);
    const out = [], v = new THREE.Vector3(), a = new THREE.Vector3(), d = new THREE.Vector3();
    for (let u = 0; u < 1; u += paso) {   /* u = momento del ciclo entero */
      aplicarPose(poseEn(id, facil(animU(u)), u), id); rig.updateMatrixWorld(true); equipo.updateMatrixWorld(true);
      let A, Bp, r;
      if (barra.visible) { const ax = new THREE.Vector3(1, 0, 0).applyQuaternion(barra.quaternion); A = barra.position.clone().addScaledVector(ax, -.78); Bp = barra.position.clone().addScaledVector(ax, .78); r = .014; }
      else { const p = piezas.find(q => q.t === 'linea' && Math.abs(q.a[1] - q.b[1]) < 1e-6); if (!p) return 'sin barra'; A = V(p.a).multiplyScalar(escala).add(eqOff); Bp = V(p.b).multiplyScalar(escala).add(eqOff); r = p.r * escala; }
      d.subVectors(Bp, A); const L2 = d.lengthSq();
      let min = Infinity, hueso = '';
      for (const m of piel) {
        const P = m.geometry.attributes.position, SI = m.geometry.attributes.skinIndex, SW = m.geometry.attributes.skinWeight;
        for (let i = 0; i < P.count; i++) {
          let mx = 0, hb = 0; for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (w > mx) { mx = w; hb = SI.getComponent(i, j); } }
          const nb = m.skeleton.bones[hb].name.replace(/^mixamorig:?/, '');
          if (/Hand|ForeArm/.test(nb)) continue;   /* las manos y antebrazos sí tocan la barra */
          v.fromBufferAttribute(P, i); m.applyBoneTransform(i, v); v.applyMatrix4(m.matrixWorld);
          const t = Math.max(0, Math.min(1, a.subVectors(v, A).dot(d) / L2)), dist = v.distanceTo(A.clone().addScaledVector(d, t)) - r;
          if (dist < min) { min = dist; hueso = nb; }
        }
      }
      out.push([+u.toFixed(2), +(min * 100).toFixed(1), hueso]);
    }
    return out;
  },
  huesos(id, u, ks) { aplicarPose(poseEn(id, u), id); const r = {}; for (const k of ks) r[k] = pos(B[k]).toArray().map(x => +x.toFixed(3)); r.eqOff = eqOff.toArray().map(x => +x.toFixed(3)); return r; },
  /* cuánto se separa cada muñeca de donde tiene que estar (cm), cuadro por cuadro */
  agarre(id, paso = .05) {
    window.__quieto = true; if (actual !== id) elegir(id); const out = [];
    for (let u = 0; u <= 1.0001; u += paso) {
      aplicarPose(poseEn(id, u), id);
      out.push([+u.toFixed(2), ...['Left', 'Right'].map((l, i) => ultMuneca[i ? 'R' : 'L'] ? +(pos(B[l + 'Hand']).distanceTo(ultMuneca[i ? 'R' : 'L']) * 100).toFixed(1) : null)]);
    }
    return out;
  },
  /* la barra contra las manos: lo mínimo (cm, negativo = adentro de la barra) de la palma, los dedos y la muñeca/antebrazo */
  manos(id, paso = .05) {
    window.__quieto = true; if (actual !== id) elegir(id);
    const out = [], v = new THREE.Vector3(), a = new THREE.Vector3(), d = new THREE.Vector3();
    for (let u = 0; u <= 1.0001; u += paso) {
      aplicarPose(poseEn(id, u), id); rig.updateMatrixWorld(true); equipo.updateMatrixWorld(true);
      let A, Bp, r;
      if (barra.visible) { const ax = new THREE.Vector3(1, 0, 0).applyQuaternion(barra.quaternion); A = barra.position.clone().addScaledVector(ax, -.78); Bp = barra.position.clone().addScaledVector(ax, .78); r = .014; }
      else { const p = piezas.find(q => q.t === 'linea' && Math.abs(q.a[1] - q.b[1]) < 1e-6); A = V(p.a).multiplyScalar(escala).add(eqOff); Bp = V(p.b).multiplyScalar(escala).add(eqOff); r = p.r * escala; }
      d.subVectors(Bp, A); const L2 = d.lengthSq(); const m = { palma: Infinity, dedos: Infinity, muneca: Infinity }, peor = {};
      for (const ms of piel) {
        const P = ms.geometry.attributes.position, SI = ms.geometry.attributes.skinIndex, SW = ms.geometry.attributes.skinWeight;
        for (let i = 0; i < P.count; i++) {
          let mx = 0, hb = 0; for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (w > mx) { mx = w; hb = SI.getComponent(i, j); } }
          const nb = ms.skeleton.bones[hb].name.replace(/^mixamorig:?/, '').replace(/^(Left|Right)/, '');
          const g = /Hand(Index|Middle|Ring|Pinky|Thumb)/.test(nb) ? 'dedos' : nb === 'Hand' ? 'palma' : nb === 'ForeArm' ? 'muneca' : null;
          if (!g) continue;
          v.fromBufferAttribute(P, i); ms.applyBoneTransform(i, v); v.applyMatrix4(ms.matrixWorld);
          const t = Math.max(0, Math.min(1, a.subVectors(v, A).dot(d) / L2)), dist = v.distanceTo(A.clone().addScaledVector(d, t)) - r;
          if (dist < m[g]) { m[g] = dist; peor[g] = nb; }
        }
      }
      out.push([+u.toFixed(2), ...['palma', 'dedos', 'muneca'].map(k => +(m[k] * 100).toFixed(1)), peor.dedos]);
    }
    return out;
  },
  /* las reglas del cuerpo, cuadro por cuadro: lo que se pasa y, por regla, el mínimo y el máximo */
  reglas(id, paso = .05) {
    window.__quieto = true; if (actual !== id) elegir(id);
    const malos = [], rango = {};
    /* el ciclo entero (subida, pausa y bajada): con el balanceo la bajada no es la subida al revés. u = momento del ciclo */
    for (let u = 0; u < 1; u += paso / 2) {
      aplicarPose(poseEn(id, facil(animU(u)), u), id); rig.updateMatrixWorld(true); equipo.updateMatrixWorld(true);
      let br = null;
      if (barra.visible) br = { P: barra.position.clone(), ax: new THREE.Vector3(1, 0, 0).applyQuaternion(barra.quaternion), r: .014 };
      else { const p = piezas.find(q => q.t === 'linea' && Math.abs(q.a[1] - q.b[1]) < 1e-6); if (p) br = { P: V(p.a).multiplyScalar(escala).add(eqOff), ax: V(p.b).sub(V(p.a)).normalize(), r: p.r * escala }; }
      const { med, malo } = revisarCuadro(B, REPOSO, EJ[id], br, piel);
      for (const [k, v] of med) { const r = rango[k.replace(/^(Left|Right) /, '')] ||= [Infinity, -Infinity]; r[0] = Math.min(r[0], v); r[1] = Math.max(r[1], v); }
      for (const m of malo) malos.push([+u.toFixed(2), ...m]);
    }
    return { malos, rango };
  },
  /* el balanceo de un ejercicio colgado: por momento del ciclo, inclinación del torso, piernas (grados) y giro del péndulo (grados) */
  balance(id, n = 28) { if (actual !== id) elegir(id); const b = balanceDe(id), o = []; for (let k = 0; k < n; k++) { const i = Math.round(k * BAL_N / n); o.push([+(i / BAL_N).toFixed(3), +b.f[i].toFixed(3), +b.a[i].toFixed(1), +b.aObj[i].toFixed(1), +THREE.MathUtils.radToDeg(b.r[i]).toFixed(2), +THREE.MathUtils.radToDeg(b.rObj[i]).toFixed(2)]); } return o; },
  /* posiciones de la app (cabeza, centro de masa…) en un momento del ciclo */
  poseF(id, x) { if (actual !== id) elegir(id); const J = poseEn(id, facil(animU(x)), x), r = {}; for (const k in J) r[k] = J[k].toArray().map(v => +v.toFixed(2)); r.COM = centroMasa(J).toArray().map(v => +v.toFixed(2)); return r; },
  /* el centro de masa adelante/atrás (cm): según las articulaciones de la app y según los huesos del muñeco */
  com(id, x) {
    if (actual !== id) elegir(id); aplicarPose(poseEn(id, facil(animU(x)), x), id);
    const br = barraFija(), d = comHuesos().sub(br.P); d.addScaledVector(br.ax, -d.dot(br.ax)); return +(d.z * 100).toFixed(1);
  },
  /* brazos (cm, mundo) en un momento del ciclo: hombro, codo, muñeca y el pecho */
  brazos(id, x) { if (actual !== id) elegir(id); aplicarPose(poseEn(id, facil(animU(x)), x), id); const r = v => v.toArray().map(q => +(q * 100).toFixed(1)); const o = {}; for (const k of ['LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand', 'Spine2', 'Neck', 'Head', 'Hips']) o[k] = r(pos(B[k])); return o; },
  pose(id, u) { const J = poseEn(id, u), r = {}; for (const k in J) r[k] = J[k].toArray().map(x => +x.toFixed(2)); return r; },
  RACK, COLG, EJ, vista, eqLift: () => eqLift, escala: () => escala,
};

window.__masBajo=(sin)=>{let y=Infinity,q='';const v=new THREE.Vector3();for(const s of piel){const P=s.geometry.attributes.position,SI=s.geometry.attributes.skinIndex;for(let i=0;i<P.count;i+=3){if(sin&&/Leg|Foot|Toe/.test(s.skeleton.bones[SI.getX(i)].name))continue;v.fromBufferAttribute(P,i);s.applyBoneTransform(i,v);v.applyMatrix4(s.matrixWorld);if(v.y<y){y=v.y;q=s.skeleton.bones[SI.getX(i)].name;}}}return [+(y*100).toFixed(1),q.replace('mixamorig','')];};
window.__huesos=()=>Object.fromEntries(['LeftHand','LeftFoot','LeftToeBase','Hips','LeftArm'].map(k=>[k,pos(B[k]).toArray().map(x=>+x.toFixed(3))]));