/* SW-13: las poses 3D (js/macaco3d.js). Medidas en las unidades del dibujo (la figura parada mide ~87; 1 unidad ≈ 2 cm). Piso en y = 0;
   la figura mira hacia +z; x = su izquierda. Cada lado: G (mano) o barra (la mano en la barra, a esa distancia del centro), mano (dirección
   de la mano, si no sigue al antebrazo), codo (hacia dónde apunta), A (tobillo), rodilla (hacia dónde apunta) y pie (la punta).
   Etapa 1.5: cada pose sigue su ficha de técnica (.equipo/SW-13/tecnica/; los números en tests/fichas3d.js): columna, pelvis, escápulas,
   ancho del agarre y ángulos por fase. */
/* las palancas de una máquina de empuje: salen del eje de atrás, pasan por afuera de los hombros y terminan en la manija de cada mano */
const palancas3=(x,y,z)=>[{t:'linea',a:[x,y,z],b:[-x,y,z],w:3}].concat(...[['GL',1],['GR',-1]].map(([g,m])=>[{t:'cable',a:[m*x,y,z],a2:g,mas:[m*7,0,0],cls:'tq-lv',w:3,sinPolea:1},{t:'linea',rel:g,a:[m*7,0,0],b:[m*-3,0,0],w:2.6,cls:'tq-lv'}]));
(()=>{
  const nz=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l);},D=M3.DEFS;
  /* los dos lados a la vez: f(m) con m = 1 para la izquierda (+x) y -1 para la derecha */
  const lados=f=>({L:f(1),R:f(-1)});
  /* ---- sentadilla con barra alta (lote 3 #42): la barra sobre el trapecio, debajo de la nuca; agarre 1,8× los hombros con los codos
     abajo y atrás; pies al ancho de los hombros con 20° de apertura y las rodillas hacia la punta; columna y pelvis neutras ---- */
  {const pie=m=>({A:[m*9,1.8,0],pie:[m*.34,0,.94],rodilla:[m*.4,0,1],barra:16,palma:1.5,codo:[m*.3,-1,-.6]});
    D.squat={cam:{yaw:35,pitch:15},barra:{largo:37,discos:[[32,8.5]]},apoyo:['pies'],
      eq:[{t:'piso',c:[0,0,1],r:26,sombras:['AL','AR']}],
      A:Object.assign({P:[0,40.3,-1],up:nz([0,1,.12]),fwd:[0,0,1],head:nz([0,1,.16]),bar:{off:[0,-2.5,-5.6]}},lados(pie)),
      fases:[Object.assign({u:.5,P:[0,30.6,-5.6],up:nz([0,1,.42]),fwd:[0,0,1],head:nz([0,1,.26]),bar:{off:[0,-2.5,-5.6]}},lados(pie))],
      B:Object.assign({P:[0,18.5,-9.5],up:nz([0,.819,.574]),fwd:[0,0,1],head:nz([0,1,.36]),bar:{off:[0,-2.5,-5.6]}},lados(pie))};}
  /* ---- press de banca (lote 1 #1): acostado boca arriba (la cabeza hacia -z) con arco leve (lumbar y dorsal −12), escápulas retraídas
     y deprimidas, agarre 2× los hombros; abajo la barra toca la parte baja del esternón con el codo a ~95° y a ~60° del torso y el
     antebrazo vertical; arriba, brazos estirados sobre el hombro; pies en el piso con las rodillas a ~85° ---- */
  {const TAPA=19,Y=TAPA+5.5,tec={columna:{lumbar:-12,dorsal:-12},pelvis:5,escapulas:{pro:-12,elev:-8}};
    const pie=m=>({A:[m*13,1.8,17],pie:[m*.25,0,1],rodilla:[m*.35,1,.6],barra:18.5,palma:1.5,codo:[m*.8,-1,.45]});
    D.bench={cam:{yaw:130,pitch:30},banco:TAPA,barra:{largo:36,discos:[[31,8]]},apoyo:['pies'],
      eq:[{t:'piso',c:[0,0,-12],r:30,sombras:['AL','AR']},
        {t:'linea',a:[4,TAPA-3.5,-36],b:[4,0,-36],w:2.4},{t:'linea',a:[-4,TAPA-3.5,-36],b:[-4,0,-36],w:2.4},{t:'linea',a:[4,TAPA-3.5,4],b:[4,0,4],w:2.4},{t:'linea',a:[-4,TAPA-3.5,4],b:[-4,0,4],w:2.4},
        {t:'caja',a:[-6.5,TAPA-3.5,-42],b:[6.5,TAPA,9],cls:'tq-banco',tapa:'tq-banco-t',dk:-6}],
      A:Object.assign({P:[0,Y,0],up:[0,0,-1],fwd:[0,1,0],head:nz([0,.2,-1]),face:[0,1,0],bar:{c:[0,49.6,-26],ax:[1,0,0]}},tec,lados(pie)),
      B:Object.assign({P:[0,Y,0],up:[0,0,-1],fwd:[0,1,0],head:nz([0,.2,-1]),face:[0,1,0],bar:{c:[0,33.7,-22.3],ax:[1,0,0]}},tec,lados(pie))};}
  /* ---- dominadas prono (lote 1 #13): agarre 1,4× los hombros; colgado activo (escápulas apenas deprimidas, hollow leve) → el mentón pasa
     la barra con los codos a ~130°, las escápulas deprimidas y retraídas; las rodillas un poco dobladas ---- */
  {const mano=m=>({G:[m*12.5,100,0],codo:[m*1,-.8,.2]});
    D.pullup={cam:{yaw:150,pitch:15},apoyo:[],
      eq:[{t:'piso',c:[0,0,-4],r:24,sombras:[]},{t:'linea',a:[-34,100,0],b:[34,100,0],w:2.6,tramos:8},{t:'linea',a:[34,100,0],b:[34,114,0],w:2.6},{t:'linea',a:[-34,100,0],b:[-34,114,0],w:2.6}],
      A:Object.assign({P:[0,43.0,0],up:[0,1,0],fwd:[0,0,1],head:nz([0,1,.05]),columna:{lumbar:0,dorsal:5},escapulas:{pro:0,elev:-5}},lados(m=>Object.assign(mano(m),{A:[m*4,11.2,-12],rodilla:[m*.1,0,1],pie:[m*.1,-.6,.8]}))),
      B:Object.assign({P:[0,68.15,.48],up:nz([0,1,-.1]),fwd:[0,0,1],head:nz([0,1,.08]),columna:{lumbar:0,dorsal:0},escapulas:{pro:-15,elev:-12}},lados(m=>Object.assign(mano(m),{A:[m*4,36,-11.5],rodilla:[m*.1,0,1],pie:[m*.1,-.6,.8]})))};}
  /* ---- peso muerto convencional (lote 1 #18): pies al ancho de la cadera con ~10° de apertura; la barra sobre el medio del pie, pegada a
     las piernas; manos a 1,2× los hombros, por fuera de las rodillas, con los brazos estirados; columna neutra todo el recorrido; arriba,
     cadera y rodilla en 0 sin echarse atrás ---- */
  {const pie=m=>({A:[m*6,1.8,0],pie:[m*.17,0,1],rodilla:[m*.12,0,1],barra:10.8,codo:[m*.3,0,-1]});
    D.deadlift={cam:{yaw:125,pitch:20},barra:{largo:32,discos:[[24,9]]},apoyo:['pies'],
      eq:[{t:'piso',c:[0,0,-2],r:26,sombras:['AL','AR']}],
      A:Object.assign({P:[0,26.4,-19.9],up:[0,.5,.866],fwd:[0,0,1],head:nz([0,.75,.66]),bar:{colgada:4,ax:[1,0,0]}},lados(pie)),
      fases:[Object.assign({u:.5,P:[0,33.6,-14.8],up:[0,.707,.707],fwd:[0,0,1],head:nz([0,.85,.53]),bar:{colgada:4.6,ax:[1,0,0]}},lados(pie)),
        Object.assign({u:.75,P:[0,35.0,-8.6],up:[0,.927,.375],fwd:[0,0,1],head:nz([0,.95,.3]),bar:{colgada:3.8,ax:[1,0,0]}},lados(pie))],
      B:Object.assign({P:[0,40.75,-1.5],up:[0,1,0],fwd:[0,0,1],head:nz([0,1,.05]),bar:{colgada:3,ax:[1,0,0]}},lados(pie))};}
  /* ---- fondos en paralelas, versión de pecho (lote 1 #12): paralelas a 1,1× los hombros con agarre neutro; escápulas deprimidas todo el
     recorrido; arriba brazos estirados; abajo codo a ~90°, a ~30° del torso y hacia atrás, con el tronco 20° adelante; hollow leve ---- */
  {const X=10,mano=m=>({G:[m*X,58,0],codo:[m*.15,0,-1]});
    D.dips={cam:{yaw:35,pitch:15},apoyo:[],
      eq:[{t:'piso',c:[0,0,0],r:24,sombras:[]},
        ...[1,-1].map(m=>({t:'linea',a:[m*X,58,-18],b:[m*X,58,18],w:3,tramos:6})),
        ...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([m,z])=>({t:'linea',a:[m*X,58,z*15],b:[m*X,0,z*15],w:2.4}))],
      A:Object.assign({P:[0,63.6,-2.7],up:nz([0,1,.09]),fwd:[0,0,1],head:nz([0,1,.12]),columna:{lumbar:0,dorsal:5},escapulas:{pro:0,elev:-10}},lados(m=>Object.assign(mano(m),{A:[m*3,31.6,-16],rodilla:[m*.1,0,1]}))),
      B:Object.assign({P:[0,53.6,-7.2],up:nz([0,.94,.34]),fwd:[0,0,1],head:nz([0,1,.4]),columna:{lumbar:0,dorsal:5},escapulas:{pro:0,elev:-10}},lados(m=>Object.assign(mano(m),{A:[m*3,23.6,-22],rodilla:[m*.1,0,1]})))};}
  /* ---- planche completa (lote 6 #105 y #104; el ejemplo de Juan: "la espalda no está recta"): boca abajo y horizontal, apoyado solo en
     las manos; brazos estirados a ~40° del tronco con los hombros bien adelante de las manos; escápulas protraídas (18) y deprimidas (−8):
     la espalda alta redondeada (dorsal +10), la lumbar plana y retroversión (−15); piernas juntas en línea con el tronco y las puntas
     estiradas; manos planas a 1,15× los hombros con los dedos hacia afuera y atrás (la muñeca en extensión) ---- */
  {const y=22.46,mano=m=>({G:[m*10.4,.8,2.5],mano:[m*.45,-.1,-.9],codo:[m*.2,0,-1]});
    const pose={P:[0,y,0],up:[0,0,1],fwd:[0,-1,0],face:[0,-1,0],columna:{lumbar:0,dorsal:13},pelvis:-15,escapulas:{pro:18,elev:-8},cuello:-15};
    const piernas=m=>({A:[m*3,y,-38.85],rodilla:[0,-1,0],pie:[0,-.25,-1]});
    D.fullpl={cam:{yaw:65,pitch:12},apoyo:['manos'],
      eq:[{t:'piso',c:[0,0,-6],r:34,sombras:['GL','GR']}],
      A:Object.assign({},pose,lados(m=>Object.assign(mano(m),piernas(m)))),
      B:Object.assign({},pose,{P:[0,y+.02,0]},lados(m=>Object.assign(mano(m),piernas(m),{A:[m*3,y+.02,-38.85]})))};}
})();
/* ===== SW-13, lote 1 (EX 1–20; fichas en .equipo/SW-13/tecnica/lote1.md). Ayudas que sirven para los otros lotes en M3.AY ===== */
(()=>{
  const D=M3.DEFS,nz=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l);},rad=d=>d*Math.PI/180,lados=f=>({L:f(1),R:f(-1)});
  const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k);
  /* bisección: el x de [lo,hi] donde f cambia de signo */
  const biseca=(f,lo,hi)=>{let a=lo,b=hi;const fa=f(a)>0;for(let i=0;i<40;i++){const m=(a+b)/2;if((f(m)>0)===fa)a=m;else b=m;}return (a+b)/2;};
  const med=K=>M3.medir({A:K,B:K},0);
  /* losa (caja orientada) y patas al piso */
  const losa=(c,u,v,w,m,cls,tapa,dk)=>({t:'losa',c,ejes:[u,v,w],med:m,cls:cls||'tq-banco',tapa:tapa||'tq-banco-t',dk:dk||0});
  const pata=(x,y,z)=>({t:'linea',a:[x,y,z],b:[x,0,z],w:2.4});
  /* acostado boca arriba en un banco con el respaldo a ang grados (+ = cabeza arriba: inclinado; − = declinado). La cabeza hacia −z */
  function supino(ang,TAPA){const a=rad(ang),up=[0,Math.sin(a),-Math.cos(a)],fwd=[0,Math.cos(a),Math.sin(a)],P=[0,TAPA+5.5,0];
    const eq=[losa(add(add(P,mul(up,ang>5?16:14)),mul(fwd,-7.25)),[1,0,0],fwd,up,[6.5,1.75,ang>5?17:28],null,null,-6)];
    if(ang>5)eq.push(losa([0,TAPA-1.75,6],[1,0,0],[0,1,0],[0,0,1],[6.5,1.75,7]));
    eq.push(pata(4,TAPA-3.5,8),pata(-4,TAPA-3.5,8));const fin=add(add(P,mul(up,30)),mul(fwd,-7));eq.push(pata(4,Math.max(fin[1],TAPA)-1,fin[2]),pata(-4,Math.max(fin[1],TAPA)-1,fin[2]));
    return {up,fwd,P,eq};}
  /* el punto del pecho a t de la cadera (sobre la superficie del torso) */
  const pecho=(s,t,extra)=>add(add(s.P,mul(s.up,t)),mul(s.fwd,5.5+(extra||1.2)));
  M3.AY={biseca,med,losa,pata,supino,pecho,lados,nz};
  const pies=m=>({A:[m*13,1.8,17],pie:[m*.25,0,1],rodilla:[m*.35,1,.6]});
  const tecBanca={columna:{lumbar:-12,dorsal:-12},pelvis:5,escapulas:{pro:-12,elev:-8}};
  /* ---- press con barra en banco: plano ya está (bench); inclinado (35°) y declinado (−20°) ---- */
  function pressBarra(ang,t,cam,piesF,ancho){const TAPA=19,s=supino(ang,TAPA),pf=piesF||pies;
    const lado=m=>Object.assign(pf(m),{barra:ancho||18,palma:1.5,codo:[m*.8,-1,.45]});
    const pose=(bar)=>Object.assign({P:s.P,up:s.up,fwd:s.fwd,face:s.fwd,cuello:-10,bar},tecBanca,lados(lado));
    return {cam,banco:null,barra:{largo:36,discos:[[31,8]]},apoyo:piesF?[]:['pies'],eq:[{t:'piso',c:[0,0,-8],r:30,sombras:piesF?[]:['AL','AR']},...s.eq],
      A:pose({desde:{dir:[0,1,0],codo:3},ax:[1,0,0]}),B:pose({c:pecho(s,t,2.3),ax:[1,0,0]})};}
  D.incbench=pressBarra(35,27,{yaw:130,pitch:25},null,15);
  /* declinado: los pies trabados bajo los rodillos (la cadera más alta que la cabeza) */
  {const ang=-20,a=rad(ang);D.declbench=pressBarra(ang,21,{yaw:125,pitch:25},m=>({A:[m*5,22,21],pie:[m*.1,-.5,1],rodilla:[m*.1,1,.4],sinRodillaPie:1}));
    D.declbench.eq.push({t:'rodillo',a:[-8,25.5,22.5],b:[8,25.5,22.5],w:5},{t:'linea',a:[0,25.5,22.5],b:[0,19,8],w:2.4});}
  /* ---- press con mancuernas en banco: plano (dbpress) e inclinado (incdbpress); abajo, a los costados del pecho con el antebrazo
     vertical; arriba, sobre el pecho y casi juntas ---- */
  function pressMancuernas(ang,t,cam){const TAPA=19,s=supino(ang,TAPA);
    const pose=(alto)=>Object.assign({P:s.P,up:s.up,fwd:s.fwd,face:s.fwd,cuello:-10},tecBanca,lados(m=>Object.assign(pies(m),{codo:[m*.8,-1,.45]},
      alto?{desde:{dir:[-m*.09,1,0],codo:5}}:{G:add(pecho(s,t,6.5),[m*16.5,0,0])})));
    return {cam,apoyo:['pies'],grip:{t:'prono',w:'medio',db:1},eq:[{t:'piso',c:[0,0,-8],r:30,sombras:['AL','AR']},...s.eq,{t:'db3',at:'GL',ax:'lat'},{t:'db3',at:'GR',ax:'lat'}],
      A:pose(true),B:pose(false)};}
  D.dbpress=pressMancuernas(0,21,{yaw:130,pitch:30});
  D.incdbpress=pressMancuernas(35,26,{yaw:130,pitch:25});
  /* ---- aperturas: codos fijos en ~20°; arriba sobre el pecho, abajo el codo a la altura del torso ---- */
  {const s=supino(0,19);const pose=(arriba)=>Object.assign({P:s.P,up:s.up,fwd:s.fwd,face:s.fwd,cuello:-10},tecBanca,lados(m=>Object.assign(pies(m),{codo:[m*.3,-.2,1],
      desde:arriba?{dir:[-m*.12,1,0],codo:20}:{dir:[m*1,-.12,-.05],codo:20}})));
    D.dbfly={cam:{yaw:30,pitch:18},apoyo:['pies'],eq:[{t:'piso',c:[0,0,-8],r:30,sombras:['AL','AR']},...s.eq,{t:'db3',at:'GL',ax:'up'},{t:'db3',at:'GR',ax:'up'}],A:pose(true),B:pose(false)};}
  /* ---- flexiones (pushup, y declinadas con los pies en un cajón): el cuerpo recto de los talones a la cabeza; las manos debajo de los
     hombros; arriba brazos estirados (y la escápula en protracción: el "plus"); abajo el pecho a pocos cm del piso, codo a ~35° del torso ---- */
  function flexion(abajo,piesAlto,X){const mano=m=>({mano:[m*.12,-.08,1],codo:[m*.45,0,-1]});
    const armar=(Ny,pro)=>{const A0=[0,piesAlto+8.4,0],up=nz([0,Ny-A0[1],1]);const L=69,dz=Math.sqrt(Math.max(1,L*L-(Ny-A0[1])**2));const N=[0,Ny,dz],uu=nz([0,Ny-A0[1],dz]);const P=add(N,mul(uu,-30));
      const K={P,up:uu,fwd:nz([0,-uu[2],uu[1]]),face:[0,-1,0],columna:{lumbar:0,dorsal:0},pelvis:-5,escapulas:{pro,elev:-3},cuello:-10};
      const J=M3.joints(Object.assign({},K,{L:{},R:{}}));
      return Object.assign(K,lados(m=>Object.assign(mano(m),{G:[m*X,.8,J.SL[2]+(abajo?-4:1)],A:add(add(P,mul(uu,-38.9)),[m*3,0,0]),rodilla:[0,-1,0],pie:[0,-1,.35]})));};
    if(!abajo)return armar(biseca(y=>med(armar(y,10)).L.codo-3,3,70),10);
    return armar(10.5,-10);}
  for(const [id,alto,X,cam] of [['pushup',0,11,{yaw:50,pitch:0}],['declpushup',26,10.5,{yaw:55,pitch:20}]]){
    D[id]={cam,apoyo:['manos'],eq:[{t:'piso',c:[0,0,alto?-3:-28],r:22,sombras:['GL','GR']}].concat(alto?[losa([0,alto/2,-3],[1,0,0],[0,1,0],[0,0,1],[12,alto/2,9])]:[]),A:flexion(false,alto,X),B:flexion(true,alto,X)};}
  /* ---- sentado con respaldo (máquinas): cadera en el asiento, tronco apoyado, pies en el piso ---- */
  const sentado=(lean)=>{const up=nz([0,1,-Math.tan(rad(lean||0))]);return {P:[0,24,0],up,fwd:[0,0,1],L:{A:[9,1.8,21],rodilla:[.3,0,1],pie:[.2,0,1]},R:{A:[-9,1.8,21],rodilla:[-.3,0,1],pie:[-.2,0,1]}};};
  const asiento=(lean)=>{const b=sentado(lean);return [losa([0,18.25,4],[1,0,0],[0,1,0],[0,0,1],[8,1.75,9]),losa(add(add(b.P,mul(b.up,16)),[0,0,-7.5]),[1,0,0],[0,0,1],b.up,[8,1.75,17],'tq-banco','tq-banco-t',-6),pata(0,16.5,4),{t:'linea',a:[-8,1,4],b:[8,1,4],w:2.4}];};
  const conLados=(b,f)=>({P:b.P,up:b.up,fwd:b.fwd,L:Object.assign({},b.L,f(1)),R:Object.assign({},b.R,f(-1))});
  /* press de pecho en máquina: las manijas a la altura del pezón; atrás el codo a ~90°, adelante casi estirados */
  {const b=sentado(0),tec={escapulas:{pro:-10,elev:-6},cuello:0};
    const A=Object.assign(conLados(b,m=>({G:[m*14,46,20],codo:[m*.8,-.8,-.4]})),tec),B=Object.assign(conLados(b,m=>({desde:{dir:[-m*.1,0,1],codo:12},codo:[m*.6,-1,0]})),tec);
    D.chestpress={cam:{yaw:40,pitch:15},apoyo:['pies'],eq:[{t:'piso',c:[0,0,6],r:28,sombras:['AL','AR']},...asiento(0),...palancas3(24,70,-14),{t:'linea',a:[0,70,-14],b:[0,0,-14],w:3}],A,B};}
  /* pec deck: los brazos a la altura del hombro con los codos en ~15°; abierto hasta el plano del torso, cerrado con las manos juntas */
  {const b=sentado(0),tec={escapulas:{pro:-8,elev:-5},cuello:0};
    const A=Object.assign(conLados(b,m=>({desde:{dir:[m*1,.05,-.12],codo:15},codo:[m*.1,-1,-.2]})),tec),B=Object.assign(conLados(b,m=>({desde:{dir:[m*.14,.05,1],codo:15},codo:[m*.3,-1,0]})),tec);
    D.pecdeck={cam:{yaw:40,pitch:20},apoyo:['pies'],eq:[{t:'piso',c:[0,0,6],r:28,sombras:['AL','AR']},...asiento(0),{t:'cable',a:[9,74,-4],a2:'GL',cls:'tq-lv',w:3,sinPolea:1},{t:'cable',a:[-9,74,-4],a2:'GR',cls:'tq-lv',w:3,sinPolea:1},{t:'linea',a:[0,74,-14],b:[0,0,-14],w:3},{t:'linea',a:[9,74,-4],b:[-9,74,-4],w:3},{t:'linea',a:[0,74,-4],b:[0,74,-14],w:3}],A,B};}
  /* jalón al pecho: sentado con los muslos bajo los rodillos, el tronco 15° atrás; arriba brazos estirados (escápula arriba y rotada), abajo
     la barra a la parte alta del pecho con las escápulas deprimidas y retraídas */
  {const b=sentado(15),c=nz([0,1,-Math.tan(rad(15))]);
    const A=Object.assign(conLados(b,m=>({barra:12.6,codo:[m*.4,-1,0]})),{bar:{desde:{dir:[0,1,.12],codo:3},ax:[1,0,0]},escapulas:{pro:0,elev:12,rot:30},cuello:-12});
    const B=Object.assign(conLados(b,m=>({barra:12.6,codo:[m*.4,-1,-.2]})),{bar:{c:add(add([0,24,0],mul(c,29)),[0,1.5,8.8]),ax:[1,0,0]},escapulas:{pro:-15,elev:-10},cuello:-18});
    D.latpull={cam:{yaw:40,pitch:12},apoyo:['pies'],barra:{largo:24,discos:[]},eq:[{t:'piso',c:[0,0,6],r:28,sombras:['AL','AR']},losa([0,18.25,4],[1,0,0],[0,1,0],[0,0,1],[8,1.75,9]),pata(0,16.5,4),
      {t:'rodillo',a:[-11,31,12],b:[11,31,12],w:5},{t:'linea',a:[0,31,12],b:[0,17,8],w:2.4},{t:'linea',a:[0,0,-14],b:[0,112,-14],w:3},{t:'linea',a:[0,112,-14],b:[0,112,6],w:3},{t:'cable',a:[0,112,6],a2:'bar'}],A,B};}
  /* ---- de pie con bisagra ---- */
  /* remo con barra: tronco a 50°, rodillas a ~20°, la barra cuelga de los brazos y sube al abdomen alto (codo a ~45° del torso) */
  {const up=nz([0,.643,.766]),P=[0,38.9,-10],pie=m=>({A:[m*6,1.8,0],pie:[m*.15,0,1],rodilla:[m*.15,0,1],barra:11.5,codo:[m*.4,.3,-1]});
    const pose=(bar,esc)=>Object.assign({P,up,fwd:[0,0,1],cuello:-20,escapulas:esc,bar},lados(pie));
    D.row={cam:{yaw:125,pitch:15},apoyo:['pies'],barra:{largo:32,discos:[[24,9]]},eq:[{t:'piso',c:[0,0,0],r:26,sombras:['AL','AR']}],
      A:pose({colgada:11,ax:[1,0,0]},{pro:8,elev:0}),B:pose({c:add(add(P,mul(up,17)),mul(nz([0,-.766,.643]),6.8)),ax:[1,0,0]},{pro:-15,elev:-5})};}
  /* remo con mancuerna a una mano: rodilla y mano izquierdas en el banco, el pie derecho en el piso; la mancuerna sube a la cadera */
  {const P=[0,40.2,0],up=nz([0,.2,1]),fwd=nz([0,-1,.2]);
    const base={P,up,fwd,face:[0,-1,0],cuello:-10,L:{G:[9.5,19.9,31],mano:[0,-.05,1],codo:[.3,0,-1],A:[5,21,-17.5],rodilla:[0,-1,.6],pie:[0,-.2,-1],sinRodillaPie:1}};
    const der=(arriba)=>Object.assign({A:[-11,1.8,-1],pie:[-.2,0,1],rodilla:[-.3,0,1],codo:[-.15,1,-1]},arriba?{G:add(add(P,mul(up,9)),[-8.5,4,0])}:{desde:{dir:[0,-1,0],codo:3}});
    D.dbrow={cam:{yaw:-125,pitch:20},apoyo:[],grip:{t:'neutro',w:'medio'},eq:[{t:'piso',c:[0,0,6],r:32,sombras:['AR','GL']},losa([3,17.25,8],[1,0,0],[0,1,0],[0,0,1],[6.5,1.75,26]),pata(3,15.5,-14),pata(3,15.5,30),{t:'db3',at:'GR',ax:'up'}],
      A:Object.assign({},base,{R:Object.assign(der(false),{esc:{pro:8}})}),
      B:Object.assign({},base,{R:Object.assign(der(true),{esc:{pro:-18,elev:-3}})})};}
  /* remo sentado en polea: pies en la plataforma, rodillas a ~20°; estirado con los brazos al frente y la escápula en protracción; contraído con
     la manija en V en el abdomen alto, los codos pegados y detrás del torso */
  {const P=[0,21,0],pie=m=>({A:[m*6,16,38],pie:[0,1,.25],rodilla:[m*.2,1,.2],sinRodillaPie:1});
    const A=Object.assign({P,up:nz([0,1,.2]),fwd:[0,0,1],cuello:0,escapulas:{pro:12,elev:0}},lados(m=>Object.assign(pie(m),{desde:{dir:[-m*.18,-.05,1],codo:3},codo:[m*.5,-1,0]})));
    const B=Object.assign({P,up:[0,1,0],fwd:[0,0,1],cuello:0,escapulas:{pro:-15,elev:-6}},lados(m=>Object.assign(pie(m),{G:[m*2.5,35,8.3],codo:[m*.3,-.2,-1]})));
    D.cablerow={cam:{yaw:55,pitch:15},apoyo:[],eq:[{t:'piso',c:[0,0,14],r:34,sombras:[]},losa([0,15.25,2],[1,0,0],[0,1,0],[0,0,1],[7,1.75,12]),pata(0,13.5,2),
      losa([0,12,42],[1,0,0],[0,0,1],[0,1,0],[10,1.5,12]),{t:'linea',a:[0,0,50],b:[0,20,50],w:3},{t:'cable',a:[0,16,50],a2:'GL'}],A,B};}
  /* face pull: de pie, la polea a la altura de la cara; contraído con las manos al costado de la cara, los codos altos (a la altura del
     hombro) y las escápulas retraídas */
  {const P=[0,40.6,0],pie=m=>({A:[m*7,1.8,0],pie:[m*.2,0,1],rodilla:[m*.2,0,1]});
    const A=Object.assign({P,up:nz([0,1,-.05]),fwd:[0,0,1],cuello:0,escapulas:{pro:8,elev:0}},lados(m=>Object.assign(pie(m),{desde:{dir:[-m*.12,.12,1],codo:3},codo:[m*1,-.3,0]})));
    const B=Object.assign({P,up:nz([0,1,-.08]),fwd:[0,0,1],cuello:0,escapulas:{pro:-18,elev:-2}},lados(m=>Object.assign(pie(m),{G:[m*9,79,5],codo:[m*1,.05,-.6]})));
    D.facepull={cam:{yaw:-140,pitch:12},apoyo:['pies'],eq:[{t:'piso',c:[0,0,16],r:32,sombras:['AL','AR']},{t:'linea',a:[0,0,52],b:[0,96,52],w:3},{t:'cable',a:[0,82,52],a2:'GL'},{t:'cable',a:[0,82,52],a2:'GR',sinPolea:1}],A,B};}
  /* encogimientos: de pie con la barra colgando de los brazos estirados; arriba la escápula sube hacia las orejas sin rolar */
  {const P=[0,40.6,0],pie=m=>({A:[m*6,1.8,0],pie:[m*.15,0,1],rodilla:[m*.15,0,1],barra:10.5});
    const pose=(elev)=>Object.assign({P,up:[0,1,0],fwd:[0,0,1],cuello:0,escapulas:{pro:0,elev},bar:{colgada:5,ax:[1,0,0]}},lados(pie));
    D.shrug={cam:{yaw:150,pitch:15},apoyo:['pies'],barra:{largo:32,discos:[[24,9]]},eq:[{t:'piso',c:[0,0,2],r:26,sombras:['AL','AR']}],A:pose(-4),B:pose(30)};}
  /* cruce de poleas: de pie en paso, el tronco 20° adelante; abierto con los brazos en cruz y los codos en ~20°; cerrado con las manos
     juntas delante del pecho bajo */
  {const up=nz([0,.94,.34]),P=[0,37.6,-4];
    const piernas={L:{A:[6,1.8,10],pie:[.15,0,1],rodilla:[.15,0,1]},R:{A:[-6,1.8,-16],pie:[-.1,0,1],rodilla:[-.1,0,1]}};
    const pose=(abierto)=>({P,up,fwd:[0,0,1],cuello:-8,escapulas:{pro:abierto?-8:0,elev:-3},L:Object.assign({},piernas.L,{codo:[.2,-.6,-1],desde:abierto?{dir:[1,.18,-.2],codo:20}:{dir:[-.12,-.35,1],codo:20}}),R:Object.assign({},piernas.R,{codo:[-.2,-.6,-1],desde:abierto?{dir:[-1,.18,-.2],codo:20}:{dir:[.12,-.35,1],codo:20}})});
    D.cablefly={cam:{yaw:35,pitch:12},apoyo:['pies'],eq:[{t:'piso',c:[0,0,-2],r:34,sombras:['AL','AR']},{t:'linea',a:[34,0,-4],b:[34,96,-4],w:3},{t:'linea',a:[-34,0,-4],b:[-34,96,-4],w:3},{t:'cable',a:[32,90,-4],a2:'GL'},{t:'cable',a:[-32,90,-4],a2:'GR'}],A:pose(true),B:pose(false)};}
})();
/* ===== SW-13, lote 2 (EX 21–40; fichas en .equipo/SW-13/tecnica/lote2.md) ===== */
(()=>{
  const D=M3.DEFS,{biseca,med,losa,pata,supino,pecho,lados,nz}=M3.AY,rad=d=>d*Math.PI/180;
  const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const perp=(v,ax)=>sub(v,mul(ax,dot(v,ax)));
  /* el brazo por ángulos: flexión y abducción del hombro (respecto del tronco) y flexión del codo hacia "frente" (por defecto, hacia adelante).
     Devuelve la mano (G) y la pista del codo, para la IK. Así las poses salen de los números de la ficha */
  function brazo(K,sd,flexH,abdH,codo,frente,palma){const J=M3.joints(Object.assign({},K,{L:{},R:{}})),m=sd==='L'?1:-1,dn=mul(J.up,-1),fw=J.fwdC,lat=mul(J.leftC,m);
    let u=nz(add(mul(dn,Math.cos(rad(flexH))),mul(fw,Math.sin(rad(flexH)))));u=nz(add(mul(u,Math.cos(rad(abdH||0))),mul(lat,Math.sin(rad(abdH||0)))));
    let f=perp(frente?frente(J,m):fw,u);if(Math.hypot(...f)<.05)f=perp(J.up,u);f=nz(f);
    const E=add(J['S'+sd],mul(u,14)),fa=nz(add(mul(u,Math.cos(rad(codo))),mul(f,Math.sin(rad(codo))))),hp=palma!=null?palma:4,G=add(add(E,mul(fa,13)),mul(fa,hp));
    return {G,codo:mul(f,-1),palma:hp};}
  M3.AY.brazo=brazo;
  /* los dos brazos iguales (simétricos) sobre una pose K */
  const brazos=(K,flexH,abdH,codo,frente,palma)=>{const o={};for(const sd of ['L','R']){const b=brazo(K,sd,flexH,abdH,codo,frente,palma);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo},palma!=null?{palma}:{});}return Object.assign({},K,o);};
  /* barra entre las dos manos (de brazos simétricos) */
  /* ancho: la mitad del agarre (fijo en todo el recorrido: las manos no se deslizan por la barra) */
  const conBarra=(K,ancho)=>{const G=K.L.G,w=ancho||Math.abs(G[0]);return Object.assign({},K,{bar:{c:[0,G[1],G[2]],ax:[1,0,0]},L:Object.assign({},K.L,{barra:w,G:undefined}),R:Object.assign({},K.R,{barra:w,G:undefined})});};
  /* de pie: pies a ancho, rodillas (P.y para la flexión), tronco inclinado lean grados (+ adelante) */
  /* el arco: las poses de un movimiento de brazo por ÁNGULOS interpolados (hombro y codo), con fases cada 20 %: así un codo fijo queda fijo
     en todo el recorrido (interpolar la mano en línea recta lo doblaba en el medio). a0 y a1: [flexión, abducción, codo]; base(t) da la pose
     de base (escápulas, etc.) en el instante t; ancho: barra con ese medio agarre */
  function arco(base,a0,a1,frente,palma,ancho,n){n=n||5;const pose=t=>{const a=a0.map((v,i)=>v+(a1[i]-v)*t),K=brazos(typeof base==='function'?base(t):base,a[0],a[1],a[2],frente,palma);return ancho?conBarra(K,ancho):K;};
    return {A:pose(0),fases:Array.from({length:n-1},(_,i)=>(i+1)/n).map(u=>Object.assign({u},pose(u))),B:pose(1)};}
  M3.AY.arco=arco;
  const parado=(lean,ancho,py,pz)=>{const a=rad(lean||0);return Object.assign({P:[0,py||40.4,pz||0],up:[0,Math.cos(a),Math.sin(a)],fwd:[0,0,1],cuello:0},lados(m=>({A:[m*(ancho||6),1.8,0],pie:[m*.17,0,1],rodilla:[m*.17,0,1]})));};
  const piso=(r,c)=>({t:'piso',c:c||[0,0,2],r:r||26,sombras:['AL','AR']});
  const sentadoB=(lean)=>{const a=rad(lean||0);return Object.assign({P:[0,24,0],up:[0,Math.cos(a),Math.sin(a)],fwd:[0,0,1],cuello:0},lados(m=>({A:[m*9,1.8,21],rodilla:[m*.3,0,1],pie:[m*.2,0,1]})));};
  const banquito=[losa([0,18.25,2],[1,0,0],[0,1,0],[0,0,1],[8,1.75,9]),pata(0,16.5,2)];
  const respaldo=[losa([0,40,-7.5],[1,0,0],[0,0,1],[0,1,0],[8,1.75,17],'tq-banco','tq-banco-t',-6)];
  /* ---- 21. dominadas supinas: agarre 1,0×, codos adelante; arriba codo ~140 ---- */
  {const mano=m=>({G:[m*9,100,0],codo:[m*.3,-.8,1],palma:2.5});
    D.chinup={cam:{yaw:35,pitch:10},apoyo:[],grip:{t:'supino',w:'medio'},eq:[{t:'piso',c:[0,0,-4],r:24,sombras:[]},{t:'linea',a:[-34,100,0],b:[34,100,0],w:2.6,tramos:8},{t:'linea',a:[34,100,0],b:[34,114,0],w:2.6},{t:'linea',a:[-34,100,0],b:[-34,114,0],w:2.6}],
      A:Object.assign({P:[0,44.3,0],up:[0,1,0],fwd:[0,0,1],cuello:0,columna:{lumbar:0,dorsal:5},escapulas:{pro:0,elev:-5}},lados(m=>Object.assign(mano(m),{A:[m*4,12.3,-12],rodilla:[m*.1,0,1],pie:[m*.1,-.6,.8]}))),
      B:Object.assign({P:[0,67.6,1],up:nz([0,1,-.08]),fwd:[0,0,1],cuello:0,escapulas:{pro:-15,elev:-12}},lados(m=>Object.assign(mano(m),{A:[m*4,38,-11],rodilla:[m*.1,0,1],pie:[m*.1,-.6,.8]})))};}
  /* ---- 22. dominadas asistidas: de rodillas en la plataforma (muslos y tronco verticales, rodilla a 90°) ---- */
  {const mano=m=>({G:[m*12.5,100,4],codo:[m*1,-.8,.2]}),pierna=(y)=>m=>({A:[m*5,y-20+1,-19],rodilla:[0,-1,0],pie:[0,-.3,-1],sinRodillaPie:1});
    const yA=43.3,yB=69;
    D.assistpull={cam:{yaw:150,pitch:12},apoyo:[],eq:[{t:'piso',c:[0,0,-6],r:26,sombras:[]},{t:'linea',a:[-16,100,4],b:[16,100,4],w:2.6},{t:'linea',a:[16,100,4],b:[16,112,-14],w:2.6},{t:'linea',a:[-16,100,4],b:[-16,112,-14],w:2.6},{t:'linea',a:[0,0,-26],b:[0,112,-26],w:3},
        {t:'linea',rel:['KL','KR'],a:[0,-3,-2],b:[0,-3,-24],w:3,cls:'tq-lv'},Object.assign(losa([0,-4.6,-6],[1,0,0],[0,1,0],[0,0,1],[9,1.5,12]),{rel:['KL','KR']})],
      A:Object.assign({P:[0,yA,0],up:[0,1,0],fwd:[0,0,1],cuello:0,escapulas:{pro:0,elev:-5}},lados(m=>Object.assign(mano(m),pierna(yA)(m)))),
      B:Object.assign({P:[0,yB,0],up:nz([0,1,-.06]),fwd:[0,0,1],cuello:0,escapulas:{pro:-15,elev:-12}},lados(m=>Object.assign(mano(m),pierna(yB)(m))))};
    /* v124: la plataforma va con las rodillas en todo el recorrido (antes quedaba abajo y el cuerpo subía solo) */}
  /* ---- 23. remo en máquina: el pecho contra el apoyo, tronco vertical; estirado con los brazos al frente, contraído con los codos detrás ---- */
  {const b=sentadoB(0);const A=Object.assign({},b,{escapulas:{pro:12,elev:0}},lados(m=>Object.assign({},b[m>0?'L':'R'],{desde:{dir:[-m*.05,0,1],codo:3},codo:[m*.4,-1,0]})));
    const B=Object.assign({},b,{escapulas:{pro:-16,elev:-6}},lados(m=>Object.assign({},b[m>0?'L':'R'],{G:[m*11,44,9],codo:[m*.3,-.3,-1]})));
    D.machrow={cam:{yaw:60,pitch:15},apoyo:['pies'],eq:[piso(28,[0,0,8]),...banquito,losa([0,44,8.5],[1,0,0],[0,0,1],[0,1,0],[7,1.5,10]),{t:'linea',a:[0,44,10],b:[0,0,10],w:3},
      {t:'cable',a:[13,44,40],a2:'GL',cls:'tq-lv',w:3,sinPolea:1},{t:'cable',a:[-13,44,40],a2:'GR',cls:'tq-lv',w:3,sinPolea:1},{t:'linea',a:[0,0,40],b:[0,60,40],w:3}],A,B};}
  /* ---- 24. pullover en polea: de pie, tronco 20° adelante, rodillas ~15; codos fijos en ~10; hombro de 160 a 15 ---- */
  {const base=Object.assign(parado(20,6,39.5,-2),{escapulas:{pro:0,elev:5,rot:30}});
    D.pullover=Object.assign({cam:{yaw:-60,pitch:12},apoyo:['pies'],barra:{largo:12,discos:[]},eq:[piso(28,[0,0,10]),{t:'linea',a:[0,0,44],b:[0,104,44],w:3},{t:'cable',a:[0,98,42],a2:'bar'}]},
      arco(t=>Object.assign({},base,{escapulas:{pro:0,elev:5-13*t,rot:30*(1-t)}}),[160,0,10],[15,0,10],null,1.5,9,12));}
  /* ---- 25. press militar: de pie; abajo la barra delante del mentón con el antebrazo vertical; arriba sobre la base del cuello ---- */
  {const base=Object.assign(parado(0,6.5,40.5),{columna:{lumbar:0,dorsal:0}});
    const A=Object.assign({},base,{escapulas:{pro:0,elev:0},bar:{c:[0,76,10],ax:[1,0,0]}},lados(m=>Object.assign({},base[m>0?'L':'R'],{barra:11,palma:1.5,codo:[m*.4,-1,.3]})));
    const B=Object.assign({},base,{escapulas:{pro:0,elev:10,rot:30},bar:{desde:{dir:[0,1,-.03],codo:3},ax:[1,0,0]}},lados(m=>Object.assign({},base[m>0?'L':'R'],{barra:11,palma:1.5,codo:[m*.6,-.2,-1]})));
    D.ohp={cam:{yaw:35,pitch:10},apoyo:['pies'],barra:{largo:34,discos:[[29,8]]},eq:[piso()],A,B};}
  /* ---- 26. press de hombros con mancuernas, sentado con respaldo: abajo a la altura de las orejas (antebrazo vertical, codo-torso ~70) ---- */
  {const base=sentadoB(0);const A=Object.assign(brazos(base,10,72,95,(J,m)=>[0,1,0]),{escapulas:{pro:0,elev:0}}),B=Object.assign(brazos(base,10,10,5,(J,m)=>[0,1,0]),{escapulas:{pro:0,elev:8,rot:30}});
    for(const K of [B])for(const sd of ['L','R'])K[sd]=Object.assign({},K[sd],{desde:{dir:[sd==='L'?-.06:.06,1,.02],codo:5},G:undefined});
    D.dbohp={cam:{yaw:35,pitch:10},apoyo:['pies'],eq:[piso(28,[0,0,8]),...banquito,...respaldo,{t:'db3',at:'GL',ax:'lat'},{t:'db3',at:'GR',ax:'lat'}],A,B};}
  /* ---- 27. elevaciones laterales: tronco 10° adelante, codos en ~20; arriba abducción 90 en el plano escapular (30° adelante) ---- */
  {const base=Object.assign(parado(10,6,40.2),{escapulas:{pro:0,elev:0}});
    D.lateral={cam:{yaw:30,pitch:10},apoyo:['pies'],eq:[piso(),{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}],
      ...arco(base,[8,10,20],[30,85,20],(J,m)=>J.fwdC)};}
  /* ---- 28. press de hombros en máquina: sentado; abajo manijas a la altura de la clavícula (codo ~100), arriba casi estirados ---- */
  {const base=sentadoB(0);const A=Object.assign(brazos(base,45,4,100,(J,m)=>[0,1,0]),{escapulas:{pro:0,elev:0}});
    const B=Object.assign({},base,{escapulas:{pro:0,elev:8,rot:25}},lados(m=>Object.assign({},base[m>0?'L':'R'],{desde:{dir:[-m*.1,1,.05],codo:12}})));
    D.machpress={cam:{yaw:35,pitch:10},apoyo:['pies'],eq:[piso(28,[0,0,8]),...banquito,...respaldo,...palancas3(24,58,-12),{t:'linea',a:[0,0,-12],b:[0,76,-12],w:3}],A,B};}
  /* ---- 29. elevaciones frontales: tronco vertical, codos en ~10; de delante de los muslos a los brazos horizontales ---- */
  {const base=Object.assign(parado(0,6,40.3),{escapulas:{pro:0,elev:0}});
    D.frontraise={cam:{yaw:55,pitch:10},apoyo:['pies'],eq:[piso(),{t:'db3',at:'GL',ax:'lat'},{t:'db3',at:'GR',ax:'lat'}],...arco(base,[8,5,10],[90,5,10],(J,m)=>[0,1,0])};}
  /* ---- 30. vuelos posteriores: bisagra con el tronco a ~75°, rodillas ~20; codos en ~20; arriba el brazo en línea con el tronco ---- */
  {const base=Object.assign(parado(75,6,37.5,-10),{cuello:-15,escapulas:{pro:5,elev:0}});
    D.reardelt=Object.assign({cam:{yaw:120,pitch:18},apoyo:['pies'],eq:[piso(28,[0,0,4]),{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}]},arco(t=>Object.assign({},base,{escapulas:{pro:5-20*t,elev:-3*t}}),[90,0,20],[88,82,20],(J,m)=>[0,-1,0]));}
  /* ---- 31. remo al mentón: tronco vertical, agarre 1,1×; arriba la barra en el pecho alto y los codos a la altura de los hombros ---- */
  {const base=Object.assign(parado(0,6,40.4),{escapulas:{pro:0,elev:0}});
    const A=Object.assign({},base,{bar:{colgada:5,ax:[1,0,0]}},lados(m=>Object.assign({},base[m>0?'L':'R'],{barra:10,codo:[m*1,1,-.2]})));
    const B=Object.assign({},base,{escapulas:{pro:0,elev:12,rot:15},bar:{c:[0,63,8.5],ax:[1,0,0]}},lados(m=>Object.assign({},base[m>0?'L':'R'],{barra:10,palma:2,codo:[m*1,1,-.2]})));
    D.uprightrow={cam:{yaw:35,pitch:10},apoyo:['pies'],barra:{largo:32,discos:[[24,9]]},eq:[piso()],A,B};}
  /* ---- 32–34, 39. curls: tronco vertical, codos al costado (hombro 5 abajo, 15 arriba); abajo codo ~5, arriba 130–140 ---- */
  const curl=(codoArriba,lean,palma,ancho)=>arco(Object.assign(parado(lean||0,6,40.3),{escapulas:{pro:0,elev:0}}),[5,8,5],[15,8,codoArriba],null,palma,ancho);
  D.curl=Object.assign({cam:{yaw:50,pitch:10},apoyo:['pies'],barra:{largo:30,discos:[[22,7]]},eq:[piso()]},curl(138,0,1.5,10));
  D.dbcurl=Object.assign({cam:{yaw:50,pitch:10},apoyo:['pies'],eq:[piso(),{t:'db3',at:'GL',ax:'lat'},{t:'db3',at:'GR',ax:'lat'}]},curl(135));
  D.hammer=Object.assign({cam:{yaw:50,pitch:10},apoyo:['pies'],eq:[piso(),{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}]},curl(130));
  D.cablecurl=Object.assign({cam:{yaw:50,pitch:10},apoyo:['pies'],barra:{largo:9,discos:[]},eq:[piso(),{t:'cable',a:[0,4,16],a2:'bar'}]},curl(138,-3,1.5,10));
  /* ---- 35. extensión de tríceps en polea: tronco 10° adelante, codos pegados; arriba codo ~105, abajo estirados ---- */
  {const base=Object.assign(parado(10,6,40.1),{escapulas:{pro:0,elev:-5}});
    D.pushdown={cam:{yaw:130,pitch:10},apoyo:['pies'],barra:{largo:10,discos:[]},eq:[piso(),{t:'linea',a:[0,0,22],b:[0,100,22],w:3},{t:'cable',a:[0,96,20],a2:'bar'}],
      ...arco(base,[8,6,105],[8,6,3],null,1.5,6)};}
  /* ---- 36. press francés: acostado en el banco plano; hombro fijo en ~100 (brazo vertical, un poco hacia la cabeza); abajo codo ~115 ---- */
  {const s=supino(0,19),base=Object.assign({P:s.P,up:s.up,fwd:s.fwd,face:s.fwd,cuello:-10,columna:{lumbar:-5,dorsal:-5},escapulas:{pro:-10,elev:-6}},lados(m=>({A:[m*13,1.8,17],pie:[m*.25,0,1],rodilla:[m*.35,1,.6]})));
    D.skull={cam:{yaw:30,pitch:18},apoyo:['pies'],barra:{largo:28,discos:[[20,7]]},eq:[{t:'piso',c:[0,0,-8],r:30,sombras:['AL','AR']},...s.eq],
      ...arco(base,[100,0,3],[100,0,115],(J,m)=>J.up,1.5,8)};}
  /* ---- 37. curl de muñeca: sentado, antebrazos sobre los muslos con las palmas arriba (codo ~85); la muñeca de extensión 50 a flexión 60 ---- */
  {const base=Object.assign(sentadoB(30),{escapulas:{pro:5,elev:0},cuello:-10});const J0=M3.joints(Object.assign({},base,{L:{},R:{}}));
    /* la muñeca gira respecto del antebrazo de verdad (el codo sale de la IK): primero se ubica el antebrazo, después la mano */
    const mano=(ang)=>m=>{const W=[m*6.3,27.5,20.5],sd=m>0?'L':'R',J=M3.joints(Object.assign({},base,{[sd]:Object.assign({},base[sd],{G:add(W,[0,0,4]),codo:[m*.3,-1,-.5]})})),fa=nz(sub(W,J['E'+sd])),
      ej=nz(perp([0,1,0],fa)),md=nz(add(mul(fa,Math.cos(rad(ang))),mul(ej,Math.sin(rad(ang)))));return {G:add(W,mul(md,4)),mano:md,codo:[m*.3,-1,-.5]};};
    D.wrist={cam:{yaw:55,pitch:15},apoyo:['pies'],barra:{largo:17,discos:[[14,4.5]]},eq:[piso(28,[0,0,8]),...banquito],
      A:Object.assign({},base,{bar:{c:mano(-50)(1).G.map((v,i)=>i?v:0),ax:[1,0,0]}},lados(m=>Object.assign({},base[m>0?'L':'R'],mano(-50)(m)))),B:Object.assign({},base,{bar:{c:mano(60)(1).G.map((v,i)=>i?v:0),ax:[1,0,0]}},lados(m=>Object.assign({},base[m>0?'L':'R'],mano(60)(m))))};}
  /* ---- 38. curl en banco Scott: sentado, el brazo apoyado en el pad (hombro fijo en ~50); abajo codo ~15, arriba ~115 ---- */
  {const base=Object.assign(sentadoB(8),{escapulas:{pro:5,elev:-3}});
    D.preacher=Object.assign({cam:{yaw:60,pitch:15},apoyo:['pies'],barra:{largo:26,discos:[[19,6]]},eq:[piso(28,[0,0,8]),...banquito,/* v124: el atril baja hacia adelante, debajo de los brazos (estaba inclinado al revés y flotaba); en dos mitades para que cada una se tape bien con el brazo de su lado */
      ...[1,-1].map(m=>losa([m*5.5,35.9,10.4],[1,0,0],nz([0,.64,.77]),nz([0,-.77,.64]),[5.5,1.5,7.5],0,0,m>0?0:-3)),{t:'linea',a:[0,32,11],b:[0,0,11],w:3}]},arco(base,[50,8,15],[50,8,115],null,1.5,10));}
  /* ---- 40. extensión de tríceps por encima de la cabeza: hombro fijo en ~170 con los codos arriba y adelante; abajo codo ~135 ---- */
  {const base=Object.assign(parado(0,6,40.4),{escapulas:{pro:0,elev:8,rot:30}});
    D.ohtri=Object.assign({cam:{yaw:60,pitch:15},apoyo:['pies'],eq:[piso(),{t:'db3',at:'GL',ax:[0,1,0]}]},arco(base,[170,-12,3],[167,-12,135],(J,m)=>mul(J.fwdC,-1),2));}
})();
/* ===== SW-13, lote 3 (EX 41–60; fichas en .equipo/SW-13/tecnica/lote3.md) ===== */
(()=>{
  const D=M3.DEFS,{biseca,med,losa,pata,supino,lados,nz,brazo,arco}=M3.AY,rad=d=>d*Math.PI/180;
  const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const perp=(v,ax)=>sub(v,mul(ax,dot(v,ax)));
  /* la pierna por ángulos: flexión y abducción de cadera (respecto del tronco) y flexión de rodilla. Devuelve el tobillo y hacia dónde
     apunta la rodilla (la pierna dobla hacia atrás) */
  function pierna(K,sd,cad,abd,rod,frente){const J=M3.joints(Object.assign({},K,{L:{},R:{}})),m=sd==='L'?1:-1,dn=mul(J.up,-1),fw=J.fwd,lat=mul(J.left,m);
    let u=nz(add(mul(dn,Math.cos(rad(cad))),mul(fw,Math.sin(rad(cad)))));u=nz(add(mul(u,Math.cos(rad(abd||0))),mul(lat,Math.sin(rad(abd||0)))));
    /* d: hacia donde mira la rótula (la derivada del muslo al flexionar la cadera) */
    const d=add(mul(dn,-Math.sin(rad(cad))),mul(fw,Math.cos(rad(cad))));
    /* sin frente, la rótula mira a d. Antes se proyectaba fw, que con la cadera a 90 y abducción apuntaba de costado: la tibia salía
       horizontal hacia el lado (abductores y aductores sentados, lote 3; el front lever encogido avanzado) */
    let f=perp(frente||d,u);if(Math.hypot(...f)<.05)f=perp(J.up,u);f=nz(f);
    /* la rótula mira hacia donde va la rodilla al flexionar la cadera: con la cadera pasada de 90 la proyección se da vuelta y la pierna doblaría al revés */
    if(dot(f,d)<0)f=mul(f,-1);
    const K2=add(J['H'+sd],mul(u,20)),s=nz(add(mul(u,Math.cos(rad(rod))),mul(f,-Math.sin(rad(rod)))));return {A:add(K2,mul(s,19)),rodilla:f};}
  M3.AY.pierna=pierna;
  const piernas=(K,cad,abd,rod,frente,extra)=>{const o=Object.assign({},K);for(const sd of ['L','R']){const p=pierna(K,sd,cad,abd,rod,frente);o[sd]=Object.assign({},K[sd],p,extra||{});}return o;};
  const piso=(r,c,s)=>({t:'piso',c:c||[0,0,2],r:r||26,sombras:s||['AL','AR']});
  const piesSq=m=>({A:[m*9,1.8,0],pie:[m*.34,0,.94],rodilla:[m*.4,0,1]});
  /* ---- 41. patada de tríceps: bisagra (tronco ~75°, rodillas ~20); el brazo paralelo al tronco y fijo; el codo de 90 a estirado ---- */
  {const up=nz([0,.26,.97]),base=Object.assign({P:[0,37.5,-10],up,fwd:[0,0,1],cuello:-15,escapulas:{pro:-8,elev:0}},lados(m=>({A:[m*6,1.8,0],pie:[m*.15,0,1],rodilla:[m*.15,0,1]})));
    D.kickback=Object.assign({cam:{yaw:65,pitch:25},apoyo:['pies'],eq:[piso(28,[0,0,4]),{t:'db3',at:'GL',ax:'lat'},{t:'db3',at:'GR',ax:'lat'}]},arco(base,[-10,6,90],[-10,6,3],(J,m)=>[0,-1,0]));}
  /* ---- 43. sentadilla frontal: la barra en los deltoides de adelante y las clavículas, codos altos; abajo el tronco a ~22° y la rodilla ~125 ---- */
  {const lado=m=>Object.assign(piesSq(m),{barra:11.5,palma:5.5,codo:[m*.3,.4,1]}),bar={off:[0,-2.2,7.2]};
    /* la posición de rack lleva el codo a su flexión máxima con carga (~155–160; AAOS da 150 activa): límite ampliado */
    D.frontsquat={cam:{yaw:35,pitch:15},lim3:{codo:160},barra:{largo:37,discos:[[32,8.5]]},apoyo:['pies'],eq:[piso(26,[0,0,1])],
      A:Object.assign({P:[0,40.3,-.5],up:nz([0,1,.06]),fwd:[0,0,1],cuello:0,columna:{lumbar:0,dorsal:-5},bar},lados(lado)),
      fases:[Object.assign({u:.5,P:[0,29.5,-3.5],up:nz([0,1,.2]),fwd:[0,0,1],cuello:0,columna:{lumbar:0,dorsal:-5},bar},lados(lado))],
      B:Object.assign({P:[0,16.2,-6.5],up:nz([0,.93,.37]),fwd:[0,0,1],cuello:-10,columna:{lumbar:0,dorsal:-5},bar},lados(lado))};}
  /* ---- 44. prensa 45°: respaldo a 40° de la vertical; abajo rodilla ~100 y cadera ~110 (sin despegar la cola); arriba rodilla ~8 ---- */
  {const up=nz([0,Math.cos(rad(52)),-Math.sin(rad(52))]),base=Object.assign({P:[0,22,0],up,fwd:[0,Math.sin(rad(52)),Math.cos(rad(52))],cuello:0},lados(m=>({G:[m*13,22,1.5],codo:[m*.5,-1,0]})));
    /* los pies van por una recta a 45° que sale de la cadera (el carro sube por la rampa): dist = cuánto se aleja el pie de la cadera */
    const d45=nz([0,1,1]),pose=dist=>{const K=Object.assign({},base),J=M3.joints(Object.assign({},base,{L:{},R:{}}));for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},base[sd],{A:add(add(J['H'+sd],[m*1.5,0,0]),mul(d45,dist)),rodilla:[m*.3,1,-.4],pie:nz([m*.3,1,.3]),sinRodillaPie:1});return K;};
    /* cámara casi de costado (jefe): así la rampa a 45° se ve en diagonal */
    D.legpress={cam:{yaw:85,pitch:12},apoyo:[],eq:[piso(30,[0,0,16]),losa(add([0,22,0],add(mul(up,14),mul(nz([0,Math.sin(rad(52)),Math.cos(rad(52))]),-7.3))),[1,0,0],nz([0,Math.sin(rad(52)),Math.cos(rad(52))]),up,[9,1.75,16]),losa([0,17,6],[1,0,0],[0,1,0],[0,0,1],[9,1.5,8]),
      {t:'losa',rel:['AL','AR'],c:[0,1.5,2.5],ejes:[[1,0,0],nz([0,-.45,-1]),nz([0,1,-.45])],med:[13,1.2,9],cls:'tq-banco',tapa:'tq-banco-t'}],
      A:pose(28),B:pose(38.6)};
    /* jefe: el riel pasa por DEBAJO de la plataforma en todos los cuadros (detrás, del lado contrario a los pies) y llega al bastidor del
       asiento: va por la línea que recorre el centro de la plataforma entre A y B, corrido 3 hacia atrás de la plataforma */
    {const c=u=>{const J=M3.jointsAt(D.legpress,u);return add(mul(add(J.AL,J.AR),.5),[0,1.5,2.5]);},pA=c(0),pB=c(1),d=nz(sub(pB,pA)),atras=mul(nz([0,-.45,-1]),-3);
      const ini=add(add(pA,mul(d,-14)),atras),fin=add(add(pB,mul(d,10)),atras);
      /* jefe: la rampa son 2 rieles paralelos que salen del bastidor del asiento y suben en diagonal; el carro va montado encima */
      for(const x of [8,-8]){const a=add(ini,[x,0,0]),b=add(fin,[x,0,0]);D.legpress.eq.push({t:'linea',a,b,w:2.6,tramos:6},{t:'linea',a,b:[x,0,a[2]],w:2.6},{t:'linea',a:b,b:[x,0,b[2]],w:2.6});}
      D.legpress.eq.push({t:'linea',a:add(ini,[8,0,0]),b:add(ini,[-8,0,0]),w:2.6},{t:'linea',a:[0,ini[1],ini[2]],b:[0,16,4],w:2.6});
      /* la máquina armada (sin el carro), para los gemelos en prensa: el mismo respaldo, asiento, rieles y patas */
      M3.AY.prensa={base,d45,carro:pA,d,maquina:D.legpress.eq.filter(e=>!e.rel)};}}
  /* ---- 45. extensión de cuádriceps: sentado (cadera ~90), rodilla de 90 a estirada, el rodillo sobre el tobillo ---- */
  {const base=Object.assign({P:[0,24,0],up:nz([0,1,-.08]),fwd:[0,0,1],cuello:0},lados(m=>({G:[m*13,23,2],codo:[m*.4,-1,0]})));
    D.legext=Object.assign({cam:{yaw:60,pitch:12},apoyo:[],eq:[piso(28,[0,0,10]),losa([0,18.25,4],[1,0,0],[0,1,0],[0,0,1],[8,1.75,10]),losa([0,40,-7.5],[1,0,0],[0,0,1],[0,1,0],[8,1.75,17],'tq-banco','tq-banco-t',-6),pata(0,16.5,4),
      {t:'rodillo',rel:['AL','AR'],a:[-8,1.5,2.5],b:[8,1.5,2.5],w:5}]},{A:piernas(base,92,0,90,null,{pie:[0,-.1,1]}),fases:[.25,.5,.75].map(u=>Object.assign({u},piernas(base,92,0,90-87*u,null,{pie:[0,-.1,1]}))),B:piernas(base,92,0,3,null,{pie:[0,-.1,1]})});}
  /* ---- 46. curl femoral acostado: boca abajo, la cadera apoyada; la rodilla de estirada a ~115; el rodillo detrás del tobillo ---- */
  {const base=Object.assign({P:[0,24,0],up:[0,0,1],fwd:[0,-1,0],face:[0,-1,0],cuello:-10},lados(m=>({G:[m*11,19.5,38],codo:[m*.5,0,-1]})));
    const pose=rod=>piernas(base,0,4,rod,[0,-1,0],{pie:[0,-.3,-1],sinRodillaPie:1});
    D.legcurl=Object.assign({cam:{yaw:65,pitch:15},apoyo:[],eq:[piso(34,[0,0,-4]),losa([0,17.25,8],[1,0,0],[0,1,0],[0,0,1],[8,1.75,30]),pata(0,15.5,-16),pata(0,15.5,30),{t:'rodillo',rel:['AL','AR'],a:[-8,3,-1],b:[8,3,-1],w:5}]},
      {A:pose(2),fases:[.33,.67].map(u=>Object.assign({u},pose(2+113*u))),B:pose(115)});}
  /* ---- 47. peso muerto rumano: rodillas fijas en ~20; la bisagra lleva la cola atrás hasta el tronco a ~70; la barra cuelga pegada ---- */
  {const pie=m=>({A:[m*6,1.8,0],pie:[m*.1,0,1],rodilla:[m*.1,0,1],barra:10.8,codo:[m*.3,0,-1]});
    const pose=(lean,pz,py)=>{const a=rad(lean);return Object.assign({P:[0,py,pz],up:[0,Math.cos(a),Math.sin(a)],fwd:[0,0,1],cuello:-12*lean/70,escapulas:{pro:-6,elev:0},bar:{colgada:3.5,ax:[1,0,0]}},lados(pie));};
    D.rdl={cam:{yaw:125,pitch:15},barra:{largo:32,discos:[[24,9]]},apoyo:['pies'],eq:[piso(26,[0,0,-2])],A:pose(0,-1.5,40.2),fases:[Object.assign({u:.5},pose(40,-9,39.0))],B:pose(72,-14,36.4)};}
  /* ---- 48. hip thrust: la espalda alta en el borde del banco, pies con la canilla vertical arriba; abajo cadera ~80, arriba 0 con
     retroversión leve y el mentón metido; la barra sobre la cadera ---- */
  {const N=[0,25.5,-21.5],pose=(cad)=>{const a=rad(cad>40?40:8),P=add(N,[0,-30*Math.sin(a),30*Math.cos(a)]),up=nz(sub(N,P));return Object.assign({P,up,fwd:nz(perp([0,1,0],up)),face:[0,1,0],cuello:cad>40?-20:15,pelvis:cad>40?0:-8,bar:{off:[0,-28.5,6.8],ax:[1,0,0]}},
      lados(m=>({A:[m*9,1.8,27],pie:[m*.2,0,1],rodilla:[m*.2,1,.6],barra:15,palma:1.5,codo:[m*.6,1,0]})));};
    D.hipthrust={cam:{yaw:120,pitch:10},barra:{largo:34,discos:[[29,8.5]]},apoyo:['pies'],eq:[piso(30,[0,0,0]),losa([0,10,-24],[1,0,0],[0,1,0],[0,0,1],[18,10,4])],A:pose(80),B:pose(0)};}
  /* ---- 49. curl femoral sentado: cadera ~90, rodilla de 5 a ~105; el rodillo detrás del tobillo y otro sobre los muslos ---- */
  {const base=Object.assign({P:[0,24,0],up:nz([0,1,-.15]),fwd:[0,0,1],cuello:0},lados(m=>({G:[m*13,23,2],codo:[m*.4,-1,0]})));
    const pose=rod=>piernas(base,90,6,rod,null,{pie:[0,-.1,1],sinRodillaPie:1});
    D.seatlegcurl=Object.assign({cam:{yaw:60,pitch:5},apoyo:[],eq:[piso(28,[0,0,10]),losa([0,18.25,4],[1,0,0],[0,1,0],[0,0,1],[8,1.75,10]),losa([0,40,-9],[1,0,0],[0,0,1],nz([0,1,-.15]),[8,1.75,17],'tq-banco','tq-banco-t',-6),pata(0,16.5,4),
      {t:'rodillo',a:[-10,29.5,14],b:[10,29.5,14],w:5},{t:'rodillo',rel:['AL','AR'],a:[-8,-1,-2],b:[8,-1,-2],w:5}]},{A:pose(5),fases:[.33,.67].map(u=>Object.assign({u},pose(5+100*u))),B:pose(105)});}
  /* ---- 50 y 51. abductores y aductores: sentado (cadera ~90, rodilla ~90), las rodillas de juntas a ~40° de cada lado ---- */
  {const base=Object.assign({P:[0,24,0],up:nz([0,1,-.1]),fwd:[0,0,1],cuello:0},lados(m=>({G:[m*13,23,2],codo:[m*.4,-1,0]})));
    const pose=abd=>piernas(base,90,abd,90,null,{pie:[0,0,1],sinRodillaPie:1});
    const eq=[piso(28,[0,0,10]),losa([0,18.25,4],[1,0,0],[0,1,0],[0,0,1],[8,1.75,10]),losa([0,40,-7.5],[1,0,0],[0,0,1],[0,1,0],[8,1.75,17],'tq-banco','tq-banco-t',-6),pata(0,16.5,4),
      {t:'rodillo',rel:'KL',a:[3,0,-4],b:[3,0,4],w:4},{t:'rodillo',rel:'KR',a:[-3,0,-4],b:[-3,0,4],w:4}];
    const mov=(a0,a1)=>({A:pose(a0),fases:[.33,.67].map(u=>Object.assign({u},pose(a0+(a1-a0)*u))),B:pose(a1)});
    D.hipabd=Object.assign({cam:{yaw:120,pitch:30},apoyo:[],eq},mov(3,40));D.hipadd=Object.assign({cam:{yaw:25,pitch:30},apoyo:[],eq:eq.map(e=>e.rel==='KL'?Object.assign({},e,{a:[-3,0,-4],b:[-3,0,4]}):e.rel==='KR'?Object.assign({},e,{a:[3,0,-4],b:[3,0,4]}):e)},mov(40,3));}
  /* ---- 52. patada de glúteo en polea: de frente a la polea, tronco 20° adelante; la pierna derecha patea de 20 de flexión a 15 de
     extensión con la rodilla fija; la izquierda apoya ---- */
  {const a=rad(20),base={P:[0,39.8,-3],up:[0,Math.cos(a),Math.sin(a)],fwd:[0,0,1],cuello:-8,L:{A:[6,1.8,0],pie:[.15,0,1],rodilla:[.15,0,1],G:[10,58,20],codo:[.3,-1,0]},R:{G:[-10,58,20],codo:[-.3,-1,0]}};
    const pose=c=>{const p=pierna(base,'R',c,4,10);return Object.assign({},base,{R:Object.assign({},base.R,p,{pie:[0,-.6,1],sinRodillaPie:1})});};
    D.glutekick={cam:{yaw:-60,pitch:12},apoyo:[],eq:[piso(28,[0,0,4],['AL']),{t:'linea',a:[0,0,26],b:[0,64,26],w:3},{t:'linea',a:[-12,58,24],b:[12,58,24],w:2.6},{t:'cable',a:[-4,4,26],a2:'AR'}],
      A:pose(20),fases:[.5].map(u=>Object.assign({u},pose(20-35*u))),B:pose(-15)};}
  /* ---- 53. zancada: abajo las dos rodillas a ~90 (la de atrás a pocos cm del piso), tronco vertical; arriba parado en el paso ---- */
  {const pose=(abajo)=>{const P=abajo?[0,23.5,0]:[0,36.8,0];return Object.assign({P,up:[0,1,0],fwd:[0,0,1],cuello:0,escapulas:{pro:0,elev:-3}},
      {L:{A:[6,1.8,17],pie:[.1,0,1],rodilla:[.1,0,1],desde:{dir:[0,-1,0],codo:5}},R:{A:[-6,4.5,-19],pie:[-.05,-.9,.4],rodilla:[-.05,0,1],sinRodillaPie:1,desde:{dir:[0,-1,0],codo:5}}});};
    D.lunge={cam:{yaw:65,pitch:10},apoyo:[],eq:[piso(30,[0,0,0],['AL','AR']),{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}],A:pose(true),B:pose(false)};}
  /* ---- 54. búlgara: el empeine de atrás sobre un banco (45 cm); el tronco a ~18°; abajo la rodilla de adelante ~100 ---- */
  {const pose=(abajo)=>{const a=rad(abajo?18:8),P=abajo?[0,22,-4]:[0,36.4,-4];return Object.assign({P,up:[0,Math.cos(a),Math.sin(a)],fwd:[0,0,1],cuello:-5},
      {L:{A:[6,1.8,13],pie:[.1,0,1],rodilla:[.1,0,1],desde:{dir:[0,-1,0],codo:5}},R:{A:[-6,23.5,-30],pie:[0,-.35,-1],rodilla:[-.05,-.4,1],sinRodillaPie:1,desde:{dir:[0,-1,0],codo:5}}});};
    D.bulgarian={cam:{yaw:65,pitch:12},apoyo:[],eq:[piso(32,[0,0,-8],['AL']),losa([-6,21,-33],[1,0,0],[0,1,0],[0,0,1],[7,1.5,7]),pata(-6,19.5,-33),{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}],A:pose(false),B:pose(true)};}
  /* ---- 55. hack: la espalda en el respaldo a 20° de la vertical; los pies en la plataforma un poco adelante; abajo rodilla ~110 ---- */
  {const a=rad(20),up=[0,Math.cos(a),-Math.sin(a)],fwd=[0,Math.sin(a),Math.cos(a)],lado=m=>({A:[m*9,6.5,10],pie:[m*.3,.25,.95],rodilla:[m*.35,0,1],G:undefined}),
      pose=(t)=>{const P=add([0,40.3,-2],mul(up,-t));const K=Object.assign({P,up,fwd,cuello:0},lados(lado));const J=M3.joints(Object.assign({},K,{L:{},R:{}}));
        for(const sd of ['L','R'])K[sd].G=add(add(J['S'+sd],mul(J.fwdC,10)),[sd==='L'?3:-3,-3,0]),K[sd].codo=[sd==='L'?1:-1,-1,0];return K;};
    D.hacksquat={cam:{yaw:60,pitch:15},apoyo:[],eq:[piso(30,[0,0,0]),{t:'losa',rel:'P',c:add(mul(up,14),mul(fwd,-7.4)),ejes:[[1,0,0],fwd,up],med:[9,1.75,19],cls:'tq-banco',tapa:'tq-banco-t',dk:-6},
      losa([0,4.5,9],[1,0,0],nz([0,1,-.25]),nz([0,.25,1]),[14,1.2,9]),{t:'linea',a:[13,4,-18],b:[13,80,-46],w:3},{t:'linea',a:[-13,4,-18],b:[-13,80,-46],w:3}],
      A:pose(-2.85),fases:[Object.assign({u:.5},pose(5.5))],B:pose(13.8)};}
  /* ---- 56. goblet: la mancuerna vertical contra el pecho, codos abajo; abajo profunda (rodilla ~130) con el tronco a ~22 ---- */
  {const lado=m=>Object.assign(piesSq(m),{codo:[m*.2,-1,.2]}),pose=(P,lean)=>{const a=rad(lean),K=Object.assign({P,up:[0,Math.cos(a),Math.sin(a)],fwd:[0,0,1],cuello:0},lados(lado));
      const J=M3.joints(Object.assign({},K,{L:{},R:{}}));for(const sd of ['L','R'])K[sd]=Object.assign({},K[sd],{G:add(add(J.N,mul(J.fwdC,9)),add(mul(J.up,-8),mul(J.leftC,sd==='L'?2.5:-2.5)))});return K;};
    D.goblet={cam:{yaw:35,pitch:15},apoyo:['pies'],eq:[piso(26,[0,0,1]),{t:'db3',at:'GL',ax:[0,1,0]}],A:pose([0,40.3,-1],6),fases:[Object.assign({u:.5},pose([0,29,-4.5],15))],B:pose([0,14.5,-7],22)};}
  /* ---- 57. subida al cajón (44 cm): abajo el pie izquierdo arriba con la rodilla ~95; arriba parado sobre el cajón ---- */
  {const pose=(arriba)=>Object.assign({P:arriba?[0,62.6,10]:[0,40.5,-3],up:nz([0,1,arriba?0:.18]),fwd:[0,0,1],cuello:0},
      {L:{A:[6,23.8,12],pie:[.1,0,1],rodilla:[.1,0,1],desde:{dir:[0,-1,0],codo:5}},R:arriba?{A:[-6,26,0],pie:[0,-.4,1],rodilla:[0,0,1],sinRodillaPie:1,desde:{dir:[0,-1,0],codo:5}}:{A:[-6,1.8,-6],pie:[-.1,0,1],rodilla:[-.1,0,1],desde:{dir:[0,-1,0],codo:5}}});
    D.stepup={cam:{yaw:60,pitch:12},apoyo:[],eq:[piso(30,[0,0,4],['AR']),losa([0,11,14],[1,0,0],[0,1,0],[0,0,1],[14,11,11]),{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}],A:pose(false),B:pose(true)};}
  /* ---- 58. Smith: la barra en el trapecio, en el riel; los pies 8 adelante de la barra; abajo el tronco a ~15° y la rodilla ~110 ---- */
  {const lado=m=>({A:[m*9,1.8,8],pie:[m*.26,0,.97],rodilla:[m*.3,0,1],barra:16,palma:1.5,codo:[m*.3,-1,-.6]}),bar={off:[0,-2.5,-5.6]};
    D.smithsquat={cam:{yaw:35,pitch:15},barra:{largo:37,discos:[[32,8.5]]},apoyo:['pies'],eq:[piso(26,[0,0,4]),{t:'linea',a:[37,0,-2],b:[37,98,-2],w:2.6},{t:'linea',a:[-37,0,-2],b:[-37,98,-2],w:2.6},{t:'linea',a:[37,98,-2],b:[-37,98,-2],w:2.6}],
      A:Object.assign({P:[0,38.9,-1],up:nz([0,1,.05]),fwd:[0,0,1],cuello:0,bar},lados(lado)),fases:[Object.assign({u:.5,P:[0,29.8,-3.5],up:nz([0,1,.15]),fwd:[0,0,1],cuello:0,bar},lados(lado))],
      B:Object.assign({P:[0,19.5,-6],up:nz([0,1,.27]),fwd:[0,0,1],cuello:-5,bar},lados(lado))};}
  /* ---- 59 y 60. gemelos de pie y sentado: la punta del pie en el borde del escalón; abajo dorsiflexión ~15, arriba flexión plantar ~40 ---- */
  const tobillo=(ang,m,T)=>{const a=rad(90-ang),fd=nz([m*.08,Math.cos(a),Math.sin(a)]);return {A:add(sub(T,mul(fd,7)),[0,1.8,0]),pie:fd,rodilla:[m*.08,0,1],sinRodillaPie:1};};
  {const T=m=>[m*6,10,7],pose=ang=>{const AL=tobillo(ang,1,T(1)),P=[0,AL.A[1]+38.9,0];const K=Object.assign({P,up:[0,1,0],fwd:[0,0,1],cuello:0},{L:AL,R:tobillo(ang,-1,T(-1))});
      const J=M3.joints(Object.assign({},K,{L:{},R:{}}));for(const sd of ['L','R'])K[sd]=Object.assign({},K[sd],{G:add(J['S'+sd],[sd==='L'?1:-1,4,11]),codo:[sd==='L'?1:-1,-1,0]});return K;};
    D.calf={cam:{yaw:150,pitch:10},apoyo:[],eq:[piso(26,[0,0,2],[]),losa([0,5,12],[1,0,0],[0,1,0],[0,0,1],[12,5,5]),{t:'rodillo',rel:['SL','SR'],a:[-10,2.5,0],b:[10,2.5,0],w:5},{t:'linea',a:[25,0,6],b:[25,96,6],w:3},{t:'linea',a:[-25,0,6],b:[-25,96,6],w:3}],
      A:pose(15),B:pose(-40)};}
  {const T=m=>[m*6,10,26],pose=ang=>{const K=Object.assign({P:[0,30,0],up:[0,1,0],fwd:[0,0,1],cuello:0},{L:tobillo(ang,1,T(1)),R:tobillo(ang,-1,T(-1))});
      const J=M3.joints(Object.assign({},K,{L:{},R:{}}));for(const sd of ['L','R'])K[sd]=Object.assign({},K[sd],{G:add(J['H'+sd],[0,11,17]),codo:[sd==='L'?1:-1,-1,0]});return K;};
    D.seatedcalf={cam:{yaw:120,pitch:12},apoyo:[],eq:[piso(28,[0,0,12],[]),losa([0,24.25,2],[1,0,0],[0,1,0],[0,0,1],[8,1.75,9]),pata(0,22.5,2),losa([0,5,31],[1,0,0],[0,1,0],[0,0,1],[12,5,5]),{t:'rodillo',rel:['KL','KR'],a:[-10,3.5,-2],b:[10,3.5,-2],w:5}],
      A:pose(15),B:pose(-40)};}
})();
/* ===== SW-13, lote 4 (EX 61–77; fichas en .equipo/SW-13/tecnica/lote4.md) ===== */
(()=>{
  const D=M3.DEFS,{biseca,med,losa,pata,lados,nz,brazo,arco,pierna}=M3.AY,rad=d=>d*Math.PI/180;
  const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a);
  const perp=(v,ax)=>sub(v,mul(ax,dot(v,ax)));
  const piso=(r,c,s)=>({t:'piso',c:c||[0,0,-20],r:r||30,sombras:s||[]});
  const J0=K=>M3.joints(Object.assign({},K,{L:{},R:{}}));
  /* cuerpo recto apoyado en un punto (los tobillos, o las rodillas): la base del cuello a altura Ny, sobre el círculo de radio largo
     alrededor del apoyo; boca abajo (chest hacia el piso) o boca arriba */
  function recto(apoyo,Ny,largo,boca){const dy=Ny-apoyo[1],dz=Math.sqrt(Math.max(1,largo*largo-dy*dy)),N=[apoyo[0],Ny,apoyo[2]+dz],uu=nz(sub(N,apoyo));
    const P=add(N,mul(uu,-30)),fwd=boca==='arriba'?nz(perp([0,1,0],uu)):nz(perp([0,-1,0],uu));return {P,up:uu,fwd,face:boca==='arriba'?[0,1,0]:[0,-1,0]};}
  M3.AY.recto=recto;
  /* flexiones en general: manos (mano(J,m) → G y dirección), apoyo de los pies (o rodillas), técnica; la altura sale de la bisección para
     que el codo dé lo pedido (codo 3 arriba, el de la ficha abajo) */
  function flexionG(o,codo){const arma=Ny=>{const b=recto(o.apoyo,Ny,o.largo||69,'abajo'),K=Object.assign({},b,{cuello:-10},o.tec||{});const J=J0(K);
      for(const [sd,m] of [['L',1],['R',-1]]){const h=o.mano(J,m,K);K[sd]=Object.assign({},o.lado?o.lado(m,K,J):{A:add(add(K.P,mul(K.up,-(o.piesL||38.9))),[m*(o.pies||3),0,0]),rodilla:[0,-1,0],pie:[0,-1,.35]},h);}return K;};
    const sd=o.mide||'L',y=biseca(y=>{const K=arma(y),J=M3.joints(K);return (J.ok['G'+sd].llega?med(K)[sd].codo:0)-codo;},o.apoyo[1]+2,o.apoyo[1]+60);return arma(y);}
  const manoPiso=(x,dz,dir)=>(J,m)=>({G:[m*x,.8,J['S'+(m>0?'L':'R')][2]+dz],mano:dir?dir(m):[m*.12,-.08,1],codo:[m*.45,0,-1]});
  const sup=['GL','GR'];
  /* ---- 61. gemelos en prensa: en la prensa, rodillas estiradas; el tobillo de dorsiflexión 15 a flexión plantar 40; la plataforma va con la punta ---- */
  {const PR=M3.AY.prensa,base=PR.base,n1=nz([0,-.45,-1]),cara=add(PR.carro,mul(n1,1.2));
    /* la misma prensa de 45° (jefe): rodillas casi estiradas (el tobillo sobre la recta a 45° que sale de la cadera, a 38,8); solo la punta del
       pie va sobre el carro, que corre por los rieles empujado por la punta */
    const n2=nz([0,1,-.45]),placa=b=>add(add(cara,mul(PR.d,dot(sub(b,cara),n1)/dot(PR.d,n1))),mul(n1,-1.2));
    const arma=(tob,fi)=>{const K=Object.assign({},base),J=J0(base),dir=nz([0,Math.sin(rad(fi)),Math.cos(rad(fi))]);for(const [sd,m] of [['L',1],['R',-1]]){const A=add(add(J['H'+sd],[m*1.5,0,0]),mul(dir,38.95)),rod=[m*.3,1,-.4],
        su=nz(sub(J['H'+sd],A)),f=nz(perp(rod,su)),fd=nz(add(mul(su,Math.cos(rad(90-tob))),mul(f,Math.sin(rad(90-tob)))));
        K[sd]=Object.assign({},base[sd],{A,rodilla:rod,pie:fd,sinRodillaPie:1});}return K;};
    /* las piernas un poco más bajas que la recta de la prensa: así, al empezar, la punta del pie queda en el borde de abajo del carro (a ~4 del borde; al subir, la punta resbala ~3,5 por la cara del carro y llega a ~0,3 del borde) */
    const enPlaca=K=>{const J=M3.joints(K),b=mul(add(J.TL,J.TR),.5);return dot(sub(b,placa(b)),n2);},fi=biseca(fi=>enPlaca(arma(15,fi))+5.3,15,45),pose=tob=>arma(tob,fi);
    D.presscalf={cam:{yaw:60,pitch:5},apoyo:[],eq:[piso(30,[0,0,16])].concat(PR.maquina.filter(e=>e.t!=='piso'),[{t:'losa',rel:['TL','TR'],riel:{o:cara,d:PR.d,n:n1},c:mul(n1,-1.2),ejes:[[1,0,0],n1,nz([0,1,-.45])],med:[13,1.2,9],cls:'tq-banco',tapa:'tq-banco-t'}]),A:pose(15),B:pose(-40)};}
  /* ---- 62. crunch: boca arriba con las rodillas a 90 y los pies apoyados; la lumbar queda en el piso y se enrolla la dorsal (~30) ---- */
  {const pose=d=>{const ph=Math.atan2(18*Math.sin(rad(d)),12+18*Math.cos(rad(d))),up=[0,Math.sin(ph),-Math.cos(ph)],fwd=[0,Math.cos(ph),Math.sin(ph)];
      const K=Object.assign({P:[0,5.5,0],up,fwd,face:[0,1,0],columna:{lumbar:0,dorsal:d},cuello:d*.6,pelvis:-5},lados(m=>({A:[m*7,1.8,25],pie:[m*.1,0,1],rodilla:[m*.1,1,.2],codo:[m*1,.2,-.2]})));
      const J=J0(K);for(const sd of ['L','R'])K[sd].G=add(add(J.H,mul(J.left,sd==='L'?8.5:-8.5)),mul(J.hd,-1));return K;};
    D.crunch={cam:{yaw:65,pitch:15},apoyo:['pies'],eq:[piso(34,[0,0,-6],['AL','AR'])],A:pose(0),B:pose(30)};}
  /* ---- 63. elevación de piernas colgado: colgado activo; las piernas rectas suben a ~95 de cadera con retroversión al final ---- */
  {const base=Object.assign({P:[0,43.6,0],up:[0,1,0],fwd:[0,0,1],cuello:0,escapulas:{pro:0,elev:-5}},lados(m=>({G:[m*10.5,100,0],codo:[m*1,-.8,.2]})));
    const pose=(c,pel,lum)=>{const K=Object.assign({},base,{pelvis:pel,columna:{lumbar:lum,dorsal:0}});for(const sd of ['L','R']){const p=pierna(K,sd,c,3,5);K[sd]=Object.assign({},base[sd],p,{pie:[0,-.3,1],sinRodillaPie:1});}return K;};
    D.legraise={cam:{yaw:60,pitch:10},apoyo:[],eq:[piso(24,[0,0,6]),{t:'linea',a:[-30,100,0],b:[30,100,0],w:2.6,tramos:6},{t:'linea',a:[30,100,0],b:[30,114,0],w:2.6},{t:'linea',a:[-30,100,0],b:[-30,114,0],w:2.6}],
      A:pose(3,0,0),fases:[.1,.2,.3,.4,.5,.6,.7,.8,.9].map(u=>Object.assign({u},pose(3+92*u,-15*u,12*u))),B:pose(95,-15,12)};}
  /* ---- 64. plancha: antebrazos con los codos bajo los hombros (codo a 90), el cuerpo recto (cadera 0) con retroversión leve ---- */
  {const o={apoyo:[0,8.4,-62],tec:{pelvis:-8,escapulas:{pro:6,elev:-3}},mano:(J,m)=>{const S=J['S'+(m>0?'L':'R')];return {G:[m*9,1.2,S[2]+16],codo:[m*.2,-1,0],palma:2,mano:[m*.1,-.05,1]};}};
    /* se sostiene: entre A y B apenas cambia (el codo de 90 a 92), así la ficha respira */
    D.plank={cam:{yaw:55,pitch:5},apoyo:['manos'],eq:[piso(24,[0,0,-28],sup)],A:flexionG(o,90),B:flexionG(o,92)};}
  /* ---- 65. crunch en polea: de rodillas, la cadera fija; la columna se enrolla (lumbar 25, dorsal 35) y el tronco termina a ~75° ---- */
  {const lean=rad(25),pu=[0,Math.cos(lean),Math.sin(lean)],fwdP=[0,-Math.sin(lean),Math.cos(lean)];
    const pose=(l,d)=>{const ph=Math.atan2(12*Math.sin(rad(l))+18*Math.sin(rad(l+d)),12*Math.cos(rad(l))+18*Math.cos(rad(l+d))),up=nz(add(mul(pu,Math.cos(ph)),mul(fwdP,Math.sin(ph))));
      const K=Object.assign({P:[0,22.5,-1],up,fwd:fwdP,cuello:d*.4,columna:{lumbar:l,dorsal:d},escapulas:{pro:5,elev:0}},lados(m=>({A:[m*6,2,-19],pie:[0,-.2,-1],rodilla:[m*.05,-.3,1],sinRodillaPie:1,codo:[m*.6,-1,.4]})));
      const J=J0(K);for(const sd of ['L','R'])K[sd].G=add(add(J.H,mul(J.left,sd==='L'?7:-7)),add(mul(J.hd,-2),mul(J.face,6)));return K;};
    D.cablecrunch={cam:{yaw:65,pitch:12},apoyo:[],eq:[piso(28,[0,0,0],[]),{t:'linea',a:[0,0,50],b:[0,98,50],w:3},{t:'cable',a:[0,94,48],a2:'GL'},{t:'cable',a:[0,94,48],a2:'GR',sinPolea:1}],A:pose(0,0),fases:[Object.assign({u:.5},pose(12,18))],B:pose(25,35)};}
  /* ---- 66. rueda abdominal: de rodillas; de la cadera a ~70 con los brazos bajo los hombros, a la cadera ~20 con los brazos arriba; hollow ---- */
  {const pose=(lean,hipEx)=>{const a=rad(lean),Kn=[0,2.75,0],P=add(Kn,[0,20*Math.cos(a),20*Math.sin(a)]),b=rad(hipEx),up=nz([0,Math.cos(b),Math.sin(b)]);
      const K=Object.assign({P,up,fwd:nz(perp([0,-1,0],up)),face:[0,-1,0],cuello:-10,pelvis:-10,columna:{lumbar:0,dorsal:8},escapulas:{pro:8,elev:-3}},lados(m=>({A:[m*6,2,-19],pie:[0,-.2,-1],rodilla:[0,-1,.2],sinRodillaPie:1,codo:[m*.3,1,-.3]})));
      const J=J0(K);const S=J.SL,R=30.95,dz=Math.sqrt(Math.max(0,R*R-(S[1]-4)**2));for(const [sd,m] of [['L',1],['R',-1]])K[sd].G=[m*7,4,J['S'+sd][2]+dz];return K;};
    const A=pose(8,82),B=pose(52,95);
    D.abwheel={cam:{yaw:60,pitch:5},apoyo:[],eq:[piso(34,[0,0,24],[]),{t:'bola',rel:['GL','GR'],c:[0,0,0],r:4,cls:'tq-plate',dk:-.3}],A,fases:[.2,.4,.6,.8].map(u=>Object.assign({u},pose(8+44*u,82+13*u))),B};}
  /* ---- 67. escaladores: plancha alta (brazos estirados bajo los hombros); una rodilla llega bajo el pecho (cadera ~110, rodilla ~115) ---- */
  {const K1=flexionG({apoyo:[0,8.4,-62],tec:{escapulas:{pro:8,elev:-3}},mano:manoPiso(10.5,1)},3);
    /* la cadera un poco más alta que la línea (la ficha deja hasta 15°): el tronco gira sobre los hombros, que quedan donde estaban; con la
       cadera en la línea recta, la rodilla que viene pasaría por el piso */
    const mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t),S0=(J=>mix(J.SL,J.SR,.5))(J0(K1)),giraX=(v,a)=>[v[0],v[1]*Math.cos(a)-v[2]*Math.sin(a),v[1]*Math.sin(a)+v[2]*Math.cos(a)],a=rad(9);
    const K0=Object.assign({},K1,{P:add(S0,giraX(sub(K1.P,S0),a)),up:giraX(K1.up,a),fwd:giraX(K1.fwd,a)});{const S1=(J=>mix(J.SL,J.SR,.5))(J0(K0));K0.P=add(K0.P,sub(S0,S1));}
    /* la pierna de atrás: estirada, en la punta del pie; la que viene llega con la cadera en 110 y la rodilla en 115. En el camino la rodilla
       dobla lo que haga falta para que el pie no toque el piso, y se abre un poco para pasar por arriba de él */
    const piso0=(K,sd)=>{const J=M3.joints(K);return Math.min(J['A'+sd][1]-2.5,J['T'+sd][1]-.3,J['K'+sd][1]-2.2);};
    const pata0=(K,sd,c,ab,r,tt)=>Object.assign({},K[sd],pierna(K,sd,c,ab,r,[0,-1,0]),{pie:[0,-.6,-1],sinRodillaPie:tt>.05?1:0});
    const cAtras=biseca(c=>{const K=Object.assign({},K0);K.L=pata0(K0,'L',c,4,6,0);return M3.joints(K).TL[1]-.2;},-10,40);
    const pose=t=>{const K=JSON.parse(JSON.stringify(K0));for(const [sd,tt] of [['L',1-t],['R',t]]){const c=cAtras+(110-cAtras)*tt,ab=4+10*Math.sin(Math.PI*tt);let r=6+109*tt;
        const ok=r=>{const Q=Object.assign({},K);Q[sd]=pata0(K,sd,c,ab,r,tt);return piso0(Q,sd);};if(tt>.02&&ok(r)<0)for(let rr=r;rr<=140;rr+=1){r=rr;if(ok(rr)>=0)break;}
        K[sd]=pata0(K,sd,c,ab,r,tt);}return K;};
    D.mtclimb={cam:{yaw:55,pitch:12},apoyo:['manos'],eq:[piso(28,[0,0,-26],sup)],A:pose(0),fases:[.1,.2,.3,.4,.5,.6,.7,.8,.9].map(u=>Object.assign({u},pose(u))),B:pose(1)};}
  /* ---- 68. dead bug: boca arriba con la lumbar en el piso; cadera y rodilla a 90, brazos verticales; sale el brazo izquierdo atrás y la pierna
     derecha se estira cerca del piso ---- */
  {const base={P:[0,5.5,0],up:[0,0,-1],fwd:[0,1,0],face:[0,1,0],cuello:0,pelvis:-8,columna:{lumbar:0,dorsal:0}};
    const pose=(ext)=>{const K=Object.assign({},base);for(const [sd,m] of [['L',1],['R',-1]]){const b=brazo(base,sd,ext&&sd==='L'?170:90,3,3,(J,mm)=>J.up),p=pierna(base,sd,ext&&sd==='R'?12:90,3,ext&&sd==='R'?5:90,[0,1,0]);
        K[sd]=Object.assign({},p,{G:b.G,codo:b.codo,pie:[0,.3,1],sinRodillaPie:1});}return K;};
    D.deadbug={cam:{yaw:120,pitch:30},apoyo:[],eq:[piso(34,[0,0,-6],[])],A:pose(false),B:pose(true)};}
  /* ---- 69. giro ruso: sentado con el tronco 40° atrás y las rodillas ~85 (pies apoyados); el tórax gira ±40 con la pelota a los costados ---- */
  {const a=rad(40),up=[0,Math.cos(a),-Math.sin(a)],pose=g=>{const K=Object.assign({P:[0,6,0],up,fwd:[0,Math.sin(a),Math.cos(a)],giro:g,cuello:0,columna:{lumbar:0,dorsal:0}},lados(m=>({A:[m*6,1.8,30],pie:[m*.1,0,1],rodilla:[m*.1,.6,1]})));
      const J=J0(K);const c=add(add(J.N,mul(J.up,-15)),mul(J.fwdC,13));for(const [sd,m] of [['L',1],['R',-1]])Object.assign(K[sd],{G:add(c,mul(J.leftC,m*4.5)),codo:[m*.6,-1,-.2]});return K;};
    D.russian={cam:{yaw:30,pitch:25},apoyo:['pies'],eq:[piso(30,[0,0,12],['AL','AR']),{t:'bola',rel:['GL','GR'],c:[0,1,0],r:5.5}],A:pose(-40),fases:[Object.assign({u:.5},pose(0))],B:pose(40)};}
  /* ---- 70. hiperextensiones en banco a 45°: el pad bajo el pliegue de la cadera; de la cadera a ~85 al cuerpo en línea (el ángulo del banco) ---- */
  {const P=[0,37.6,5.6],legs=nz([0,1,1]),fwd0=nz([0,-1,1]);
    const pose=flex=>{const f=rad(flex),up=nz(add(mul(legs,Math.cos(f)),mul(fwd0,Math.sin(f))));const K=Object.assign({P,up,fwd:nz(perp(fwd0,up)),cuello:0,columna:{lumbar:0,dorsal:0}},lados(m=>({A:[m*5,10,-22],pie:[0,-.5,1],rodilla:[0,-1,1],sinRodillaPie:1,codo:[m*.4,-1,0]})));
      const J=J0(K);for(const [sd,m] of [['L',1],['R',-1]])K[sd].G=add(add(J.N,mul(J.fwdC,7)),add(mul(J.up,-6),mul(J.leftC,-m*3)));return K;};
    D.hyper={cam:{yaw:60,pitch:12},apoyo:[],eq:[piso(32,[0,0,-4],[]),losa(add(P,add(mul(fwd0,6.5),mul(legs,-5))),[1,0,0],fwd0,legs,[8,1.5,7]),{t:'rodillo',a:[-9,13.5,-26],b:[9,13.5,-26],w:5},
      {t:'linea',a:[0,0,-28],b:[0,14,-26],w:3},{t:'linea',a:[0,14,-26],b:add(P,add(mul(fwd0,6.5),mul(legs,-8))),w:3},{t:'linea',a:[0,0,6],b:add(P,mul(fwd0,6.5)),w:3}],A:pose(85),B:pose(0)};}
  /* ---- 71–76. flexiones ---- */
  const flex=(o,c0,c1)=>({A:flexionG(o,c0),B:flexionG(Object.assign({},o,{tec:Object.assign({},o.tec,o.tecB)}),c1)});
  /* de rodillas: el apoyo son las rodillas (el cuerpo recto de la rodilla a la cabeza), los pies en el aire */
  {const o={apoyo:[0,2.75,-40],largo:50,tec:{escapulas:{pro:10,elev:-3}},tecB:{escapulas:{pro:-10,elev:-3}},mano:manoPiso(11,1),
      lado:(m,K,J)=>{const Kn=add(K.P,mul(K.up,-20)),fwd=K.fwd;return {A:add(add(Kn,mul(K.up,-19*Math.cos(rad(70)))),add(mul(fwd,-19*Math.sin(rad(70))),[m*3,0,0])),rodilla:[0,-1,0],pie:[0,-.3,-1],sinRodillaPie:1};}};
    D.kneepush=Object.assign({cam:{yaw:50,pitch:0},apoyo:[],eq:[piso(26,[0,0,-14],sup)]},flex(o,3,100));}
  D.diamond=Object.assign({cam:{yaw:30,pitch:18},apoyo:['manos'],eq:[piso(28,[0,0,-26],sup)]},flex({apoyo:[0,8.4,-62],tec:{escapulas:{pro:10,elev:-3}},tecB:{escapulas:{pro:-10,elev:-3}},mano:(J,m)=>({G:[m*2.6,.8,J.SL[2]+4],mano:[-m*.5,-.08,.85],codo:[m*.15,0,-1]})},3,110));
  /* arquero: manos muy abiertas (2,3×); abajo el cuerpo va hacia la izquierda: esa mano se dobla (~100) y la otra queda estirada */
  {const A=flexionG({apoyo:[0,8.4,-62],tec:{escapulas:{pro:5,elev:-3}},mano:(J,m)=>({G:[m*21,.8,J.SL[2]+1],mano:[m*.8,-.08,.6],codo:[m*.5,0,-1]})},3);
    const arma=(Ny,dx)=>{const b=recto([dx,8.4,-62],Ny,69,'abajo');const K=Object.assign({},b,{cuello:-10,escapulas:{pro:-5,elev:-3}});
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},A[sd],{A:add(add(K.P,mul(K.up,-38.6)),[m*3,0,0])});return K;};
    const Ny=12,dx=biseca(x=>{const K=arma(Ny,x),J=M3.joints(K);return (J.ok.GR.llega?med(K).R.codo:0)-5;},0,30);
    D.archerpush={cam:{yaw:35,pitch:10},apoyo:['manos'],eq:[piso(30,[0,0,-26],sup)],A,B:arma(Ny,dx)};}
  /* pseudo planche: manos a la altura de la cintura con los dedos atrás, hombros adelante (lean), escápulas en protracción y depresión, hollow;
     abajo el codo ~100 pegado al tronco */
  D.pppush=Object.assign({cam:{yaw:60,pitch:20},apoyo:['manos'],eq:[piso(30,[0,0,-26],sup)]},flex({apoyo:[0,8.4,-62],tec:{escapulas:{pro:18,elev:-8},columna:{lumbar:0,dorsal:12},pelvis:-12},tecB:{escapulas:{pro:15,elev:-8}},
    mano:(J,m)=>({G:[m*10,.8,J.P[2]+12],mano:[m*.45,-.1,-.9],codo:[m*.12,0,-1]})},3,100));
  /* a un brazo: los pies abiertos (~2×), la mano izquierda bajo el hombro, la derecha en la espalda baja; el tronco gira 15 hacia la mano */
  {const o={apoyo:[0,8.4,-62],pies:13,piesL:38.1,tec:{giro:-15,escapulas:{pro:6,elev:-5}},mide:'L',mano:(J,m,K)=>m>0?{G:[4,.8,J.SL[2]],mano:[.3,-.08,1],codo:[.25,0,-1]}:{G:add(add(J.P,mul(J.up,8)),add(mul(J.fwdC,-7),mul(J.leftC,-3))),codo:[-.3,-1,0]}};
    D.oapush=Object.assign({cam:{yaw:30,pitch:12},apoyo:['manos'],eq:[piso(30,[0,0,-26],['GL'])]},flex(o,3,100));}
  /* flexión en planche: solo las manos apoyan; el cuerpo horizontal con la espalda alta redondeada, retroversión y la cadera en 0–5; las
     manos bajo la cintura con los dedos afuera y atrás; abajo codo ~90 pegado */
  {const arma=Ny=>{const P=[0,Ny,0],up=[0,0,1],fwd=[0,-1,0];const K={P,up,fwd,face:[0,-1,0],cuello:-12,columna:{lumbar:0,dorsal:13},pelvis:-15,escapulas:{pro:18,elev:-8}};
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]={G:[m*10.4,.8,4],mano:[m*.45,-.1,-.9],codo:[m*.15,0,-1],A:[m*3,Ny,-38.85],rodilla:[0,-1,0],pie:[0,-.25,-1]};return K;};
    const y=c=>biseca(y=>{const K=arma(y),J=M3.joints(K);return (J.ok.GL.llega?med(K).L.codo:0)-c;},2,40);
    D.planchepush={cam:{yaw:65,pitch:12},apoyo:['manos'],eq:[piso(34,[0,0,-6],sup)],A:arma(y(1.5)),B:arma(y(90))};}
  /* ---- 77. remo australiano: debajo de la barra (a 48), el cuerpo recto de los talones a los hombros; arriba el pecho toca la barra ---- */
  {const heel=[0,3,-55],arma=(Ny,esc)=>{const b=recto(heel,Ny,69,'arriba');const K=Object.assign({},b,{cuello:0,escapulas:esc||{pro:6,elev:0}});
      /* boca arriba con la cabeza hacia +z, la izquierda de la figura queda en −x */
      for(const [sd,m] of [['L',-1],['R',1]])K[sd]={G:[m*12,48,0],codo:[m*1,-.3,-1],A:add(add(b.P,mul(b.up,-38.8)),[m*2,0,0]),pie:[0,1,.35],rodilla:[0,1,0],sinRodillaPie:1};return K;};
    const y=(c,esc)=>arma(biseca(y=>{const K=arma(y,esc),J=M3.joints(K);return (J.ok.GL.llega?med(K).L.codo:0)-c;},8,46),esc);
    D.austrow={cam:{yaw:60,pitch:15},apoyo:[],eq:[piso(34,[0,0,-30],[]),{t:'linea',a:[-24,48,0],b:[24,48,0],w:2.6,tramos:6},{t:'linea',a:[24,48,0],b:[24,0,0],w:2.6},{t:'linea',a:[-24,48,0],b:[-24,0,0],w:2.6}],
      /* arriba de todo, los brazos justo estirados: el borde donde la mano llega a la barra */
      A:arma(biseca(y=>M3.joints(arma(y)).ok.GL.llega?1:-1,8,46)+.05),B:y(135,{pro:-15,elev:-6})};}
})();
/* ===== SW-13, lote 5 (EX 78–97; fichas en .equipo/SW-13/tecnica/lote5.md): colgados, fondos, piernas a una pierna, soportes, verticales y levers ===== */
(()=>{
  const D=M3.DEFS,{biseca,med,losa,lados,nz,brazo,pierna}=M3.AY,rad=d=>d*Math.PI/180;
  const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const perp=(v,ax)=>sub(v,mul(ax,dot(v,ax))),mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t);
  const J0=K=>M3.joints(Object.assign({},K,{L:{},R:{}}));
  const BAR=100,barraFija=()=>[{t:'piso',c:[0,0,-4],r:26,sombras:[]},{t:'linea',a:[-34,BAR,0],b:[34,BAR,0],w:2.6,tramos:8},{t:'linea',a:[34,BAR,0],b:[34,114,0],w:2.6},{t:'linea',a:[-34,BAR,0],b:[-34,114,0],w:2.6}];
  /* el tronco a t grados de la vertical: + hacia atrás (la espalda hacia -z), − hacia adelante; mira a +z */
  const torso=t=>({up:nz([0,Math.cos(rad(t)),-Math.sin(rad(t))]),fwd:nz([0,Math.sin(rad(t)),Math.cos(rad(t))])});
  /* las puntas: el pie a tob grados de la tibia (+ dorsiflexión, − puntas estiradas), del lado al que mira la rodilla */
  const puntas=(K,tob,sds)=>{const J=M3.joints(K);K=Object.assign({},K);for(const sd of sds||['L','R']){const su=nz(sub(J['K'+sd],J['A'+sd])),f=nz(perp(K[sd].rodilla||J.fwd,su));
      K[sd]=Object.assign({},K[sd],{pie:nz(add(mul(su,Math.sin(rad(tob))),mul(f,Math.cos(rad(tob))))),sinRodillaPie:1});}return K;};
  /* las piernas por ángulos (cadera, abducción, rodilla) sobre la pose ya ubicada; tob: las puntas */
  const piernas=(K,cad,abd,rod,tob,frente)=>{const o=Object.assign({},K);for(const sd of ['L','R']){const c=Array.isArray(cad)?cad[sd==='L'?0:1]:cad,r=Array.isArray(rod)?rod[sd==='L'?0:1]:rod;
      o[sd]=Object.assign({},K[sd],pierna(K,sd,c,abd,r,frente));}return tob==null?o:puntas(o,tob);};
  /* ubica el cuerpo (P) con las manos fijas: los hombros (su punto medio) en x = sx y z = sz, y la altura que da ese codo (lado sd).
     dir = +1 si el codo crece al subir (colgado), −1 si crece al bajar (soporte sobre las manos) */
  const ubicar=(K,codo,sx,sz,lo,hi,sd,ref)=>{sd=sd||'L';const J=J0(K),S=ref?J['S'+ref]:mix(J.SL,J.SR,.5),dx=sx-S[0],dz=sz-S[2],at=y=>Object.assign({},K,{P:[K.P[0]+dx,y,K.P[2]+dz]});
    const f=y=>{const Q=at(y),Jq=M3.joints(Q);return Jq.ok['G'+sd].llega?med(Q)[sd].codo-codo:-90;};
    return at(biseca(f,lo,hi));};
  const cuerpo=(t,o)=>Object.assign({P:[0,60,0],cuello:0},torso(t),o||{});
  const manosBarra=(w,codo)=>lados(m=>({G:[m*w,BAR,0],palma:1.5,codo}));
  Object.assign(M3.AY,{torso,puntas,ubicar,cuerpo});

  /* ---- 78. dominadas en L: piernas a 90 con las rodillas estiradas y las puntas; colgado con el tronco 10 atrás → arriba codo 130 y el
     tronco 20 atrás para que las piernas pasen la barra; escápulas deprimidas (arriba, también retraídas); retroversión 12 ---- */
  {const w=9.9,pose=(t,codo,sz,esc,cd)=>{let K=cuerpo(t,Object.assign({columna:{lumbar:6,dorsal:0},pelvis:-12,escapulas:esc},manosBarra(w,null)));
      K=Object.assign(K,lados(m=>({G:[m*w,BAR,0],palma:1.5,codo:cd(m)})));K=ubicar(K,codo,0,sz,20,76);return piernas(K,92,3,2,-38);};
    D.lpullup={cam:{yaw:60,pitch:10},apoyo:[],eq:barraFija(),
      A:pose(10,3,-1,{pro:0,elev:-8},m=>[m*1,-.8,.2]),fases:[Object.assign({u:.5},pose(15,70,-4,{pro:-8,elev:-10},m=>[m*1,-.8,.4]))],B:pose(18,130,-12,{pro:-15,elev:-12},m=>[m*.3,-1,.2])};}
  /* ---- 79. dominada arquero: agarre 2,2; colgado con los brazos en V → el mentón va a la mano izquierda (codo 115) con el brazo derecho casi
     estirado a lo largo de la barra (codo 8); el cuerpo se corre al lado que trabaja, sin girar; piernas juntas y estiradas ---- */
  {const w=18,base=(esc)=>cuerpo(0,Object.assign({columna:{lumbar:0,dorsal:3},pelvis:-5,escapulas:esc},lados(m=>({G:[m*w,BAR,0],palma:1.5,codo:[m*1,-.6,.2]}))));
    const fin=K=>piernas(K,4,2,3,-25);
    const A=fin(ubicar(base({pro:0,elev:-6}),3,0,-1,20,95));
    const arriba=(cL)=>{const K=base({pro:-10,elev:-10});K.R=Object.assign({},K.R,{codo:[0,-1,.3]});
      const conX=x=>ubicar(K,cL,x,-3,40,99);const x=biseca(x=>med(conX(x)).R.codo-12,2,18);return fin(conX(x));};
    /* la cámara de atrás (Juan, SW-10: las dominadas de dorsal se ven de atrás) y alta (pitch 40): a 150/15, como la común, la forma era
       casi la misma (test de variantes en 3D); abajo el codo 115 deja ver el antebrazo que tira por encima de la cabeza */
    D.archerpull={cam:{yaw:-150,pitch:40},apoyo:[],eq:barraFija(),A,fases:[Object.assign({u:.5},arriba(65))],B:arriba(115)};}
  /* ---- 80. muscle-up: colgado hollow → tirón hacia la cadera (la barra a la parte baja del pecho; tronco 25 atrás, codo 100, hombro −20)
     → transición (los dos codos pasan juntos sobre la barra; el tronco 35 adelante con los hombros delante de las manos) → fondo (codo 95)
     → arriba (codo 0, tronco 12 adelante); agarre 1,1 ---- */
  {const w=9.9,mk=(t,col,pel,esc,codo,sx,sz,lo,hi,cd,cad,rod)=>{let K=cuerpo(t,Object.assign({columna:col,pelvis:pel,escapulas:esc},lados(m=>({G:[m*w,BAR,0],palma:1.5,codo:cd(m)}))));
      K=ubicar(K,codo,sx,sz,lo,hi);return piernas(K,cad,2,rod,-25);};
    const colg=mk(4,{lumbar:3,dorsal:5},-8,{pro:0,elev:-8},3,0,-1,20,95,m=>[m*1,-.8,.2],10,5);
    /* el tirón va lejos de la barra (los hombros pasan su altura ~15 detrás): así el codo no se cierra de más */
    const t1=mk(12,{lumbar:0,dorsal:5},-6,{pro:-6,elev:-9},70,0,-9,30,80,m=>[m*.8,-.9,0],18,8),t2=mk(20,{lumbar:0,dorsal:5},-5,{pro:-10,elev:-10},105,0,-15,72,82,m=>[m*.5,-1,-.4],26,10);
    const tiron=mk(25,{lumbar:0,dorsal:5},-5,{pro:-12,elev:-10},100,0,-10,70,100,m=>[m*.4,-1,-.5],30,10);
    const trans=mk(-35,{lumbar:0,dorsal:10},-8,{pro:5,elev:-8},110,0,5,85,112,m=>[m*.2,-.2,-1],45,15);
    const fondo=mk(-25,{lumbar:0,dorsal:8},-8,{pro:0,elev:-10},95,0,5,90,120,m=>[m*.15,0,-1],20,10);
    const arriba=mk(-12,{lumbar:0,dorsal:5},-8,{pro:0,elev:-10},3,0,2,100,135,m=>[m*.15,0,-1],5,5);
    D.muscleup={cam:{yaw:60,pitch:10},apoyo:[],eq:barraFija(),A:colg,fases:[Object.assign({u:.15},t1),Object.assign({u:.28},t2),Object.assign({u:.4},tiron),Object.assign({u:.52},trans),Object.assign({u:.65},fondo)],B:arriba};}
  /* ---- 81. dominada a un brazo: la mano izquierda arriba del centro del cuerpo; el brazo derecho cruzado sobre el pecho (no agarra el otro
     brazo); colgado activo → arriba codo 135 con el tronco girado 25 hacia el brazo que trabaja ---- */
  {const mk=(codo,giro,esc,sz,cd)=>{let K=cuerpo(3,Object.assign({giro,columna:{lumbar:0,dorsal:5},pelvis:-6,escapulas:esc},{L:{G:[1.5,BAR,0],palma:1.5,codo:cd},R:{}}));
      K=ubicar(K,codo,4,sz,codo>100?75.5:20,codo>100?90:85,'L','L');const J=J0(K);K.R={G:add(add(add(J.N,mul(J.upC||J.up,-8)),mul(J.fwdC,6)),mul(J.leftC,5)),codo:[-.3,-1,.3]};return piernas(K,[3,8],2,[3,12],-25);};
    D.oapull={cam:{yaw:35,pitch:10},apoyo:[],eq:barraFija(),A:mk(3,0,{pro:0,elev:-8},-1,[.8,-.8,.2]),fases:[Object.assign({u:.5},mk(70,12,{pro:-8,elev:-10},-3,[.6,-1,.4]))],B:mk(135,25,{pro:-12,elev:-12},-10.3,[.3,-1,.2])};}
  /* ---- 82. fondos en banco: las manos en el borde del banco detrás de la cadera (ancho 1,0, dedos hacia los pies); la espalda a ~2 del
     banco; rodillas a 90 y pies apoyados; arriba codo 0 y hombro −10 → abajo codo 90, hombro −50, los codos atrás ---- */
  {const TAPA=22,mk=(codo,t,sz,lo,hi)=>{let K=cuerpo(t,Object.assign({columna:{lumbar:0,dorsal:3},pelvis:0,escapulas:{pro:-6,elev:-8}},lados(m=>({G:[m*9,TAPA+.8,-2],mano:[m*.1,-.15,1],codo:[m*.15,0,-1]}))));
      K=ubicar(K,codo,0,sz,lo,hi);for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{A:[m*7,1.8,27],rodilla:[m*.1,.3,1],pie:[m*.1,0,1]});return K;};
    D.benchdip={cam:{yaw:120,pitch:10},apoyo:['pies'],eq:[{t:'piso',c:[0,0,6],r:30,sombras:['AL','AR']},{t:'caja',a:[-16,TAPA-3.5,-25],b:[16,TAPA,-2.5],cls:'tq-banco',tapa:'tq-banco-t',dk:-6},
        ...[[1,-17],[-1,-17],[1,-24],[-1,-24]].map(([m,z])=>({t:'linea',a:[m*14,TAPA-3.5,z],b:[m*14,0,z],w:2.4}))],
      A:mk(3,3,.5,15,40),fases:[Object.assign({u:.5},mk(50,2,.3,8,35))],B:mk(90,0,0,3,30)};}
  /* ---- 83. fondos en anillas: las anillas al costado de la cadera (ancho 1,1), arriba codo 0 y cuerpo apenas hollow → abajo codo 95,
     hombro −65, tronco 25 adelante; las anillas no se separan ---- */
  {const X=10,mk=(codo,t,sz,lo,hi,cad)=>{let K=cuerpo(t,Object.assign({columna:{lumbar:0,dorsal:5},pelvis:-8,escapulas:{pro:0,elev:-10}},lados(m=>({G:[m*X,58,0],mano:[0,-.2,1],codo:[m*.15,0,-1]}))));
      K=ubicar(K,codo,0,sz,lo,hi);return piernas(K,cad,2,4,-25);};
    D.ringdip={cam:{yaw:35,pitch:12},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:24,sombras:[]},{t:'cable',a:[X,120,0],a2:'GL',sinPolea:1,w:1.6},{t:'cable',a:[-X,120,0],a2:'GR',sinPolea:1,w:1.6},
        {t:'bola',rel:'GL',c:[0,1,0],r:3},{t:'bola',rel:'GR',c:[0,1,0],r:3}],
      A:mk(3,-3,1.5,40,80,6),fases:[Object.assign({u:.5},mk(55,-14,4,30,70,8))],B:mk(95,-25,9,25,70,10)};}
  /* parado sobre un pie (lado sd): el tobillo en A con el pie plano hacia adelante; la tibia a tob grados de la vertical (la dorsiflexión) y la
     rodilla a rod; ubica P para que la cadera de ese lado caiga donde da la pierna */
  const sobrePie=(K,sd,A,tob,rod)=>{const s=rad(tob),Kn=add(A,[0,19*Math.cos(s),19*Math.sin(s)]),f=rad(360+tob-rod),H=[A[0],Kn[1]+20*Math.cos(f),Kn[2]+20*Math.sin(f)];
    const J=J0(K),off=sub(J['H'+sd],K.P),m=sd==='L'?1:-1;const o=Object.assign({},K,{P:sub(H,off)});o[sd]=Object.assign({},K[sd],{A,rodilla:[m*.05,0,1],pie:[m*.05,0,1]});return o;};
  const brazosAl=(K,flex,abd)=>{const o=Object.assign({},K);for(const sd of ['L','R']){const b=brazo(K,sd,flex,abd||0,4);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
  const pisoP=(c,s)=>({t:'piso',c:c||[0,0,2],r:26,sombras:s||['AL','AR']});
  /* ---- 84. sentadilla sin peso (empieza abajo): pies a 1,1 de los hombros con 20 de apertura; abajo cadera ~110, rodilla ~120, tobillo
     ~30 con los talones apoyados y el tronco ~38 adelante; los brazos al frente (hombro 90); arriba de pie ---- */
  {const pie=(K,m,x)=>({A:[m*x,1.8,0],pie:[m*.34,0,.94],rodilla:[m*.4,0,1]});
    const mk=(lean,P)=>{let K=cuerpo(-lean,{P,columna:{lumbar:0,dorsal:3},pelvis:0,cuello:-5*lean/38});K=Object.assign(K,lados(m=>pie(K,m,10)));return brazosAl(K,88,8);};
    D.airsquat={cam:{yaw:35,pitch:15},apoyo:['pies'],eq:[pisoP([0,0,2])],A:mk(38,[0,19.5,-9.5]),fases:[Object.assign({u:.5},mk(22,[0,30,-5.6]))],B:mk(2,[0,40.4,-.5])};}
  /* ---- 86. pistol: arriba parado en la izquierda con la derecha al frente (cadera 75, rodilla 0) → abajo rodilla ~148, tobillo ~40 con el
     talón apoyado, cadera ~130, la pierna libre estirada al frente (cadera 100) sin tocar el piso, tronco ~38 adelante; brazos al frente ---- */
  {const AL=[5,1.8,0],mk=(lean,tob,rod,lum,pel,cadR,tobR)=>{let K=cuerpo(-lean,{columna:{lumbar:lum,dorsal:3},pelvis:pel,cuello:-8});K=sobrePie(K,'L',AL,tob,rod);
      K.R=Object.assign({},K.R,pierna(K,'R',cadR,2,3));K=puntas(K,tobR,['R']);return brazosAl(K,90,6);};
    /* abajo la cadera llega a ~146 respecto de la cuerda del tronco (la lumbar flexionada con retroversión, que la ficha acepta); respecto de
       la pelvis, que es lo que mide la ficha, queda en 130: límite ampliado */
    D.pistol={cam:{yaw:60,pitch:12},lim3:{caderaFlex:150},apoyo:['pieL'],eq:[pisoP([0,0,10],['AL'])],A:mk(3,2,2,0,0,75,10),fases:[Object.assign({u:.5},mk(20,22,80,5,-4,88,10)),Object.assign({u:.75},mk(30,32,118,10,-8,96,9))],B:mk(38,40,148,14,-12,124,8)};}
  /* ---- 85. shrimp: parado en la izquierda; la derecha atrás con la rodilla a ~130 y la mano derecha en el empeine; el brazo izquierdo al
     frente; abajo la rodilla de atrás toca el piso detrás del talón, la de apoyo a ~120 con el tobillo ~30 y el tronco ~38 ---- */
  {const AL=[5,1.8,0],mk=(lean,tob,rod,kneeY,rodR)=>{let K=cuerpo(-lean,{columna:{lumbar:0,dorsal:3},pelvis:-3,cuello:-6});K=sobrePie(K,'L',AL,tob,rod);
      const cad=biseca(c=>{const Q=Object.assign({},K);Q.R=Object.assign({},K.R,pierna(K,'R',c,0,rodR));return M3.joints(Q).KR[1]-kneeY;},-40,15);
      K.R=Object.assign({},K.R,pierna(K,'R',cad,0,rodR));K=puntas(K,-20,['R']);
      const bL=brazo(K,'L',88,6,4),J=M3.joints(K);K.L=Object.assign({},K.L,{G:bL.G,codo:bL.codo});K.R=Object.assign({},K.R,{G:add(add(J.AR,mul(J.up,1)),[0,0,2]),palma:5.5,codo:[-.3,-.6,-1]});return K;};
    D.shrimp={cam:{yaw:-60,pitch:12},apoyo:['pieL'],eq:[pisoP([0,0,-4],['AL'])],A:mk(6,3,4,21.5,145),fases:[Object.assign({u:.25},mk(12,10,35,19.5,144)),Object.assign({u:.5},mk(22,18,70,15,141)),Object.assign({u:.75},mk(27,25,96,9,138))],B:mk(30,30,120,2.6,136)};}
  /* ---- 87. dragon pistol: parado en la izquierda; la derecha pasa por detrás de la pierna de apoyo y sale estirada hacia la izquierda y
     adelante (aducción 38, flexión 45, rodilla 5) sin tocar el piso; abajo rodilla ~140, tobillo ~40, tronco ~30 adelante con un giro de 15
     hacia la pierna libre; brazos al frente ---- */
    /* la pierna libre por su dirección en el mundo (abajo la cadera queda a ~12 del piso: la pierna sale casi horizontal hacia la izquierda,
     por detrás de la rodilla de apoyo) */
  {const AL=[6,1.8,0],mk=(lean,tob,rod,giro,dir)=>{let K=cuerpo(-lean,{giro,columna:{lumbar:0,dorsal:3},pelvis:-4,cuello:-8});K=sobrePie(K,'L',AL,tob,rod);
      const J=J0(K);K.R=Object.assign({},K.R,{A:add(J.HR,mul(nz(dir),38.7)),rodilla:[0,.6,1]});K=puntas(K,-20,['R']);return brazosAl(K,85,10);};
    D.dragon={cam:{yaw:140,pitch:15},apoyo:['pieL'],eq:[pisoP([0,0,4],['AL'])],A:mk(4,3,3,0,[.35,-.85,.35]),fases:[[.25,10,12,40,-4,[.5,-.7,.35]],[.375,14,17,60,-6,[.58,-.6,.36]],[.5,18,22,80,-8,[.65,-.5,.38]],[.625,22,28,98,-10,[.7,-.38,.4]],[.75,25,33,115,-12,[.75,-.26,.42]],[.875,28,37,128,-14,[.78,-.18,.44]]].map(([u,...a])=>Object.assign({u},mk(...a))),B:mk(30,40,140,-15,[.8,-.12,.45])};}
  /* una posición sostenida (segundos): B es la misma pose con un micro movimiento de las piernas para que la tarjeta no quede quieta (no se
     corre P: con las manos fijas y el brazo trabado, un cuarto de unidad dobla el codo 10°, y los tobillos quedarían clavados donde estaban) */
  /* ---- 88–90. soportes en paralelas de piso (parallettes de 20 de alto: el agarre corto con patas abiertas y la base en el piso; agarre
     neutro a 1,1): los brazos trabados al costado, escápulas deprimidas. Jefe (lote 5): con paralelas bajas y largas, desde 3/4 elevada, se
     leían sentados en un banquito. Decisión del jefe (lote 5, comparación de cámaras): los L-sit a 135/10, de 3/4 desde atrás, con la cola colgando entre las dos paralelas; el V-sit a 30/12, con las paralelas separadas y la sombra. Con las paralelas
     altas de los fondos la cadera queda a la altura de la barra y parecía sentado en una mesa ---- */
  const PY=20,paralelas=[{t:'piso',c:[0,0,4],r:28,sombras:[{j:'P',r:[9,7]}]},...[1,-1].flatMap(m=>[{t:'linea',a:[m*10,PY,-5],b:[m*10,PY,5],w:2.8},
    {t:'linea',a:[m*10,PY,-5],b:[m*10,.6,-10],w:2.2},{t:'linea',a:[m*10,PY,5],b:[m*10,.6,10],w:2.2},{t:'linea',a:[m*10,.6,-12],b:[m*10,.6,12],w:2.4}])];
  const soporte=(t,o,sz,cad,rod,tob)=>{let K=cuerpo(t,Object.assign({},o,lados(m=>({G:[m*10,PY+.8,0],mano:[0,-.1,1],palma:2.5,codo:[m*.15,0,-1]}))));K=ubicar(K,3,0,sz,PY-7,PY+28);return piernas(K,cad,2,rod,tob);};
  const sostenido=(f,a,i,d)=>{const b=a.slice();b[i]+=d;return {A:f(...a),B:f(...b)};};
  /* con la retroversión y la lumbar flexionada (la compresión), la flexión de cadera respecto de la cuerda del tronco (la que mira check3) es
     ~15–25 más que respecto de la pelvis (la que mide la ficha): límite ampliado para llegar a la ficha */
  const MOT_COMP='la cadera medida desde la pelvis en retroversión: la cuerda del tronco da ~20 más';
  /* 88. L-sit encogido: rodillas al pecho (cadera ~128 desde la pelvis, rodilla 140), la cadera a la altura de las manos; retroversión 15 y
     lumbar en compresión */
  {const S=sostenido(soporte,[3,{columna:{lumbar:14,dorsal:5},pelvis:-15,escapulas:{pro:8,elev:-12}},-2,145,140,-30],4,3);
    D.tucklsit={cam:{yaw:60,pitch:30},lim3:{caderaFlex:155},limMotivo:MOT_COMP,apoyo:[],eq:paralelas,A:S.A,B:S.B};}
  /* 89. L-sit: piernas juntas y estiradas a la horizontal (cadera 90), puntas; el tronco ~10 atrás con los brazos verticales */
  {const S=sostenido(soporte,[10,{columna:{lumbar:8,dorsal:3},pelvis:-15,escapulas:{pro:6,elev:-12}},-3,100,2,-38],4,3);
    D.lsit={cam:{yaw:30,pitch:12},apoyo:[],eq:paralelas,A:S.A,B:S.B};}
  /* 90. V-sit: las manos detrás de la cadera (hombro en extensión ~−45), el tronco 40 atrás, las piernas en V (cadera ~135 desde la pelvis),
     lumbar en compresión */
  {const S=sostenido(soporte,[40,{columna:{lumbar:18,dorsal:5},pelvis:-20,escapulas:{pro:-12,elev:-12},cuello:10},-2,145,2,-38],4,-3);
    D.vsit={cam:{yaw:25,pitch:35},lim3:{caderaFlex:165},limMotivo:MOT_COMP+'; el V-sit pide 130–160',apoyo:[],eq:paralelas,A:S.A,B:S.B};}
  /* ---- 91–94. verticales: cabeza abajo, las manos planas a 1,0 con los dedos hacia adelante (la muñeca en extensión), los brazos junto a las
     orejas, escápulas elevadas y en rotación hacia arriba ("empujá el piso"); el pecho mira a +z; la pared, detrás de la espalda ---- */
  const invertido=a=>({up:[0,-Math.cos(rad(a)),Math.sin(rad(a))],fwd:[0,Math.sin(rad(a)),Math.cos(rad(a))],face:[0,Math.sin(rad(a)),Math.cos(rad(a))]});
  const WZ=-8,pared=[{t:'piso',c:[0,0,-2],r:26,sombras:['GL','GR']},{t:'losa',c:[0,55,WZ-1],ejes:[[1,0,0],[0,0,1],[0,1,0]],med:[22,1,55],cls:'tq-banco',tapa:'tq-banco-t',dk:-8}];
  /* cabeza abajo la izquierda del cuerpo queda en −x: la mano izquierda va en −x (si no, los brazos se cruzan) */
  /* los hombros siempre arriba de las manos: con el cuerpo invertido la cadera queda alta (P de 28 a 85; más abajo el brazo "llega" con los
     hombros bajo el piso) */
  const vertical=(a,o,codo,sz,cd,tob)=>{let K=Object.assign({P:[0,60,0],cuello:o.cuello!=null?o.cuello:12},invertido(a),o,lados(m=>({G:[-m*9,.8,0],mano:[-m*.15,-.05,1],palma:2.5,codo:cd(-m)})));
      K=ubicar(K,codo,0,sz,28,85);return piernas(K,0,1,2,tob==null?-38:tob);};
  /* la inclinación que apoya los talones en la pared */
  const contraPared=(o,codo,sz,cd,tob)=>{const a=biseca(a=>{const J=M3.joints(vertical(a,o,codo,sz,cd,tob));return Math.min(J.LL[2],J.LR[2])-(WZ+.3);},-2,25);return vertical(a,o,codo,sz,cd,tob);};
  const escV={pro:4,elev:14,rot:30};
  /* 91. contra la pared: el cuerpo recto, la lumbar en 0–10, las manos a ~8 de la pared y los talones apoyados */
  {const S=sostenido(contraPared,[{columna:{lumbar:-6,dorsal:0},pelvis:-3,escapulas:escV},3,-4,m=>[m*.3,0,1],-38],4,4);
    D.wallhs={cam:{yaw:60,pitch:10},apoyo:['manos'],eq:pared,A:S.A,B:S.B};}
  /* 92. libre: la línea recta muñeca–hombro–cadera–tobillo, retroversión 7 */
  {const S=sostenido(vertical,[0,{columna:{lumbar:0,dorsal:0},pelvis:-7,escapulas:escV},3,-4,m=>[m*.3,0,1],-38],5,4);
    D.freehs={cam:{yaw:60,pitch:10},apoyo:['manos'],eq:[{t:'piso',c:[0,0,0],r:24,sombras:['GL','GR']}],A:S.A,B:S.B};}
  /* 93. flexión de vertical en pared: abajo la cabeza a ~1 del piso, adelante de las manos (el triángulo), codo 100 con los antebrazos casi
     verticales; con las manos a 1,0 y el antebrazo vertical el brazo va casi en el plano del cuerpo, de los hombros (adelante) hacia los
     codos (atrás, del lado de la pared): como el fondo de unas paralelas, cabeza abajo; la lumbar en 5–15 (los talones se deslizan) */
  const cdM=m=>[m*.45,0,-.6],cdB=m=>[m*.2,0,-1];
  {const arr=contraPared({columna:{lumbar:-6,dorsal:0},pelvis:-3,escapulas:escV},3,-4,cdM);
    const abajo=contraPared({columna:{lumbar:-10,dorsal:0},pelvis:0,escapulas:{pro:4,elev:6,rot:20},cuello:30},100,11,cdB);
    D.hspu={cam:{yaw:60,pitch:10},apoyo:['manos'],eq:pared,A:arr,fases:[Object.assign({u:.5},contraPared({columna:{lumbar:-8,dorsal:0},pelvis:-2,escapulas:{pro:4,elev:10,rot:25},cuello:16},55,(-4+11)/2,cdM))],B:abajo};}
  /* 94. flexión de vertical libre: igual sin pared; abajo el cuerpo se inclina un poco hacia la espalda para equilibrar la cabeza */
  D.freehspu={cam:{yaw:60,pitch:10},apoyo:['manos'],eq:[{t:'piso',c:[0,0,0],r:24,sombras:['GL','GR']}],A:vertical(0,{columna:{lumbar:0,dorsal:0},pelvis:-7,escapulas:escV},3,-4,cdM),
    fases:[Object.assign({u:.5},vertical(14/2,{columna:{lumbar:-4,dorsal:0},pelvis:-5,escapulas:{pro:4,elev:10,rot:25},cuello:16},55,(-4+11)/2,cdM))],B:vertical(14,{columna:{lumbar:-6,dorsal:0},pelvis:-4,escapulas:{pro:4,elev:6,rot:20},cuello:30},100,11,cdB)};
  /* ---- 95–97. front lever: colgado de la barra con los brazos trabados, el tronco horizontal boca arriba (la cabeza hacia +z), el hombro a
     ~80, escápulas deprimidas y retraídas; los hombros un poco delante de la barra ---- */
  const lever=(o,sz,cad,abd,rod,tob)=>{let K=Object.assign({P:[0,70,0],up:[0,0,1],fwd:[0,1,0],face:[0,1,0],cuello:0},o,lados(m=>({G:[-m*9.9,BAR,0],palma:1.5,codo:[-m*.3,-.2,-1]})));
    K=ubicar(K,3,0,sz,50,95);return piernas(K,cad,abd,rod,tob);};  /* boca arriba la izquierda queda en −x, como en la vertical */
  /* 95. encogido: la espalda redondeada (dorsal 25, lumbar 12), retroversión 20; rodillas al pecho (cadera ~125 desde la pelvis, rodilla 140) */
  {const S=sostenido(lever,[{columna:{lumbar:12,dorsal:25},pelvis:-20,escapulas:{pro:-8,elev:-12}},3,150,3,140,-30],2,3);
    D.tuckfl={cam:{yaw:115,pitch:5},lim3:{caderaFlex:160},limMotivo:MOT_COMP,apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* 96. encogido avanzado: la espalda plana; cadera a 90 (el muslo hacia la barra) y rodilla a 90 (la tibia horizontal) */
  {const S=sostenido(lever,[{columna:{lumbar:3,dorsal:3},pelvis:-10,escapulas:{pro:-8,elev:-12}},3.5,90,3,90,-30],2,3);
    D.advfl={cam:{yaw:115,pitch:5},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* 97. abierto: horizontal de los hombros a los pies, la cadera en 0 con las piernas abiertas (abducción 52 cada una), puntas; hollow leve */
  {const S=sostenido(lever,[{columna:{lumbar:0,dorsal:3},pelvis:-15,escapulas:{pro:-8,elev:-12}},5,2,52,2,-38],3,3);
    D.straddlefl={cam:{yaw:125,pitch:20},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}

  /* ======== lote 6 (EX 98–117) ======== */
  /* 98. front lever completo: horizontal de los hombros a los pies, piernas juntas, cadera en 0, retroversión 15, hollow leve */
  {const S=sostenido(lever,[{columna:{lumbar:0,dorsal:3},pelvis:-15,escapulas:{pro:-8,elev:-12}},5,2,2,2,-38],5,4);
    D.fullfl={cam:{yaw:115,pitch:5},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* 109. front lever a una pierna: la izquierda estirada en línea, la derecha con la rodilla al pecho (cadera ~125 desde la pelvis, rodilla 140) */
  {const S=sostenido(lever,[{columna:{lumbar:2,dorsal:3},pelvis:-15,escapulas:{pro:-8,elev:-12}},4,[2,128],2,[2,140],-38],5,4);
    D.onelegfl={cam:{yaw:115,pitch:5},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* ---- 99–101 y 111. back lever: colgado boca abajo y horizontal (la cabeza hacia +z, el pecho al piso), los brazos trabados hacia atrás y
     hacia los pies (hombro en extensión ~−40): la barra queda sobre la parte baja de la espalda; escápulas deprimidas, apenas retraídas ---- */
  const backLever=(o,sz,cad,abd,rod,tob)=>{let K=Object.assign({P:[0,82,15],up:[0,0,1],fwd:[0,-1,0],face:[0,-1,0],cuello:0},o,lados(m=>({G:[m*9.9,BAR,0],palma:1.5,codo:[m*.3,.3,-1]})));
    K=ubicar(K,3,0,sz,55,97);return piernas(K,cad,abd,rod,tob);};
  const escBL={pro:-4,elev:-10};
  /* 99. encogido: rodillas al pecho (cadera ~125 desde la pelvis, rodilla 140), lumbar flexionada, retroversión 15 */
  {const S=sostenido(backLever,[{columna:{lumbar:12,dorsal:6},pelvis:-15,escapulas:escBL},22,146,3,140,-30],2,2);
    D.tuckbl={cam:{yaw:120,pitch:25},lim3:{caderaFlex:160},limMotivo:MOT_COMP,apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* 111. encogido avanzado: la espalda plana, cadera a 90 (el muslo hacia el piso) y rodilla a 100 */
  {const S=sostenido(backLever,[{columna:{lumbar:3,dorsal:3},pelvis:-5,escapulas:escBL},22,95,3,100,-30],2,3);
    D.advbl={cam:{yaw:120,pitch:25},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* 100. abierto: horizontal, cadera en 0, las piernas abiertas (abducción 52 cada una), retroversión 10 */
  {const S=sostenido(backLever,[{columna:{lumbar:0,dorsal:2},pelvis:-10,escapulas:escBL},22,2,52,2,-38],3,3);
    D.straddlebl={cam:{yaw:125,pitch:25},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* 101. completo: el cuerpo en línea horizontal, piernas juntas, hombro en extensión ~−42 */
  {const S=sostenido(backLever,[{columna:{lumbar:0,dorsal:2},pelvis:-10,escapulas:escBL},21,2,2,2,-38],5,4);
    D.fullbl={cam:{yaw:120,pitch:25},apoyo:[],eq:barraFija(),A:S.A,B:S.B};}
  /* ---- 102–104. planches: boca abajo sobre las manos planas (a 1,15, los dedos hacia afuera y atrás, la muñeca en extensión), los brazos
     trabados y los hombros bien adelante de las manos; escápulas protraídas y deprimidas (la espalda alta redondeada empuja el piso) ---- */
  const escPl={pro:18,elev:-8};
  const planche=(o,sz,cad,abd,rod,tob)=>{let K=Object.assign({P:[0,22,0],up:[0,0,1],fwd:[0,-1,0],face:[0,-1,0],cuello:-15},o,lados(m=>({G:[m*10.4,.8,0],mano:[m*.45,-.1,-.9],codo:[m*.2,0,-1]})));
    K=ubicar(K,3,0,sz,8,40);return piernas(K,cad,abd,rod,tob);};
  /* 102. encogida: rodillas al pecho (cadera ~125 desde la pelvis, rodilla 140), la dorsal redondeada 22, retroversión 20; las manos bajo el ombligo */
  {const S=sostenido(planche,[{columna:{lumbar:12,dorsal:22},pelvis:-20,escapulas:escPl},20,146,3,140,-30],2,2);
    D.tuckpl={cam:{yaw:65,pitch:12},lim3:{caderaFlex:160},limMotivo:MOT_COMP,apoyo:['manos'],eq:[{t:'piso',c:[0,0,4],r:30,sombras:['GL','GR']}],A:S.A,B:S.B};}
  /* 103. encogida avanzada: la espalda plana (dorsal 10, la protracción), cadera ~90 con las rodillas detrás de la cadera, rodilla 100 */
  {const S=sostenido(planche,[{columna:{lumbar:2,dorsal:10},pelvis:-10,escapulas:escPl},22,95,3,100,-30],2,3);
    D.advpl={cam:{yaw:65,pitch:12},apoyo:['manos'],eq:[{t:'piso',c:[0,0,0],r:30,sombras:['GL','GR']}],A:S.A,B:S.B};}
  /* 104. abierta: horizontal de los hombros a los pies, cadera en 0, piernas abiertas (abducción 52 cada una), dorsal 10, retroversión 15 */
  {const S=sostenido(planche,[{columna:{lumbar:0,dorsal:10},pelvis:-15,escapulas:escPl},25,6,52,2,-38],3,3);
    D.straddlepl={cam:{yaw:60,pitch:15},apoyo:['manos'],eq:[{t:'piso',c:[0,0,-8],r:34,sombras:['GL','GR']}],A:S.A,B:S.B};}
  /* 108. planche lean: plancha rígida inclinada (tronco ~75 de la vertical) en las puntas de los pies con el empeine estirado (−40); las
     manos a la altura de la cintura con los dedos hacia afuera; los hombros adelante de las manos (hombro ~30); la inclinación se busca para
     que las puntas apoyen en el piso */
  const lean=(o,sz,t)=>{const K0=Object.assign({P:[0,22,0],up:[0,Math.cos(rad(t)),Math.sin(rad(t))],fwd:[0,-Math.sin(rad(t)),Math.cos(rad(t))],face:[0,-Math.sin(rad(t)),Math.cos(rad(t))],cuello:-12},o,
      lados(m=>({G:[m*10.4,.8,0],mano:[m*.6,-.1,-.75],codo:[m*.2,0,-1]})));return piernas(ubicar(K0,3,0,sz,5,45),5,2,2,-40);};
  const leanPiso=(o,sz)=>{const t=biseca(t=>{const J=M3.joints(lean(o,sz,t));return Math.min(J.TL[1],J.TR[1])-.3;},55,89);return lean(o,sz,t);};
  {const o={columna:{lumbar:0,dorsal:8},pelvis:-15,escapulas:escPl};
    D.pllean={cam:{yaw:65,pitch:12},apoyo:['manos'],eq:[{t:'piso',c:[0,0,-14],r:36,sombras:['GL','GR','AL','AR']}],A:leanPiso(o,17),B:leanPiso(o,17+1)};}
  /* 112. L-sit a una pierna: la base del L-sit (89); la izquierda estirada a la horizontal con puntas, la derecha con la rodilla al pecho
     (cadera ~125 desde la pelvis, rodilla 140) */
  {const o={columna:{lumbar:10,dorsal:3},pelvis:-15,escapulas:{pro:6,elev:-12}};
    D.onelegl={cam:{yaw:30,pitch:12},lim3:{caderaFlex:155},limMotivo:MOT_COMP,apoyo:[],eq:paralelas,A:soporte(10,o,-3,[100,145],[2,140],-38),B:soporte(10,o,-3,[100,145],[5,143],-38)};}
  /* ---- 106. flexiones en pica: la V invertida, cabeza abajo; las manos planas a 1,1 con los dedos hacia adelante (−z), los pies en
     puntas detrás (+z). El tronco a ~140 de la vertical (invertido(−a): el pecho mira al piso y hacia los pies); la inclinación se busca
     para que las puntas apoyen. Abajo la cabeza casi toca el piso adelante de las manos (el triángulo), codo ~100 hacia atrás ---- */
  const pica=(a,o,codo,sz,cad,cd)=>{let K=Object.assign({P:[0,50,20],cuello:o.cuello!=null?o.cuello:0},invertido(-a),o,lados(m=>({G:[-m*10.4,.8,0],mano:[-m*.15,-.05,-1],palma:2.5,codo:cd(-m)})));
      K=ubicar(K,codo,0,sz,20,90);return piernas(K,cad,2,2,-40);};
  const picaPiso=(o,codo,sz,cad,cd)=>{const a=biseca(a=>{const J=M3.joints(pica(a,o,codo,sz,cad,cd));return Math.min(J.TL[1],J.TR[1])-.3;},20,70);return pica(a,o,codo,sz,cad,cd);};
  {const cdA=m=>[m*.3,0,1],cdB=m=>[m*.45,0,.9];
    const arr=picaPiso({columna:{lumbar:0,dorsal:3},pelvis:0,escapulas:{pro:4,elev:10,rot:20},cuello:5},3,18,105,cdA);
    const abajo=picaPiso({columna:{lumbar:0,dorsal:3},pelvis:0,escapulas:{pro:4,elev:4,rot:12},cuello:20},100,-3,115,cdB);
    D.pikepush={cam:{yaw:60,pitch:12},apoyo:['manos'],eq:[{t:'piso',c:[0,0,18],r:40,sombras:['GL','GR','AL','AR']}],A:arr,B:abajo};}
  /* ---- 107. cuervo: las manos planas a 1,0 con los dedos hacia adelante, los codos doblados ~45 hacia atrás y afuera, los hombros
     adelante de las manos; el tronco ~70 adelante con la espalda redondeada (dorsal 30) y retroversión 15; las rodillas apoyadas en la cara
     de atrás de los brazos, arriba del codo (cadera ~130, rodilla ~130), los pies despegados y en puntas; la mirada adelante ---- */
  const cuervo=(o,codo,sz,cad,abd,rod)=>{let K=cuerpo(-78,Object.assign({},o,lados(m=>({G:[m*9.2,.8,0],mano:[m*.1,-.05,1],palma:2.5,codo:[m*.5,0,-1]}))));
    K=ubicar(K,codo,0,sz,8,60);return piernas(K,cad,abd,rod,-30);};
  {const o={columna:{lumbar:8,dorsal:30},pelvis:-15,escapulas:{pro:18,elev:0},cuello:-10};
    D.crow={cam:{yaw:60,pitch:15},lim3:{caderaFlex:160},limMotivo:MOT_COMP,apoyo:['manos'],eq:[{t:'piso',c:[0,0,0],r:28,sombras:['GL','GR']}],A:cuervo(o,38,8,155,18,145),B:cuervo(o,38+3,8,155,18,145)};}
  /* ---- 116–117. banderas en el poste (jefe, lote 6: la abducción se mide contra el POSTE, brazoPoste: el brazo hombro → mano con la
     vertical, 0 hacia abajo y 180 hacia arriba). Las manos van justo sobre el poste: cada una a la altura que da el brazo casi estirado
     (28,2) desde su hombro, arriba la que tira (prona) y abajo la que empuja; escápulas deprimidas ---- */
  const poste=(x,z)=>({t:'linea',a:[x,0,z],b:[x,150,z],w:3.4});
  const alPoste=(K,x0,z0,arriba)=>{const J=J0(K),o=Object.assign({},K);for(const [sd,m] of [['L',1],['R',-1]]){const Sq=J['S'+sd],dx=x0-Sq[0],dz=z0-Sq[2],
      dy=Math.sqrt(Math.max(0,28.49*28.49-dx*dx-dz*dz))*(arriba===sd?1:-1);o[sd]=Object.assign({},K[sd],{G:[x0,Sq[1]+dy,z0],palma:1.5});}return o;};
  /* 116. bandera vertical: invertida, los pies arriba; DE COSTADO al poste (decisión del jefe, lote 6: de frente al poste se leía abrazado
     y no se veían las manos). El poste, del lado del hombro derecho: la mano derecha tira arriba (brazoPoste ~146) y la izquierda empuja
     abajo (~44), cruzando por delante de la cara; por eso el cuerpo gira 35 hacia el poste y el poste queda 10 adelante (el brazo
     pasa a ~7 del centro de la cabeza). Piernas juntas, cadera y rodillas en 0 */
  {const th=rad(35),f=[Math.sin(th),0,Math.cos(th)],base=Object.assign({P:[0,95,0],up:[0,-1,0],fwd:f,face:f,cuello:5,columna:{lumbar:0,dorsal:2},pelvis:-6,escapulas:{pro:0,elev:-10}},lados(m=>({codo:[-m*.6,0,-1]})));
    const Sm=(J=>mix(J.SL,J.SR,.5))(J0(base)),px=Sm[0]+12,pz=Sm[2]+10;
    const mk=tob=>piernas(alPoste(base,px,pz,'R'),0,2,2,tob);
    D.vflag={cam:{yaw:135,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:24,sombras:[]},poste(px,pz)],A:mk(-38),B:mk(-28)};}
  /* 117. bandera encogida: el tronco horizontal de costado (la cabeza hacia el poste, el pecho a la cámara, los hombros apilados: el
     izquierdo arriba), las rodillas al pecho; el poste un poco detrás de la cabeza; las manos a ~25 de la vertical desde cada hombro */
  {const mk=(rod)=>{let K=Object.assign({P:[30,70,0],up:[-Math.sin(rad(88)),Math.cos(rad(88)),0],fwd:[0,0,1],face:[0,0,1],cuello:0,columna:{lumbar:6,dorsal:4},pelvis:-10,escapulas:{pro:0,elev:-10}},lados(m=>({codo:[0,0,-1]})));
      const J=J0(K),Sm=mix(J.SL,J.SR,.5);K=Object.assign(K,{P:add(K.P,[-(Sm[0]-10),0,0])});K=alPoste(K,0,-8,'L');K=piernas(K,130,4,rod,-30);return K;};
    D.tuckflag={cam:{yaw:150,pitch:8},lim3:{caderaFlex:155},limMotivo:MOT_COMP,apoyo:[],eq:[{t:'piso',c:[0,0,0],r:24,sombras:[]},poste(0,-8)],A:mk(140),B:mk(136)};}
  /* ---- SW-13, lote 7 (fichas en .equipo/SW-13/tecnica/lote7.md) ---- */
  /* 118 y 119. banderas horizontales: como la encogida (117), con las piernas estiradas: el tronco horizontal de costado, el pecho a la
     cámara, los hombros apilados (el izquierdo arriba), los dos brazos a ~25 de la vertical contra el poste y los codos en ~3.
     118 abierta: las piernas se abren en el plano del poste (una arriba y otra abajo, abd cada una). 119: juntas, en línea */
  const banderaH=(t,dx,dz,abd,tob)=>{let K=Object.assign({P:[30,70,0],up:[-Math.sin(rad(t)),Math.cos(rad(t)),0],fwd:[0,0,1],face:[0,0,1],cuello:0,columna:{lumbar:-2,dorsal:2},pelvis:-6,escapulas:{pro:0,elev:-10}},lados(m=>({codo:[0,0,-1]})));
    const J=J0(K),Sm=mix(J.SL,J.SR,.5);K=Object.assign(K,{P:add(K.P,[-(Sm[0]-dx),0,0])});K=alPoste(K,0,dz,'L');return piernas(K,0,abd,2,tob);};
  D.straddleflag={cam:{yaw:150,pitch:8},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:24,sombras:[]},poste(0,-8)],A:banderaH(88,10,-8,52,-38),B:banderaH(88,10,-8,52-4,-30)};
  D.flag={cam:{yaw:150,pitch:8},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:24,sombras:[]},poste(0,-8)],A:banderaH(88,10,-8,2,-38),B:banderaH(88,10,-8,2,-28)};
  /* 120. dominadas negativas: prono a 1,4 (como la dominada); arranca arriba (el mentón sobre la barra, codo ~130, escápulas deprimidas y
     retraídas, hollow leve) y baja lento hasta el colgado activo (codo 0, escápulas deprimidas). De frente, como la supina: se ve el bíceps */
  {const mano=m=>({G:[m*12.5,100,0],codo:[m*1,-.8,.2]}),barra=[{t:'piso',c:[0,0,-4],r:24,sombras:[]},{t:'linea',a:[-34,100,0],b:[34,100,0],w:2.6,tramos:8},{t:'linea',a:[34,100,0],b:[34,114,0],w:2.6},{t:'linea',a:[-34,100,0],b:[-34,114,0],w:2.6}];
    /* t: 1 arriba, 0 colgado. El codo baja parejo con u (de 136 a 3), así el último tramo no va de golpe; los hombros se ubican para que
       las manos lleguen a la barra en cada cuadro (cada 1/20: entre cuadros lejanos la interpolación lineal las saca de la barra) */
    const pose=t=>{const K=Object.assign({P:[0,55,0],up:nz([0,1,-.1*t]),fwd:[0,0,1],head:nz([0,1,.05+.03*t]),columna:{lumbar:0,dorsal:5*(1-t)},escapulas:{pro:-15*t,elev:-8-4*t}},
        lados(m=>Object.assign(mano(m),{A:[m*4,0,-11.5-.5*(1-t)],rodilla:[m*.1,0,1],pie:[m*.1,-.6,.8]})));
      const Q=ubicar(K,3+(136-3)*t,0,-9*t,30,75);for(const sd of ['L','R'])Q[sd]=Object.assign({},Q[sd],{A:[Q[sd].A[0],Q.P[1]-32,Q[sd].A[2]]});return Q;};
    D.negpull={cam:{yaw:35,pitch:10},apoyo:[],eq:barra,A:pose(1),fases:Array.from({length:19},(_,i)=>(i+1)/20).map(u=>Object.assign({u},pose(1-u))),B:pose(0)};}
  /* 121. hollow body: boca arriba (la cabeza hacia −z, la izquierda en −x); retroversión y la dorsal flexionada (los hombros y las escápulas
     despegados, la lumbar en el piso); escápulas protraídas; los brazos estirados arriba de la cabeza (versión difícil, hombro ~175); la
     cadera flexionada 34 (los pies despegados), rodillas en 0 y puntas. El tronco se inclina 12 para que la lumbar quede en el piso */
  {const pose=(a,cad,tob)=>{let K=Object.assign({P:[0,5.5,0],up:[0,Math.sin(rad(a)),-Math.cos(rad(a))],fwd:[0,Math.cos(rad(a)),Math.sin(rad(a))],face:[0,1,0],cuello:10,
        columna:{lumbar:0,dorsal:20},pelvis:-20,escapulas:{pro:12,elev:0}},lados(m=>({})));
      K=brazosAl(K,175,0);return piernas(K,cad,2,2,tob);};
    D.hollow={cam:{yaw:60,pitch:15},apoyo:[],eq:[{t:'piso',c:[0,0,-8],r:40,sombras:[]}],A:pose(12,34,-38),B:pose(12+2,34+3,-32)};}
  /* 122. flexiones con palmada: el cuerpo rígido gira sobre las puntas (como la flexión, lote 1); abajo el codo ~100 a ~45 del torso;
     empuje hasta los brazos estirados; vuelo: el cuerpo sube, las manos se juntan bajo el pecho (palmada) a ~9 del piso; caída con
     los codos blandos (~25) y bajada controlada hasta el "Abajo". A y B son el mismo "Abajo" (el visor arma las fases por tramos de u) */
  {const X=11,armar=(Ny,pro,manos)=>{const uu=nz([0,Ny-8,Math.sqrt(Math.max(1,69*69-(Ny-8)**2))]),N=[0,Ny,Math.sqrt(Math.max(1,69*69-(Ny-8)**2))],P=add(N,mul(uu,-30));
      const K={P,up:uu,fwd:nz([0,-uu[2],uu[1]]),face:[0,-1,0],columna:{lumbar:0,dorsal:0},pelvis:-5,escapulas:{pro,elev:-3},cuello:-10};const J=J0(K);
      Object.assign(K,lados(m=>Object.assign(manos(J,m),{A:add(add(P,mul(uu,-38.9)),[m*3,0,0]),rodilla:[0,-1,0],sinRodillaPie:1})));
      /* en puntas: el tobillo a 8 del piso y el pie casi vertical, con la punta (7 adelante de la planta) en el piso */
      const fy=-(8-M3.L3.sole)/7;return Object.assign(K,lados(m=>Object.assign({},K[m>0?'L':'R'],{pie:[0,fy,Math.sqrt(1-fy*fy)]})));};
    const piso=(J,m)=>({G:[m*X,.8,J.SL[2]+-6],mano:[m*.12,-.08,1],codo:[m*.9,0,-1]});
    const suelo=(codo,pro)=>armar(biseca(y=>med(armar(y,pro,piso)).L.codo-codo,3,70),pro,piso);
    /* en el aire los brazos van estirados (codo ~3): la mano a 28,2 del hombro, dz hacia la cabeza y x del centro; el cuerpo sube dy */
    const Nt=(K=>add(K.P,mul(K.up,30))[1])(suelo(3,10));
    const aire=(dy,dz,x)=>armar(Nt+dy,10,(J,m)=>{const Sq=J[m>0?'SL':'SR'],ex=m*x-Sq[0];return {G:[m*x,Sq[1]-Math.sqrt(Math.max(0,28.44*28.44-ex*ex-dz*dz)),Sq[2]+dz],codo:[m*.3,0,-1],palma:1.5};});
    const ab=armar(13,-10,piso),F=[[.12,suelo(60,0)],[.3,suelo(3,10)],[.35,aire(7*.6,12*.6,6)],[.4,aire(7,12,1.6)],[.45,aire(7*.6,12*.6,6)],
      [.55,suelo(18,8)],[.7,suelo(30,5)],[.85,suelo(65,-5)]];
    D.clappush={cam:{yaw:30,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,34],r:44,sombras:['GL','GR']}],A:ab,fases:F.map(([u,K])=>Object.assign({u},K)),B:ab};}
  /* 123. sentadilla sissy: en puntas (el tobillo a 6, el talón despegado), los pies a 0,9 de la cadera; las rodillas van adelante (la tibia
     a k−t de la vertical) y el cuerpo atrás en línea recta de las rodillas a la cabeza (la cadera en 0, el tronco t atrás); brazos al frente */
  {const L=M3.L3;
    /* el talón sube al bajar (el tobillo de 6 a 7.5): la punta del pie siempre en el piso */
    const pose=(t,k,h)=>{const fy=-(h-L.sole)/7,pie=[0,fy,Math.sqrt(1-fy*fy)],a=rad(t),f=rad(k-t),Kn=[0,h+L.sh*Math.cos(f),L.sh*Math.sin(f)],Hp=add(Kn,[0,L.th*Math.cos(a),-L.th*Math.sin(a)]);
      let K=Object.assign({P:Hp,up:[0,Math.cos(a),-Math.sin(a)],fwd:[0,Math.sin(a),Math.cos(a)],cuello:-5,columna:{lumbar:0,dorsal:0},pelvis:0},lados(m=>({A:[m*4.5,h,0],rodilla:[m*.1,0,1],pie,sinRodillaPie:1})));
      return brazosAl(K,90-t*.6,8);};
    const en=u=>pose(40*u,110*u,6+(7.5-6)*u);
    D.sissy={cam:{yaw:60,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:26,sombras:['AL','AR']}],A:en(0),fases:[.25,.5,.75].map(u=>Object.assign({u},en(u))),B:en(1)};}
  /* saltos: el cuerpo sobre los dos pies (A a z, a la altura y), la tibia a tob de la vertical y la rodilla a rod (sobrePie con la izquierda;
     la derecha, espejada); el pie plano o en puntas (pie: hacia dónde apunta); los brazos a br de flexión */
  const dosPies=(z,y,lean,tob,rod,br,pie,x)=>{x=x||5;let K=cuerpo(-lean,{columna:{lumbar:0,dorsal:3},pelvis:0,cuello:-lean*.15});K=sobrePie(K,'L',[x,y,z],tob,rod);
    K.R=Object.assign({},K.R,{A:[-x,y,z],rodilla:[-.05,0,1]});const pf=pie||[0,0,1];K.L=Object.assign({},K.L,{pie:[.05+pf[0],pf[1],pf[2]],sinRodillaPie:1});K.R=Object.assign({},K.R,{pie:[-.05-pf[0],pf[1],pf[2]],sinRodillaPie:1});
    return brazosAl(K,br,8);};
  const enPuntas=y=>{const fy=-(y-M3.L3.sole)/7;return [0,fy,Math.sqrt(1-fy*fy)];};
  /* 124. salto al cajón: carga en un cuarto de sentadilla con los brazos atrás; extensión triple en puntas con los brazos arriba; en el aire
     las rodillas suben; cae con los dos pies a la vez, apoyados enteros en el cajón, en media sentadilla, con los brazos al frente. Solo de ida */
  /* el recorrido por ángulos (no por posiciones): una tabla de cuadros clave [u, z y del pie, lean, tob, rod, brazos, fy del pie] que se
     interpola con una curva suave por tramo y se muestrea cada 1/40 (entre posiciones lejanas la mano cortaría cerca del hombro) */
  /* densos: tramos [u0,u1] donde los brazos barren rápido, muestreados cada 1/160 */
  const porTabla=(T,mk,densos)=>{const en=u=>{let i=0;while(i<T.length-2&&u>T[i+1][0])i++;const a=T[i],b=T[i+1],p=Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0]))),q=p*p*(3-2*p);
      return mk(a.map((x,j)=>x+(b[j]-x)*q));};
    const us=new Set(Array.from({length:39},(_,i)=>(i+1)/40));for(const [u0,u1] of densos||[])for(let k=Math.ceil(u0*160);k<=Math.floor(u1*160);k++)if(k>0&&k<160)us.add(k/160);
    return {A:en(0),fases:[...us].sort((x,y)=>x-y).map(u=>Object.assign({u},en(u))),B:en(1)};};
  const pieFy=fy=>[0,fy,Math.sqrt(1-fy*fy)];
  {const hb=24,z0=18,zc=z0+12;
    const T=[[0,0,1.8,38,28,70,-45,0],[.15,0,1.8,32,22,55,10,0],[.25,0,3.5,19,9,22,105,-.243],[.3,0,6,12,2,6,160,-.6],[.4,z0*.2,13,13,12,40,155,-.6],
      [.5,z0*.5,hb+4,18,38,95,135,-.287],[.6,z0-1,hb+7,22,45,105,120,-.287],[.75,zc-2,hb+3,22,30,70,100,-.148],[.88,zc,hb+1.8,26,26,55,95,0],[1,zc,hb+1.8,30,34,72,90,0]];
    D.boxjump=Object.assign({cam:{yaw:60,pitch:10},fwd:1,apoyo:[],eq:[{t:'piso',c:[0,0,10],r:30,sombras:['AL','AR']},{t:'caja',a:[-12,0,z0],b:[12,hb,z0+24],cls:'tq-banco',tapa:'tq-banco-t'}]},
      porTabla(T,([u,z,y,l,t,r,br,fy])=>dosPies(z,y,l,t,r,br,pieFy(fy)),[[0,.3]]));}
  /* 125. sentadilla con salto: pies a 1,0 de los hombros con ~15 de apertura; carga en media sentadilla (rodilla ~85, tronco ~38, los brazos
     atrás, los talones apoyados); impulso con la extensión triple y los brazos arriba; arriba en el aire en línea, en puntas. La caída es el
     impulso al revés (el visor lo pasa de 1 a 0): primero la punta y después el talón */
  /* con los pies abiertos más que la cadera, sobrePie (que arma la pierna en un plano) no cierra: acá la pierna va por ángulos (cadera,
     abducción, rodilla) y después el cuerpo se corre para que el tobillo quede en z = 0 a la altura y */
  /* xA: la abducción se busca para que el tobillo quede a xA del centro (los pies no se mueven en el piso aunque la rodilla doble) */
  const porAngulos=(y,lean,cad,rod,br,fy,xA)=>{const K0=cuerpo(-lean,{columna:{lumbar:0,dorsal:3},pelvis:0,cuello:-lean*.15});
    const abd=biseca(a=>piernas(K0,cad,a,rod).L.A[0]-xA,-10,40),A=piernas(K0,cad,abd,rod).L.A;let K=piernas(Object.assign({},K0,{P:add(K0.P,[0,y-A[1],-A[2]])}),cad,abd,rod);
    for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{pie:[m*.25,fy,Math.sqrt(1-fy*fy)],sinRodillaPie:1});return brazosAl(K,br,8);};
  {const T=[[0,1.8,38,90,85,-45,0],[.3,1.8,30,65,62,15,0],[.5,3.5,18,30,25,110,-.243],[.65,6,8,8,6,165,-.6],[1,16,3,3,3,172,-.7]];
    D.jumpsquat=Object.assign({cam:{yaw:60,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,2],r:28,sombras:['AL','AR']}]},
      porTabla(T,([u,y,l,c,r,br,fy])=>porAngulos(y,l,c,r,br,fy,9),[[0,.65]]));}
  /* 126. swing con pesa rusa (hardstyle): pies a ~1,1 de los hombros; las dos manos juntas en la manija (aducción 11), los codos en 0.
     Atrás: bisagra (cadera ~88, rodilla = cadera − tronco, así la tibia queda vertical), la pesa entre las piernas, detrás de los talones.
     Arriba: la plancha vertical (cadera y rodilla en 0) con la pesa a la altura del pecho (hombro ~82). La pesa cuelga más allá de las manos */
  {const T=[[0,62,88,88-62,18],[.25,55,76,21,28],[.5,30,40,10,48],[.75,8,8,2,70],[1,0,0,0,82]];
    const mk=([u,l,c,r,br])=>{const K=Object.assign(porAngulos(1.8,l,c,r,0,0,10),{escapulas:{pro:5,elev:-5}}),o=Object.assign({},K);
      for(const sd of ['L','R']){const b=brazo(K,sd,br,-11,3);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
    D.kbswing=Object.assign({cam:{yaw:60,pitch:10},apoyo:['pies'],eq:[{t:'piso',c:[0,0,0],r:30,sombras:['AL','AR']},{t:'bola',rel:['GL','GR'],sigue:[['WL','WR'],['GL','GR']],dist:5.5,r:4.6,c:[0,0,0],cls:'tq-ball'}]},
      porTabla(T,mk,[[0,1]]));}
  /* 127. curl nórdico: de rodillas (la rodilla en el piso, a 2.5), las tibias horizontales hacia atrás y los tobillos trabados bajo un
     rodillo; el cuerpo es una tabla de la rodilla a la cabeza (cadera en 0) que se inclina a grados de la vertical (rodilla = 90 − a).
     Arriba las manos listas al frente; baja lento hasta a ~50 (rodilla 40) y ahí cae: las manos frenan en el piso (codo ~50) */
  {const ky=2.5,ay=3.5,fy=-(ay-M3.L3.sole)/7;
    const cuerpoN=a=>{const r=rad(a),up=[0,Math.cos(r),Math.sin(r)],Kn=[0,ky,0],P=add(Kn,mul(up,M3.L3.th));
      return Object.assign({P,up,fwd:[0,-Math.sin(r),Math.cos(r)],cuello:0,columna:{lumbar:0,dorsal:0},pelvis:-5,escapulas:{pro:0,elev:-5}},
        lados(m=>({A:[m*5,ay,-M3.L3.sh],rodilla:[m*.05,-1,.2],pie:[m*.05,fy,-Math.sqrt(1-fy*fy)],sinRodillaPie:1})));};
    const conBrazos=(K,fl,cb)=>{const o=Object.assign({},K);for(const sd of ['L','R']){const b=brazo(K,sd,fl,8,cb);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
    /* el toque: con el cuerpo a aT, la flexión del brazo que lleva la mano justo al piso (y = 2) */
    const aT=60,fT=biseca(f=>conBrazos(cuerpoN(aT),f,12).L.G[1]-2,40,120),Gp=(K=>[K.L.G,K.R.G])(conBrazos(cuerpoN(aT),fT,12));
    const enPiso=a=>{const K=cuerpoN(a);return Object.assign(K,{L:Object.assign({},K.L,{G:[Gp[0][0],.8+1.2,Gp[0][2]],codo:[.6,.2,-1]}),R:Object.assign({},K.R,{G:[Gp[1][0],.8+1.2,Gp[1][2]],codo:[-.6,.2,-1]})});};
    const T=[[0,0,45,95],[.5,40,52,75],[.68,50,(52+fT)/2,45],[.85,aT,fT,12]];
    const tab=porTabla(T,([u,a,fl,cb])=>conBrazos(cuerpoN(a),fl,cb),[[.5,.85]]);
    const fases=tab.fases.filter(f=>f.u<.85).concat([.85,.9,.95].map(u=>Object.assign({u},u===.85?conBrazos(cuerpoN(aT),fT,12):enPiso(aT+(65-aT)*(u-.85)/.15))));
    D.nordic={cam:{yaw:60,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,10],r:36,sombras:[]},{t:'rodillo',a:[-9,ay+3.2,-M3.L3.sh-1],b:[9,ay+3.2,-M3.L3.sh-1],w:5}],A:tab.A,fases,B:enPiso(65)};}
  /* 128. plancha Copenhague (larga, la del ensayo de Harøy): de costado sobre el antebrazo derecho (el codo bajo el hombro, el antebrazo
     hacia adelante), el pecho a +x; la pierna de arriba (izquierda) con el tobillo sobre un banco; la de abajo debajo del banco, despegada
     y en aducción hasta tocar la tabla; el cuerpo recto de la cabeza a los tobillos; la mano izquierda en la cintura. B: la cadera apenas
     más arriba (el sostén respira) */
  {const ey=2.6,yP=ey+M3.L3.ua+M3.L3.hombro,bz=-M3.L3.th-M3.L3.sh,tabla=yP+M3.L3.cadera-2.6;
    const mk=d=>{const P=[0,yP+d,0],K=Object.assign({P,up:[0,0,1],fwd:[1,0,0],face:[1,0,0],cuello:0,columna:{lumbar:0,dorsal:0},pelvis:0,escapulas:{pro:0,elev:-5}},
        {L:{A:[0,yP+M3.L3.cadera,bz],rodilla:[1,0,0],pie:[.2,.2,-1],sinRodillaPie:1},R:{A:add([0,yP+d-M3.L3.cadera,0],mul(nz([.05,(tabla-4.2-(yP-M3.L3.cadera))/38,-1]),38.9)),rodilla:[1,0,0],pie:[.2,0,-1],sinRodillaPie:1}});
      K.R=Object.assign(K.R,{G:[13,1.6,30-1],codo:[0,-1,0],palma:2});K.L=Object.assign(K.L,{G:[4,yP+d+M3.L3.cadera+3,3],codo:[0,.3,1]});return K;};
    D.copenhagen={cam:{yaw:115,pitch:25},apoyo:[],eq:[{t:'piso',c:[0,0,-8],r:40,sombras:[]},losa([0,tabla+1.2,bz],[1,0,0],[0,1,0],[0,0,1],[9,1.2,7]),
      {t:'linea',a:[7,0,bz-5],b:[7,tabla,bz-5],w:2.4},{t:'linea',a:[-7,0,bz-5],b:[-7,tabla,bz-5],w:2.4},{t:'linea',a:[7,0,bz+5],b:[7,tabla,bz+5],w:2.4},{t:'linea',a:[-7,0,bz+5],b:[-7,tabla,bz+5],w:2.4}],
      A:mk(0),B:mk(.8)};}
  /* 129. press Pallof: de pie de costado a la polea (la polea a la izquierda, +x, a la altura del pecho); pies a 1,0 de los hombros,
     rodilla ~16 y cadera ~14; las dos manos juntas en la manija (0,3). Al pecho: las manos pegadas al esternón (codo ~120); estirados: al
     frente, a la altura del pecho, perpendiculares al cable (hombro ~90). El tronco no gira */
  {const base=porAngulos(1.8,2,14,16,0,0,9),J=M3.joints(Object.assign({},base,{L:{},R:{}})),ch=add(add(J.N,mul(J.fwdC,12)),[0,-8,0]);
    const en=(c,t)=>{const o=Object.assign({},base,{escapulas:{pro:5*t,elev:-5}});
      for(const [sd,m] of [['L',1],['R',-1]])o[sd]=Object.assign({},base[sd],{G:add(c,[m*2.7,0,0]),codo:[m*.8,-1,-.3],palma:2.5});return o;};
    /* estirados: lo más adelante que llegan los brazos con el codo en ~3 */
    const lejos=add(ch,[0,1,biseca(z=>med(en(add(ch,[0,1,z]),1)).L.codo-3,4,34)]),mk=t=>en(mix(ch,lejos,t),t);
    const py=ch[1];
    D.pallof={cam:{yaw:35,pitch:12},apoyo:['pies'],eq:[{t:'piso',c:[0,0,6],r:30,sombras:['AL','AR']},{t:'linea',a:[46,0,ch[2]],b:[46,112,ch[2]],w:3},
      {t:'cable',a:[45,py,ch[2]],a2:'GL'}],A:mk(0),fases:[.25,.5,.75].map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* 130. balón medicinal contra el piso: pies a ~1,05 de los hombros; las manos a los costados del balón (0,7). Arriba: el balón sobre la
     cabeza (hombro ~175, codos ~8), el cuerpo estirado. Lanzamiento: el hombro baja rápido mientras la cadera y la rodilla se flexionan y la
     dorsal se enrolla. Abajo: el balón pega en el piso delante de los pies (cadera ~75, rodilla ~55, tronco ~60). La vuelta es el camino al revés */
  {const T=[[0,0,2,2,175,0],[.3,8,14,8,150,4],[.55,28,42,25,105,10],[.8,48,66,45,55,15],[1,68,90,70,46,15]];
    const mk=([u,l,c,r,br,d])=>{const K=Object.assign(porAngulos(1.8,l,c,r,0,0,9.5),{columna:{lumbar:0,dorsal:d},escapulas:{pro:5,elev:br>120?5:-3}}),o=Object.assign({},K);
      for(const sd of ['L','R']){const b=brazo(K,sd,br,-5,8);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
    D.medslam=Object.assign({cam:{yaw:60,pitch:10},apoyo:['pies'],eq:[{t:'piso',c:[0,0,8],r:30,sombras:['AL','AR']},{t:'bola',rel:['GL','GR'],sigue:[['WL','WR'],['GL','GR']],dist:6.5,c:[0,0,0],r:6,cls:'tq-ball'}]},porTabla(T,mk,[[0,1]]));}
  /* 131. paseo del granjero: camina en el lugar (los pies van y vienen bajo el cuerpo, que queda quieto; el visor lo pasa como una vuelta
     entera, D.ciclo). Pasos cortos (paso de 7·2, ~0,35 de la pierna); el pie de apoyo plano, el de atrás despega el talón al final y el
     que pasa va apenas arriba (rodilla < 40). La cadera a la altura que deja la rodilla de apoyo en ~5; la pelvis nivelada; el tronco
     erguido; los brazos colgando (codo ~2, abducción ~10) con una mancuerna en cada mano, agarre neutro; escápulas un poco atrás y abajo */
  {const pz=7,ax=5.5,c5=Math.sqrt(761+760*Math.cos(rad(5)));
    const pie=(ph,m)=>{if(ph<.5){const s=ph/.5,h=s>.75?.8*((s-.75)/.25)**2:0;return {z:pz-2*pz*s,y:1.8+h,fy:-h/7};}
      const s=(ph-.5)/.5,h=.8*(1-s)**2;return {z:-pz+2*pz*(1-Math.cos(Math.PI*s))/2,y:1.8+h+1.3*Math.sin(Math.PI*s),fy:-h/7+.12*Math.sin(Math.PI*s)};};
    const paso=u=>{let K=cuerpo(-1,{columna:{lumbar:0,dorsal:2},pelvis:0,cuello:-1,escapulas:{pro:-5,elev:-5}});const J=J0(K),off=J.HL[1]-K.P[1];
      const ps={L:pie(u%1,1),R:pie((u+.5)%1,-1)},Hy=Math.min(...['L','R'].map(sd=>ps[sd].y+Math.sqrt(c5*c5-(ps[sd].z-J['H'+sd][2])**2-(ax-Math.abs(J['H'+sd][0]))**2)));
      K=Object.assign({},K,{P:[K.P[0],Hy-off,K.P[2]]});
      for(const [sd,m] of [['L',1],['R',-1]]){const q=ps[sd];K[sd]=Object.assign({},K[sd],{A:[m*ax,q.y,q.z],rodilla:[m*.05,0,1],pie:[m*.06,q.fy,Math.sqrt(1-q.fy*q.fy)],sinRodillaPie:1});}
      const o=Object.assign({},K);for(const [sd,m] of [['L',1],['R',-1]]){const ph=(u+(sd==='L'?.5:0))%1,b=brazo(K,sd,4*Math.cos(2*Math.PI*ph),10,2);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}
      return o;};
    D.farmer={cam:{yaw:60,pitch:10},ciclo:1,apoyo:[],grip:{t:'neutro',w:'medio',db:1},eq:[{t:'piso',c:[0,0,0],r:26,sombras:['AL','AR']},{t:'db3',at:'GL',ax:'fwd'},{t:'db3',at:'GR',ax:'fwd'}],
      A:paso(0),fases:Array.from({length:39},(_,i)=>(i+1)/40).map(u=>Object.assign({u},paso(u))),B:paso(1)};}
  /* 132. isométrico de cuello, el frontal: de pie, el tronco y la cabeza neutros; la palma izquierda en la frente (la mano a 1.2 delante de
     la cabeza), con el codo al frente y el hombro a ~90; la derecha colgando. La cámara va de atrás (el trapecio) del lado de la mano. B: empuja, la cabeza se mueve apenas (-3) y la mano la sigue */
  {const mk=c=>{const K0=Object.assign(porAngulos(1.8,0,2,2,0,0,8),{cuello:c,escapulas:{pro:0,elev:0}}),J=J0(K0);
      const G=add(add(J.H,mul(J.face,7.5+1.2)),add(mul(J.hd,2),mul(J.leftC,0)));
      const o=Object.assign({},K0);o.L=Object.assign({},K0.L,{G,codo:nz([.5,-.6,1]),palma:3});const b=brazo(K0,'R',0,8,3);o.R=Object.assign({},K0.R,{G:b.G,codo:b.codo});return o;};
    D.neckiso={cam:{yaw:120,pitch:10},apoyo:['pies'],eq:[{t:'piso',c:[0,0,2],r:26,sombras:['AL','AR']}],A:mk(0),B:mk(-3)};}
  /* 133. sentadilla española: una banda detrás de las rodillas, atada a un poste adelante a la altura de la rodilla; pies al ancho de cadera
     (tobillos a ±4.5), paralelos; las tibias verticales (rodilla = cadera − tronco, como en el swing); el tronco ~15 adelante, la cadera
     detrás de los talones; los brazos al frente. A: rodilla 70; B: un poco más abajo (80), el tronco más derecho */
  {const mk=(l,r)=>{const K=Object.assign(porAngulos(1.8,l,r+l,r,85,0,4.5),{escapulas:{pro:5,elev:-3}});for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{pie:nz([m*.1,0,1])});return K;};
    /* la banda: con la tibia vertical y el tobillo fijo, la rodilla no se mueve entre A y B; va del poste por fuera de cada rodilla y cruza por
       detrás, en el hueco (bk: a cuánto detrás del centro de la rodilla, ox: a cuánto por fuera) */
    const A=mk(15,70),JA=M3.joints(A),ky=JA.KL[1]-1.5,kx=JA.KL[0],kz=JA.KL[2],pz=40,bk=3.2,ox=2.4;
    D.spansq={cam:{yaw:60,pitch:10},apoyo:['pies'],eq:[{t:'piso',c:[0,0,8],r:30,sombras:['AL','AR']},{t:'linea',a:[0,0,pz],b:[0,ky+14,pz],w:3.4},
      ...[1,-1].map(m=>({t:'linea',a:[m*.8,ky,pz-1.7],b:[m*(kx+ox),ky,kz-bk*.3],w:1.8,cls:'tq-banda'})),...[1,-1].map(m=>({t:'linea',a:[m*(kx+ox),ky,kz-bk*.3],b:[m*kx*.6,ky,kz-bk],w:1.8,cls:'tq-banda'})),
      {t:'linea',a:[kx*.6,ky,kz-bk],b:[-kx*.6,ky,kz-bk],w:1.8,cls:'tq-banda'}],A,B:mk(10,80)};}
  /* corre una pose entera (el cuerpo, los tobillos y las manos) */
  const correr=(K,d)=>{const o=Object.assign({},K,{P:add(K.P,d)});for(const sd of ['L','R']){const q=Object.assign({},K[sd]);if(q.A)q.A=add(q.A,d);if(q.G)q.G=add(q.G,d);o[sd]=q;}return o;};
  /* 134. elevación de tibial: la espalda contra la pared, el cuerpo una tabla inclinada 15 hacia atrás, las piernas estiradas (cadera
     4), los talones a ~40 cm de la pared y fijos en el piso (en z = 0). El pie gira sobre el talón: a grados de la horizontal
     (abajo, la punta casi en el piso; arriba, lo más alta posible). La pared: donde toca la espalda (los hombros o la cola); la cabeza
     apoyada (el cuello se busca para que la nuca toque) */
  {const pose=(a,c)=>{const r=rad(a),fd=[0,Math.sin(r),Math.cos(r)];let K=porAngulos(1.8+2*fd[1],-15,4,1,0,fd[1],4);
      K=Object.assign(correr(K,[0,0,2*fd[2]]),{cuello:c,columna:{lumbar:0,dorsal:0},pelvis:0,escapulas:{pro:-3,elev:-3}});
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{pie:nz([m*.04,fd[1],fd[2]])});return brazosAl(K,0,10);};
    const J=M3.joints(pose(0,0)),wz=Math.min(J.N[2]-J.fwdC[2]*5.5,J.P[2]-J.fwd[2]*5),cu=biseca(c=>M3.joints(pose(0,c)).H[2]-7.5-wz,-20,40);
    const mk=a=>pose(a,cu);
    D.tibraise={cam:{yaw:65,pitch:8},apoyo:['pies'],eq:[{t:'piso',c:[0,0,-4],r:28,sombras:['AL','AR']},losa([0,90/2,wz-1],[1,0,0],[0,1,0],[0,0,1],[22,90/2,1],'tq-wall','tq-wall')],
      A:mk(3),fases:[.5].map(u=>Object.assign({u},mk(3+(36-3)*.5))),B:mk(36)};}
  /* 135. gemelo a una pierna, en el escalón (alto 12, el borde en z = 3): parado en la izquierda con la parte delantera del pie en el
     borde y el talón en el aire; la rodilla estirada, la tibia vertical, el tronco derecho; la derecha doblada atrás (cadera 0, rodilla
     85); la mano izquierda en un poste a la altura del hombro. El pie a a grados de la horizontal (+ la punta arriba: el talón baja bajo
     el borde): con la punta arriba el pie se apoya en el borde por la base de los dedos (4,5 de la proyección del tobillo); con la punta
     abajo, en la punta (7), sobre el escalón. Las dos reglas coinciden en a = 0 */
  {const hs=12,ze=3,x=5,pz=2;
    const mk=a=>{const r=rad(a),fd=[0,Math.sin(r),Math.cos(r)],A=a>=0?add(sub([x,hs,ze],mul(fd,4.5)),[0,1.8,0]):add(sub([x,hs,ze+2.5],mul(fd,7)),[0,1.8,0]);
      let K=cuerpo(0,{columna:{lumbar:0,dorsal:2},pelvis:0,escapulas:{pro:0,elev:-3}});K=sobrePie(K,'L',A,0,3);K.L=Object.assign({},K.L,{pie:[.04,fd[1],fd[2]],sinRodillaPie:1});
      K.R=Object.assign({},K.R,pierna(K,'R',0,3,85));K=puntas(K,-25,['R']);
      const Sy=M3.joints(K).SL[1];K.L=Object.assign({},K.L,{G:[31-1.6,Sy,pz],codo:[.3,-1,-.3]});const b=brazo(K,'R',0,8,4);K.R=Object.assign({},K.R,{G:b.G,codo:b.codo});return K;};
    const Sy0=M3.joints(mk(20)).SL[1];
    D.slcalf={cam:{yaw:125,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,6],r:30,sombras:[]},{t:'caja',a:[-10,0,ze],b:[12,hs,ze+22],cls:'tq-banco',tapa:'tq-banco-t'},{t:'linea',a:[31,0,pz],b:[31,Sy0+22,pz],w:3.4}],
      A:mk(20),fases:[.5].map(u=>Object.assign({u},mk(20+(-40-20)*.5))),B:mk(-40)};}
  /* 136. equilibrio a una pierna: en la izquierda con la rodilla apenas flexionada (la tibia adelante lo mismo que la rodilla, así el muslo
     queda vertical: cadera 0), el pie plano y derecho; la derecha con la rodilla arriba (cadera y rodilla ~90); la pelvis nivelada, el tronco
     vertical, los brazos a los costados (abducción ~20). A y B: el sostén se acomoda apenas (rodilla de apoyo 8 → 12) */
  {const mk=(r,c)=>{let K=cuerpo(0,{columna:{lumbar:0,dorsal:2},pelvis:0,escapulas:{pro:0,elev:-3}});K=sobrePie(K,'L',[5,1.8,0],r,r);K.L=Object.assign({},K.L,{pie:[.06,0,1]});
      K.R=Object.assign({},K.R,pierna(K,'R',c,3,c));K=puntas(K,-15,['R']);return brazosAl(K,5,20);};
    D.slbal={cam:{yaw:120,pitch:8},apoyo:['pieL'],eq:[{t:'piso',c:[0,0,4],r:26,sombras:['AL']}],A:mk(8,88),B:mk(12,92)};}
  /* 137. rodilla a la pared (la prueba de la zancada con carga): frente a la pared en zancada; el pie de adelante (izquierdo) plano y quieto
     en z = 0; el de atrás a un paso (el tobillo en z = -22), en puntas. Contra la pared: la tibia de adelante a 39 de la vertical (el
     tobillo) y la rodilla a 72 (sobrePie); la pared, donde toca la rodilla (su centro + 2.6). Atrás: la cadera 8 más atrás y
     3 más arriba (las rodillas eligen solas). Las manos apoyadas en la pared a la altura del pecho; el tronco 12.5 adelante */
  {const AL=[5,1.8,0],ZR=-22,yR=4,base=()=>cuerpo(-12.5,{columna:{lumbar:0,dorsal:3},pelvis:0,cuello:-6,escapulas:{pro:-5,elev:-3}});
    let KB=sobrePie(base(),'L',AL,39,72);const JB=M3.joints(Object.assign({},KB,{R:{}})),wz=JB.KL[2]+2.6,gy=JB.N[1]-2;
    const piernas2=(K)=>{K=Object.assign({},K);K.L=Object.assign({},K.L,{A:AL,rodilla:[.05,0,1],pie:[.06,0,1]});K.R=Object.assign({},K.R,{A:[-5,yR,ZR],rodilla:[-.05,0,1],pie:[-.04,...enPuntas(yR).slice(1)],sinRodillaPie:1});
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{G:[m*19,gy,wz-2.5],codo:[m*.8,-1,-.2],palma:2.5});return K;};
    const mk=t=>{const K=base();K.P=add(KB.P,[0,3*(1-t),-8*(1-t)]);return piernas2(K);};
    D.kneewall={cam:{yaw:115,pitch:8},apoyo:['pieL'],eq:[{t:'piso',c:[0,0,-6],r:28,sombras:['AL','AR']},losa([0,90/2,wz+1],[1,0,0],[0,1,0],[0,0,1],[24,90/2,1],'tq-wall','tq-wall')],
      A:mk(0),fases:[.25,.5,.75].map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* ---- lote 8 (EX 138–154) ---- */
  /* boca arriba con el cuerpo en línea a fi grados del piso (subiendo de los hombros a las rodillas, la cabeza hacia −z): N a la altura yN */
  const supinoLinea=(fi,yN,o)=>{const f=rad(fi),up=[0,-Math.sin(f),-Math.cos(f)],fwd=[0,Math.cos(f),-Math.sin(f)];const K=Object.assign({P:[0,40,0],up,fwd,face:fwd,cuello:0},o||{});
    const J=J0(K);return Object.assign(K,{P:add(K.P,[0,yN-J.N[1],-J.N[2]])});};
  /* la cabeza apoyada: el cuello que deja el centro de la cabeza a 7,5 del piso */
  const cabezaAlPiso=K=>Object.assign(K,{cuello:biseca(c=>M3.joints(Object.assign({},K,{cuello:c})).H[1]-7.6,-40,60)});
  /* 138. puente a una pierna: los hombros en el piso, la línea hombro–cadera–rodilla recta (cadera 0); el pie izquierdo apoyado con la
     rodilla a 90 (fi se busca para que el tobillo quede en el piso); la derecha estirada en línea con el muslo izquierdo, puntas suaves;
     los brazos en el piso al costado con las palmas abajo; retroversión leve */
  {const pose=d=>{const mk=fi=>piernas(supinoLinea(fi,5,{columna:{lumbar:0,dorsal:0},pelvis:-5,escapulas:{pro:0,elev:-5}}),0,2,[90,0]);
      const fi=biseca(f=>mk(f).L.A[1]-1.8,0,45)+d;let K=mk(fi);K=puntas(K,-10,['R']);K.L=Object.assign({},K.L,{pie:nz([.06,0,1]),sinRodillaPie:1});
      const J=M3.joints(K);for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{G:[J['S'+sd][0]+m*2.5,1.2,J['S'+sd][2]+29],codo:[m*.4,1,0],palma:2.5});
      return cabezaAlPiso(K);};
    const JA=M3.joints(pose(0)),zc=(JA.H[2]+JA.TR[2])/2;
    D.slbridge={cam:{yaw:120,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,zc],r:(JA.TR[2]-JA.H[2])/2+6,sombras:[]}],A:pose(0),B:pose(1)};}
  /* 139. plancha lateral (McGill): sobre el antebrazo derecho, el codo justo debajo del hombro y el antebrazo hacia adelante (el pecho mira
     a +x, la cabeza hacia +z; el codo 10 más hacia la cabeza que el hombro, dentro de los 10 que deja la ficha: con el brazo a plomo
     quedaría a ~75 del tronco, inclinado ~15; así queda a ~84); el cuerpo recto de la cabeza a los pies (cadera y rodillas en 0), inclinado al (se busca para que el tobillo de
     abajo quede a 3.2: el pie de costado en el piso); los pies apilados; el brazo izquierdo estirado hacia arriba (abducción 175; en la cintura se leía como un brazo a medio
     levantar). B: el brazo de arriba cede 6 (el sostén respira) */
  {const ey=2.6,mk=d=>{const conA=al=>{const a=rad(al),K=Object.assign({P:[0,40,0],up:[0,Math.sin(a),Math.cos(a)],fwd:[1,0,0],face:[1,0,0],cuello:0,columna:{lumbar:0,dorsal:0},pelvis:0,escapulas:{pro:0,elev:-8}});
        const J=J0(K),e=rad(10);K.P=add(K.P,sub([0,ey+M3.L3.ua*Math.cos(e),0],J.SR));return piernas(K,0,0,0);};
      const al=biseca(al=>conA(al).R.A[1]-3.2,0,40),K=conA(al),J=M3.joints(Object.assign({},K,{L:{},R:{}}));
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{pie:nz([1,0,-.15]),rodilla:[1,0,0],sinRodillaPie:1});
      const E=[J.SR[0],ey,J.SR[2]+M3.L3.ua*Math.sin(rad(10))];const GR=add(E,[Math.sqrt(15*15-1),-1,0]);K.R=Object.assign({},K.R,{G:GR,codo:nz(sub(E,mix(J.SR,GR,.5))),palma:2});const bL=brazo(K,'L',0,175-d,3);K.L=Object.assign({},K.L,{G:bL.G,codo:bL.codo});return K;};
    const JA=M3.joints(mk(0));
    D.sidepl={cam:{yaw:60,pitch:15},apoyo:[],eq:[{t:'piso',c:[4,0,(JA.H[2]+JA.TR[2])/2],r:(JA.H[2]-JA.TR[2])/2+6,sombras:[]}],A:mk(0),B:mk(6)};}
  /* en cuatro patas (la cabeza hacia +z, el pecho al piso), codos en 0, las manos y las rodillas en el piso, la tibia horizontal. Con este
     muñeco el brazo (28) es más largo que el muslo más la rodilla (22,5): el tronco sube th hacia la cabeza (~16, se busca para que la mano
     quede en el piso). Con el muslo a plomo la cadera quedaría a 90 − th (~74); se reparte dentro de los ±10: el muslo 10 adelante de la vertical
     (cadera 100 − th, rodilla 100 para que la tibia quede horizontal) y el brazo 5 menos inclinado que el tronco (hombro 85, la mano apenas adelante del hombro). El pie, estirado atrás */
  const cuatro=(th,o)=>{const a=rad(th);let K=Object.assign({P:[0,40,0],up:[0,Math.sin(a),Math.cos(a)],fwd:[0,-Math.cos(a),Math.sin(a)],face:[0,-Math.cos(a),Math.sin(a)],cuello:0,
      columna:{lumbar:0,dorsal:0},pelvis:0,escapulas:{pro:3,elev:-5}},o||{});K=piernas(K,100-th,2,100);
    const J=M3.joints(K);K.P=add(K.P,[0,2.5-J.KL[1],-J.KL[2]]);K=piernas(K,100-th,2,100);
    for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{pie:[m*.05,-.08,-1],sinRodillaPie:1});return K;};
  const brazos4=(K,sds,fl)=>{const o=Object.assign({},K);for(const sd of sds||['L','R']){const b=brazo(K,sd,fl==null?85:fl,3,0,null,2);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo,palma:2});}return o;};
  const TH4=biseca(th=>brazos4(cuatro(th)).L.G[1]-1.4,0,30);
  /* 140. bird dog: de cuatro patas a estirar el brazo izquierdo adelante (horizontal: hombro 180 − th, el codo en 0) y la pierna derecha
     atrás (cadera -5, rodilla 0, el pie flexionado 5: el pie gira de estirado atrás a flexionado, tarde (q^3),
     y la cadera se extiende antes que la rodilla (q^.7, q^1.5): así la rodilla y la punta no bajan al piso al despegar); la columna y la pelvis quietas. Por ángulos y cada 1/20, así la mano y el pie
     salen del piso sin cortar */
  {const th=TH4,mk=t=>{const q=t*t*(3-2*t);let K=brazos4(cuatro(th),['R']);const b=brazo(K,'L',85+(95-th)*q,3,0,null,2);K.L=Object.assign({},K.L,{G:b.G,codo:b.codo,palma:2});
      K.R=Object.assign({},K.R,pierna(K,'R',100-th+(-5-100+th)*q**.7,2,100*(1-q**1.5)));const pB=puntas(K,5,['R']).R.pie,w=q**3;K.R=Object.assign({},K.R,{pie:nz(mix([-.05,-.08,-1],pB,w)),sinRodillaPie:1});return K;};
    D.birddog={cam:{yaw:120,pitch:15},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:34,sombras:[]}],A:mk(0),fases:Array.from({length:19},(_,i)=>(i+1)/20).map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* 141. curl-up de McGill: boca arriba (la cabeza hacia −z), la pierna izquierda doblada (cadera 43, la rodilla se busca para que el pie
     quede apoyado) y la derecha estirada en el piso (cadera -4, apenas extendida para que el talón toque); las manos debajo de la zona
     lumbar con las palmas abajo y los codos despegados. Arriba: la dorsal se flexiona (12) y el tronco rota 4 sobre la pelvis (el motor
     mantiene la cuerda del tronco: con la dorsal sola los hombros no suben); la cabeza y el cuello van en bloque (el cuello de A, con la cabeza
     apoyada); la lumbar quieta; las piernas y las manos no se mueven */
  {const base=(d,a,c)=>{const r=rad(a);return {P:[0,5.2,0],up:[0,Math.sin(r),-Math.cos(r)],fwd:[0,Math.cos(r),Math.sin(r)],face:[0,Math.cos(r),Math.sin(r)],cuello:c,columna:{lumbar:0,dorsal:d},pelvis:0,escapulas:{pro:0,elev:-3}};};
    const conPiernas=(K,r)=>{K=Object.assign({},K);K.L=Object.assign({},K.L,pierna(K,'L',43,3,r));K.R=Object.assign({},K.R,pierna(K,'R',-4,3,0));return K;};
    const rL=biseca(r=>conPiernas(base(0,0,0),r).L.A[1]-1.8,40,150);
    /* las piernas y las manos de A quedan fijas; la cabeza, apoyada en A, y ese cuello se mantiene arriba */
    let KA=conPiernas(base(0,0,0),rL);KA.L=Object.assign({},KA.L,{pie:[.08,0,1],sinRodillaPie:1});KA=puntas(KA,-20,['R']);KA=cabezaAlPiso(KA);
    const JA=M3.joints(KA),cu=KA.cuello;for(const [sd,m] of [['L',1],['R',-1]])KA[sd]=Object.assign({},KA[sd],{G:[m*4,1.1,JA.P[2]-9],codo:[m,.4,0],palma:2,mano:[0,0,1]});
    const mk=t=>Object.assign(base(12*t,4*t,cu),{L:Object.assign({},KA.L),R:Object.assign({},KA.R)});
    D.curlup={cam:{yaw:60,pitch:25},apoyo:[],eq:[{t:'piso',c:[0,0,-2],r:46,sombras:[]}],A:mk(0),fases:[.5].map(u=>Object.assign({u},mk(.5))),B:mk(1)};}
  /* 142. Biering-Sørensen: boca abajo sobre un banco (la tapa a 44), la cadera afuera del borde (el borde en la cresta ilíaca, 3
     detrás del centro de la pelvis), las piernas estiradas sobre el banco y los tobillos trabados bajo un rodillo; el cuerpo recto y
     horizontal (la cabeza hacia +z, mirando al piso); los brazos cruzados con las manos en los hombros contrarios. B: el tronco cede 3 */
  {const by=44,pata=(x,y,z)=>({t:'linea',a:[x,y,z],b:[x,0,z],w:2.4}),mk=d=>{const a=rad(d),up=[0,-Math.sin(a),Math.cos(a)],fwd=[0,-Math.cos(a),-Math.sin(a)];
      let K=Object.assign({P:[0,by+4.5,0],up,fwd,face:fwd,cuello:0,columna:{lumbar:0,dorsal:0},pelvis:0,escapulas:{pro:5,elev:-3}});
      K=piernas(Object.assign({},K,{up:[0,0,1],fwd:[0,-1,0]}),0,1,1);K.up=up;K.fwd=fwd;K.face=fwd;
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{pie:[m*.05,-.15,-1],rodilla:[m*.05,-1,0],sinRodillaPie:1});
      const J=M3.joints(K);K.L=Object.assign({},K.L,{G:add(J.SR,add(mul(J.fwdC,3.5),[0,0,-1.5])),codo:nz(add(J.fwdC,[.4,0,-.6])),palma:2});
      K.R=Object.assign({},K.R,{G:add(J.SL,add(mul(J.fwdC,5),[0,0,-2])),codo:nz(add(J.fwdC,[-.4,0,-.6])),palma:2});return K;};
    const JA=M3.joints(mk(0)),ze=JA.P[2]-3,za=JA.AL[2],ry=JA.AL[1]+3.3;
    D.biering={cam:{yaw:60,pitch:25},apoyo:[],eq:[{t:'piso',c:[0,0,0],r:44,sombras:[]},losa([0,by-1.5,(ze+za-6)/2],[1,0,0],[0,1,0],[0,0,1],[8,1.5,(ze-za+6)/2]),
      pata(6,by-3,ze-4),pata(-6,by-3,ze-4),pata(6,by-3,za),pata(-6,by-3,za),{t:'linea',a:[0,0,za-2],b:[0,ry,za-2],w:2.4},{t:'rodillo',a:[-8,ry,za+1],b:[8,ry,za+1],w:5}],A:mk(0),B:mk(3)};}
  /* 143. colgado activo: agarre prono a ~1,1 (manos a ±10.5), codos en 0, los brazos arriba; escápulas deprimidas, apenas retraídas y en
     rotación hacia arriba (los hombros lejos de las orejas); el cuerpo quieto, hollow leve (retroversión), la cadera en ~5, las piernas
     juntas con las puntas. A y B: el activo se afirma (las escápulas bajan un poco más y, con las manos fijas, el cuerpo sube) */
  /* la barra más alta que la de las dominadas (114): colgado con las piernas estiradas, con la de 100 los pies quedaban a ras del piso */
  {const BY=114,mk=e=>{let K=cuerpo(3,Object.assign({columna:{lumbar:4,dorsal:0},pelvis:-6,escapulas:{pro:-4,elev:e,rot:20}},lados(m=>({G:[m*10.5,BY,0],palma:1.5,codo:[m*.3,0,-1]}))));
      K=ubicar(K,3,0,0,20+BY-BAR,76+BY-BAR);return piernas(K,5,1,2,-35);};
    D.deadhang={cam:{yaw:35,pitch:10},apoyo:[],eq:[{t:'piso',c:[0,0,-4],r:26,sombras:[]},{t:'linea',a:[-34,BY,0],b:[34,BY,0],w:2.6,tramos:8},{t:'linea',a:[34,BY,0],b:[34,BY+14,0],w:2.6},{t:'linea',a:[-34,BY,0],b:[-34,BY+14,0],w:2.6}],A:mk(-8),B:mk(-12)};}
  /* 144. rotación externa con banda: de pie, la banda atada a la izquierda (+x) a la altura del codo; el brazo derecho con el codo pegado al
     cuerpo (abducción ~6), a 90 y el antebrazo horizontal; gira sobre el codo de 40 de rotación interna (la mano frente al abdomen)
     a -60 de externa (la mano afuera). El tronco no gira; la izquierda cuelga. Por ángulo y cada 1/8 (la mano va en arco) */
  {const base=Object.assign(porAngulos(1.8,0,2,2,0,0,9),{escapulas:{pro:0,elev:-3}}),J=M3.joints(Object.assign({},base,{L:{},R:{}}));
    const ab=rad(6),E=add(J.SR,[-14*Math.sin(ab),-14*Math.cos(ab),0]),hp=3;
    const mk=t=>{const r=rad(40+(-60-40)*t),dir=[Math.sin(r),0,Math.cos(r)],G=add(E,mul(dir,13+hp));const o=Object.assign({},base);
      o.R=Object.assign({},base.R,{G,codo:nz(sub(E,mix(J.SR,G,.5))),palma:hp});const b=brazo(base,'L',0,6,4);o.L=Object.assign({},base.L,{G:b.G,codo:b.codo});
      o.escapulas={pro:-4*t,elev:-3};return o;};
    const px=40;
    D.extrot={cam:{yaw:35,pitch:25},apoyo:['pies'],eq:[{t:'piso',c:[8,0,4],r:34,sombras:['AL','AR']},{t:'linea',a:[px,0,E[2]+14],b:[px,96,E[2]+14],w:3},
      {t:'cable',a:[px-1,E[1],E[2]+14],a2:'GR',cls:'tq-banda',w:1.8,sinPolea:1}],A:mk(0),fases:Array.from({length:7},(_,i)=>(i+1)/8).map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* 145. deslizamiento en la pared: la espalda contra la pared (la cola y la espalda alta apoyadas; la pared donde toca la que esté más
     atrás), rodillas y cadera a 15 (la tibia vertical, los pies a ~10 de la pared), retroversión leve; la cabeza apoyada (el cuello se busca).
     Los brazos van en el plano de la pared (a 2 de ella): abducción a de 85 (W) a 160 (Y) y el codo de 90 a 10; el antebrazo
     a a + codo de la vertical hacia abajo (en W apunta arriba). Las escápulas de retraídas y deprimidas a rotadas hacia arriba */
  {const base0=t=>Object.assign(porAngulos(1.8,0,15,15,0,0,8),{pelvis:-5,columna:{lumbar:0,dorsal:2},escapulas:{pro:-8+4*t,elev:-5+3*t,rot:35*t}});
    const J0w=M3.joints(Object.assign({},base0(0),{L:{},R:{}})),wz=Math.min(J0w.P[2]-5,J0w.N[2]-5.5),cu=biseca(c=>M3.joints(Object.assign({},base0(0),{cuello:c,L:{},R:{}})).H[2]-7.5-wz,-20,40);
    const mk=t=>{const K=Object.assign(base0(t),{cuello:cu}),J=M3.joints(Object.assign({},K,{L:{},R:{}})),a=rad(85+(160-85)*t),c=rad(90+(10-90)*t),hp=2.5;
      for(const [sd,m] of [['L',1],['R',-1]]){const S=J['S'+sd],zp=wz+2,dz=S[2]-zp,l1=Math.sqrt(Math.max(1,196-dz*dz));
        const E=[S[0]+m*l1*Math.sin(a),S[1]-l1*Math.cos(a),zp],G=[E[0]+m*(13+hp)*Math.sin(a+c),E[1]-(13+hp)*Math.cos(a+c),zp];
        K[sd]=Object.assign({},K[sd],{G,codo:nz(sub(E,mix(S,G,.5))),palma:hp});}return K;};
    D.wallslide={cam:{yaw:30,pitch:10},apoyo:['pies'],eq:[{t:'piso',c:[0,0,0],r:28,sombras:['AL','AR']},losa([0,110/2,wz-1],[1,0,0],[0,1,0],[0,0,1],[28,110/2,1],'tq-wall','tq-wall')],
      A:mk(0),fases:Array.from({length:7},(_,i)=>(i+1)/8).map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* 146. salto vertical con contramovimiento (CMJ, solo de ida): parado; la carga rápida a un cuarto de sentadilla (rodilla y cadera ~75,
     tronco ~38, los brazos atrás, talones apoyados); el impulso con la extensión triple y los brazos arriba; arriba en el aire, en línea y en
     puntas; la caída en la punta y después el talón, con rodilla y cadera ~60 y los brazos al frente. Pies a 0,9 de la cadera */
  {const T=[[0,1.8,3,3,3,0,0],[.22,1.8,38,75,75,-45,0],[.38,3.5,18,30,25,110,-.243],[.46,6,6,6,5,168,-.6],[.6,20,3,3,3,172,-.7],
      [.74,6,5,12,12,130,-.6],[.82,3.5,15,35,35,90,-.243],[.9,1.8,30,60,60,60,0],[1,1.8,30,60,60,55,0]];
    D.cmj=Object.assign({cam:{yaw:60,pitch:8},fwd:1,apoyo:[],eq:[{t:'piso',c:[0,0,2],r:28,sombras:['AL','AR']}]},
      porTabla(T,([u,y,l,c,r,br,fy])=>porAngulos(y,l,c,r,br,fy,4.5),[[.1,.5],[.7,.9]]));}
  /* 147. salto en largo (solo de ida): pies a 1,0 de los hombros; la carga con los brazos atrás (cadera ~88, rodilla ~75, tronco ~52); el
     impulso adelante y arriba con la extensión triple (el cuerpo inclinado ~40) y los brazos al frente y arriba; en el vuelo las rodillas al
     pecho y los pies se adelantan; cae con los dos pies a la vez (rodilla y cadera ~75, tronco ~38, los brazos al frente) y aguanta.
     corrida: el mismo cuerpo, adelantado z (la tabla lleva la z del tobillo) */
  {const corrida=(K,z)=>{const o=Object.assign({},K,{P:add(K.P,[0,0,z])});for(const sd of ['L','R']){const q=Object.assign({},K[sd]);for(const k of ['A','G'])if(q[k])q[k]=add(q[k],[0,0,z]);o[sd]=q;}return o;};
    const d=55,T=[[0,0,1.8,3,3,3,0,0,0],[.2,0,1.8,52,88,75,-60,0,0],[.34,1,3.5,45,45,30,40,-.243,0],[.44,4,7,40,4,3,140,-.92,0],
      [.47,29.5,9.5,34,14,10,135,-.8,1],[.58,35,24,20,75,90,115,-.55,1],[.7,53.5,15,18,85,80,95,-.15,0],[.8,d,1.8,30,70,65,85,0,0],[.9,d,1.8,38,80,75,75,0,0],[1,d,1.8,38,80,75,75,0,0]];
    /* la z de la tabla es la del tobillo en el piso (w = 0) y la de la cadera en el aire (w = 1): así la cadera nunca va para atrás */
    D.broadjump=Object.assign({cam:{yaw:60,pitch:8},fwd:1,apoyo:[],eq:[{t:'piso',c:[0,0,d/2],r:d/2+26,sombras:['AL','AR']}]},
      porTabla(T,([u,z,y,l,c,r,br,fy,w])=>{const K=porAngulos(y,l,c,r,br,fy,9);return corrida(K,z-w*K.P[2]);},[[.1,.5],[.5,.85]]));}
  /* 148. saltitos de tobillo (pogo, en bucle: ciclo): pies a 0,9 de la cadera, paralelos; las rodillas casi estiradas (el resorte es el
     tobillo), el tronco vertical; los brazos relajados al costado con el codo a 60. El contacto en la parte delantera del pie (el talón
     apenas despegado, el tobillo ~0); arriba el tobillo a ~−35 y la punta a ~4 del piso */
  {const T=[[0,2.6,2,6,14,-.114],[.25,5,2,2,4,-.45],[.5,10,2,2,3,-.6],[.75,5,2,3,6,-.45],[1,2.6,2,6,14,-.114]];
    const mk=([u,y,l,c,r,fy])=>{const K=porAngulos(y,l,c,r,0,fy,4.5),o=Object.assign({},K);
      for(const sd of ['L','R']){const b=brazo(K,sd,10,8,60);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
    const P=porTabla(T,mk);D.pogo=Object.assign({cam:{yaw:120,pitch:8},ciclo:1,apoyo:[],eq:[{t:'piso',c:[0,0,2],r:24,sombras:['AL','AR']}]},P);}
  /* 149. saltos de patinador (en bucle: ciclo): u = 0 sobre la izquierda en x = +X (rodilla y cadera ~55, tronco ~30 adelante; la pierna
     libre cruza por detrás, en aducción y extensión leve, con la rodilla doblada y sin apoyar; los brazos cruzan al frente hacia el lado de
     apoyo); 0.15 el despegue (la pierna de apoyo casi estirada); 0.25 en el aire, en el medio; 0.35 cae sobre la derecha, suave; 0.5 el espejo
     de 0. La tabla: [u, x y altura del tobillo de referencia, w (1 = el izquierdo es la referencia), tronco, cadera/abd/rodilla izquierda y
     derecha, b (los brazos hacia la izquierda +1 o la derecha −1)] */
  {const X=18,lado=(r,m)=>m>0?r:[r[0],-r[1],r[2],1-r[3],r[4],r[8],r[9],r[10],r[5],r[6],r[7],-r[11]];
    const L0=[0,X,0,1,30,55,0,55,-2,-30,40,1],L1=[.15,X,0,1,24,18,15,14,8,-8,32,.3],L2=[.25,0,5,.5,22,15,8,20,15,8,20,0],L3=[.35,-X,0,0,26,4,-14,34,32,10,35,-.6];
    const T=[L0,L1,L2,L3,lado(L0,-1),lado(L1,-1),lado(L2,-1),lado(L3,-1),L0].map((r,i)=>[i/8].concat(r.slice(1).map((v,j)=>j===0&&i>=4&&i<8?-v:v)));
    const mk=([u,x,h,w,l,cL,aL,rL,cR,aR,rR,b])=>{let K=cuerpo(-l,{columna:{lumbar:0,dorsal:3},pelvis:0,cuello:-l*.15});
      K=Object.assign({},K,{L:Object.assign({},pierna(K,'L',cL,aL,rL)),R:Object.assign({},pierna(K,'R',cR,aR,rR))});
      const Ar=mix(K.R.A,K.L.A,w),dv=[x-Ar[0],1.8+h-Ar[1],0];K=Object.assign({},K,{P:add(K.P,dv)});
      for(const sd of ['L','R']){const m=sd==='L'?1:-1;K[sd]=Object.assign({},K[sd],{A:add(K[sd].A,dv),pie:[m*.08,0,1],sinRodillaPie:1});}
      const o=Object.assign({},K);for(const sd of ['L','R']){const bz=brazo(K,sd,45,(sd==='L'?1:-1)*30*b,30);o[sd]=Object.assign({},K[sd],{G:bz.G,codo:bz.codo});}return o;};
    D.skater=Object.assign({cam:{yaw:30,pitch:10},ciclo:1,apoyo:[],eq:[{t:'piso',c:[0,0,2],r:X+26,sombras:['AL','AR']}]},porTabla(T,mk));}
  /* 150. burpee (solo de ida): parado; 0.2 la sentadilla profunda con las manos en el piso delante de los pies; 0.33–0.45 la plancha alta
     (los pies saltan atrás, el cuerpo recto, las manos debajo de los hombros); 0.6–0.7 los pies vuelven saltando cerca de las manos; 0.85
     parado con un cuarto de sentadilla y los brazos atrás; 1 en el aire con los brazos arriba. La tabla: [u, tronco, cadera, rodilla, fy del
     pie, mh (las manos en el piso: 0 libres, 1 apoyadas), brazos libres, z del tobillo, altura de salto]. Las manos apoyadas van a z = GZ
     (5 delante de los hombros en la plancha); en el camino, si la mano no llega, va hasta donde llega el brazo */
  {const cuerpoB=([l,c,r,fy,mh,br,za,h])=>{let K=cuerpo(-l,{columna:{lumbar:0,dorsal:3},pelvis:0,cuello:-l*.1});K=piernas(K,c,2,r);
      const y=1.8+Math.max(0,-7*fy)+h,dv=[0,y-K.L.A[1],za-K.L.A[2]];K=Object.assign({},K,{P:add(K.P,dv)});
      for(const [sd,m] of [['L',1],['R',-1]])K[sd]=Object.assign({},K[sd],{A:add(K[sd].A,dv),pie:[m*.06,fy,Math.sqrt(1-fy*fy)],sinRodillaPie:1});return K;};
    const alc=M3.L3.ua+M3.L3.fa+2-.3,lp=biseca(l=>{const S=J0(cuerpoB([l,0,0,-.85,1,0,0,0])).SL;return Math.hypot(S[1]-1.2,5)-alc;},89,40);
    /* la plancha: el tronco se busca para que el brazo llegue al piso casi estirado, con la mano 5 delante del hombro */
    /* la sentadilla: el muslo a 45 de la vertical (la cadera = tronco + ST); el tronco se busca para que la mano llegue al piso en z = GZ con el codo casi estirado */
    const sl=biseca(l=>{const S=J0(cuerpoB([l,l+45,120,-.45,1,0,0,0])).SL;return alc+.2-Math.hypot(S[0]-8,S[1]-1.2,S[2]-22);},20,89);
    const PL=[lp,0,0,-.85,1,0,0,0],zp=22-5-J0(cuerpoB(PL)).SL[2];
    const mk=([u,...v])=>{const K=cuerpoB(v),mh=v[4],o=Object.assign({},K),J=J0(K);
      for(const [sd,m] of [['L',1],['R',-1]]){const b=brazo(K,sd,v[5],8,6),Gp=[m*8,1.2,22],Sd=J['S'+sd],g0=sub(mix(b.G,Gp,mh),Sd),G=add(Sd,mul(nz(g0),Math.min(Math.hypot(...g0),alc+(mh>.5?0:2))));o[sd]=Object.assign({},K[sd],{G,codo:mh>.5?nz(add(mul(J.up,-1),[m*.3,0,0])):b.codo,palma:mh>.5?2:4});}
      return o;};
    const T=[[0,3,3,3,0,0,0,0,0],[.1,40,70,80,0,.3,40,0,0],[.2,sl,sl+45,120,-.45,1,0,0,0],[.27,72,60,50,-.5,1,0,zp*.5,4],[.33].concat(PL.slice(0,6),[zp,0]),[.45].concat(PL.slice(0,6),[zp,0]),
      [.53,72,60,60,-.5,1,0,zp*.5,4],[.6,sl,sl+45,120,-.45,1,0,0,0],[.7,sl,sl+45,120,-.45,1,0,0,0],[.78,30,45,50,0,0,20,0,0],[.85,30,60,60,0,0,-30,0,0],[.93,6,4,4,-.6,0,160,0,0],[1,3,3,3,-.7,0,172,0,8]];
    D.burpee=Object.assign({cam:{yaw:60,pitch:10},fwd:1,apoyo:[],eq:[{t:'piso',c:[0,0,zp/2],r:-zp/2+28,sombras:['AL','AR','GL','GR']}]},porTabla(T,mk,[[0,.3],[.7,1]]));}
  /* 151. saltar la soga (en bucle: ciclo): las piernas como el pogo pero más bajo (la punta a ~2 del piso, rodillas 5–20); las manos al costado
     de la cadera, a ~10 del cuerpo (abducción 25), los codos pegados y a 45, el hombro a 10; las muñecas giran (la mano hace un
     círculo chico, 1.2). La soga ('soga'): en u = 0 arriba, en 0,5 debajo de los pies, que en ese momento están arriba */
  {const T=[[0,2.6,2,6,16,-.114],[.25,5,2,3,8,-.45],[.5,8,2,3,6,-.6],[.75,5,2,3,8,-.45],[1,2.6,2,6,16,-.114]];
    const mk=([u,y,l,c,r,fy])=>{const K=porAngulos(y,l,c,r,0,fy,4.5),o=Object.assign({},K),th=2*Math.PI*(u-.5);
      for(const [sd,m] of [['L',1],['R',-1]]){const b=brazo(K,sd,10,25,45),G=add(b.G,[0,1.2*Math.cos(th),-1.2*Math.sin(th)]);o[sd]=Object.assign({},K[sd],{G,codo:b.codo});}return o;};
    const P=porTabla(T,mk),Gm=M3.joints(P.fases.find(f=>Math.abs(f.u-.5)<1e-9)).GL,yh=Gm[1],R=yh+.5;
    /* bb: los puntos de la soga que tiene que abarcar el encuadre (arriba, adelante y atrás) */
    D.jumprope=Object.assign({cam:{yaw:176,pitch:8},ciclo:1,apoyo:[],eq:[{t:'piso',c:[0,0,2],r:26,sombras:['AL','AR']},{t:'soga',a:'GL',b:'GR',r:R,n:16,w:.8,bb:[[0,yh+R,Gm[2]],[0,yh,Gm[2]+R],[0,yh,Gm[2]-R]]}]},P);}
  /* 152. caminata de oso (en bucle: ciclo): de cuatro patas con las rodillas despegadas (a 2.5 sobre la de apoyo), la rodilla a 100,
     las puntas de los pies apoyadas; el tronco se busca para que el hombro quede a 28.7 sobre la
     mano, que va debajo del hombro y 1 adelante (así llega adelante y atrás con el codo casi estirado; el codo, si dobla, va hacia afuera). En el lugar, al trote: la mano izquierda y el pie derecho juntos, después los otros dos; cada apoyo se corre para atrás 12
     (las manos 6) mientras está en el piso (medio ciclo) y vuelve por el aire (la mano sube 3, el pie 2.5) */
  {const base=th=>{const a=rad(th);let K={P:[0,40,0],up:[0,Math.sin(a),Math.cos(a)],fwd:[0,-Math.cos(a),Math.sin(a)],face:[0,-Math.cos(a),Math.sin(a)],cuello:0,
        columna:{lumbar:0,dorsal:0},pelvis:0,escapulas:{pro:3,elev:-5}};K=piernas(K,100-th,2,100);
      const J=M3.joints(K);K.P=add(K.P,[0,2.5+2.5-J.KL[1],-J.KL[2]]);K=brazos4(piernas(K,100-th,2,100),null,85);
      /* el tobillo: a la altura que deja la punta en el piso con el pie a .9 de la vertical (sin dedos que se doblen, el pie va casi
         parado), y la tibia de la rodilla hacia atrás hasta esa altura */
      const Jk=M3.joints(K),ya=1.8+7*.9;for(const sd of ['L','R']){const Kn=Jk['K'+sd],sy=Math.min(.9,(ya-Kn[1])/19);
        const Sh=Jk['S'+sd];K[sd]=Object.assign({},K[sd],{G:[K[sd].G[0],1.4,Sh[2]+1],codo:[sd==='L'?1:-1,0,-.3],A:add(Kn,[0,19*sy,-19*Math.sqrt(1-sy*sy)])});}return K;};
    const th=biseca(t=>M3.joints(base(t)).SL[1]-1.4-28.7,0,40),sm=6,K0=base(th),s=12,lim=(ph,h)=>ph<.5?[0,s/2-s*ph/.5]:(q=>[h*Math.sin(Math.PI*q),-s/2+s*q*q*(3-2*q)])((ph-.5)/.5);
    const mk=u=>{const K=Object.assign({},K0);for(const [sd,m] of [['L',1],['R',-1]]){const pm=(u+(sd==='L'?0:.5))%1,pp=(u+(sd==='L'?.5:0))%1,[hm,zm]=lim(pm,3).map((x,i)=>i?x*sm/s:x),[hp,zp]=lim(pp,2.5);
        const A=add(K0[sd].A,[0,hp,zp]),fy=-.9;
        K[sd]=Object.assign({},K0[sd],{G:add(K0[sd].G,[0,hm,zm]),A,pie:[m*.05,fy,Math.sqrt(1-fy*fy-.0025)],sinRodillaPie:1});}return K;};
    D.bearcrawl={cam:{yaw:60,pitch:12},ciclo:1,apoyo:[],eq:[{t:'piso',c:[0,0,10],r:34,sombras:[]}],A:mk(0),fases:Array.from({length:39},(_,i)=>(i+1)/40).map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* 153. skipping, rodillas altas (en bucle: ciclo): la rodilla izquierda arriba en u = 0 y la derecha en 0,5. Cada pierna: f = la subida
     (cos de su fase, solo la mitad positiva): la cadera de -6 a 92 y la rodilla de 5 a 95; el pie de apoyo en puntas (fy -.35)
     y el que sube con la punta arriba. El cuerpo se apoya en la punta del pie más bajo. Brazos contrarios, con el codo a 90: el hombro
     10 ± 50 */
  {const mk=u=>{let K=cuerpo(-5,{columna:{lumbar:0,dorsal:2},pelvis:0,cuello:-5*.2});const fs={};
      for(const [sd,ph] of [['L',u],['R',u+.5]]){const f=Math.max(0,Math.cos(2*Math.PI*ph));fs[sd]=f;
        K=Object.assign({},K,{[sd]:Object.assign({},K[sd],pierna(K,sd,-6+(92-(-6))*f,2,5+(95-5)*Math.pow(f,.8)))});}
      const ab=['L','R'].map(sd=>({sd,fy:-.35+(.12-(-.35))*Math.min(1,fs[sd]*3)})),lo=K.L.A[1]-1.8+7*ab[0].fy<K.R.A[1]-1.8+7*ab[1].fy?ab[0]:ab[1];
      const dv=[0,-(K[lo.sd].A[1]-1.8+7*lo.fy),0];K=Object.assign({},K,{P:add(K.P,dv)});
      for(const {sd,fy} of ab){const m=sd==='L'?1:-1;K[sd]=Object.assign({},K[sd],{A:add(K[sd].A,dv),pie:[m*.05,fy,Math.sqrt(1-fy*fy-.0025)],sinRodillaPie:1});}
      const o=Object.assign({},K);for(const [sd,m] of [['L',-1],['R',1]]){const b=brazo(K,sd,10+m*50*Math.cos(2*Math.PI*u),6,90);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
    D.highknees={cam:{yaw:60,pitch:8},ciclo:1,apoyo:[],eq:[{t:'piso',c:[0,0,4],r:26,sombras:['AL','AR']}],A:mk(0),fases:Array.from({length:39},(_,i)=>(i+1)/40).map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* 154. sprint (aceleración, en bucle: ciclo): el tronco inclinado 40, la columna neutra. Cada pierna recorre la tabla por su fase
     (0 el despegue: la extensión triple, cadera −15, rodilla 8, tobillo −30; 0,5 la rodilla arriba y adelante, con el tobillo en flexión
     dorsal; 0,62 apoya debajo de la cadera; el apoyo hasta 1); la derecha va media vuelta corrida. El tobillo se da contra la tibia. El cuerpo
     se apoya en el punto más bajo de los pies (en el lugar, como en una cinta). Brazos contrarios, con el codo a 85: 15 ± 60 */
  {const TP=[[0,-15,8,-30],[.15,5,85,-5],[.3,45,115,5],[.5,100,120,10],[.62,30,60,5],[.8,15,40,0],[1,-15,8,-30]];
    const en=ph=>{ph=((ph%1)+1)%1;let i=0;while(i<TP.length-2&&ph>TP[i+1][0])i++;const a=TP[i],b=TP[i+1],p=(ph-a[0])/(b[0]-a[0]),q=p*p*(3-2*p);return a.map((x,j)=>x+(b[j]-x)*q);};
    const mk=u=>{let K=cuerpo(-40,{columna:{lumbar:0,dorsal:2},pelvis:0,cuello:-40*.3});const tb={};
      for(const [sd,ph] of [['L',u],['R',u+.5]]){const [,c,r,t]=en(ph);tb[sd]=t;K=Object.assign({},K,{[sd]:Object.assign({},K[sd],pierna(K,sd,c,2,r))});}
      const J=M3.joints(Object.assign({},K,{L:Object.assign({},K.L,{G:null}),R:Object.assign({},K.R,{G:null})})),pies={};
      for(const sd of ['L','R']){const m=sd==='L'?1:-1,sh=nz(sub(K[sd].A,J['K'+sd])),n0=nz(sub([0,0,1],mul(sh,sh[2]))),t=rad(tb[sd]),fd=nz(sub(mul(n0,Math.cos(t)),mul(sh,Math.sin(t))));
        pies[sd]=[m*.04,fd[1],fd[2]];pies[sd]=nz(pies[sd]);}
      const bajo=sd=>Math.min(K[sd].A[1]-1.8+7*pies[sd][1],K[sd].A[1]-1.8-2*pies[sd][1]),dv=[0,-Math.min(bajo('L'),bajo('R')),0];K=Object.assign({},K,{P:add(K.P,dv)});
      for(const sd of ['L','R'])K[sd]=Object.assign({},K[sd],{A:add(K[sd].A,dv),pie:pies[sd],sinRodillaPie:1});
      const o=Object.assign({},K);for(const [sd,m] of [['L',1],['R',-1]]){const b=brazo(K,sd,15+m*60*Math.cos(2*Math.PI*u),4,85);o[sd]=Object.assign({},K[sd],{G:b.G,codo:b.codo});}return o;};
    D.sprint={cam:{yaw:60,pitch:8},ciclo:1,apoyo:[],eq:[{t:'piso',c:[0,0,0],r:30,sombras:['AL','AR']}],A:mk(0),fases:Array.from({length:39},(_,i)=>(i+1)/40).map(u=>Object.assign({u},mk(u))),B:mk(1)};}
  /* ---- 110. skin the cat: colgado de la barra (agarre prono a 1,1, los codos trabados); los brazos quedan a plomo y el cuerpo gira hacia
     atrás alrededor de los hombros (fi: 0 colgado, 180 invertido): las rodillas al pecho, el cuerpo pasa entre los brazos y sigue hasta
     el hombro en ~−60 con los pies hacia el piso, detrás; escápulas deprimidas ---- */
  /* sz: los hombros fuera de la plomada (al pasar las piernas bajo la barra el cuerpo se va un poco atrás y los pies cruzan más bajos) */
  const girado=(fi,o,cad,rod,tob,sz)=>{sz=sz||0;const f=rad(fi),up=[0,Math.cos(f),-Math.sin(f)],fwd=[0,Math.sin(f),Math.cos(f)];
    let K=Object.assign({P:[0,60,0],up,fwd,face:fwd,cuello:0},o,lados(m=>({G:[m*9.9,BAR,0],palma:1.5,codo:[m*.3,0,-1]})));
    const J=J0(K),Sm=mix(J.SL,J.SR,.5),py=K.P[1]+(BAR-Math.sqrt(28.3*28.3-sz*sz)-Sm[1]);K=ubicar(K,6,0,sz,py-4,py+4);return piernas(K,cad,3,rod,tob);};
  /* el recorrido por tramos (cada 2,5 %: la interpolación lineal entre cuadros lejanos saca las manos de la barra), con una curva por
     tramo [u, fi, cadera, rodilla, elevación, tobillo]. Encogido hasta fi ~60 (las rodillas al pecho); para pasar bajo la barra, una pica
     corta (rodillas casi estiradas): encogido, con este muñeco (brazo ~55 cm, tronco ~49 cm) la cadera invertida queda a ~3 de la barra
     y los talones la atravesaban (jefe, lote 6: opción c en el cuadro de paso); después abre la cadera hasta el hombro en ~−60 */
  {const o=e=>({columna:{lumbar:4,dorsal:3},pelvis:-6,escapulas:{pro:0,elev:e}}),ss=t=>t*t*(3-2*t);
    const K=[[0,0,3,3,-10,-30],[.2,15,140,140,-12,0],[.32,45,140,3,-13,-30],[.5,115,140,3,-15,-30],[.75,190,140,3,-15,-30],[1,240,85,10,-12,-30]];
    const pose=u=>{let k=0;while(k<K.length-2&&u>K[k+1][0])k++;const a=K[k],b=K[k+1],t=ss(Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0])))),v=i=>a[i]+(b[i]-a[i])*t;
      return girado(v(1),o(v(4)),v(2),v(3),v(5));};
    D.skincat={cam:{yaw:60,pitch:10},lim3:{caderaFlex:160},limMotivo:MOT_COMP,apoyo:[],eq:barraFija(),A:pose(0),
      fases:Array.from({length:59},(_,i)=>(i+1)/60).map(u=>Object.assign({u},pose(u))),B:pose(1)};}
  /* ---- 115. pistol a un cajón (empieza abajo): sentado con la cola apoyada en el cajón, detrás del talón; la rodilla de apoyo ~100, el
     tobillo ~20 con el talón apoyado, la pierna libre estirada al frente (cadera ~80) sin tocar el piso, el tronco ~30 adelante y los
     brazos al frente → arriba parado en la izquierda con la derecha al frente. El cajón: la tapa justo debajo de la cola ---- */
  {const AL=[5,1.8,0],mk=(lean,tob,rod,lum,pel,cadR,tobR)=>{let K=cuerpo(-lean,{columna:{lumbar:lum,dorsal:3},pelvis:pel,cuello:-8});K=sobrePie(K,'L',AL,tob,rod);
      K.R=Object.assign({},K.R,pierna(K,'R',cadR,2,3));K=puntas(K,tobR,['R']);return brazosAl(K,90,6);};
    const abajo=mk(25,20,100,6,-6,96,8),Pb=M3.joints(abajo).P,tapa=Pb[1]-5;
    D.boxpistol={cam:{yaw:60,pitch:12},apoyo:['pieL'],eq:[pisoP([0,0,0],['AL']),{t:'caja',a:[-11,0,Pb[2]-14],b:[11,tapa,Pb[2]+3],cls:'tq-banco',tapa:'tq-banco-t',dk:-6}],
      A:abajo,fases:[Object.assign({u:.5},mk(18,12,55,3,-3,78,9))],B:mk(3,2,2,0,0,75,10)};}
  /* ---- 113–114. fondos con apoyo de antebrazos: paralelas altas (72) a 1,1 con agarre neutro. "Apoyado": el antebrazo entero sobre la
     barra (el codo a ~2,5 sobre el centro de la barra, detrás de la mano), con el codo al ángulo pedido; se busca la z de los hombros ---- */
  const PX=10,PB=72,paralelasAltas=[{t:'piso',c:[0,0,-4],r:26,sombras:[]},...[1,-1].map(m=>({t:'linea',a:[m*PX,PB,-24],b:[m*PX,PB,16],w:3,tramos:6})),
    ...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([m,z])=>({t:'linea',a:[m*PX,PB,z>0?13:-21],b:[m*PX,0,z>0?13:-21],w:2.4}))];
  const fondo=(codo,t,sz,o,cad,cd)=>{let K=cuerpo(t,Object.assign({columna:{lumbar:0,dorsal:3},pelvis:-5,escapulas:{pro:0,elev:-10}},o,lados(m=>({G:[m*PX,PB,0],mano:[0,-.2,1],codo:cd(m)}))));
    K=ubicar(K,codo,0,sz,PB-22,PB+8);return piernas(K,cad,2,4,-25);};
  const apoyado=(codo,t,o,cad,cd,z0,z1)=>{const z=biseca(z=>M3.joints(fondo(codo,t,z,o,cad,cd)).EL[1]-(PB+2.5),z0,z1);return fondo(codo,t,z,o,cad,cd);};
  {const cd=m=>[m*.15,-.2,-1];
    D.russiandip={cam:{yaw:60,pitch:12},apoyo:[],eq:paralelasAltas,A:fondo(3,-3,1,{},5,cd),
      fases:[Object.assign({u:.5},fondo(90,-15,7,{},8,cd))],B:apoyado(130,15,{escapulas:{pro:-5,elev:-10}},12,m=>[m*.1,-.3,-1],-13,-3)};}
  {const cd=m=>[m*.1,-1,-.3];
    D.impdip={cam:{yaw:120,pitch:12},apoyo:[],eq:paralelasAltas,A:apoyado(90,3,{},3,cd,-20,-8),
      fases:[Object.assign({u:.5},fondo(45,2,-8,{},3,m=>[m*.1,-.6,-1]))],B:fondo(3,0,1,{},3,m=>[m*.15,-.2,-1])};}
})();
