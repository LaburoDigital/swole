// Arma la copia privada para probar tocando: la app tal cual, con datos de muestra y sin servidor. Uso: node copia.js <carpeta de salida>
// Deja al lado <carpeta>.json con la lista de archivos para publicarla como artifact.
const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'../..');if(!process.argv[2])throw new Error('Falta la carpeta de salida');const O=path.resolve(process.argv[2]);
if(fs.existsSync(O)&&fs.readdirSync(O).length&&!fs.existsSync(O+'/js/muestra.js'))throw new Error('Esa carpeta tiene otra cosa');fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O,{recursive:true});
for(const d of['js','img','icons','data'])fs.cpSync(R+'/'+d,O+'/'+d,{recursive:true});
fs.copyFileSync(R+'/app.css',O+'/app.css');
let h=fs.readFileSync(R+'/index.html','utf8').replace(/\r\n/g,'\n');
const q=(a,b)=>{const n=h.replace(a,b);if(n===h)throw new Error('no está '+a);h=n;};
q(/<!-- Seguridad \(CSP\)[\s\S]*?-->\n/,'');q(/<meta http-equiv="Content-Security-Policy"[^>]*>\n/,'');q(/<link rel="manifest"[^>]*>\n/,'');
q(/<title>Swole<\/title>/,'<title>Swole con el look nuevo</title>\n<meta name="claude:search" content="Swole, a workout tracker for the phone in Spanish: today\'s routine, strength rank, food, water and progress. A clickable copy with sample data and a violet and peach look, in light and dark. Similar to Hevy or Strong.">');
q('<script src="js/datos.js','<script src="js/muestra.js"></script>\n<script src="js/datos.js');
fs.writeFileSync(O+'/index.html',h);
/* sin servidor: nada de lo que se toque acá llega a la cuenta real */
let s=fs.readFileSync(O+'/js/sync.js','utf8');const s2=s.replace(/URL_='https:\/\/[^']+',KEY='[^']+'/,"URL_='https://sin-servidor.invalid',KEY=''");if(s2===s)throw new Error('sync');fs.writeFileSync(O+'/js/sync.js',s2);
/* las fechas se cuentan desde el día en que se abre */
const src=fs.readFileSync(R+'/tools/pantallas/lib.js','utf8').replace(/\r\n/g,'\n');const a=src.indexOf('const D=n=>'),b=src.indexOf('/* Navegadores');
fs.writeFileSync(O+'/js/muestra.js',"/* Datos de muestra: solo se cargan la primera vez */\n(()=>{const exports={};\n"+src.slice(a,b)+`
try{if(!localStorage.getItem('swole.v1')){const d=exports.seed({theme:'auto'});d.profile.nick='Nico';d.profile.age=22;localStorage.setItem('swole.v1',JSON.stringify(d));
  document.addEventListener('DOMContentLoaded',()=>{try{db.settings.recapSeen=recapData().key;save();}catch(e){}});}}catch(e){}
})();\n`);
let t=0,k=0;const w=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+f.name;f.isDirectory()?w(p):(k++,t+=fs.statSync(p).size);}};w(O);console.log(k,'archivos',(t/1e6).toFixed(2)+' MB');
const F=[];const w2=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+f.name;f.isDirectory()?w2(p):F.push({as:path.relative(O,p).replace(/\\/g,'/'),path:p.replace(/\\/g,'/')});}};w2(O);fs.writeFileSync(O+'.json',JSON.stringify(F));
