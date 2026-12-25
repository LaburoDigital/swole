/* el motor de la app con lo que piden los videos: sombra real, lente larga, ropa y mezcla entre ejercicios */
const fs=require('fs');let m=fs.readFileSync(__dirname+'/../swole122/tools/m3d/motor.src.js','utf8').replace(/\r\n/g,'\n');
const c=(a,b)=>{if(!m.includes(a))throw new Error('falta '+a.slice(0,60));m=m.replace(a,()=>b);};
c("const luz = new THREE.DirectionalLight(0xffffff, 2.2); luz.position.set(2, 4, 3); escena.add(luz);",`render.shadowMap.enabled = true; render.shadowMap.type = THREE.PCFSoftShadowMap;
  const luz = new THREE.DirectionalLight(0xffffff, 2.2); luz.position.set(2, 4, 3); escena.add(luz); escena.add(luz.target);
  luz.castShadow = true; luz.shadow.mapSize.set(2048, 2048); luz.shadow.radius = 7; luz.shadow.bias = -.0004; luz.shadow.normalBias = .02; Object.assign(luz.shadow.camera, { left: -2.2, right: 2.2, top: 2.8, bottom: -2.2, near: .5, far: 12 });
  const sueloM = new THREE.ShadowMaterial({ color: 0x05020f, opacity: .42 }), suelo = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), sueloM); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; escena.add(suelo);`);
c("uE: { value: .15 } }","uE: { value: .15 }, cR: { value: new THREE.Color('#7A4DFF') }, cH: { value: new THREE.Color('#29166F') }, uR: { value: 0 }, uM: { value: 1 }, uG: { value: 0 } }");
c("attribute vec2 mus;\\nvarying vec2 vMus;\\n' + sh.vertexShader","attribute vec2 mus;\\nattribute vec2 rop;\\nvarying vec2 vMus;\\nvarying vec2 vRop;\\n' + sh.vertexShader");
c("nvMus = mus;'","nvMus = mus; vRop = rop;'");
c("uniform float uE;\\nvarying vec2 vMus;\\n'","uniform float uE;\\nuniform vec3 cR;\\nuniform vec3 cH;\\nuniform float uR;\\nuniform float uM;\\nuniform float uG;\\nvarying vec2 vMus;\\nvarying vec2 vRop;\\n'");
c("diffuseColor.rgb = mix(diffuseColor.rgb, cS, vMus.y * .72);\\ndiffuseColor.rgb = mix(diffuseColor.rgb, cP, vMus.x * .95);","float rA = smoothstep(.42,.58,vRop.x)*uR; float rB = smoothstep(.42,.58,vRop.y)*uR; diffuseColor.rgb = mix(diffuseColor.rgb, cS, vMus.y * .72 * uM);\\ndiffuseColor.rgb = mix(diffuseColor.rgb, cP, vMus.x * .95 * uM);\\ndiffuseColor.rgb = mix(diffuseColor.rgb, cR, rA);\\ndiffuseColor.rgb = mix(diffuseColor.rgb, cH, rB);\\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.33))) * vec3(.62,.60,.66), uG);");
c("cP * vMus.x * uE + cS * vMus.y * uE * .35;","(cP * vMus.x * uE + cS * vMus.y * uE * .35) * uM * (1. - uG);");
/* la remera y el short salen de la pose de fábrica: altura sobre la cadera y distancia al centro */
c("g.setIndex(new THREE.BufferAttribute(new Uint16Array(lee('i'","{ let y0 = Infinity, y1 = -Infinity; if (!C.caja) { for (let q = 0; q < C.mallas.length; q++) { const Q = C.mallas[q]; y0 = Math.min(y0, Q.min[1]); y1 = Math.max(y1, Q.min[1] + 65535 * Q.esc); } C.caja = [y0, P]; } const r = new Uint8Array(M.nv * 4); C.pts = C.pts || []; C.pts.push([P, r, M.nv]); g.setAttribute('rop', new THREE.BufferAttribute(r, 4, true)); } g.setIndex(new THREE.BufferAttribute(new Uint16Array(lee('i'");
c("m.frustumCulled = false; rig.add(m);","m.frustumCulled = false; m.castShadow = m.receiveShadow = true; rig.add(m);");
c("  /* ---------- barra y aparatos ---------- */",`  { let a = Infinity, b = -Infinity; for (const [P, , n] of C.pts) for (let i = 0; i < n; i++) { a = Math.min(a, P[i * 3 + 1]); b = Math.max(b, P[i * 3 + 1]); } const alto = b - a, S = (p, q, x) => { const t = Math.min(1, Math.max(0, (x - p) / (q - p))); return t * t * (3 - 2 * t); };
    for (const [P, r, n] of C.pts) for (let i = 0; i < n; i++) { const y = (P[i * 3 + 1] - a) / alto, x = Math.abs(P[i * 3]) / alto; r[i * 4] = 255 * S(.555, .575, y) * (1 - S(.185, .2, x)) * (1 - S(.832 - .02 * S(.03, .07, x), .845, y)); r[i * 4 + 1] = 255 * S(.36, .375, y) * (1 - S(.555, .575, y)) * (1 - S(.13, .15, x)); } }
  /* ---------- barra y aparatos ---------- */`);
c("equipo.add(o); }","o.castShadow = o.receiveShadow = true; equipo.add(o); }");
c("g.visible = false; escena.add(g); return g;","g.traverse(o => { o.castShadow = true; }); g.visible = false; escena.add(g); return g;");
c("  const cen = new THREE.Vector3();",`  const cen = new THREE.Vector3(), foto = () => ({ q: huesos.map(h => h.quaternion.clone()), r: rig.position.clone(), h: huesos.map(h => h.position.clone()) });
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
  const caja3 = id => { const c = EJ.get(id).c.marco; return { c: c[0], r: c[1] }; };`);
c("    sumar, elegir,","    pintarV, caja3, sumar, elegir,");
fs.writeFileSync(__dirname+'/repo/tools/m3d/motor.src.js',m);
