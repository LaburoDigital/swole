'use strict';
/* ============ Camino al próximo rango ============
   Con tus registros de las últimas 16 semanas: cuándo llegás al próximo rango si seguís igual, y qué rango te daría subir una marca.
   - Tendencia: la mediana de lo que subiste entre cada par de entrenos (un día malo o una marca suelta casi no la mueven).
   - Siempre un rango de meses, nunca un día: la punta optimista sigue derecho; la otra usa tu ritmo más lento y además se va frenando,
     porque cuanto más fuerte sos, más cuesta subir.
   - Si no hay con qué estimar (pocos entrenos, marca pareja, más de un año) lo dice, no inventa una fecha. */
const CAM={dias:112,min:4,span:21,fresco:28,freno:40,lejos:52};
const mediana=(l,q)=>{const s=l.slice().sort((a,b)=>a-b),i=(s.length-1)*(q==null?.5:q),k=Math.floor(i);return s[k]+(s[Math.min(s.length-1,k+1)]-s[k])*(i-k);};
/* a qué ritmo venís en un ejercicio. k: ok | nada | pocos | viejo | quieto */
function ritmo(id){
  const m=dataMemo(),h=today();if(!m.rit||m.ritD!==h){m.rit=new Map();m.ritD=h;}
  if(!m.rit.has(id))m.rit.set(id,ritmo0(id));return m.rit.get(id);
}
function ritmo0(id){
  const ex=exById(id),all=ex?e1Points(id):[],D=864e5,hoy=parseK(today()).getTime();
  if(!all.length)return{k:'nada'};
  if(hoy-all[all.length-1].t>CAM.fresco*D)return{k:'viejo'};
  const p=all.filter(x=>hoy-x.t<=CAM.dias*D).map(x=>({x:Math.round((x.t-hoy)/D)/7,y:x.y})),n=p.length,span=(p[n-1].x-p[0].x)*7;
  if(n<CAM.min||span<CAM.span)return{k:'pocos',faltan:Math.max(0,CAM.min-n)};
  const sl=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(p[j].x-p[i].x>=1)sl.push((p[j].y-p[i].y)/(p[j].x-p[i].x));
  if(!sl.length)return{k:'pocos',faltan:1};
  const med=mediana(sl),hoyY=mediana(p.map(q=>q.y-med*q.x)),best=Math.max(...all.map(q=>q.y));
  if(!(med>hoyY*.001))return{k:'quieto'};
  /* tope por semana: lo que sube alguien que recién empieza (2,5 % en pesas); en repeticiones los saltos son más grandes */
  const tope=hoyY*(ex.sk?.08:.025),m0=Math.min(med,tope);
  return{k:'ok',base:Math.min(best,hoyY),rap:Math.min(tope,Math.max(m0,Math.min(mediana(sl,.75),m0*1.6))),len:Math.max(m0*.5,Math.min(m0,mediana(sl,.25)))};
}
/* cuánto valdría tu marca dentro de t semanas, en la punta rápida o en la lenta */
const marcaEn=(r,t,lento)=>r.base+(lento?r.len*CAM.freno*(1-Math.exp(-t/CAM.freno)):r.rap*t);
/* semanas hasta una marca: [antes, después]; después null = no se sabe */
function semanasA(r,e){
  const g=e-r.base;if(g<=0)return[.5,3];
  const a=Math.max(.5,g/r.rap),q=g/(r.len*CAM.freno),b=q<1?-CAM.freno*Math.log(1-q):Infinity;
  return[a,b>CAM.lejos*1.5?null:Math.max(b,a+2)];
}
/* "entre marzo y abril" */
function mesesTxt(s){
  const f=w=>{const d=parseK(today());d.setDate(d.getDate()+Math.round(w*7));return d;},h=parseK(today()),a=f(s[0]),mes=d=>MESES[d.getMonth()]+((d-h)/864e5>330?' de '+d.getFullYear():'');
  if(s[1]==null)return 'no antes de '+mes(a);
  const b=f(s[1]);
  if(a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear())return a.getMonth()===h.getMonth()&&a.getFullYear()===h.getFullYear()?'este mes':'en '+mes(a);
  return 'entre '+(a.getFullYear()===b.getFullYear()?MESES[a.getMonth()]:mes(a))+' y '+mes(b);
}
/* cuándo llegás al nivel L en un ejercicio: {ok, txt (la frase entera), corto (para las listas)} */
function llegada(ex,L){
  const e=needE(ex,L);if(e==null||L>18)return null;
  const r=ritmo(ex.id),n='<b>'+lvlName(L)+'</b>';
  if(r.k==='nada')return null;
  if(r.k==='viejo')return{txt:'Hace más de 4 semanas que no lo hacés: volvé a registrarlo y te estimo la fecha.',corto:'Sin registros hace más de 4 semanas'};
  if(r.k==='pocos')return{txt:r.faltan?'Con '+plu(r.faltan,'entreno más','entrenos más')+' te estimo cuándo llegás.':'Necesito 3 semanas de registros para estimar cuándo llegás.',corto:r.faltan?'Fecha: con '+plu(r.faltan,'entreno más','entrenos más'):'Fecha: con 3 semanas de registros'};
  if(r.k==='quieto')return{q:1,txt:'Tu marca viene pareja: cuando vuelva a subir te estimo la fecha.',corto:'Tu marca viene pareja'};
  const s=semanasA(r,e);
  if(s[0]>CAM.lejos)return{txt:'A este ritmo falta más de un año para '+n+'.',corto:'Falta más de un año'};
  const t=mesesTxt(s);
  return{ok:1,txt:'A este ritmo llegás a '+n+' <b>'+t+'</b>.',corto:mayus(t)};
}
/* tus rangos si algunas marcas fueran otras: {id: marca}. No guarda nada */
function rangosCon(over){
  const l=rankedList().filter(x=>!(x.ex.id in over));
  Object.keys(over).forEach(id=>{const ex=exById(id);if(ex&&hasRank(ex)&&!noRank(id))l.push({ex,b:{e:over[id]},info:lvlInfo(ex,over[id])});});
  const gl=groupLevels0(l);return{gl,ov:overall0(gl)};
}
/* el rango general: cuándo, y qué ejercicio lo mueve más */
function caminoGeneral(){
  const m=dataMemo(),h=today();if(m.cg&&m.cgD===h)return m.cg;
  const ov=overall();if(!ov)return null;
  const out={ov,L:ov.L+1};m.cg=out;m.cgD=h;if(ov.L>=18)return out;
  const rs=rankedList().filter(x=>x.info.L>=0).map(x=>({x,r:ritmo(x.ex.id)})),ok=rs.filter(o=>o.r.k==='ok');
  /* la primera semana en que se cumple (partiendo al medio: son pocas cuentas, no una por semana) */
  const llega=(t,lento)=>{const o={};ok.forEach(q=>o[q.x.ex.id]=Math.max(q.x.b.e,marcaEn(q.r,t,lento)));const v=rangosCon(o).ov;return !!v&&v.L>=out.L;};
  const cuando=lento=>{let a=0,b=CAM.lejos*1.5;if(!llega(b,lento))return null;while(b-a>1){const t=Math.floor((a+b)/2);if(llega(t,lento))b=t;else a=t;}return b;};
  const n='<b>'+lvlName(out.L)+'</b>';
  if(!ok.length)out.txt=rs.some(o=>o.r.k==='pocos')?'Con unas semanas más de registros te estimo cuándo llegás.':'Cuando tus marcas vuelvan a subir te estimo cuándo llegás.';
  else{const a=cuando(false);
    if(a==null||a>CAM.lejos)out.txt='A este ritmo falta más de un año para '+n+'.';
    else{const b=cuando(true);out.ok=1;out.cuando=mesesTxt([a,b==null?null:Math.max(b,a+2)]);out.txt='A este ritmo llegás a '+n+' <b>'+out.cuando+'</b>.';}}
  /* subir un nivel en cada ejercicio: con cuál se mueve más el general */
  let top=null;rs.forEach(({x})=>{if(x.info.next==null)return;const e=needE(x.ex,x.info.next);if(e==null)return;const v=rangosCon({[x.ex.id]:e}).ov,d=v.L+v.pct-ov.L-ov.pct;if(d>.005&&(!top||d>top.d))top={ex:x.ex,L:x.info.next,d};});
  out.top=top;return out;
}
/* los ejercicios que cuentan para tu rango, del que está más cerca de subir al que está más lejos */
function cercaDeSubir(){
  const gl=groupLevels(),used=new Set([].concat(...Object.values(gl).filter(Boolean).map(x=>x.used.map(e=>e.id))));
  return rankedList().filter(x=>used.has(x.ex.id)&&x.info.next!=null).map(x=>({ex:x.ex,L:x.info.next,gap:1-clamp(x.info.pct,0,1)})).sort((a,b)=>a.gap-b.gap);
}
const etaHTML=(l,corto)=>l?'<span class="cam-eta'+(l.ok?' ok':'')+'">'+ic(l.ok?'cal':'info',14)+'<span>'+(corto?l.corto:l.txt)+'</span></span>':'';

/* ---- ¿Y si subís la marca? ---- */
/* qué mueve la barra: kilos (con las repeticiones que elijas) o, en habilidades, repeticiones o segundos */
const simKg=ex=>!ex.sk;
const simE=(ex,d)=>simKg(ex)?e1(ex,d.v,d.reps):d.v;
const simBase=ex=>(ex.bw||0)*((db.profile&&db.profile.weight)||75);
const kgDe=(ex,e,reps)=>e/(1+Math.min(reps,15)/30)-simBase(ex);
/* extremos de la barra: de tu marca de hoy a 4 niveles más */
function simLims(ex,d){
  const b=bestE1(ex.id),L=b?Math.max(-1,levelIdx(ex,b.e)):firstL(ex)-1;
  if(!simKg(ex)){const lo=b?Math.max(1,Math.floor(b.e+1e-9)):1;let hi=0;for(let k=Math.min(18,L+4);k>L&&!hi;k--)hi=needE(ex,k)||0;return{lo,hi:Math.max(hi,lo+5),st:1};}
  const st=kgStep(ex),k0=b?kgDe(ex,b.e,d.reps):kgDe(ex,thr(ex,0)*.6,d.reps),lo=Math.max(0,b&&+b.reps===d.reps?+b.kg||0:Math.floor(k0/st+1e-6)*st);
  const hi=Math.min(500,Math.ceil(kgDe(ex,thr(ex,Math.min(18,L+4)),d.reps)/st)*st);
  return{lo,hi:lo+Math.max(4,Math.ceil((hi-lo)/st-1e-6))*st,st};
}
function simNew(id){
  const ex=exById(id),b=bestE1(id),d={reps:simKg(ex)?(b?clamp(+b.reps||5,1,12):5):0};
  const m=simLims(ex,d),L=b?Math.max(-1,levelIdx(ex,b.e)):firstL(ex)-1;
  /* arranca en lo que pide el próximo nivel: lo primero que se ve es la respuesta */
  d.v=m.lo;if(L<18)simIr(ex,d,L+1);return d;
}
/* lleva la barra a la marca justa de un nivel */
function simIr(ex,d,L){
  const m=simLims(ex,d),e=needE(ex,L);if(e==null)return;
  let v=simKg(ex)?m.lo+Math.ceil((kgDe(ex,e,d.reps)-m.lo)/m.st-1e-6)*m.st:e;d.v=clamp(v,m.lo,m.hi);
}
const simTxt=(ex,d)=>simKg(ex)?(ex.bw?'+':'')+num(d.v,2)+' kg'+(ex.ph?' c/u':''):plu(d.v,ex.time?'segundo':'repetición',ex.time?'segundos':'repeticiones');
/* la barra pintada con el color de cada rango que atraviesa */
function simTrack(ex,d,m){
  const N=60,st=[];let c0=null;for(let i=0;i<=N;i++){const v=m.lo+(m.hi-m.lo)*i/N,L=levelIdx(ex,simE(ex,{v,reps:d.reps})),c=L<0?'var(--muscle)':lvlColor(L);if(c!==c0){const p=(i/N*100).toFixed(1)+'%';if(c0)st.push(c0+' '+p);st.push(c+' '+p);c0=c;}}
  st.push(c0+' 100%');return 'linear-gradient(90deg,'+st.join(',')+')';
}
const simPct=(d,m)=>clamp((d.v-m.lo)/(m.hi-m.lo),0,1);
/* lo que cambia al mover la barra */
function simOut(d){
  const ex=exById(d.id),b=bestE1(d.id),e=Math.max(b?b.e:0,simE(ex,d)),L=Math.max(-1,levelIdx(ex,e)),L0=b?Math.max(-1,levelIdx(ex,b.e)):-1;
  const off=noRank(d.id),sim=off?null:rangosCon({[d.id]:e}),gl=groupLevels(),ov=overall(),g=groupOf(ex);
  const niv=x=>x?Math.min(18,Math.floor(x.v)):-1;
  const fila=(t,a,z)=>'<div class="cam-r'+(z>a?' up':'')+'">'+badge(z,42)+'<span><small>'+t+'</small><b>'+lvlName(z)+'</b><em>'+(z>a?(a<0?'Tu primer rango':'Hoy: '+lvlName(a)):'Igual que hoy')+'</em></span></div>';
  const p=pctStronger(ex,e),l=e>(b?b.e:0)+1e-6&&b?llegadaA(ex,e):null;
  return '<div class="cam-rs">'+fila('Ejercicio',L0,L)+(sim?fila(g,niv(gl[g]),niv(sim.gl[g]))+fila('General',ov?ov.L:-1,sim.ov?sim.ov.L:-1):'')+'</div>'+
   (p!=null?'<p class="mut sm-t">Con esa marca serías más fuerte que el <b>'+p+' %</b> de '+whoTxt()+' (estimado).</p>':'')+
   (l?'<p class="sm-t">'+etaHTML(l)+'</p>':'')+(off?'<p class="mut sm-t">Elegiste que este ejercicio no cuente para tu nivel: no mueve tu grupo ni el general.</p>':'');
}
/* cuándo llegás a una marca cualquiera (no a un nivel) */
function llegadaA(ex,e){
  const r=ritmo(ex.id);if(r.k!=='ok')return null;const s=semanasA(r,e);
  return s[0]>CAM.lejos?{txt:'A este ritmo falta más de un año para esa marca.'}:{ok:1,txt:'A este ritmo llegás a esa marca <b>'+mesesTxt(s)+'</b>.'};
}
/* la ventana: dónde estás, cuándo llegás y la barra */
function caminoHTML(d){
  const ex=exById(d.id);if(!ex||!hasRank(ex)||!db.profile)return '';
  const b=bestE1(d.id),cur=curV(ex),L0=cur<0?-1:Math.floor(cur),nx=L0<0?firstL(ex):L0+1,m=simLims(ex,d);d.v=clamp(d.v,m.lo,m.hi);
  const go=[];for(let k=nx;k<=18&&go.length<3;k++){const e=needE(ex,k);if(e!=null&&e<=simE(ex,{v:m.hi,reps:d.reps})+1e-6)go.push(k);}
  const rp=simKg(ex)?[1,3,5,8,10].concat([1,3,5,8,10].includes(d.reps)?[]:[d.reps]).sort((x,y)=>x-y):[];
  const has=goalAct().find(g=>g.ex===d.id);
  return '<div class="row">'+badge(L0,56)+'<div class="grow"><h3 class="cam-h">'+esc(ex.n)+'</h3><span class="sm-t">'+lvlSpan(L0)+'<span class="mut">'+(b?' · '+setTxt(ex,b):' · sin marcas todavía')+'</span></span></div></div>'+
   (nx<=18?'<div class="cam-nx"><span>Para <b>'+lvlName(nx)+'</b>: '+esc(needTxt(ex,nx))+'</span>'+etaHTML(llegada(ex,nx))+'</div>':'<p class="cam-nx">Nivel máximo alcanzado.</p>')+
   '<div class="cam-sim"><h4>¿Y si subís la marca?</h4><div class="cam-v"><button class="ib" data-a="camPaso" data-v="-1" aria-label="Menos">'+ic('minus',20)+'</button><div><b id="camV"'+(simKg(ex)?'':' class="rp"')+'>'+simTxt(ex,d)+'</b>'+(simKg(ex)?'<small>'+(ex.bw?'extra ':'')+'× '+plu(d.reps,'repetición','repeticiones')+'</small>':'<small>seguid'+(ex.time?'os':'as')+'</small>')+'</div><button class="ib" data-a="camPaso" data-v="1" aria-label="Más">'+ic('plus',20)+'</button></div>'+
   '<div class="cam-sl" id="camSl" data-noswipe style="--p:'+simPct(d,m).toFixed(4)+';--trk:'+simTrack(ex,d,m)+'"><input type="range" min="'+m.lo+'" max="'+m.hi+'" step="'+m.st+'" value="'+d.v+'" data-i="cam" aria-label="Marca a probar" aria-valuetext="'+simTxt(ex,d)+'"></div>'+
   (go.length?'<div class="cam-go"><span class="mut sm-t">Ir a</span>'+go.map(k=>'<button class="chip sm" data-a="camIr" data-v="'+k+'">'+lvlName(k)+'</button>').join('')+'</div>':'')+
   (rp.length?'<div class="cam-rep"><span class="mut sm-t">Repeticiones</span><div class="seg">'+rp.map(r=>'<button class="'+(r===d.reps?'on':'')+'" data-a="camReps" data-v="'+r+'" aria-pressed="'+(r===d.reps)+'">'+r+'</button>').join('')+'</div></div>':'')+
   '<div id="camOut" aria-live="polite">'+simOut(d)+'</div></div>'+
   (nx>18?'':has?'<p class="fd-ok">'+ic('flag',15)+' Tu objetivo: '+lvlName(has.L)+'</p>':'<button class="btn pri wide" data-a="goalAdd" data-v="'+d.id+'" data-l="'+nx+'">'+ic('flag',16)+' Fijar '+lvlName(nx)+' como objetivo</button>');
}
/* mover la barra redibuja solo los números (la hoja no se rearma con cada paso del dedo) */
function camMueve(v){
  const d=S.m2&&S.m2.t==='camino'&&S.m2.d;if(!d)return;
  const ex=exById(d.id),m=simLims(ex,d),n=clamp(m.lo+Math.round((v-m.lo)/m.st)*m.st,m.lo,m.hi);if(n===d.v)return;d.v=n;
  const sl=$('#camSl'),V=$('#camV'),o=$('#camOut');
  if(sl){sl.style.setProperty('--p',simPct(d,m).toFixed(4));const i=sl.querySelector('input');if(i){i.value=n;i.setAttribute('aria-valuetext',simTxt(ex,d));}}
  if(V)V.textContent=simTxt(ex,d);if(o)o.innerHTML=simOut(d);
}
/* en el iPhone el control nativo solo se mueve si agarrás la bolita justo: acá anda en toda la barra. De arriba a abajo sigue scrolleando la hoja */
(()=>{let id=null,x0=0,y0=0,va_=false;
  const va=e=>{const sl=$('#camSl'),d=S.m2&&S.m2.d;if(!sl||!d)return;const r=sl.getBoundingClientRect(),m=simLims(exById(d.id),d);camMueve(m.lo+clamp((e.clientX-r.left-14)/(r.width-28),0,1)*(m.hi-m.lo));};
  document.addEventListener('pointerdown',e=>{const sl=e.target.closest&&e.target.closest('#camSl');if(!sl)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;
    /* con el dedo espera a ver para dónde va: si es para scrollear, la marca no cambia */
    va_=e.pointerType!=='touch';sl.classList.add('on');try{sl.setPointerCapture(id);}catch(x){}if(va_)va(e);});
  document.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!va_&&Math.abs(e.clientX-x0)>5)va_=true;if(va_)va(e);},{passive:true});
  const fin=e=>{if(e.pointerId!==id)return;if(e.type==='pointerup'&&(va_||Math.abs(e.clientY-y0)<8))va(e);id=null;const sl=$('#camSl');if(sl)sl.classList.remove('on');};
  document.addEventListener('pointerup',fin);document.addEventListener('pointercancel',fin);
})();

/* ---- Nivel → Progreso: rango general, tus objetivos y los que te convienen, en una sola tarjeta ---- */
function camRow(ex,L,o){
  const pr=Math.round((o.pct||0)*100);
  return '<div class="goal-row'+(o.done?' done':'')+(o.sug?' sug':'')+'"><button class="cam-row" data-a="camOpen" data-v="'+ex.id+'">'+badge(L,40)+'<span class="grow"><span><b>'+esc(shortN(ex.n))+'</b> → '+lvlSpan(L)+'</span>'+
   '<span class="bar"><i style="width:'+(o.done?100:pr)+'%;background:'+lvlColor(L)+'"></i></span>'+
   '<span class="mut sm-t">'+(o.done?'¡Cumplido el '+esc(shortDate(parseK(o.done).getTime()))+'!':(o.why?esc(o.why)+' · ':'Necesitás: ')+esc(needTxt(ex,L)))+'</span>'+(o.done?'':etaHTML(llegada(ex,L),1))+'</span></button>'+o.btn+'</div>';
}
