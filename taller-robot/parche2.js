const fs=require('fs');let a=fs.readFileSync('armar.js','utf8');
const c=(x,y)=>{if(!a.includes(x))throw new Error('falta '+x.slice(0,50));a=a.replace(x,()=>y);};
c("cerrarDedos(l, dm, palma, o.wm && mu.manos === 'piso' ? 0 : e.agarre || .25, o.barra);",`cerrarDedos(l, dm, palma, o.wm > .5 && mu.manos === 'piso' ? 0 : e.agarre || .25, o.barra);
      if (o.wm > .01 && mu.manos === 'piso') { const t1 = B[l + 'HandThumb1'], q0 = t1.getWorldQuaternion(new THREE.Quaternion()), y0 = pos(B[l + 'HandThumb3']).y; let sg = 1;
        ponerMundo(t1, new THREE.Quaternion().setFromAxisAngle(dm, .1).multiply(q0)); t1.updateMatrixWorld(true); if (pos(B[l + 'HandThumb3']).y < y0) sg = -1;
        ponerMundo(t1, new THREE.Quaternion().setFromAxisAngle(dm, sg * .62 * o.wm).multiply(q0)); t1.updateMatrixWorld(true); }`);
c("window.__masBajo=()=>{","window.__masBajo=(sin)=>{");
c("for(let i=0;i<P.count;i+=3){","for(let i=0;i<P.count;i+=3){if(sin&&/Leg|Foot|Toe/.test(s.skeleton.bones[SI.getX(i)].name))continue;");
c(" fullfl:{n:'Front lever'",` sentado:{n:'Sentado',mundo:{pies:'planta'},m:M([],[],[])},
 dormido:{n:'Dormido',mundo:{},m:M([],[],[])},
 levanta:{n:'Levantarse',mundo:{pies:'planta'},m:M([],[],[])},
 parado:{n:'Parado',mundo:{pies:'planta'},m:M([],[],[])},
 fullfl:{n:'Front lever'`);
a=a.replace(/let sp=fs[\s\S]*$/,()=>`let sp=fs.readFileSync(__dirname+'/../s3d/tools/sacar-poses.js','utf8').replace(/\\r\\n/g,'\\n').replace("'chinup']","'chinup',"+Object.keys(N).map(x=>"'"+x+"'").join(',')+']').replace(/i <= 24/,'i <= 48').replace('i / 24','i / 48*(HASTA[id]||1)')
 .replace('const D = M3.de(MKD[id], id);','const D = PROPIAS[id] || M3.de(MKD[id], id);').replace('const e = ex(id);','const e = ex(id)||{n:id,p:[],s:[]};').replace(/MKD\\[id\\]\\./g,'(MKD[id]||{}).')
 .replace('const out = {};',"const out = {};\\nconst HASTA={freehspu:.8};\\nconst PROPIAS=require('../propias.js');");fs.writeFileSync(__dirname+'/tools/sacar-poses.js',sp);
`);
fs.writeFileSync('armar.js',a);
