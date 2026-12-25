// clases de app.css que no aparecen en js/ ni index.html, íconos y acciones sin uso
const fs=require('fs'),R=__dirname+'/../../';const js=fs.readdirSync(R+'js').map(f=>fs.readFileSync(R+'js/'+f,'utf8')).join('\n')+fs.readFileSync(R+'index.html','utf8');const css=fs.readFileSync(R+'app.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const cl=new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m=>m[1]));const has=c=>new RegExp('(^|[^\\w-])'+c.replace(/-/g,'\\-')+'($|[^\\w-])').test(js);
console.log('CLASES',[...cl].filter(c=>!has(c)).join(' '));
const kf=[...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(m=>m[1]);console.log('KF duplicados',kf.filter((k,i)=>kf.indexOf(k)!==i).join(' '),'| sin uso',[...new Set(kf)].filter(k=>(css.match(new RegExp('(^|[^\\w-])'+k+'(?![\\w-])','g'))||[]).length<=kf.filter(x=>x===k).length&&!has(k)).join(' '));
const ac=js.slice(js.indexOf('const ACTIONS={'));const names=[...ac.matchAll(/^  (?:async )?([a-zA-Z]\w*)\([^)]*\)\{/gm)].map(m=>m[1]);console.log('ACCIONES',[...new Set(names)].filter(n=>(js.match(new RegExp('(^|[^\\w])'+n+'(?![\\w])','g'))||[]).length<2).join(' '));
const fn=[...js.matchAll(/^(?:async )?function (\w+)|^const (\w+)=/gm)].map(m=>m[1]||m[2]);console.log('FUNCIONES',[...new Set(fn)].filter(n=>(js.match(new RegExp('(^|[^\\w])'+n+'(?![\\w])','g'))||[]).length<2).join(' '));
const ics=[...(js.match(/const IC=\{([\s\S]*?)\n\};/)||['',''])[1].matchAll(/^\s*([a-z]\w*):'/gm)].map(m=>m[1]);console.log('ICONOS',ics.filter(n=>(js.match(new RegExp("(['\":])"+n+"\\1",'g'))||[]).length<1).join(' '));
