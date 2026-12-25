/* Hoja de contacto de cada animación: la frena y la dibuja cuadro por cuadro. WK=1 usa el motor de Safari.
   node movimiento.js 390 664 out/mov [dark|light] [filtro]   ·   RM=1 = con "Reducir movimiento" */
const L=require('./lib'),fs=require('fs'),path=require('path');
const [w,h,out,tema,fil]=[+process.argv[2]||390,+process.argv[3]||664,process.argv[4]||'out/mov',process.argv[5]||'dark',process.argv[6]||''];
const T=[0,60,120,190,280,380,560];
/* nombre, preparar, tocar (selector) */
const C=[
 ['ficha_abre',"ACTIONS.tab('entrenar');ACTIONS.rtab('ej')",'#exres .ex:nth-child(3)'],
 ['ficha_cierra',"ACTIONS.tab('entrenar');ACTIONS.rtab('ej');#ABRE #exres .ex:nth-child(3)",'#modal [data-a=close]'],
 ['rutina_edita',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut')",'[data-a=editR][data-v=r1]'],
 ['rutina_cierra',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut');#ABRE [data-a=editR][data-v=r1]",'#modal [data-a=close]'],
 ['a_ejercicios',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut')",'[data-a=rtab][data-v=ej]'],
 ['a_rutinas',"ACTIONS.tab('entrenar');ACTIONS.rtab('ej')",'[data-a=rtab][data-v=rut]'],
 ['filtro',"ACTIONS.tab('entrenar');ACTIONS.rtab('ej')",'[data-a=grp]:nth-child(3)'],
 ['borra_item',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut');#ABRE [data-a=editR][data-v=r1]",'[data-a=rDel][data-v="0"]'],
 ['sube_item',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut');#ABRE [data-a=editR][data-v=r1]",'[data-a=rUp][data-v="1"]'],
 ['nueva',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut')",'[data-a=newrOpen]'],
 ['mas',"ACTIONS.tab('inicio')",'.fab'],
 ['pestania',"ACTIONS.tab('inicio')",'#nav [data-v=entrenar]'],
 ['empieza',"ACTIONS.tab('entrenar');ACTIONS.rtab('rut')",'[data-a=startR][data-v=r2]'],
 ['minimiza',"ACTIONS.tab('nutri');ACTIONS.startR('r2',{dataset:{}})",'[data-a=sessMin]'],
 ['serie_mas',"ACTIONS.startR('r2',{dataset:{}})",'[data-a=addSet][data-e="0"]'],
 ['serie_menos',"ACTIONS.startR('r2',{dataset:{}})",'[data-a=delSet][data-e="0"]'],
 ['elegir_ficha',"ACTIONS.startR('r2',{dataset:{}});#ABRE [data-a=pickEx]",'#pres .ex:nth-child(2)'],
 ['elegir_vuelve',"ACTIONS.startR('r2',{dataset:{}});#ABRE [data-a=pickEx];#ABRE #pres .ex:nth-child(2)",'[data-a=pickBack]'],
 /* con 'vivo' va en cámara lenta (10 veces) en vez de frenar: son varias animaciones encadenadas. JS: corre código en lugar de tocar */
 ['tema',"ACTIONS.tab('perfil')",'#view [data-a=theme]','vivo'],
 ['perfil',"ACTIONS.tab('inicio')",'#avatarSlot button','vivo'],
 ['carga',"ACTIONS.tab('inicio')","JS:const s=document.createElement('div');s.innerHTML=__sp;const n=s.firstElementChild;document.body.appendChild(n);render();Mov.arranca(n)",'vivo'],
 ['inicio_dibuja',"ACTIONS.tab('entrenar')",'#nav [data-v=inicio]','vivo'],
 ['nivel_dibuja',"ACTIONS.tab('inicio')",'#nav [data-v=niveles]','vivo'],
 ['mes',"ACTIONS.tab('entrenar');ACTIONS.tab('cal')",'[data-a=calMove]','vivo'],
 ['descanso',"ACTIONS.startR('r2',{dataset:{}})",'#sess [data-a=setDone]','vivo'],
 ['agua',"ACTIONS.tab('nutri')",'[data-a=water][data-v="1"]','vivo'],
 ['esqueleto',"ACTIONS.tab('inicio')","JS:const g=document.createElement('div');S.photos=1;document.querySelector('#view').insertAdjacentHTML('afterbegin',esqHTML(3)+esqHTML(3,'fotos'))",'vivo'],
 ['ficha_grafico',"ACTIONS.tab('entrenar');ACTIONS.rtab('ej');#ABRE #exres .ex:nth-child(1)","JS:const c=document.querySelector('#modal .chart');c&&c.scrollIntoView({block:'center'})",'vivo'],
];
(async()=>{const s=await L.serve(path.join(__dirname,'../..')),b=await L.browser(),mal=[];fs.mkdirSync(out,{recursive:true});
 const cola=C.filter(c=>!fil||new RegExp(fil).test(c[0]));
 const uno=async()=>{for(let c;(c=cola.shift());){const [n,pre,sel,vivo]=c,d=L.seed({theme:tema});d.settings.theme=tema;const p=await L.page(b,s.port,w,h,d,{rm:!!process.env.RM});
   await p.evaluate(()=>{try{db.settings.recapSeen=recapData().key;}catch(e){}save();S.modal=S.m2=null;render();});await p.waitForTimeout(500);const cuadros=[];
   const toca=x=>p.evaluate(q=>{const e=[...document.querySelectorAll(q)].find(y=>!y.closest('.leaving'));if(!e)throw new Error('no está '+q);S.layT=0;e.click();},x);
   try{for(const x of pre.split(/;(?=#ABRE|ACTIONS)/)){if(x.startsWith('#ABRE'))await toca(x.slice(6));else await p.evaluate(x);await p.waitForTimeout(650);}
    if(vivo){await p.evaluate(async()=>{window.__sp=((await(await fetch('index.html')).text()).match(/<div id="splash"[\s\S]*?<\/div>/)||[''])[0];const st=window.setTimeout,pn=performance.now.bind(performance),t0=pn(),an=Element.prototype.animate;window.setTimeout=(f,t,...a)=>st(f,(t||0)*10,...a);
      performance.now=()=>t0+(pn()-t0)/10;Element.prototype.animate=function(...a){const x=an.apply(this,a);x.playbackRate=.1;return x;};(function lento(){document.getAnimations().forEach(x=>{if(x.playbackRate===1)x.playbackRate=.1;});requestAnimationFrame(lento);})();});
     await p.evaluate(q=>{if(!q.startsWith('JS:')){const e=[...document.querySelectorAll(q)].find(y=>!y.closest('.leaving')&&y.offsetWidth);if(!e)throw new Error('no está '+q);S.layT=0;const r=e.getBoundingClientRect();if(r.bottom>innerHeight-90||r.top<0)e.scrollIntoView({block:'center'});e.click();}else (0,eval)('(()=>{'+q.slice(3)+'})()');},sel);
     const t0=Date.now();for(const t of T){const f=t0+t*10-Date.now();if(f>0)await p.waitForTimeout(f);cuadros.push((await p.screenshot()).toString('base64'));}}
    else{
    await p.evaluate(()=>{const st=window.setTimeout;window.__q=[];window.setTimeout=(f,t,...a)=>t>=100?(window.__q.push(f),0):st(f,t,...a);});
    /* lo que se toca tiene que verse: si no, sale con la entrada de siempre */
    await p.evaluate(q=>{const e=[...document.querySelectorAll(q)].find(y=>!y.closest('.leaving'));if(e){const r=e.getBoundingClientRect();if(r.bottom>innerHeight-90||r.top<60)e.scrollIntoView({block:'center'});}},sel);await p.waitForTimeout(150);
    /* se toca y se frena en el mismo instante: si no, las cortas ya terminaron */
    await p.evaluate(async q=>{const viejas=new Set(document.getAnimations());const e=[...document.querySelectorAll(q)].find(y=>!y.closest('.leaving'));if(!e)throw new Error('no está '+q);S.layT=0;e.click();await null;await null;
     window.__an=document.getAnimations().filter(a=>!viejas.has(a)&&a.effect.getComputedTiming().iterations!==Infinity);__an.forEach(a=>{a.pause();a.currentTime=0;});},sel);
    for(const t of T){await p.evaluate(t=>{__an.forEach(a=>{try{a.currentTime=t;}catch(e){}});return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},t);cuadros.push((await p.screenshot()).toString('base64'));}}
    const q=await b.newPage({viewport:{width:T.length*(w*.5+6),height:h*.5+4}});await q.setContent('<body style="margin:0;display:flex;gap:6px;background:#f0f">'+cuadros.map(x=>'<img style="height:'+h*.5+'px" src="data:image/png;base64,'+x+'">').join(''));await q.waitForTimeout(150);await q.screenshot({path:path.join(out,n+'.png')});await q.close();
   }catch(e){mal.push(n+': '+e.message.split('\n')[0]);}
   p.errs.forEach(e=>mal.push(n+': '+e));await p.context().close();}};
 await Promise.all(Array.from({length:4},uno));console.log(mal.length?mal.join('\n'):'sin errores');await b.close();s.close();process.exit(mal.length?1:0);})();
