/* El motor del muñeco 3D dentro de la app. No calcula poses: muestra las que ya vienen hechas en m3d/<ejercicio>.bin (las arma hornear.js).
   Se arma en m3d/motor.js y lo carga js/m3d.js recién cuando se abre un ejercicio con muñeco. Un solo lienzo para toda la app. */
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const RAD = Math.PI / 180;
async function abrir(buf) {
  const b = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(b).getUint32(0, true), c = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
  c.de = k => new Uint8Array(b, 4 + n + c.b[k][0], c.b[k][1]); return c;
}

/* deja respirar a la pantalla entre un paso pesado y el siguiente: mientras se prepara, la app sigue respondiendo */
const respiro = () => new Promise(r => setTimeout(r, 0));

export async function crear(lienzo, bufCuerpo) {
  const [C] = await Promise.all([abrir(bufCuerpo), MeshoptDecoder.ready]);
  const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'default' });
  render.toneMapping = THREE.NeutralToneMapping; render.toneMappingExposure = 1.05;
  const escena = new THREE.Scene();
  /* el reflejo del cuarto se prepara en el teléfono, una vez por visita (hecho de antes pesaría más que todo el muñeco) */
  { const g = new THREE.PMREMGenerator(render); await respiro(); escena.environment = g.fromScene(new RoomEnvironment(), .04).texture; escena.environmentIntensity = 0.55; g.dispose(); }
  await respiro();
  const camara = new THREE.PerspectiveCamera(28, 1, 0.05, 100);
  render.shadowMap.enabled = true; render.shadowMap.type = THREE.PCFSoftShadowMap;
  const luz = new THREE.DirectionalLight(0xffffff, 2.2); luz.position.set(2, 4, 3); escena.add(luz); escena.add(luz.target);
  luz.castShadow = true; luz.shadow.mapSize.set(2048, 2048); luz.shadow.radius = 7; luz.shadow.bias = -.0004; luz.shadow.normalBias = .02; Object.assign(luz.shadow.camera, { left: -2.2, right: 2.2, top: 2.8, bottom: -2.2, near: .5, far: 12 });
  const sueloM = new THREE.ShadowMaterial({ color: 0x05020f, opacity: .42 }), suelo = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), sueloM); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; escena.add(suelo);
  const contra = new THREE.DirectionalLight(0x9d8cff, 1.6); contra.position.set(-3, 2.5, -3); escena.add(contra);
  escena.add(new THREE.HemisphereLight(0xdfe3ff, 0x1a1d33, 0.5));
  const rig = new THREE.Group(); escena.add(rig);
  const cs = document.createElement('canvas'); cs.width = cs.height = 128; const g2 = cs.getContext('2d'), gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.55, 'rgba(0,0,0,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cs), transparent: true, depthWrite: false })); sombra.rotation.x = -Math.PI / 2; sombra.renderOrder = -1; escena.add(sombra);
  const aro = new THREE.Mesh(new THREE.RingGeometry(0.985, 1, 96), new THREE.MeshBasicMaterial({ color: 0x7A66FF, transparent: true, opacity: .22, depthWrite: false })); aro.rotation.x = -Math.PI / 2; escena.add(aro);

  /* ---------- el cuerpo ---------- */
  const huesos = C.nodos.map(v => { const b = new THREE.Bone(); b.position.fromArray(v, 1); b.quaternion.fromArray(v, 4); b.scale.fromArray(v, 8); return b; });
  C.nodos.forEach((v, i) => (v[0] < 0 ? rig : huesos[v[0]]).add(huesos[i]));
  const uni = { cP: { value: new THREE.Color('#FF4F76') }, cS: { value: new THREE.Color('#F49AE0') }, uE: { value: .15 }, cR: { value: new THREE.Color('#7A4DFF') }, cH: { value: new THREE.Color('#29166F') }, uR: { value: 0 }, uM: { value: 1 }, uG: { value: 0 } }, piel = [];
  const material = o => { const m = new THREE.MeshStandardMaterial(o); m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = 'attribute vec2 mus;\nattribute vec2 rop;\nvarying vec2 vMus;\nvarying vec2 vRop;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMus = mus; vRop = rop;');
    sh.fragmentShader = 'uniform vec3 cP;\nuniform vec3 cS;\nuniform float uE;\nuniform vec3 cR;\nuniform vec3 cH;\nuniform float uR;\nuniform float uM;\nuniform float uG;\nvarying vec2 vMus;\nvarying vec2 vRop;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat rA = smoothstep(.42,.58,vRop.x)*uR; float rB = smoothstep(.42,.58,vRop.y)*uR; diffuseColor.rgb = mix(diffuseColor.rgb, cS, vMus.y * .72 * uM);\ndiffuseColor.rgb = mix(diffuseColor.rgb, cP, vMus.x * .95 * uM);\ndiffuseColor.rgb = mix(diffuseColor.rgb, cR, rA);\ndiffuseColor.rgb = mix(diffuseColor.rgb, cH, rB);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.33))) * vec3(.62,.60,.66), uG);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += (cP * vMus.x * uE + cS * vMus.y * uE * .35) * uM * (1. - uG);');
  }; return m; };
  const matPiel = material({ color: 0xc9ccd8, roughness: .5, metalness: .05, side: THREE.DoubleSide }), matJunta = material({ color: 0x2b2f42, roughness: .45, metalness: .3, side: THREE.DoubleSide });
  for (const [k, M] of C.mallas.entries()) {
    const lee = (n, cant, paso, modo) => { const o = new Uint8Array(cant * paso); MeshoptDecoder.decodeGltfBuffer(o, cant, paso, C.de(n + k), modo); return o; };
    const P16 = new Uint16Array(lee('p', M.nv, 8, 'ATTRIBUTES').buffer), P = new Float32Array(M.nv * 3); for (let i = 0; i < M.nv; i++) for (let c = 0; c < 3; c++) P[i * 3 + c] = P16[i * 4 + c] * M.esc + M.min[c];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(lee('n', M.nv, 4, 'ATTRIBUTES').buffer), 4, true));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(lee('j', M.nv, 4, 'ATTRIBUTES'), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(lee('w', M.nv, 4, 'ATTRIBUTES'), 4, true));
    g.setAttribute('mus', new THREE.BufferAttribute(new Uint8Array(M.nv * 4), 4, true)); { let y0 = Infinity, y1 = -Infinity; if (!C.caja) { for (let q = 0; q < C.mallas.length; q++) { const Q = C.mallas[q]; y0 = Math.min(y0, Q.min[1]); y1 = Math.max(y1, Q.min[1] + 65535 * Q.esc); } C.caja = [y0, P]; } const r = new Uint8Array(M.nv * 4); C.pts = C.pts || []; C.pts.push([P, r, M.nv]); g.setAttribute('rop', new THREE.BufferAttribute(r, 4, true)); } g.setIndex(new THREE.BufferAttribute(new Uint16Array(lee('i', M.ni, 2, 'TRIANGLES').buffer), 1));
    const inv = new Float32Array(C.de('v' + k).slice().buffer), m = new THREE.SkinnedMesh(g, M.junta ? matJunta : matPiel); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; rig.add(m);
    m.bind(new THREE.Skeleton(M.huesos.map(h => huesos[h]), M.huesos.map((_, i) => new THREE.Matrix4().fromArray(inv, i * 16))), new THREE.Matrix4());
    piel.push([m, C.de('z' + k), M.nv]); await respiro();
  }

  { let a = Infinity, b = -Infinity; for (const [P, , n] of C.pts) for (let i = 0; i < n; i++) { a = Math.min(a, P[i * 3 + 1]); b = Math.max(b, P[i * 3 + 1]); } const alto = b - a, S = (p, q, x) => { const t = Math.min(1, Math.max(0, (x - p) / (q - p))); return t * t * (3 - 2 * t); };
    for (const [P, r, n] of C.pts) for (let i = 0; i < n; i++) { const y = (P[i * 3 + 1] - a) / alto, x = Math.abs(P[i * 3]) / alto; r[i * 4] = 255 * S(.555, .575, y) * (1 - S(.185, .2, x)) * (1 - S(.832 - .02 * S(.03, .07, x), .845, y)); r[i * 4 + 1] = 255 * S(.36, .375, y) * (1 - S(.555, .575, y)) * (1 - S(.13, .15, x)); } }
  /* ---------- barra y aparatos ---------- */
  const acero = new THREE.MeshStandardMaterial({ color: 0xd9dbe3, metalness: .9, roughness: .25 }), marco = new THREE.MeshStandardMaterial({ color: 0x2b2f42, roughness: .45, metalness: .5 }), tapizado = new THREE.MeshStandardMaterial({ color: 0x343a5c, roughness: .7, metalness: .05 });
  const MAT = { acero, marco, tapizado }, caja = new THREE.BoxGeometry(1, 1, 1), tubo = new THREE.CylinderGeometry(1, 1, 1, 24), equipo = new THREE.Group(); escena.add(equipo);
  const barra = (() => {
    const g = new THREE.Group(), disco = new THREE.MeshStandardMaterial({ color: 0x23263a, metalness: .2, roughness: .55 }), borde = new THREE.MeshStandardMaterial({ color: 0x7A66FF, metalness: .2, roughness: .4, emissive: 0x2a1f80, emissiveIntensity: .4 });
    const cil = (r, l, m, x) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 32), m); c.rotation.z = Math.PI / 2; c.position.x = x; g.add(c); };
    cil(.014, 2.2, acero, 0);
    for (const s of [-1, 1]) { cil(.225, .05, disco, s * .8); cil(.19, .035, disco, s * .85); cil(.03, .03, acero, s * .895); const b = new THREE.Mesh(new THREE.TorusGeometry(.225, .006, 8, 64), borde); b.rotation.y = Math.PI / 2; b.position.x = s * (.8 - .026); g.add(b); }
    g.traverse(o => { o.castShadow = true; }); g.visible = false; escena.add(g); return g;
  })();

  /* ---------- un ejercicio ---------- */
  const EJ = new Map(); let A = null, listo = false;
  async function sumar(id, buf, m) {
    const c = await abrir(buf), b = c.de('f'), n = b.length / 2, F = new Int16Array(n), nf = n / c.n;
    for (let f = 0, i = 0; f < nf; f++) for (let k = 0, a = 0; k < c.n; k++, i++) { const z = b[i] | b[n + i] << 8; a = (a + ((z >>> 1) ^ -(z & 1))) << 16 >> 16; F[i] = a; }
    EJ.set(id, { c, F, m });
    /* la primera vez, la placa de video prepara los materiales de fondo (no traba la pantalla) */
    if (!listo) { elegir(id); barra.visible = true; await render.compileAsync(escena, camara).catch(() => {}); barra.visible = !!c.barra; listo = true; }
  }
  const zona = (Z, nv, mu, i) => { const q = mu * nv + i; return (Z[q >> 1] >> (q & 1 ? 4 : 0) & 15) / 15; };
  function elegir(id) {
    const e = EJ.get(id); if (!e) return false; if (A === e) return true; A = e; const c = e.c, ix = l => l.map(k => C.musculos.indexOf(k)).filter(k => k >= 0), p = ix(e.m.p), s = ix(e.m.s), q = ix(e.m.e);
    for (const [m, Z, nv] of piel) { const at = m.geometry.attributes.mus; for (let i = 0; i < nv; i++) { let a = 0, b = 0; for (const k of p) a = Math.max(a, zona(Z, nv, k, i)); for (const k of s) b = Math.max(b, zona(Z, nv, k, i)); for (const k of q) b = Math.max(b, zona(Z, nv, k, i) * .5); at.array[i * 4] = a * 255; at.array[i * 4 + 1] = b * (1 - a) * 255; } at.needsUpdate = true; }
    for (const h in c.fijos) huesos[h].quaternion.fromArray(c.fijos[h]);
    equipo.clear(); for (const z of c.piezas) { const o = new THREE.Mesh(z[0] === 'caja' ? caja : tubo, MAT[z[1]]); o.position.fromArray(z, 2); o.quaternion.fromArray(z, 5); o.scale.fromArray(z, 9); o.castShadow = o.receiveShadow = true; equipo.add(o); }
    barra.visible = !!c.barra; const [, , t, sp] = c.marco; sombra.scale.set(t, t * .8, 1); sombra.position.fromArray(sp); aro.scale.setScalar(t * .5); aro.position.set(sp[0], .002, sp[2]); return true;
  }
  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
  function posar(x) {
    const { c, F } = A, n = c.n, y = (((x % 1) + 1) % 1) * n, i = Math.floor(y) % n, j = (i + 1) % n, t = y - Math.floor(y); let f = 0;
    const v = () => { const o = f++ * n; return F[o + i] + (F[o + j] - F[o + i]) * t; };
    /* cuatro pistas por giro: mezcla recta y enderezada (entre cuadros hay menos de un par de grados); en la unión el signo puede venir dado vuelta */
    const giro = q => { const o = f * n; f += 4; qa.set(F[o + i], F[o + n + i], F[o + 2 * n + i], F[o + 3 * n + i]); qb.set(F[o + j], F[o + n + j], F[o + 2 * n + j], F[o + 3 * n + j]); const s = qa.dot(qb) < 0 ? -t : t, r = 1 - t; q.set(qa.x * r + qb.x * s, qa.y * r + qb.y * s, qa.z * r + qb.z * s, qa.w * r + qb.w * s).normalize(); };
    for (const h of c.mueve) giro(huesos[h].quaternion);
    rig.position.set(v() / 1e4, v() / 1e4, v() / 1e4); huesos[c.cadera].position.set(v() * c.eh, v() * c.eh, v() * c.eh);
    if (c.barra) { barra.position.set(v() / 1e4, v() / 1e4, v() / 1e4); giro(barra.quaternion); }
  }
  const cen = new THREE.Vector3(), foto = () => ({ q: huesos.map(h => h.quaternion.clone()), r: rig.position.clone(), h: huesos.map(h => h.position.clone()) });
  sombra.visible = aro.visible = false;
  /* ps: [[ejercicio, momento, peso, giro, dx, dz], …] (se mezclan); cam: { yaw, pitch, fov, alto (metros que entran), c:[x,y,z] } */
  let UPV = '';
  function pintarV(ps, cam, est = {}) {
    let ac = null, pes = 0; ps = ps.filter(p => p[2] > 0); const mayor = ps.reduce((a, b) => b[2] > a[2] ? b : a);
    for (const p of ps) { elegir(p[0]); for (const h in A.c.fijos) huesos[h].quaternion.fromArray(A.c.fijos[h]); posar(p[1]); if (!C.enc) C.enc = huesos.map(h => h.position.clone());
      const f = foto(); pes += p[2]; const w = p[2] / pes; if (!ac) ac = f; else { ac.q.forEach((q, i) => q.slerp(f.q[i], w)); ac.r.lerp(f.r, w); ac.h.forEach((v, i) => v.lerp(f.h[i], w)); } }
    if (UPV !== mayor[0]) { UPV = mayor[0]; } elegir(mayor[0]); const eB = barra.position.clone(), eQ = barra.quaternion.clone(); posar(mayor[1]);
    huesos.forEach((h, i) => { h.quaternion.copy(ac.q[i]); h.position.copy(ac.h[i]); }); rig.position.copy(ac.r);
    if (est.cabeza) { const h = huesos[C.cab ?? 0]; }
    barra.visible = !!A.c.barra && est.equipo !== 0; equipo.visible = est.equipo !== 0; equipo.position.y = est.eqY || 0; if (est.eqY) barra.position.y += est.eqY;
    if (est.sube) rig.position.y += est.sube;
    uni.uE.value = est.brillo ?? .2; uni.uM.value = est.musc ?? 1; uni.uR.value = est.ropa ? 1 : 0; uni.uG.value = est.gris || 0; if (est.ropa) { uni.cR.value.set(est.ropa[0]); uni.cH.value.set(est.ropa[1]); }
    uni.cP.value.set(est.p || '#FF4F76'); uni.cS.value.set(est.s || '#F49AE0'); matPiel.color.set(est.piel || 0xc9ccd8); matJunta.color.set(est.junta || 0x2b2f42); matPiel.emissive.set(est.emi || 0); matJunta.emissive.set(est.emi || 0);
    contra.color.set(est.contra || 0x9d8cff); contra.intensity = est.contraI ?? 2.6; luz.intensity = est.luz ?? 2.2; escena.environmentIntensity = est.amb ?? .5; sueloM.opacity = est.sombra ?? .42;
    const fov = cam.fov || 16, y = cam.yaw * RAD, p = (cam.pitch || 0) * RAD, d = (cam.alto || 2.4) / (2 * Math.tan(fov * RAD / 2)); camara.fov = fov; camara.near = .2; camara.updateProjectionMatrix(); cen.fromArray(cam.c || [0, 1, 0]);
    camara.position.set(cen.x + Math.sin(y) * Math.cos(p) * d, cen.y + Math.sin(p) * d, cen.z + Math.cos(y) * Math.cos(p) * d); camara.up.set(Math.sin((cam.rol || 0) * RAD) * Math.cos(y), Math.cos((cam.rol || 0) * RAD), -Math.sin((cam.rol || 0) * RAD) * Math.sin(y)); camara.lookAt(cen);
    const lx = est.lx ?? cam.yaw - 35; luz.position.set(cen.x + Math.sin(lx * RAD) * 3.2, 5, cen.z + Math.cos(lx * RAD) * 3.2); luz.target.position.set(cen.x, .6, cen.z); contra.position.set(cen.x - Math.sin(y - .5) * 4, 2.8, cen.z - Math.cos(y - .5) * 4);
    render.render(escena, camara);
  }
  const caja3 = id => { const c = EJ.get(id).c.marco; return { c: c[0], r: c[1] }; };
  return {
    pintarV, caja3, sumar, elegir, tiene: id => EJ.has(id), vista: id => { const v = EJ.get(id).c.vista; return { yaw: v[0] / RAD, pitch: v[1] / RAD }; },
    tam(w, h, dpr) { render.setPixelRatio(dpr); render.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix(); },
    /* claro: el maniquí un poco más oscuro, para que se despegue del fondo blanco */
    tema(claro) { matPiel.color.set(claro ? 0xa3a8bc : 0xc9ccd8); uni.cS.value.set(claro ? '#F07AD0' : '#F49AE0'); uni.cP.value.set(claro ? '#E2345E' : '#FF4F76'); sombra.material.opacity = claro ? .5 : 1; },
    /* x: momento de la vuelta (0 a 1); cam: { yaw, pitch } en grados y zoom */
    pintar(x, cam) {
      posar(x); const u = x < .45 ? x / .45 : x < .55 ? 1 : 1 - (x - .55) / .45; uni.uE.value = .12 + .22 * u * u * (3 - 2 * u);
      const [ce, radio] = A.c.marco, a = camara.aspect, d = radio / Math.sin(14 * RAD) * (a < 1 ? .97 / Math.min(1, a * 1.2) : .82) * (cam.zoom || 1), y = cam.yaw * RAD, p = cam.pitch * RAD; cen.fromArray(ce);
      camara.position.set(cen.x + Math.sin(y) * Math.cos(p) * d, cen.y + Math.sin(p) * d, cen.z + Math.cos(y) * Math.cos(p) * d); camara.lookAt(cen); render.render(escena, camara);
    },
    dist: id => EJ.get(id).c.marco[1] / Math.sin(14 * RAD) * .82,
    info: () => ({ tri: render.info.render.triangles, dib: render.info.render.calls }),
    huesos, barra,
  };
}
