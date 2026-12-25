const L=require('./lib'),fs=require('fs'),audit=require('./auditoria'),{T,list}=require('./pantallas');
/* node capturas.js ANCHO ALTO carpeta [1|0] [dark|light] [filtro]. 1 = pantalla entera de largo; 0 = tamaño real + auditoría en rep.json */
const root=__dirname+'/../..',[,,W,H,outd,tall='1',theme='dark',filt='']=process.argv;fs.mkdirSync(outd,{recursive:true});
(async()=>{const s=await L.serve(root),b=await L.browser(),seed=L.seed({theme}),rep={};let q=list.filter(x=>!filt||new RegExp(filt).test(x[0]));
 const run=async()=>{const p=await L.page(b,s.port,+W,+H,seed);while(q.length){const [n,code,w]=q.shift();p.errs.length=0;await p.setViewportSize({width:+W,height:+H});
   try{await p.boot(seed);await p.waitForTimeout(1500);await p.evaluate(c=>{clearTimeout(S.recapT);S.modal=null;render();},0);await p.evaluate('(()=>{'+T+code+'})()');await p.waitForTimeout(w||450);
     if(tall==='1'){const h=await p.evaluate(()=>{const pk=q=>[...document.querySelectorAll(q)].pop(),top=pk('#picker .pick')||pk('#modal2 .msheet')||pk('#modal .msheet,#modal .mback.onb')||pk('#sess .sess')||pk('#scroller');const c=[top].map(e=>e.scrollHeight+(innerHeight-e.clientHeight));return Math.max(innerHeight,...c);});if(h>+H+4){await p.setViewportSize({width:+W,height:Math.min(5200,h+30)});await p.waitForTimeout(500);}}
     await p.waitForTimeout(250);await p.screenshot({path:outd+'/'+n+'.png'});if(tall!=='1')rep[n]=await p.evaluate(audit);if(p.errs.length)console.log(n,p.errs.join(' ; ').slice(0,400));}catch(e){console.log('FALLO',n,e.message.slice(0,300));}}};
 await Promise.all([run(),run(),run(),run()]);fs.writeFileSync(outd+'/rep.json',JSON.stringify(rep,null,1));await b.close();s.close();})();
