/* El muñeco 3D (el maniquí de swole-3d) dentro de la app. En la ficha y en el visor ocupa el lugar de la figura dibujada, solo en los
   ejercicios de M3D_EJ. Mientras carga se ve un aro; la figura dibujada queda solo si el celu no puede (sin WebGL, sin conexión la primera
   vez o muy lento). v124 (Juan: "aparece una imagen fantasma por un segundo de lo de antes"): antes se veía la figura dibujada y después
   la reemplazaba el muñeco. Hay un solo motor, que dibuja afuera de la pantalla (A.cv); cada ventana tiene su lienzo (A.ln) y recibe la copia.
   Mudar el lienzo del motor de una ventana a otra dejaba el visor vacío en el motor de Safari.
   La lista de abajo la escribe tools/m3d/hornear.js: qué músculos trabajan (p más, s ayudan, e sostienen) y la huella de cada archivo. */
/*<horno>*/
const M3D_ARCH={"motor.js":"d92a9ad0","cuerpo.bin":"b3fc0627","squat.bin":"82c27561","frontsquat.bin":"526269b0","bench.bin":"7526cf46","incbench.bin":"ce8c6087","pullup.bin":"38736395","chinup.bin":"7e74193d","pushup.bin":"4171f184","crunch.bin":"d1b54e2e","airsquat.bin":"1e2e11e4","pistol.bin":"91350c04","freehspu.bin":"02b4c076","fullpl.bin":"cdd0a590","burpee.bin":"7b35510e","benchdip.bin":"ca9b3ccd","sentado.bin":"a91d33d8","dormido.bin":"f750eda8","levanta.bin":"0cca9de3","parado.bin":"29c34158","fullfl.bin":"107c06e8"};
const M3D_EJ={
  squat:{"p":["cuadriceps","gluteos","aductores"],"s":["lumbar","isquios","abs","oblicuos"],"e":["trapSup","trapMed","dorsales","gemelos","antebrazos"]},
  frontsquat:{"p":["cuadriceps","gluteos"],"s":["aductores","abs","trapMed","lumbar"],"e":["trapSup","deltAnt","oblicuos","isquios","gemelos","antebrazos"]},
  bench:{"p":["pecho","triceps","deltAnt"],"s":["pechoAlto"],"e":["trapMed","dorsales","antebrazos","biceps"]},
  incbench:{"p":["pechoAlto","deltAnt","triceps"],"s":["pecho"],"e":["trapMed","dorsales","antebrazos","biceps"]},
  pullup:{"p":["dorsales"],"s":["biceps","trapMed","deltPost","antebrazos"],"e":["pecho","lumbar","oblicuos","abs"]},
  chinup:{"p":["dorsales","biceps"],"s":["pecho","trapMed","antebrazos","deltPost"],"e":["lumbar","oblicuos","abs"]},
  pushup:{"p":["pecho","triceps","deltAnt"],"s":["pechoAlto","abs"],"e":["oblicuos","gluteos","cuadriceps"]},
  crunch:{"p":["abs"],"s":["oblicuos"],"e":[]},
  airsquat:{"p":["cuadriceps","gluteos"],"s":["aductores"],"e":["lumbar","abs","isquios","gemelos"]},
  pistol:{"p":["cuadriceps","gluteos"],"s":["aductores"],"e":["lumbar","abs","isquios","gemelos"]},
  freehspu:{"p":["deltAnt","triceps"],"s":["deltLat","trapSup","pechoAlto"],"e":["abs","oblicuos","gluteos"]},
  fullpl:{"p":["deltAnt","pecho"],"s":["biceps","abs","trapMed"],"e":["oblicuos","gluteos","lumbar"]},
  burpee:{"p":["cuadriceps","gluteos","pecho"],"s":["triceps","deltAnt","abs"],"e":["gemelos","lumbar"]},
  benchdip:{"p":["triceps"],"s":["deltAnt","pecho"],"e":[]},
  sentado:{"p":[],"s":[],"e":[]},
  dormido:{"p":[],"s":[],"e":[]},
  levanta:{"p":[],"s":[],"e":[]},
  parado:{"p":[],"s":[],"e":[]},
  fullfl:{"p":["dorsales","abs"],"s":["trapMed","deltPost","triceps"],"e":["oblicuos","gluteos","lumbar"]}
};
/*</horno>*/
/* va afuera del bloque para que no se pierda al volver a hornear: en la sentadilla los isquios solo sostienen, no crecen (Kubo 2019). Falta pasarlo a swole-3d */
{const m=M3D_EJ.squat;m.s=m.s.filter(k=>k!=='isquios');if(!m.e.includes('isquios'))m.e.push('isquios');}
const M3D=(()=>{
  const A={m:null,cv:null,ln:null,cx:null,fl:null,slot:null,id:'',est:'',raf:0,t0:0,ult:0,dpr:0,ms:[],cae:0,bus:0,cam:null,zoom:1,w:0,h:0};
  /* de los músculos finos del muñeco a los grupos de la app (los que se leen en la ficha y se pintan en el mapa) */
  const GR={pechoAlto:'pecho',deltAnt:'hombros',deltLat:'hombros',deltPost:'hombros',trapSup:'trapecio',trapMed:'trapecio'},MEM=new Map();
  function musc(id){let r=MEM.get(id);if(r)return r;const m=M3D_EJ[id],g=l=>[...new Set(l.map(k=>GR[k]||k))],p=g(m.p);r={p,s:g(m.s).filter(k=>!p.includes(k))};MEM.set(id,r);return r;}
  const hay=id=>!!M3D_EJ[id];
  const KL='swole.m3dlento',lento=()=>{try{return Date.now()-(+localStorage.getItem(KL)||0)<7*864e5;}catch(e){return false;}};
  const puede=()=>A.est!=='no'&&typeof DecompressionStream==='function'&&typeof WebGL2RenderingContext==='function'&&!lento();
  const url=f=>new URL('m3d/'+f+'?h='+M3D_ARCH[f],document.baseURI).href,baja=f=>fetch(url(f)).then(r=>{if(!r.ok)throw new Error(f+' '+r.status);return r.arrayBuffer();});
  /* no se pudo cargar: por medio minuto se muestra la figura dibujada y después se vuelve a intentar */
  const FALLO=new Map(),espera=id=>hay(id)&&puede()&&!(Date.now()-(FALLO.get(id)||0)<3e4);
  let motor=null;const EJP=new Map();
  function cargar(id){
    if(!motor){motor=(async()=>{const cv=document.createElement('canvas');const [mod,b]=await Promise.all([import(url('motor.js')),baja('cuerpo.bin')]);
        const m=await mod.crear(cv,b);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();apagar(++A.cae>1);});A.cv=cv;A.m=m;return m;})();motor.catch(()=>{motor=null;});}
    let p=EJP.get(id);if(!p){p=Promise.all([motor,baja(id+'.bin')]).then(([m,b])=>m.sumar(id,b,M3D_EJ[id]));EJP.set(id,p);p.catch(()=>EJP.delete(id));}return p;}
  /* vuelve a la figura dibujada: el celu cortó el 3D (se puede volver a intentar) o no da para moverlo (del todo) */
  function apagar(ya){const s=A.slot,id=A.id;cancelAnimationFrame(A.raf);A.raf=0;if(A.ln)A.ln.remove();A.m=A.cv=A.ln=A.cx=A.fl=A.slot=null;motor=null;EJP.clear();if(ya)A.est='no';if(s&&s.isConnected)dibujada(s,id);}
  function dibujada(s,id){s.classList.remove('m3d-on');s.dataset.dib='1';s.querySelectorAll('.m3d-esp').forEach(x=>x.remove());if(s.id==='visFig'){s.dataset.q='';if(typeof visPaint==='function')visPaint();}
    else if(!s.querySelector('svg.tq'))s.insertAdjacentHTML('afterbegin',techSVG(techOf(exById(id))));}
  /* el lugar donde va: el visor si está abierto; si no, la ficha de la capa de más arriba. Las que se están cerrando no cuentan */
  const busca=()=>[...document.querySelectorAll('[data-m3d]')].filter(s=>!s.closest('.leaving')).pop()||null;
  function buscar(){A.bus=0;const s=busca();repone();if(s===A.slot&&(!s||A.ln.parentNode===s&&A.id===s.dataset.m3d)){correr();return;}
    if(!s){suelta();return;}const id=s.dataset.m3d;if(s.dataset.dib)return;if(!espera(id)){if(s.querySelector('.m3d-esp'))dibujada(s,id);return;}
    if(A.m&&A.m.tiene(id)){poner(s,id);return;}
    /* con mala conexión no queda esperando: a los 6 segundos va la figura dibujada, y ya no cambia hasta volver a entrar */
    if(!s.dataset.esp){s.dataset.esp='1';setTimeout(()=>{if(s.isConnected&&s.querySelector('.m3d-esp'))dibujada(s,id);},6000);}
    cargar(id).then(()=>{if(s.isConnected&&busca()===s&&A.m&&!s.dataset.dib)poner(s,id);else pedir();}).catch(()=>{FALLO.set(id,Date.now());if(s.isConnected&&!s.dataset.dib)dibujada(s,id);});}
  function pedir(){if(!A.bus&&typeof requestAnimationFrame==='function')A.bus=requestAnimationFrame(buscar);}
  /* el lugar que se deja conserva su lienzo con el último cuadro */
  function suelta(){if(!A.slot)return;if(!A.vis)A.xf=A.x||0;A.slot=null;cancelAnimationFrame(A.raf);A.raf=0;}
  /* si la ficha se volvió a dibujar (al abrir el visor encima), recupera su lienzo: nunca queda vacía ni muestra otra cosa */
  function repone(){const f=A.fl;if(!f||f.cv.isConnected)return;const s=[...document.querySelectorAll('[data-m3d="'+f.id+'"]')].filter(x=>x.id!=='visFig'&&!x.dataset.dib&&!x.querySelector('.m3d-cv')).pop();if(s){f.cv.classList.remove('entra');cuelga(s,f.cv);}}
  function cuelga(s,c){s.querySelectorAll('svg.tq,.m3d-esp').forEach(x=>x.remove());s.prepend(c);s.classList.add('m3d-on');}
  const claro=()=>{const t=document.documentElement.dataset.theme;return t?t==='light':!matchMedia('(prefers-color-scheme: dark)').matches;};
  function poner(s,id){suelta();A.slot=s;A.vis=s.id==='visFig';A.m.elegir(id);A.m.tema(claro());const t=performance.now();
    /* la ficha sigue desde donde había quedado */
    if(A.id!==id){A.t0=0;A.id=id;}else if(!A.vis)A.t0=t-(A.xf||0)*2800;
    let c=s.querySelector('.m3d-cv');if(!c){c=document.createElement('canvas');c.className='m3d-cv'+(s.querySelector('.m3d-esp')&&s.dataset.esp?' entra':'');c.setAttribute('aria-hidden','true');cuelga(s,c);}
    A.ln=c;A.cx=c.getContext('2d');if(!A.vis)A.fl={id,cv:c};A.cam=null;A.w=0;medir();
    A.ms=[];A.ult=0;if(A.vis)visPaint();else{pinta(fase(t));correr();}}
  function medir(){const w=A.slot.clientWidth,h=A.slot.clientHeight;if(!w||!h)return false;if(!A.dpr)A.dpr=Math.min(devicePixelRatio||1,2);if(w!==A.w||h!==A.h){A.w=w;A.h=h;A.m.tam(w,h,A.dpr);}return true;}
  function pinta(x,cam){if(!A.m||!A.slot||!medir())return;A.x=x;A.cam=cam||A.cam||A.m.vista(A.id);A.m.pintar(x,A.cam);
    const g=A.cv,c=A.ln;if(c.width!==g.width||c.height!==g.height){c.width=g.width;c.height=g.height;}A.cx.globalCompositeOperation='copy';A.cx.drawImage(g,0,0);}
  const fase=t=>{if(!A.t0)A.t0=t;return (t-A.t0)/2800%1;};
  /* si va a los saltos, primero baja la nitidez; si ni así, vuelve la figura dibujada y no insiste por una semana */
  function ritmo(t){const d=t-A.ult;A.ult=t;if(d>400||d<=0)return;A.ms.push(d);if(A.ms.length<40)return;const m=A.ms.slice(10).sort((a,b)=>a-b)[15];A.ms=[];if(m<55)return;
    if(A.dpr>1){A.dpr=1;A.w=0;}else{try{localStorage.setItem(KL,Date.now());}catch(e){}apagar(true);}}
  /* en la ficha se mueve solo (30 cuadros por segundo); en el visor manda el visor (visPaint) */
  function correr(){if(!A.raf&&A.slot&&!A.vis)A.raf=requestAnimationFrame(paso);}
  let par=0;
  function paso(t){A.raf=0;if(!A.slot||A.vis)return;if(!A.slot.isConnected||A.slot.closest('.leaving')){pedir();return;}A.raf=requestAnimationFrame(paso);
    if(document.hidden){A.ult=0;return;}ritmo(t);if(!A.slot||t-par<30)return;const r=A.slot.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;par=t;pinta(fase(t));}
  /* el momento de la vuelta (0 a 1) para un momento del visor: la subida y la bajada no son iguales (el cuerpo se balancea) */
  const inv=u=>.5-Math.sin(Math.asin(1-2*Math.min(1,Math.max(0,u)))/3);
  function momento(tl,t){const s=tl.segs.find(x=>t<x.t0+x.dur)||tl.segs[tl.segs.length-1],p=Math.min(1,Math.max(0,(t-s.t0)/s.dur));if(s.u0===s.u1)return s.u0>.5?.45+.1*p:0;const u=inv(visU(tl,t))*.45;return s.u1>s.u0?u:1-u;}
  /* en el visor, dos dedos acercan o alejan (uno solo gira: js/visor.js) */
  if(typeof document!=='undefined'&&document.addEventListener){const D=new Map();let d0=0,z0=1;const dist=()=>{const [a,b]=[...D.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])||1;};
    document.addEventListener('pointerdown',e=>{if(!A.vis||!A.slot||!A.slot.contains(e.target))return;D.set(e.pointerId,[e.clientX,e.clientY]);if(D.size===2){d0=dist();z0=A.zoom;}});
    document.addEventListener('pointermove',e=>{if(!D.has(e.pointerId))return;D.set(e.pointerId,[e.clientX,e.clientY]);if(D.size!==2)return;VIS.rot=null;A.zoom=Math.min(1.6,Math.max(.4,z0*d0/dist()));visCamBtn();visPaint();});
    const f=e=>D.delete(e.pointerId);document.addEventListener('pointerup',f);document.addEventListener('pointercancel',f);}
  return{hay,musc,pedir,espera,A,
    enVisor:()=>!!(A.slot&&A.vis&&A.slot.isConnected&&A.id===VIS.id),
    /* si ya está cargado, se pone en el momento, antes de que la pantalla se vea */
    ya(){if(A.m)buscar();else pedir();},
    visor(){const t=performance.now();if(VIS.play&&!VIS.rot&&!VIS.drag&&t-par<28)return;par=t;ritmo(t);if(!A.slot)return;pinta(momento(VIS.tl,VIS.t),Object.assign({},VIS.cam||A.m.vista(A.id),{zoom:A.zoom}));},
    quieto(){A.ult=0;A.ms=[];},vista:id=>A.m.vista(id)};
})();
/* una sola lista de músculos por ejercicio: la del muñeco (revisada con fuentes) manda en la ficha, el mapa y la figura dibujada.
   El volumen semanal y los rangos siguen usando la de EX */
{const m0=MK.muscDe;MK.muscDe=(D,id)=>M3D.hay(id)?M3D.musc(id):m0(D,id);
 const c0=mapColOf,h0=chipsMus,de=ex=>M3D.hay(ex.id)?M3D.musc(ex.id):ex;mapColOf=ex=>c0(de(ex));chipsMus=ex=>h0(de(ex));
 const t0=techCard,v0=techSVG;let sin='';techSVG=function(k,stat){return sin&&!stat?'<span class="m3d-esp"></span>':v0(k,stat);};
 techCard=function(ex){if(!ex||!M3D.hay(ex.id))return t0(ex);let h;sin=M3D.espera(ex.id)?ex.id:'';try{h=t0(ex);}finally{sin='';}if(!h)return h;M3D.pedir();return h.replace('<div class="tech">','<div class="tech tech-m3d">').replace('class="tech-fig"','class="tech-fig" data-m3d="'+ex.id+'"');};
 const d0=exDetail;exDetail=function(id){const h=d0(id);return M3D.hay(id)?'<div class="m3d-vio">'+h.replace('los músculos principales; en rosa, los secundarios.','los músculos que más trabajan; en rosa, los que ayudan.')+'</div>':h;};
 const r0=renderModal;renderModal=function(){r0();if(M3D.A.slot||document.querySelector('[data-m3d]'))M3D.ya();};}
