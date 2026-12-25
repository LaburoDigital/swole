/* Arma la carpeta m3d/ de la app a partir del repo swole-3d:   node tools/m3d/hornear.js <carpeta de swole-3d>
   Las cuentas pesadas (reglas del cuerpo, manos, balanceo) se hacen acá, una sola vez. Al celu le llega cada ejercicio ya calculado:
     m3d/motor.js    three.js + motor.src.js, armado con esbuild
     m3d/cuerpo.bin  el maniquí en un formato propio (malla, huesos y zonas de músculos). Nunca el archivo .glb suelto: ver TERCEROS.md
     m3d/<id>.bin    el recorrido de un ejercicio, cuadro por cuadro, con la barra, el banco y la cámara
   y escribe en js/m3d.js la lista de ejercicios con sus músculos y la huella de cada archivo (así el celu solo baja lo que cambió). */
const fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto'), esbuild = require('esbuild');
const RAIZ = path.join(__dirname, '..', '..'), SAL = path.join(RAIZ, 'm3d'), ORIGEN = path.resolve(process.argv[2] || '');
const CUADROS = 84;                      /* por vuelta de 2,8 s: 30 por segundo; el motor interpola entre uno y otro */
if (!fs.existsSync(ORIGEN + '/src/main.js')) { console.error('Pasá la carpeta del repo swole-3d'); process.exit(1); }

/* ---------- contenedor: [largo del encabezado][encabezado JSON][bloques], todo comprimido con gzip ---------- */
function empacar(cab, bloques) {
  const partes = []; let off = 0; cab.b = {};
  for (const [k, a] of Object.entries(bloques)) { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), pad = (4 - b.length % 4) % 4; cab.b[k] = [off, b.length]; partes.push(b, Buffer.alloc(pad)); off += b.length + pad; }
  let j = Buffer.from(JSON.stringify(cab)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]);
  const n = Buffer.alloc(4); n.writeUInt32LE(j.length); return zlib.gzipSync(Buffer.concat([n, j, ...partes]), { level: 9 });
}
/* pistas: cada una es una fila de números de 16 bits; se guarda la diferencia con el anterior y los bytes altos y bajos por separado (comprime mejor) */
function pistas(filas) {
  const n = filas.length * filas[0].length, out = new Uint8Array(n * 2); let i = 0;
  for (const f of filas) { let a = 0; for (const v of f) { const d = (v - a) & 65535, z = ((d << 1) ^ (d & 32768 ? 65535 : 0)) & 65535; out[i] = z & 255; out[n + i] = z >> 8; a = v; i++; } }
  return out;
}

(async () => {
  const { MeshoptSimplifier: SIM, MeshoptEncoder: ENC } = await import('meshoptimizer'); await SIM.ready; await ENC.ready;
  /* 1. la página de swole-3d, con una ventana a sus cuentas (no se toca el repo: el agregado vive solo en memoria) */
  const VENTANA = `;window.__horno={THREE,render,RoomEnvironment,B,rig,barra,EJ,elegir,sombra,camara,acero,MAT_EQ,piezas:()=>piezas,piel:()=>piel,zonas:()=>ZONAS,marco:()=>[centro.toArray(),radio,sombra.scale.x,sombra.position.toArray()],
    vista:()=>{const v=vistaInicial();return[v.yaw,v.pitch]},poner:(id,x)=>{aplicarPose(poseEn(id,facil(animU(x)),x),id);rig.updateMatrixWorld(true);equipo.updateMatrixWorld(true);}};`;
  const pagina = (await esbuild.build({ entryPoints: [ORIGEN + '/src/main.js'], bundle: true, format: 'esm', write: false, nodePaths: [__dirname + '/node_modules'], loader: { '.json': 'json' },
    plugins: [{ name: 'ventana', setup(b) { b.onLoad({ filter: /src[\\/]main\.js$/ }, a => ({ contents: fs.readFileSync(a.path, 'utf8') + VENTANA, loader: 'js', resolveDir: path.dirname(a.path) })); } }] })).outputFiles[0].text;
  const L = require('../pantallas/lib'), s = await L.serve(ORIGEN), nav = await L.browser(), p = await (await nav.newContext({ viewport: { width: 390, height: 664 } })).newPage();
  p.on('pageerror', e => { console.error('error en la página:', e.message); process.exitCode = 1; });
  await p.route('**/app.js', r => r.fulfill({ contentType: 'text/javascript', body: pagina }));
  await p.goto('http://localhost:' + s.port + '/?dbg'); await p.waitForFunction(() => window.__listo && window.__horno, null, { timeout: 60000 });
  await p.evaluate(() => { window.__quieto = true; });

  /* 2. el cuerpo */
  const C = await p.evaluate(() => {
    const H = __horno, T = H.THREE, piel = H.piel(), Z = H.zonas(), hs = piel[0].skeleton.bones, corto = b => b.name.replace(/^mixamorig:?/, '');
    /* todos los nodos entre el maniquí y sus huesos, en orden de padre a hijo, con su lugar de fábrica */
    H.elegir('squat'); const nodos = [], idx = new Map(); H.rig.children[0].traverse(o => { if (o.isSkinnedMesh) return; idx.set(o, nodos.length); nodos.push(o); });
    const mallas = piel.map(m => {
      const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, n = P.count, z = Z.get(m), a = { n, pos: [], nor: [], si: [], sw: [], z: {}, ix: [...g.index.array], junta: m.userData.junta };
      const v = new T.Vector3(); for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.bindMatrix); a.pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).transformDirection(m.bindMatrix); a.nor.push(v.x, v.y, v.z);
        const w = [0, 1, 2, 3].map(j => SW.getComponent(i, j)); for (let j = 0; j < 4; j++) { a.si.push(SI.getComponent(i, j)); a.sw.push(w[j]); } }
      for (const k in z) a.z[k] = [...z[k]].map(x => Math.round(x * 15));
      a.inv = m.skeleton.boneInverses.flatMap(q => q.toArray()); a.huesos = m.skeleton.bones.map(b => idx.get(b)); return a; });
    return { mallas, nodos: nodos.map(o => ({ n: corto(o), p: idx.has(o.parent) ? idx.get(o.parent) : -1, t: o.position.toArray(), q: o.quaternion.toArray(), s: o.scale.toArray() })), hueso: hs.length };
  });
  const musculos = Object.keys(C.mallas[0].z), bl = {}, cab = { musculos, mallas: [], nodos: C.nodos.map(o => [o.p, ...o.t, ...o.q, ...o.s].map(x => +x.toFixed(6))) };
  C.mallas.forEach((m, k) => {
    /* menos triángulos donde no se nota (error máximo pedido: una parte en dos mil del alto del cuerpo); las manos quedan enteras */
    const pos = new Float32Array(m.pos), mano = new Set(C.nodos.map((o, i) => /Hand/.test(o.n) ? i : -1)), fijo = new Uint8Array(m.n);
    for (let i = 0; i < m.n; i++) for (let j = 0; j < 4; j++) if (m.sw[i * 4 + j] > .3 && mano.has(m.huesos[m.si[i * 4 + j]])) fijo[i] = 1;
    const nor = new Float32Array(m.nor), [ix0, err] = SIM.simplifyWithAttributes(new Uint32Array(m.ix), pos, 3, nor, 3, [.35, .35, .35], fijo, Math.floor(m.ix.length * .45 / 3) * 3, .0006, []);
    const [remap, nv] = ENC.reorderMesh(ix0, true, true), ix = new Uint16Array(ix0), de = new Uint32Array(nv); remap.forEach((a, i) => { if (a !== 0xffffffff) de[a] = i; });
    const min = [0, 1, 2].map(c => { let v = Infinity; for (let i = c; i < pos.length; i += 3) v = Math.min(v, pos[i]); return v; }), max = [0, 1, 2].map(c => { let v = -Infinity; for (let i = c; i < pos.length; i += 3) v = Math.max(v, pos[i]); return v; }), esc = Math.max(...max.map((v, c) => v - min[c])) / 65535;
    const P = new Uint16Array(nv * 4), N = new Int8Array(nv * 4), J = new Uint8Array(nv * 4), W = new Uint8Array(nv * 4), Zb = new Uint8Array(Math.ceil(nv * musculos.length / 2)); let q = 0;
    for (let i = 0; i < nv; i++) { const o = de[i]; for (let c = 0; c < 3; c++) { P[i * 4 + c] = Math.round((pos[o * 3 + c] - min[c]) / esc); N[i * 4 + c] = Math.round(nor[o * 3 + c] * 127); }
      let sum = 0; for (let j = 0; j < 4; j++) { J[i * 4 + j] = m.si[o * 4 + j]; W[i * 4 + j] = Math.round(m.sw[o * 4 + j] * 255); sum += W[i * 4 + j]; } W[i * 4] += 255 - sum; }
    for (const mu of musculos) for (let i = 0; i < nv; i++, q++) Zb[q >> 1] |= m.z[mu][de[i]] << (q & 1 ? 4 : 0);
    bl['p' + k] = ENC.encodeVertexBuffer(new Uint8Array(P.buffer), nv, 8); bl['n' + k] = ENC.encodeVertexBuffer(new Uint8Array(N.buffer), nv, 4); bl['j' + k] = ENC.encodeVertexBuffer(J, nv, 4); bl['w' + k] = ENC.encodeVertexBuffer(W, nv, 4);
    bl['i' + k] = ENC.encodeIndexBuffer(new Uint8Array(ix.buffer), ix.length, 2); bl['z' + k] = Zb; bl['v' + k] = new Float32Array(m.inv);
    cab.mallas.push({ nv, ni: ix.length, min, esc, huesos: m.huesos, junta: m.junta ? 1 : 0 });
    console.log('malla', k, 'triángulos', m.ix.length / 3, '→', ix.length / 3, 'vértices', m.n, '→', nv, 'error', err.toFixed(5));
  });
  fs.rmSync(SAL, { recursive: true, force: true }); fs.mkdirSync(SAL, { recursive: true });
  fs.writeFileSync(SAL + '/cuerpo.bin', empacar(cab, bl));

  /* 3. los ejercicios */
  const ids = await p.evaluate(() => Object.keys(__horno.EJ)), info = {};
  for (const id of ids) {
    const R = await p.evaluate(([id, n]) => {
      const H = __horno, T = H.THREE; H.elegir(id); const nod = []; H.rig.children[0].traverse(o => { if (!o.isSkinnedMesh) nod.push(o); });
      const cadera = nod.indexOf(H.B.Hips), marco = H.marco(), vista = H.vista(), cu = [], medio = [];
      const foto = x => { H.poner(id, x); return { q: nod.map(o => o.quaternion.toArray()), r: H.rig.position.toArray(), h: H.B.Hips.position.toArray(), b: H.barra.visible ? [...H.barra.position.toArray(), ...H.barra.quaternion.toArray()] : null,
        e: H.piezas().map(z => [...z.mesh.position.toArray(), ...z.mesh.quaternion.toArray(), ...z.mesh.scale.toArray()]) }; };
      for (let k = 0; k < n; k++) { cu.push(foto(k / n)); medio.push(foto((k + .5) / n)); }
      /* la cuenta de swole-3d elige el pulgar cuadro por cuadro (temblaba) y, con el brazo casi estirado, el brazo gira de golpe sobre su
         propio eje: se suavizan en el tiempo. Del brazo solo se suaviza ese giro: hacia dónde apunta cada hueso no cambia, así que el codo
         y la mano quedan donde estaban (se mide) */
      const nom = nod.map(o => o.name.replace(/^mixamorig:?/, '')), difer = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.reduce((t, v, i) => t + v * b[i], 0)))) * 180 / Math.PI, suaves = [];
      const armar = k => { cu[k].q.forEach((q, h) => nod[h].quaternion.fromArray(q)); H.rig.position.fromArray(cu[k].r); H.B.Hips.position.fromArray(cu[k].h); H.rig.updateMatrixWorld(true); };
      const mano = k => { armar(k); return ['Left', 'Right'].map(l => H.B[l + 'HandMiddle1'].getWorldPosition(new T.Vector3())); }, antes = cu.map((_, k) => mano(k));
      const saltoDe = t => Math.max(...t.map((q, k) => difer(q, t[(k + 1) % n])));
      const suavizar = (t, sg) => t.map((_, k) => { const o = [0, 0, 0, 0]; for (let j = -3 * sg; j <= 3 * sg; j++) { const q = t[(k + j + 2 * n) % n], g = Math.exp(-j * j / (2 * sg * sg)) * (q.reduce((a, v, i) => a + v * t[k][i], 0) < 0 ? -1 : 1); for (let i = 0; i < 4; i++) o[i] += q[i] * g; } const l = Math.hypot(...o); return o.map(v => v / l); });
      const anota = (nm, a, b) => suaves.push(nm + ' ' + saltoDe(a).toFixed(0) + '°→' + saltoDe(b).toFixed(1) + '°');
      nom.forEach((nm, h) => { if (!/Thumb/.test(nm)) return; const t = cu.map(c => c.q[h]); if (saltoDe(t) < 5) return; const t2 = suavizar(t, 5); anota(nm, t, t2); cu.forEach((c, k) => { c.q[h] = t2[k]; }); });
      for (const l of ['Left', 'Right']) {
        const ks = ['Arm', 'ForeArm', 'Hand'].map(x => H.B[l + x]), W = ks.map(() => []), dirs = [[], []], Q = o => o.getWorldQuaternion(new T.Quaternion());
        for (let k = 0; k < n; k++) { armar(k); ks.forEach((o, i) => { W[i].push(Q(o).toArray()); if (i < 2) dirs[i].push(ks[i + 1].getWorldPosition(new T.Vector3()).sub(o.getWorldPosition(new T.Vector3())).normalize()); }); }
        if (Math.max(saltoDe(W[0]), saltoDe(W[1])) < 8) continue;
        const N2 = [0, 1].map(i => suavizar(W[i], 4).map((q, k) => { const eje = dirs[i][k].clone().applyQuaternion(new T.Quaternion().fromArray(W[i][k]).invert()), nq = new T.Quaternion().fromArray(q); return new T.Quaternion().setFromUnitVectors(eje.applyQuaternion(nq), dirs[i][k]).multiply(nq).toArray(); }));
        anota(l + 'Arm', W[0], N2[0]); anota(l + 'ForeArm', W[1], N2[1]); N2.push(W[2]);
        for (let k = 0; k < n; k++) { armar(k); ks.forEach((o, i) => { o.quaternion.copy(Q(o.parent).invert().multiply(new T.Quaternion().fromArray(N2[i][k]))); o.updateMatrixWorld(true); cu[k].q[nod.indexOf(o)] = o.quaternion.toArray(); }); }
      }
      const corrida = Math.max(...cu.map((_, k) => Math.max(...mano(k).map((p, i) => p.distanceTo(antes[k][i])))));
      return { suaves, corrida, cu, medio, cadera, marco, vista, piezas: H.piezas().map(z => [z.mesh.geometry.type === 'BoxGeometry' ? 'caja' : 'tubo', z.mesh.material === H.acero ? 'acero' : z.mesh.material === H.MAT_EQ.marco ? 'marco' : 'tapizado']), m: H.EJ[id].m };
    }, [id, CUADROS]);
    const N = R.cu.length, fijos = {}, mueve = [], filas = [], ang = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]))) * 180 / Math.PI;
    for (let h = 0; h < R.cu[0].q.length; h++) {
      const t = R.cu.map(c => c.q[h].slice()); for (let k = 1; k < N; k++) if (t[k].reduce((s, v, i) => s + v * t[k - 1][i], 0) < 0) t[k] = t[k].map(v => -v);
      if (t.every(q => ang(q, t[0]) < .15)) { fijos[h] = t[0].map(v => +v.toFixed(5)); continue; }
      mueve.push(h); for (let c = 0; c < 4; c++) filas.push(t.map(q => Math.round(q[c] * 32767)));
    }
    const mm = a => a.map(v => Math.round(v * 1e4));                                  /* lugares en décimas de milímetro */
    const eh = Math.max(...R.cu.flatMap(x => x.h.map(Math.abs))) / 32000;              /* la cadera va en las unidades del maniquí: su propia escala */
    for (let c = 0; c < 3; c++) filas.push(mm(R.cu.map(x => x.r[c])));
    for (let c = 0; c < 3; c++) filas.push(R.cu.map(x => Math.round(x.h[c] / eh)));
    const eB = R.cu[0].b; if (eB) for (let c = 0; c < 7; c++) filas.push(c < 3 ? mm(R.cu.map(x => x.b[c])) : R.cu.map(x => Math.round(x.b[c] * 32767)));
    if (filas.some(f => f.some(v => Math.abs(v) > 32767))) throw new Error(id + ': un número no entra en 16 bits');
    /* el banco va quieto; si en la página se movía con el cuerpo, se avisa cuánto */
    let corre = 0; for (const c of R.cu) c.e.forEach((e, i) => { for (let j = 0; j < 3; j++) corre = Math.max(corre, Math.abs(e[j] - R.cu[0].e[i][j])); });
    /* control: a mitad de camino entre dos cuadros, cuánto se aparta lo interpolado de la cuenta real */
    let peor = 0; const porHueso = {}; for (let k = 0; k < N; k++) { const a = R.cu[k], b = R.cu[(k + 1) % N]; for (const h of mueve) { const s = a.q[h].reduce((t, v, i) => t + v * b.q[h][i], 0) < 0 ? -1 : 1, q = a.q[h].map((v, i) => v + s * b.q[h][i]), l = Math.hypot(...q); const d = ang(q.map(v => v / l), R.medio[k].q[h]); porHueso[h] = Math.max(porHueso[h] || 0, d); peor = Math.max(peor, d); } }
    const z = empacar({ n: N, cadera: R.cadera, eh, marco: R.marco, vista: R.vista.map(v => +v.toFixed(4)), fijos, mueve, barra: eB ? 1 : 0, piezas: R.piezas.map((q, i) => [...q, ...R.cu[0].e[i].map(v => +v.toFixed(5))]) }, { f: pistas(filas) });
    fs.writeFileSync(SAL + '/' + id + '.bin', z); console.log('   suavizados:', R.suaves.join(', ') || 'ninguno', '| la mano se corre', (R.corrida * 1000).toFixed(1) + ' mm'); info[id] = R.m;
    console.log(id.padEnd(11), (z.length / 1024).toFixed(1) + ' KB', 'huesos que se mueven', mueve.length, '| entre cuadros se aparta', peor.toFixed(2) + '°', Object.entries(porHueso).filter(x => x[1] > 1.5 && !/Thumb/.test(C.nodos[x[0]].n)).map(([h, d]) => C.nodos[h].n + ' ' + d.toFixed(1)).join(', '), '| el aparato se movía', (corre * 1000).toFixed(1) + ' mm');
  }
  await nav.close(); s.close();

  /* 4. el motor y la lista para la app */
  await motor(); lista(info);
})().catch(e => { console.error(e); process.exit(1); });

async function motor() { await esbuild.build({ entryPoints: [__dirname + '/motor.src.js'], bundle: true, minify: true, format: 'esm', target: ['es2020', 'safari15'], outfile: SAL + '/motor.js', legalComments: 'none',
  banner: { js: '/* three.js (c) 2010-2026 three.js authors, meshoptimizer (c) 2016-2025 Arseny Kapoulkine. Licencia MIT: ver TERCEROS.md */' } }); }
function lista(info) {
  const hu = f => crypto.createHash('sha1').update(fs.readFileSync(SAL + '/' + f)).digest('hex').slice(0, 8), f = RAIZ + '/js/m3d.js', t = fs.readFileSync(f, 'utf8');
  const datos = 'const M3D_ARCH=' + JSON.stringify(Object.fromEntries(['motor.js', 'cuerpo.bin', ...Object.keys(info).map(i => i + '.bin')].map(x => [x, hu(x)]))) + ';\nconst M3D_EJ={\n' + Object.entries(info).map(([k, m]) => '  ' + k + ':' + JSON.stringify(m)).join(',\n') + '\n};';
  if (!/\/\*<horno>\*\/[\s\S]*\/\*<\/horno>\*\//.test(t)) throw new Error('js/m3d.js no tiene el lugar para la lista');
  fs.writeFileSync(f, t.replace(/\/\*<horno>\*\/[\s\S]*\/\*<\/horno>\*\//, () => '/*<horno>*/\n' + datos + '\n/*</horno>*/'));
  let tot = 0; for (const x of fs.readdirSync(SAL)) { const b = fs.readFileSync(SAL + '/' + x), n = x.endsWith('.js') ? zlib.gzipSync(b, { level: 9 }).length : b.length; tot += n; console.log(x.padEnd(16), (n / 1024).toFixed(1) + ' KB por la red'); }
  console.log('total', (tot / 1024).toFixed(0) + ' KB');
}
