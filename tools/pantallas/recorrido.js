// El camino de una persona, tocando la pantalla: ficha, visor, rutinas, entreno, ejercicios propios, tema y Perfil.
//   WK=1 node recorrido.js 390 664 [carpeta para las capturas]      con el motor de Safari
//   WK=1 node recorrido.js 390 664 munecos 0/2                      cada ejercicio con su dibujo en la ficha y en el visor (parte 0 de 2)
const L=require('./lib'),fs=require('fs');const W=+process.argv[2]||390,H=+process.argv[3]||664,M=process.argv[4]==='munecos',O=!M&&process.argv[4];
const DIR=process.env.APP||__dirname+'/../..';
(async()=>{const s=await L.serve(DIR),b=await L.browser(),p=await L.page(b,s.port,W,H,L.seed({}));const ev=(c,a)=>p.evaluate(c,a);let mal=0,k=0;
const ok=(n,c,x)=>{if(!c)mal++;console.log(c?'ok  ':'MAL ',n,c||x===undefined?'':JSON.stringify(x));},esp=n=>p.waitForTimeout(n||650);
const tap=async(q,n)=>{const l=p.locator(q).nth(n||0);await l.scrollIntoViewIfNeeded({timeout:6000});await l.tap({timeout:6000});await esp();};
const foto=async n=>{if(O){fs.mkdirSync(O,{recursive:true});await p.screenshot({path:O+'/'+String(++k).padStart(2,'0')+'_'+n+'.png'});}};
const st=()=>ev(()=>({m:S.modal&&(S.modal.t||S.modal),m2:S.m2&&S.m2.t,o:!!S.sessOpen,act:db.active&&db.active.name,tab:S.tab}));
await esp(1500);await ev(()=>{clearTimeout(S.recapT);S.modal=null;render();});await esp();
if(M){const [i,n]=(process.argv[5]||'0/1').split('/').map(Number),ids=(await ev(()=>EX.map(e=>e.id))).filter((_,j)=>j%n===i),f=[];
  for(const id of ids){const r=await ev(async id=>{const e=t=>new Promise(r=>setTimeout(r,t)),m=[];ACTIONS.exInfo(id);await e(90);const t=document.querySelector('#modal .tech-fig svg');
      if(!t||t.getBoundingClientRect().height<80)m.push('ficha sin dibujo');if(document.querySelector('#modal canvas'))m.push('hay un lienzo');
      ACTIONS.visor(id);await e(60);const g=()=>{const x=document.querySelector('#visFig svg');return x?x.outerHTML:'';},a=g();if(!a)m.push('visor sin dibujo');else{VIS.t+=VIS.tl.T*.4;visPaint();if(g()===a)m.push('el visor no se mueve');}
      closeLayer('m2');S.m2=null;S.modal=null;render();await e(30);return m;},id);if(r.length)f.push(id+': '+r.join(', '));}
  ok(ids.length+' ejercicios con su dibujo en la ficha y en el visor',!f.length,f);
}else{
  /* ficha y visor */
  await tap('#nav [data-v=entrenar]');await tap('#view [data-a=rtab][data-v=ej]');await foto('ejercicios');await tap('#exres .ex',0);await esp(500);ok('la ficha se abre',(await st()).m==='ex',await st());await foto('ficha');
  await tap('#modal .tech-fig');await esp(500);ok('el visor se abre encima',(await st()).m2==='visor',await st());await foto('visor');
  const caja=await p.locator('#visFig').boundingBox(),cam=()=>ev(()=>VIS.camK);const c0=await cam();
  await ev(async([x,y])=>{const f=document.getElementById('visFig'),e=(t,dx)=>{f.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:9,clientX:x+dx,clientY:y}));return new Promise(r=>setTimeout(r,30));};await e('pointerdown',0);for(let i=1;i<9;i++)await e('pointermove',i*12);await e('pointerup',96);},[caja.x+caja.width/3,caja.y+caja.height/2]);await esp(700);
  ok('el dibujo gira con el dedo',await cam()!==c0,[c0,await cam()]);await foto('visor_girado');await tap('#visCam');await esp(500);ok('vuelve a la vista recomendada',await cam()==='');
  await tap('#visPlay');ok('se pausa',await ev(()=>!VIS.play));await tap('#modal2 [data-a=close]');ok('el visor se cierra y queda la ficha',(z=>z.m==='ex'&&!z.m2)(await st()),await st());
  await tap('#modal [data-a=close]');ok('la ficha se cierra',!(await st()).m,await st());
  /* rutinas: editar series, cambiar, quitar y agregar un ejercicio */
  await tap('#view [data-a=rtab][data-v=rut]');await foto('rutinas');await tap('#view [data-a=editR][data-v=r1]');ok('la rutina se edita',(await st()).m==='routine',await st());
  await p.locator('#modal [data-i=item][data-e="0"][data-f=sets]').fill('5');await foto('rutina');await tap('#modal [data-a=rDel][data-v="3"]');await tap('#modal [data-a=pickEx]');await esp(500);
  await foto('elegir');await p.locator('#picker input').first().fill('sentadilla frontal');await esp(700);await tap('#picker [data-a=pickAdd]');if(await p.locator('#picker [data-a=pickDone]').count())await tap('#picker [data-a=pickDone]');
  await tap('#modal [data-a=rSave]');const it=await ev(()=>db.routines.find(r=>r.id==='r1').items.map(i=>i.ex+' '+i.sets));ok('quedan 5 series, sale uno y entra otro',it[0]==='bench 5'&&!it.some(x=>/lateral/.test(x))&&it.some(x=>/frontsquat/.test(x)),it);
  await tap('#view [data-a=editR][data-v=r3]');await tap('#modal [data-a=rDelAsk]');ok('la rutina se borra',await ev(()=>!db.routines.some(r=>r.id==='r3')));await tap('#toast button');ok('y se puede deshacer',await ev(()=>db.routines.some(r=>r.id==='r3')));
  /* ejercicio propio: crear, usar y borrar */
  await tap('#view [data-a=rtab][data-v=ej]');await tap('[data-a=newEx]');await p.locator('#modal2 input[type=text]').first().fill('Remo de prueba');await tap('#modal2 [data-a=cxSave]');
  const cx=await ev(()=>(db.customEx[0]||{}).id);ok('se crea un ejercicio propio',!!cx);await esp(400);await ev(id=>ACTIONS.exInfo(id),cx);await esp();await foto('propio');await tap('#modal [data-a=delEx]');await foto('confirmar');await tap('#modal2 [data-v="'+cx+'"], #modal2 .btn.bad');
  ok('se borra',await ev(()=>!db.customEx.length),await st());
  /* entreno: empezar, serie hecha, cambiar y quitar un ejercicio, terminar, editar y borrar el registro */
  await esp(500);await tap('#view [data-a=rtab][data-v=rut]');await tap('#view [data-a=startR][data-v=r1]');ok('el entreno empieza',(z=>z.o&&z.act)(await st()),await st());await esp(500);await foto('entreno');
  await tap('#sess [data-a=setDone]');ok('la serie queda hecha',await ev(()=>db.active.entries[0].sets.some(x=>x.done)));await foto('serie');
  const n0=await ev(()=>db.active.entries.length);await tap('#sess [data-a=exMenu]',1);await foto('menu');await tap('#modal2 [data-v=delEntry]');ok('se quita un ejercicio',await ev(()=>db.active.entries.length)===n0-1);
  await tap('#sess [data-a=exMenu]');await tap('#modal2 [data-v=exInfo]');ok('la técnica se ve en pleno entreno',await p.locator('#modal .tech-fig svg').count()>0,await st());await foto('tecnica');await tap('#modal [data-a=close]');
  await tap('#sess [data-a=sessMin]');ok('se achica',!(await st()).o);await foto('achicado');await ev(()=>{S.sessOpen=true;render();});await esp();
  const l0=await ev(()=>db.logs.length);await tap('#sess [data-a=sessFinish]');await foto('terminar');if((await st()).m2)await tap('#modal2 .btn.pri');await esp(900);ok('se guarda',await ev(()=>db.logs.length)===l0+1&&!(await st()).act,await st());await foto('resumen');
  await ev(()=>{S.modal=null;S.m2=null;render();});await esp();const lid=await ev(()=>db.logs.slice().sort((a,b)=>b.t-a.t)[0].id);await ev(id=>ACTIONS.editLog(id),lid);await esp();await foto('registro');ok('el registro se edita',(await st()).m==='logedit',await st());await tap('#modal [data-a=leSave]');
  await ev(id=>ACTIONS.delLog(id),lid);await esp();if((await st()).m2)await tap('#modal2 .btn.bad');ok('el registro se borra',await ev(id=>!db.logs.some(l=>l.id===id),lid));
  /* las pestañas, Perfil desde la foto y el tema */
  await ev(()=>{S.modal=null;S.m2=null;render();});await esp();for(const t of ['inicio','niveles','nutri']){await tap('#nav [data-v='+t+']');ok('pestaña '+t,(await st()).tab===t,await st());await foto(t);}
  await tap('#avatarSlot button');await esp(600);ok('Perfil se abre desde la foto',(await st()).tab==='perfil',await st());await foto('perfil');
  const t0=await ev(()=>effTheme());await tap('#view [data-a=theme]');await esp(800);ok('el tema cambia',await ev(()=>effTheme())!==t0);await foto('tema');await tap('#nav [data-v=inicio]');await foto('inicio_tema');
}
await esp(900);ok('nada queda a medias',await ev(()=>!document.querySelector('.mov-c,.leaving,.tema-c')&&!document.documentElement.classList.contains('hondo')&&!document.documentElement.classList.contains('locked')));
ok('nada de costado',await ev(()=>document.documentElement.scrollWidth<=innerWidth));
ok('sin errores',!p.errs.length,p.errs);console.log(L.WK?'Safari':'Edge',W+'x'+H,mal,'fallas');await b.close();s.close();process.exit(mal?1:0);})().catch(e=>{console.log('FALLO',e.message.slice(0,600));process.exit(1);});
