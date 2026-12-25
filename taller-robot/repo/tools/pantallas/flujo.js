// recorre los botones principales con el servidor simulado: node flujo.js [ANCHO] [ALTO]
const L=require('./lib'),{T,list}=require('./pantallas');const SOC=list.find(x=>x[0]==='m_amigos_comp')[1].split("S.modal=")[0];
const W=+process.argv[2]||390,H=+process.argv[3]||664;
(async()=>{const s=await L.serve(__dirname+'/../..'),b=await L.browser(),p=await L.page(b,s.port,W,H,L.seed({}));const ev=(c,a)=>p.evaluate(c,a);let mal=0;const ok=(n,c,x)=>{if(!c)mal++;console.log(c?'ok  ':'MAL ',n,c||x===undefined?'':JSON.stringify(x));};
const tap=async(q,n)=>{const l=p.locator(q).nth(n||0);await l.scrollIntoViewIfNeeded();await l.tap({timeout:5000});await p.waitForTimeout(500);};
const st=()=>ev(()=>({m:S.modal&&(S.modal.t||S.modal),m2:S.m2&&S.m2.t,o:!!S.sessOpen,act:db.active&&db.active.name,tab:S.tab}));
const limpia=()=>ev(()=>{db.active=null;S.sessOpen=false;S.modal=S.m2=null;S.pick=null;save();render();renderModal&&renderModal();});
await p.waitForTimeout(1500);await ev(()=>{clearTimeout(S.recapT);S.modal=null;render();});await p.waitForTimeout(500); /* la app ignora los toques 350 ms después de cerrar una ventana */
// Inicio
await tap('.dia [data-a=sleepSet][data-v="4"]');ok('sueño guardado',await ev(()=>db.settings.sleep[today()]===4));
const w0=await ev(()=>db.water[today()]||0);await tap('.dia [data-a=water][data-v="1"]');await tap('.dia [data-a=water][data-v="1"]');await tap('.dia [data-a=water][data-v="-1"]');ok('agua +2 −1',await ev(()=>db.water[today()])===w0+1,[w0,await ev(()=>db.water[today()])]);
const c0=await ev(()=>!!db.creatine[today()]);await tap('.dia [data-a=creaToggle]');ok('creatina cambia',await ev(()=>!!db.creatine[today()])===!c0);
await tap('[data-a=homeMore]');ok('Ver más abre',await ev(()=>!!db.settings.homeMore&&/Recuperación/.test(document.querySelector('#scroller,main,body').innerText)));
await tap('[data-a=homeMore]');ok('Ver menos cierra',await ev(()=>!db.settings.homeMore));
await tap('.today .btn.pri');ok('Empezar desde Inicio abre el entreno',(await st()).act&&(await st()).o,await st());

await ev(()=>{S.sessOpen=false;render();});await tap('nav button',0);ok('Inicio muestra Continuar',await ev(()=>/Continuar/.test(document.querySelector('.today').innerText)));
await tap('.today .btn.pri');ok('Continuar reabre',(await st()).o,await st());await limpia();
// Entrenar
await tap('nav button',1);await tap('.go-b');ok('Empezar ahora abre la de hoy',!!(await st()).act&&(await st()).o,await st());await limpia();
await tap('.go-l');ok('Libre abre un entreno vacío',await ev(()=>!!db.active&&db.active.entries.length===0),await st());await limpia();
for(const [v,n] of [['genOpen','Armame una'],['progsOpen','Programas famosos'],['newR','Desde cero']]){await tap('[data-a=newrOpen]');ok('Nueva abre la ventana',await p.locator('[data-a=newrGo]').count()===3,await st());await tap('[data-a=newrGo][data-v='+v+']');const z=await st();ok(n+' lleva a su pantalla',!!(z.m||z.m2)&&!(await p.locator('[data-a=newrGo]:visible').count()),z);await limpia();await p.waitForTimeout(350);}
const n0=await ev(()=>db.routines.length);await tap('[data-a=newrOpen]');await tap('[data-a=addTpl]');ok('plantilla se agrega',await ev(()=>db.routines.length)===n0+1);await limpia();
await p.waitForTimeout(400);ok('nada bloquea la pantalla',await ev(()=>!document.documentElement.classList.contains('locked')));
// Reporte sin cuenta
await ev(()=>{window.__sh=null;navigator.share=async d=>{window.__sh=d;};navigator.canShare=()=>true;ACTIONS.contactOpen('bug');});await p.waitForTimeout(500);
await p.locator('#modal2 textarea,.msheet textarea').last().fill('No anda el botón <b>x</b>');await tap('[data-a=reportShare]');console.log('   comparte:',JSON.stringify(await ev(()=>window.__sh)));ok('compartir lleva el texto',/No anda el bot/.test(JSON.stringify(await ev(()=>window.__sh))));await limpia();
// Reporte con cuenta (servidor simulado)
await ev('(()=>{'+T+SOC+"window.__r=[];window.__k=Object.keys(Social).filter(k=>/report/i.test(k));window.__k.forEach(k=>{if(typeof Social[k]==='function')Social[k]=async(...a)=>{__r.push([k,a]);return {ok:true};}});ACTIONS.contactOpen('bug');})()");await p.waitForTimeout(500);
ok('envío simulado',await ev(()=>window.__k.length>0),await ev(()=>window.__k));
if(await ev(()=>window.__k.length)){await p.locator('.msheet textarea').last().fill('Prueba '+'x'.repeat(480));await tap('[data-a=reportGo]');await p.waitForTimeout(500);const r=await ev(()=>window.__r);console.log('   manda:',JSON.stringify(r).slice(0,160),'…',JSON.stringify(r).slice(-130));ok('se manda una vez',r.length===1,r.length);const z=await st();ok('cierra al mandar',!z.m2,z);}
await limpia();await ev(()=>Tour.start('main'));await p.waitForTimeout(700);await ev(()=>Tour.topic('inicio'));let k=0;while(k<30&&await ev(()=>!!document.querySelector('[data-a^=tour],#tour,.tour'))){const q=await ev(()=>{const x=S.masT;Tour.next();return x;});await p.waitForTimeout(350);k++;}console.log('   pasos del tutorial:',k);
ok('nada de costado',await ev(()=>document.documentElement.scrollWidth<=innerWidth));
console.log(p.errs.length?'ERRORES '+p.errs.join('\n'):'sin errores de consola',mal,'fallas');await b.close();s.close();})().catch(e=>{console.log('FALLO',e.message.slice(0,800));process.exit(1)});
