/* agrega a la copia del taller los ejercicios de piso con el robot (modo "mundo") */
const fs=require('fs');let m=fs.readFileSync(__dirname+'/../s3d/src/main.js','utf8').replace(/\r\n/g,'\n');
const cambia=(a,b)=>{if(!m.includes(a))throw new Error('no está: '+a.slice(0,60));m=m.replace(a,()=>b);};
cambia("function aplicarPose(J, id) {\n","function aplicarPose(J, id) {\n  if (EJ[id].mundo) return aplicarMundo(J, id);\n");
cambia("  document.querySelectorAll('[data-grupo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.grupo === g.id ? 'true' : 'false'));","  if(!g){armarEquipo(id);pintar(id);encuadrar(id);Object.assign(vista,vistaInicial());return;}\n  document.querySelectorAll('[data-grupo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.grupo === g.id ? 'true' : 'false'));");
cambia("/* el giro (solo alrededor de la vertical) que lleva el frente",`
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
/* el giro (solo alrededor de la vertical) que lleva el frente`);
cambia("  REPOSO_BASE.Hips = base(","  REPOSO_ALTO.pie = pos(B.LeftFoot).y - Math.min(pos(B.LeftToe_End).y, 0);\n  REPOSO_BASE.Hips = base(");
cambia("const LARGO = {},","const REPOSO_ALTO = {}, LARGO_APP = {}, LARGO = {},");
cambia("  const pierna = pos(B.LeftLeg)","  LARGO_APP.pierna = V(f0.HL).distanceTo(V(f0.KL)) + V(f0.KL).distanceTo(V(f0.AL)); LARGO_APP.brazo = V(f0.SL).distanceTo(V(f0.EL)) + V(f0.EL).distanceTo(V(f0.WL));\n  const pierna = pos(B.LeftLeg)");
/* control: el punto más bajo de la malla */
m+=`
window.__masBajo=(sin)=>{let y=Infinity,q='';const v=new THREE.Vector3();for(const s of piel){const P=s.geometry.attributes.position,SI=s.geometry.attributes.skinIndex;for(let i=0;i<P.count;i+=3){if(sin&&/Leg|Foot|Toe/.test(s.skeleton.bones[SI.getX(i)].name))continue;v.fromBufferAttribute(P,i);s.applyBoneTransform(i,v);v.applyMatrix4(s.matrixWorld);if(v.y<y){y=v.y;q=s.skeleton.bones[SI.getX(i)].name;}}}return [+(y*100).toFixed(1),q.replace('mixamorig','')];};
window.__huesos=()=>Object.fromEntries(['LeftHand','LeftFoot','LeftToeBase','Hips','LeftArm'].map(k=>[k,pos(B[k]).toArray().map(x=>+x.toFixed(3))]));`;
fs.writeFileSync(__dirname+'/src/main.js',m);
/* los ejercicios */
let e=fs.readFileSync(__dirname+'/../s3d/src/ejercicios.js','utf8').replace(/\r\n/g,'\n');
const M=(p,s,q)=>({p,s,e:q});
const N={
 pushup:{n:'Flexiones',mundo:{manos:'piso',pies:'punta'},m:M(['pecho','triceps','deltAnt'],['pechoAlto','abs'],['oblicuos','gluteos','cuadriceps'])},
 crunch:{n:'Abdominales',mundo:{pies:'planta',alto:-.023},m:M(['abs'],['oblicuos'],[])},
 airsquat:{n:'Sentadilla sin peso',mundo:{pies:'planta'},m:M(['cuadriceps','gluteos'],['aductores'],['lumbar','abs','isquios','gemelos'])},
 pistol:{n:'Pistol',mundo:{pies:'planta'},m:M(['cuadriceps','gluteos'],['aductores'],['lumbar','abs','isquios','gemelos'])},
 freehspu:{n:'Flexión de vertical',mundo:{manos:'piso'},m:M(['deltAnt','triceps'],['deltLat','trapSup','pechoAlto'],['abs','oblicuos','gluteos'])},
 fullpl:{n:'Planche',mundo:{manos:'piso'},m:M(['deltAnt','pecho'],['biceps','abs','trapMed'],['oblicuos','gluteos','lumbar'])},
 burpee:{n:'Burpees',mundo:{manos:'piso',pies:'planta'},m:M(['cuadriceps','gluteos','pecho'],['triceps','deltAnt','abs'],['gemelos','lumbar'])},
 benchdip:{n:'Sentado',mundo:{pies:'planta'},m:M(['triceps'],['deltAnt','pecho'],[])},
 sentado:{n:'Sentado',mundo:{pies:'planta',alto:-.055},m:M([],[],[])},
 dormido:{n:'Dormido',mundo:{alto:.024},m:M([],[],[])},
 levanta:{n:'Levantarse',mundo:{pies:'planta'},m:M([],[],[])},
 parado:{n:'Parado',mundo:{pies:'planta'},m:M([],[],[])},
 fullfl:{n:'Front lever',mundo:{manos:'barra'},fija:true,agarre:1.5,m:M(['dorsales','abs'],['trapMed','deltPost','triceps'],['oblicuos','gluteos','lumbar'])},
};
const falta="\nexport const FUENTES = [";
const extra=Object.entries(N).map(([k,v])=>'EJ.'+k+'='+JSON.stringify(Object.assign({corto:v.n,apoyo:[],tec:[],por:''},v))+';').join('\n');
e=e.replace(falta,()=>'\n'+extra+'\n'+falta);fs.writeFileSync(__dirname+'/src/ejercicios.js',e);
let sp=fs.readFileSync(__dirname+'/../s3d/tools/sacar-poses.js','utf8').replace(/\r\n/g,'\n').replace("'chinup']","'chinup',"+Object.keys(N).map(x=>"'"+x+"'").join(',')+']').replace(/i <= 24/,'i <= 48').replace('i / 24','i / 48*(HASTA[id]||1)')
 .replace('const D = M3.de(MKD[id], id);','const D = PROPIAS[id] || M3.de(MKD[id], id);').replace('const e = ex(id);','const e = ex(id)||{n:id,p:[],s:[]};').replace(/MKD\[id\]\./g,'(MKD[id]||{}).')
 .replace('const out = {};',"const out = {};\nconst HASTA={freehspu:.8};\nconst PROPIAS=require('../propias.js');");fs.writeFileSync(__dirname+'/tools/sacar-poses.js',sp);
