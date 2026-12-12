/* ============ SW-13 etapa 1: macaco en 3D (prototipo: sentadilla, banca, dominadas, peso muerto y fondos) ============
   Pedido de Juan: "ni de frente ni de costado: en diagonal, al medio". Lo que pasa en profundidad (los brazos detrás de la nuca, el
   ancho del agarre, los codos) se aplastaba en las vistas planas.
   - Cada ejercicio tiene poses clave (A, fases, B) en 3D: la pelvis en el mundo, la dirección del torso (up) y hacia dónde mira (fwd),
     y cada mano o pie a un punto 3D con una pista para el codo o la rodilla (cinemática inversa de 2 huesos). Los largos son los de
     ESQ.LEN, así que los huesos no cambian de largo en ningún cuadro.
   - Los cuadros intermedios interpolan la POSE (números y vectores) y vuelven a resolver la IK.
   - Cámara: yaw (giro alrededor del cuerpo, 0 = de frente) y pitch (altura: + = desde arriba), proyección ortográfica.
   - Dibujo: cada pieza (tramo del cuerpo con su borde, cabeza, músculo, equipo) tiene su profundidad y se pinta de atrás hacia adelante.
     Usa las mismas clases que el macaco de siempre (mk-th, mk-ua, tq-h, mk-m mk-mp m-*…), así que los colores no cambian.
   - Músculos: volúmenes (elipsoides) pegados a su hueso, del lado que les toca; se proyectan y se pintan con la profundidad de su hueso:
     si miran hacia la cámara quedan arriba del hueso; si miran para atrás, abajo (tapados).
   - Bandera: M3.ON. MK.svg deriva a M3 solo esos ejercicios; opt.d3 === false dibuja el de siempre. Mundo: x = izquierda de la
     figura cuando mira a +z, y = arriba (piso en 0), z = adelante. */
const M3=(()=>{
  const {LEN,HEAD}=ESQ;
  const ON=['squat','bench','pullup','deadlift','dips','fullpl',
    /* lote 1 (EX 1–20) */'incbench','dbpress','dbfly','cablefly','pushup','declbench','incdbpress','chestpress','pecdeck','declpushup','latpull','row','dbrow','cablerow','facepull','shrug',
    /* lote 2 (EX 21–40) */'chinup','assistpull','machrow','pullover','ohp','dbohp','lateral','machpress','frontraise','reardelt','uprightrow','curl','dbcurl','hammer','pushdown','skull','wrist','preacher','cablecurl','ohtri',
    /* lote 3 (EX 41–60) */'kickback','frontsquat','legpress','legext','legcurl','rdl','hipthrust','seatlegcurl','hipabd','hipadd','glutekick','lunge','bulgarian','hacksquat','goblet','stepup','smithsquat','calf','seatedcalf',
    /* lote 4 (EX 61–77) */'presscalf','crunch','legraise','plank','cablecrunch','abwheel','mtclimb','deadbug','russian','hyper','kneepush','diamond','archerpush','pppush','oapush','planchepush','austrow',
    /* lote 5 (EX 78–97) */'lpullup','archerpull','muscleup','oapull','benchdip','ringdip','airsquat','shrimp','pistol','dragon','tucklsit','lsit','vsit','wallhs','freehs','hspu','freehspu','tuckfl','advfl','straddlefl',
    /* lote 6 (EX 98–117) */'fullfl','onelegfl','tuckbl','advbl','straddlebl','fullbl','tuckpl','advpl','straddlepl','pllean','onelegl','pikepush','crow','russiandip','impdip','boxpistol','skincat','vflag','tuckflag','straddleflag','flag','negpull','hollow','clappush','sissy','boxjump','jumpsquat','kbswing','nordic','copenhagen','pallof','medslam','farmer','neckiso','spansq','tibraise','slcalf','slbal','kneewall',
    /* lote 8 (EX 138–154) */'slbridge','sidepl','birddog','curlup','biering','deadhang','extrot','wallslide','cmj','broadjump','pogo','skater','burpee','jumprope','bearcrawl','highknees','sprint'];
  /* ---------- vectores ---------- */
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const len=a=>Math.hypot(a[0],a[1],a[2]),nz=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l];};
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  const perp=(v,ax)=>sub(v,mul(ax,dot(v,ax))); /* la parte de v perpendicular a ax (unitario) */
  const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
  const angDeg=(a,b)=>deg(Math.acos(Math.max(-1,Math.min(1,dot(nz(a),nz(b))))));
  /* ---------- largos (los de ESQ: mano = 4 desde la muñeca, como en el motor de frente) ---------- */
  const L3={t:LEN.t,nk:LEN.nk,ua:LEN.ua,fa:LEN.fa,hd:4,th:LEN.th,sh:LEN.sh,sole:LEN.sole,hombro:9,hombroB:3,cadera:5};
  /* IK de 2 huesos en 3D: de S hacia T, con la pista para la articulación del medio. Devuelve el codo o la rodilla y si llega */
  function ik(S,T,L1,L2,hint){const d=sub(T,S),D=len(d),h=nz(d),r=Math.min(L1+L2-1e-6,Math.max(Math.abs(L1-L2)+1e-6,D));
    const ca=(L1*L1+r*r-L2*L2)/(2*L1*r),sa=Math.sqrt(Math.max(0,1-ca*ca)),n=nz(perp(hint,h));
    const M=add(S,add(mul(h,L1*ca),mul(n,L1*sa)));return {M,llega:D<=L1+L2+.05,D};}
  /* ---------- pose → articulaciones ---------- */
  /* K: {P, up, fwd, giro?, columna?, pelvis?, escapulas?, cuello?|head?, L:{G|A, codo|rodilla, pie?, esc?}, R:{...}, bar?}.
     Lados: L = izquierda de la figura (+left), R = derecha.
     SW-13 etapa 1.5 (técnica por ejercicio):
     - up es la CUERDA cadera → cuello (el "tronco" de las fichas). La columna va en 2 tramos: lumbar (12) y dorsal (18).
       columna: {lumbar, dorsal}, en grados de flexión (+ = redondea, − = arquea); cada tramo respecto del de abajo (la lumbar, respecto de
       la pelvis). Se resuelve para que la cuerda siga apuntando a up: un "hollow" (dorsal +) no cambia la inclinación del tronco.
     - cervical: cuello (grados de flexión respecto de la dorsal, + = mentón al pecho) o head (dirección en el mundo, como antes).
     - pelvis: grados de anteversión (+) o retroversión (−) respecto de la lumbar.
     - escápulas: {pro, elev, rot} en grados (pro + = protracción, − = retracción; elev + = elevación, − = depresión; rot = rotación hacia
       arriba, se anota). Mueven el hombro alrededor de la base del cuello. escapulas va para los dos lados; L.esc / R.esc, por lado. */
  const LUM=12,DOR=18;
  function joints(K){const up=nz(K.up),fwd=nz(perp(K.fwd,up)),left=cross(up,fwd);
    /* el pecho puede girar sobre el torso (giro, en grados; + = el hombro izquierdo va hacia adelante) */
    const g=rad(K.giro||0),leftC=add(mul(left,Math.cos(g)),mul(fwd,Math.sin(g))),fwdC=cross(leftC,up);
    const J={P:K.P,up,fwd,left,leftC,fwdC};
    /* columna en 2 tramos con la cuerda en up */
    const cl=K.columna||{},lf=rad(cl.lumbar||0),df=rad(cl.dorsal||0),ch=[LUM*Math.sin(lf)+DOR*Math.sin(lf+df),LUM*Math.cos(lf)+DOR*Math.cos(lf+df)],phi=Math.atan2(ch[0],ch[1]);
    const enS=a=>nz(add(mul(up,Math.cos(a)),mul(fwd,Math.sin(a))));
    J.pu0=enS(-phi);J.ld=enS(lf-phi);J.dd=enS(lf+df-phi);J.M=add(K.P,mul(J.ld,LUM));J.N=add(J.M,mul(J.dd,DOR));
    const pv=rad(K.pelvis||0);J.pu=nz(add(mul(J.pu0,Math.cos(pv)),mul(fwd,Math.sin(pv))));J.col={lumbar:cl.lumbar||0,dorsal:cl.dorsal||0,pelvis:K.pelvis||0};
    const upD=J.dd,fwdD=nz(perp(fwdC,upD));J.fwdD=fwdD;
    const hd=nz(K.cuello!=null?add(mul(upD,Math.cos(rad(K.cuello))),mul(fwdD,Math.sin(rad(K.cuello)))):K.head||add(up,mul(fwd,.12)));
    J.H=add(J.N,mul(hd,L3.nk));J.hd=hd;J.face=nz(perp(K.face||fwdC,hd));
    J.ok={};J.esc={};
    /* los hombros primero (la barra "colgada" depende de ellos) */
    for(const [sd,m] of [['L',1],['R',-1]]){const q=K[sd]||{};
      const e1=K.escapulas||{},e2=q.esc||{},vv=k=>e2[k]!=null?e2[k]:e1[k]!=null?e1[k]:0,es={pro:vv('pro'),elev:vv('elev'),rot:vv('rot')}, /* lo que falta en una fase (undefined al interpolar) vale 0 */pr0=rad(es.pro),el0=rad(es.elev+.35*es.rot); /* la rotación hacia arriba sube el acromion */J.esc[sd]=es;
      let lat=add(mul(leftC,m*Math.cos(pr0)),mul(fwdD,Math.sin(pr0)));lat=add(mul(lat,Math.cos(el0)),mul(upD,Math.sin(el0)));
      J['C'+sd]=add(J.N,mul(upD,-L3.hombroB));J['S'+sd]=add(J['C'+sd],mul(lat,L3.hombro));}
    J.bar=K.bar?barra(K.bar,J,K):null;
    for(const [sd,m] of [['L',1],['R',-1]]){const q=K[sd]||{};
      /* la escápula lleva el hombro (calculado arriba): protracción hacia adelante alrededor de la columna, elevación hacia arriba */
      const S=J['S'+sd];
      let G=q.G;if(q.barra!=null&&J.bar)G=add(J.bar.c,mul(J.bar.ax,m*q.barra));
      /* desde: {dir, codo} — la mano a lo largo de dir desde el hombro, a la distancia que da ese codo (mancuernas, manijas) */
      if(q.desde){const hp=q.palma!=null?q.palma:L3.hd,e=rad(180-(q.desde.codo||0)),R=Math.sqrt(L3.ua*L3.ua+(L3.fa+hp)*(L3.fa+hp)-2*L3.ua*(L3.fa+hp)*Math.cos(e));G=add(S,mul(nz(q.desde.dir),R-1e-3));}
      if(G&&q.mano){const md=nz(q.mano),Wt=sub(G,mul(md,L3.hd)),r=ik(S,Wt,L3.ua,L3.fa,q.codo||add(mul(up,-1),mul(leftC,m*.3)));J['E'+sd]=r.M;
        const W=r.llega?Wt:add(S,mul(nz(sub(Wt,S)),L3.ua+L3.fa-1e-3));J['W'+sd]=W;J['G'+sd]=add(W,mul(md,L3.hd));J.ok['G'+sd]=r;}
      /* palma: a qué distancia de la muñeca cae lo que se agarra (por defecto, el centro de la mano: 4). Una barra apoyada en el talón de la
         mano (banca, sentadilla) va a ~1,5; la mano igual se dibuja entera, en la dirección del antebrazo */
      else if(G){const hp=q.palma!=null?q.palma:L3.hd,r=ik(S,G,L3.ua,L3.fa+hp,q.codo||add(mul(up,-1),mul(leftC,m*.3)));J['E'+sd]=r.M;if(!r.llega)G=add(S,mul(nz(sub(G,S)),L3.ua+L3.fa+hp-1e-3)); /* si no llega, el brazo estirado hacia allá (el validador lo marca) */
        J['G'+sd]=G;J['W'+sd]=mix(r.M,G,L3.fa/(L3.fa+hp));J.ok['G'+sd]=r;J['hp'+sd]=hp;if(hp!==L3.hd)J['Gd'+sd]=add(J['W'+sd],mul(nz(sub(G,J['W'+sd])),L3.hd));}
      const Hp=add(K.P,mul(left,m*L3.cadera));J['H'+sd]=Hp;
      if(q.A){const kh=q.rodilla||fwd,r=ik(Hp,q.A,L3.th,L3.sh,kh);J['K'+sd]=r.M;J['A'+sd]=r.llega?q.A:add(Hp,mul(nz(sub(q.A,Hp)),L3.th+L3.sh-1e-3));J.ok['A'+sd]=r;
        /* el pie: del talón a la punta, apoyado en la planta (pie: dirección de la punta; por defecto hacia adelante y un poco afuera) */
        const fd=nz(q.pie||add(fwd,mul(left,m*.25))),dn=[0,-1,0];J['F'+sd]=fd;
        J['L'+sd]=add(add(q.A,mul(dn,L3.sole)),mul(fd,-2));J['T'+sd]=add(add(q.A,mul(dn,L3.sole)),mul(fd,7));}
      J['codo'+sd]=q.codo;J['rod'+sd]=q.rodilla||fwd;J['rp'+sd]=!q.sinRodillaPie; /* sinRodillaPie: arrodillado o con el pie en una plataforma (no se controla que la rodilla vaya hacia la punta) */}
    return J;}
  /* la barra: en el mundo (c) o pegada al torso (on: 'N', off: [izquierda, arriba, adelante] en el marco del torso) */
  /* colgada (peso muerto, remo, encogimientos): la barra cuelga de los brazos estirados (codo casi en 0); colgada = su z en el mundo (la
     línea vertical de la barra), y la altura sale del cuerpo. El codo queda en b.codo (grados, por defecto 3) */
  function barra(b,J,K){const ax=nz(b.ax||J.leftC);
    /* desde: la barra a lo largo de dir desde el medio de los hombros, con el codo que se pide (arriba en la banca, el jalón estirado) */
    if(b.desde){const Sm=mix(J.SL,J.SR,.5),w=(K&&K.L&&K.L.barra)||10,hp=(K&&K.L&&K.L.palma!=null)?K.L.palma:L3.hd,e=rad(180-(b.desde.codo||0)),
        R=Math.sqrt(L3.ua*L3.ua+(L3.fa+hp)*(L3.fa+hp)-2*L3.ua*(L3.fa+hp)*Math.cos(e)),dx=w-len(sub(J.SL,Sm))*Math.abs(dot(nz(sub(J.SL,J.SR)),ax)),d=nz(perp(b.desde.dir,ax));
      return {c:add(Sm,mul(d,Math.sqrt(Math.max(0,R*R-dx*dx))-1e-3)),ax};}
    if(b.colgada!=null){const Sm=mix(J.SL,J.SR,.5),w=(K&&K.L&&K.L.barra)||10,dx=w-len(sub(J.SL,Sm))*Math.abs(dot(nz(sub(J.SL,J.SR)),ax)),hp=(K&&K.L&&K.L.palma!=null)?K.L.palma:L3.hd,
        e=rad(180-(b.codo!=null?b.codo:3)),R=Math.sqrt(L3.ua*L3.ua+(L3.fa+hp)*(L3.fa+hp)-2*L3.ua*(L3.fa+hp)*Math.cos(e)),dz=b.colgada-Sm[2],dy=Math.sqrt(Math.max(0,R*R-dx*dx-dz*dz));
      return {c:[Sm[0],Sm[1]-dy,b.colgada],ax};}
    if(b.c)return {c:b.c,ax};const o=b.off||[0,0,0];
    return {c:add(J.N,add(add(mul(J.leftC,o[0]),mul(J.up,o[1])),mul(J.fwdC,o[2]))),ax};}
  /* ---------- interpolar poses (números y vectores) ---------- */
  function lerpK(a,b,t){if(b==null||a==null)return t<.5?a:b; /* lo que está en una fase y no en la otra: cambia a la mitad */if(typeof a==='number')return typeof b==='number'?a+(b-a)*t:(t<.5?a:b);if(Array.isArray(a)&&!Array.isArray(b))return t<.5?a:b;if(Array.isArray(a))return a.map((x,i)=>typeof x==='number'?x+(b[i]-x)*t:lerpK(x,b[i],t));
    if(a&&typeof a==='object'){const o={};for(const k in a)o[k]=b&&k in b?lerpK(a[k],b[k],t):t<.5?a[k]:undefined;if(b)for(const k in b)if(!(k in a)&&t>=.5)o[k]=b[k];return o;}return t<.5?a:b;}
  function poseAt(D,u){const K=[{u:0,p:D.A}].concat((D.fases||[]).map(f=>({u:f.u,p:f})),[{u:1,p:D.B}]);
    for(let i=1;i<K.length;i++)if(u<=K[i].u){const a=K[i-1],b=K[i],t=(u-a.u)/((b.u-a.u)||1);return lerpK(a.p,b.p,t);}return D.B;}
  /* J.u: el momento del recorrido (la soga gira con u, no con la pose) */
  const jointsAt=(D,u)=>{const J=joints(poseAt(D,u));J.u=u;return J;};
  /* ---------- cámara ---------- */
  function camara(c){const y=rad(c.yaw),p=rad(c.pitch),cy=Math.cos(y),sy=Math.sin(y),cp=Math.cos(p),sp=Math.sin(p);
    return {c,tc:[sy*cp,sp,cy*cp],pr:(q,o)=>{const x=q[0]-o[0],yy=q[1]-o[1],z=q[2]-o[2],prof=x*sy+z*cy;return [x*cy-z*sy,-yy*cp+prof*sp,prof*cp+yy*sp];}};}
  /* encuadre: la esfera que contiene la figura y el equipo en todos los cuadros (no depende de la cámara: al girar no cambia de tamaño) */
  const FIT=new Map();
  /* v112 (Juan: "en las flexiones el círculo del piso queda afuera del cuerpo"): el piso va centrado debajo del cuerpo (el medio de lo que
     ocupan en planta el tronco, la cabeza y las piernas en todo el recorrido; las manos no: en la apertura con cable van lejos) y alcanza a cubrirlo; se calcula una vez por ejercicio */
  function centraPiso(D){const ps=(D.eq||[]).filter(e=>e.t==='piso'&&!e.fijo);if(!ps.length)return;let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;
    for(let i=0;i<=12;i++){const J=jointsAt(D,i/12);for(const k of ['P','N','H','KL','KR','AL','AR','TL','TR'])if(J[k]){x0=Math.min(x0,J[k][0]);x1=Math.max(x1,J[k][0]);z0=Math.min(z0,J[k][2]);z1=Math.max(z1,J[k][2]);}}
    /* una copia por ejercicio: hay pisos compartidos entre variantes (L-sit y L-sit encogido) */
    const c=[(x0+x1)/2,0,(z0+z1)/2],r=e=>Math.min(40,Math.max(e.r,Math.max(x1-x0,z1-z0)/2+4));D.eq=D.eq.map(e=>ps.includes(e)?Object.assign({},e,{c,r:r(e)}):e);}
  function encuadre(D){if(FIT.has(D))return FIT.get(D);centraPiso(D);const pts=[],R=[];const pon=(q,r)=>{pts.push(q);R.push(r);};
    const rDisco=Math.max(2,...((D.barra||{}).discos||[[0,2]]).map(x=>x[1]));
    for(let i=0;i<=12;i++){const J=jointsAt(D,i/12);for(const k of ['P','N','H','SL','SR','EL','ER','GL','GR','KL','KR','AL','AR','TL','TR','LL','LR'])if(J[k])pon(J[k],k==='H'?HEAD+.6:k==='P'||k==='N'?6:3.6);
      if(J.bar){const Lg=(D.barra||{}).largo||34;for(const t of [-1,1]){pon(add(J.bar.c,mul(J.bar.ax,t*Lg)),1.5);for(const [x] of (D.barra||{}).discos||[])pon(add(J.bar.c,mul(J.bar.ax,t*x)),rDisco);}}}
    for(let i=0;i<=12;i+=3){const J=jointsAt(D,i/12);for(const e of D.eq||[]){for(const q of puntosEq(relEq(e,J)))pon(q,e.t==='piso'?.6:e.t==='rodillo'?(e.w||5)/2+.8:2);if(e.t==='piso')for(const j0 of e.sombras||[]){const j=j0.j||j0;if(J[j])pon([J[j][0],0,J[j][2]],Math.max(4.8,(j0.r||[0])[0]+.3));}}}
    let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of pts){lo=lo.map((v,i)=>Math.min(v,q[i]));hi=hi.map((v,i)=>Math.max(v,q[i]));}
    const c=mix(lo,hi,.5);let r=0;pts.forEach((q,i)=>r=Math.max(r,len(sub(q,c))+R[i]));
    const o={c,r,s:57/r,pts,R,V:new Map()};FIT.set(D,o);return o;}
  /* SW-13 (jefe): con la cámara recomendada la figura llena el recuadro (encuadre justo de lo que se ve en todo el recorrido). Al girar se
     aleja de a poco hacia la esfera (a 45° de la recomendada ya es la esfera), y nunca más grande que su propio encuadre justo: nada se sale */
  function vista(D,cam){const fit=encuadre(D),k=f1(cam.c.yaw)+','+f1(cam.c.pitch);if(fit.V.has(k))return fit.V.get(k);
    const justo=cm=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;fit.pts.forEach((q,i)=>{const p=cm.pr(q,fit.c),r=fit.R[i];x0=Math.min(x0,p[0]-r);x1=Math.max(x1,p[0]+r);y0=Math.min(y0,p[1]-r);y1=Math.max(y1,p[1]+r);});
      return {s:Math.min(1.6,113/(x1-x0),113/(y1-y0)),cx:(x0+x1)/2,cy:(y0+y1)/2};};
    const a=justo(cam),rec=justo(camara(D.cam)),dy=((cam.c.yaw-D.cam.yaw)%360+540)%360-180,t=Math.min(1,Math.hypot(dy,cam.c.pitch-D.cam.pitch)/45);
    const s=Math.min(a.s,rec.s+(fit.s-rec.s)*t),v={c:fit.c,s,ox:60-a.cx*s,oy:60-a.cy*s};if(fit.V.size>400)fit.V.clear();fit.V.set(k,v);return v;}
  function puntosEq(e){if(e.t==='piso'){const o=[];for(let i=0;i<8;i++){const a=i/8*2*Math.PI;o.push([e.c[0]+Math.cos(a)*e.r,0,e.c[2]+Math.sin(a)*e.r]);}return o;}
    if(e.t==='caja'){const [x0,y0,z0]=e.a,[x1,y1,z1]=e.b;return [[x0,y0,z0],[x1,y1,z1],[x0,y1,z0],[x1,y0,z1]];}
    if(e.t==='linea'||e.t==='rodillo')return [e.a,e.b];if(e.t==='cable'||e.t==='bola')return [e.a||e.c];if(e.t==='losa')return esquinas(e);if(e.t==='soga')return e.bb||[];return [];}
  /* las 8 esquinas de una losa (caja orientada: centro, 3 ejes y medias medidas) */
  function esquinas(e){const [u,v,w]=e.ejes.map(nz),[a,b,c]=e.med,o=[];for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])o.push(add(e.c,add(add(mul(u,i*a),mul(v,j*b)),mul(w,k*c))));return o;}
  /* ---------- piezas para pintar ---------- */
  const f1=x=>Math.round(x*10)/10;
  /* elipsoide (centro, ejes a/b/n con sus radios) proyectado: el contorno es el casco convexo de puntos de su superficie */
  function elipsoide(C,a,b,n,ra,rb,rc,P){const pts=[];for(let i=0;i<10;i++){const t=i/10*2*Math.PI;for(const k of [-.6,0,.6]){const cz=Math.sqrt(1-k*k);
    pts.push(P(add(C,add(add(mul(a,ra*Math.cos(t)*cz),mul(b,rb*Math.sin(t)*cz)),mul(n,rc*k)))));}}return casco(pts);}
  function casco(p){p=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
    for(const q of p){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q);}
    for(let i=p.length-1;i>=0;i--){const q=p[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q);}
    return lo.slice(0,-1).concat(up.slice(0,-1));}
  const pathDe=P=>'M'+P.map(q=>f1(q[0])+' '+f1(q[1])).join(' L')+' Z';
  /* músculos: hueso (de a b, tramo t0–t1), cara (n: hacia dónde mira la superficie) y radios [a lo largo, a lo ancho, alto] */
  function musculos(J){const o=[],up=J.up,fC=J.fwdC,lC=J.leftC;
    for(const [sd,m] of [['L',1],['R',-1]]){const lat=mul(lC,m);
      if(J['K'+sd]){const H=J['H'+sd],K=J['K'+sd],A=J['A'+sd],th=nz(sub(K,H)),shn=nz(sub(A,K));
        /* la cara de adelante del muslo: hacia donde apunta la rodilla (la que se aleja de la línea cadera-tobillo) */
        let kd=perp(sub(K,mix(H,A,.5)),th);if(len(kd)<.8)kd=perp(J['rod'+sd],th);kd=nz(kd);const kds=nz(perp(kd,shn));
        o.push({m:'cuadriceps',sd,par:'th'+sd,C:add(mix(H,K,.52),mul(kd,1.6)),a:th,n:kd,r:[8,2.9,1.6]});
        o.push({m:'isquios',sd,par:'th'+sd,C:add(mix(H,K,.5),mul(kd,-1.6)),a:th,n:mul(kd,-1),r:[7.5,2.6,1.5]});
        o.push({m:'aductores',sd,par:'th'+sd,C:add(mix(H,K,.3),mul(nz(perp(mul(lat,-1),th)),1.7)),a:th,n:nz(perp(mul(lat,-1),th)),r:[5.5,2.1,1.3]});
        o.push({m:'gemelos',sd,par:'sh'+sd,C:add(mix(K,A,.32),mul(kds,-1.5)),a:shn,n:mul(kds,-1),r:[5.5,2.4,1.5]});
        o.push({m:'tibial',sd,par:'sh'+sd,C:add(mix(K,A,.35),add(mul(kds,1.2),mul(nz(perp(lat,shn)),.9))),a:shn,n:nz(add(kds,mul(nz(perp(lat,shn)),.6))),r:[5.5,1.5,1]});}
      if(J['E'+sd]){const S=J['S'+sd],E=J['E'+sd],W=J['W'+sd],ua=nz(sub(E,S)),fa=nz(sub(W,E));
        /* la parte de atrás del brazo: hacia donde apunta el codo (lejos de la línea hombro-mano) */
        let ed=perp(sub(E,mix(S,J['G'+sd],.5)),ua);if(len(ed)<.8)ed=perp(J['codo'+sd]||mul(up,-1),ua);ed=nz(ed);
        o.push({m:'biceps',sd,par:'ua'+sd,C:add(mix(S,E,.55),mul(ed,-1.5)),a:ua,n:mul(ed,-1),r:[5.2,2.3,1.4]});
        o.push({m:'triceps',sd,par:'ua'+sd,C:add(mix(S,E,.5),mul(ed,1.5)),a:ua,n:ed,r:[5.6,2.4,1.4]});
        o.push({m:'antebrazos',sd,par:'fa'+sd,C:add(mix(E,W,.33),mul(nz(perp(ed,fa)),-.6)),a:fa,n:nz(perp(mul(ed,-1),fa)),r:[4.6,2.2,1.2]});
        /* deltoides: la tapa del hombro, mira afuera */
        o.push({m:'hombros',sd,par:'ua'+sd,C:add(add(S,mul(lat,1.2)),mul(ua,1.4)),a:ua,n:nz(add(lat,mul(up,.3))),r:[3.6,3.4,2],k:.03});}
      /* torso: pecho, dorsales, oblicuos, trapecio, glúteos, lumbar (cada lado) */
      const N=J.N,P=J.P;
      o.push({m:'pecho',sd,par:'tr',C:add(add(add(N,mul(up,-6.5)),mul(fC,3.4)),mul(lat,4.6)),a:lat,n:nz(add(fC,mul(lat,.4))),r:[4.6,3.8,1.8]});
      o.push({m:'dorsales',sd,par:'tr',C:add(add(add(N,mul(up,-12)),mul(fC,-2.2)),mul(lat,4.4)),a:up,n:nz(add(mul(fC,-.6),lat)),r:[8,3.4,1.5]});
      o.push({m:'oblicuos',sd,par:'tr',C:add(add(add(P,mul(up,10)),mul(fC,1.4)),mul(lat,4.6)),a:up,n:nz(add(lat,mul(fC,.5))),r:[5,2,1.2]});
      o.push({m:'trapecio',sd,par:'tr',C:add(add(add(N,mul(up,-2.5)),mul(fC,-2.6)),mul(lat,3)),a:lat,n:nz(add(mul(fC,-1),mul(up,.6))),r:[4,3.6,1.4]});
      o.push({m:'gluteos',sd,par:'tr',C:add(add(add(P,mul(up,.5)),mul(J.fwd,-3.6)),mul(J.left,m*2.9)),a:up,n:nz(add(mul(J.fwd,-1),mul(J.left,m*.25))),r:[3.8,3.4,1.8]});
      /* el glúteo medio: al costado de la cadera, arriba del trocánter (abductores, patada lateral) */
      o.push({m:'gluteos',sd,par:'tr',C:add(add(add(P,mul(up,3)),mul(J.left,m*6.8)),mul(J.fwd,-1.5)),a:up,n:nz(add(mul(J.left,m),mul(J.fwd,-.3))),r:[4.2,3.2,1.6]});
      o.push({m:'lumbar',sd,par:'tr',C:add(add(add(P,mul(up,7.5)),mul(fC,-4)),mul(lat,1.7)),a:up,n:mul(fC,-1),r:[4,1.6,1]});}
    o.push({m:'abs',sd:'',par:'tr',C:add(add(J.P,mul(up,12)),mul(fC,4)),a:up,n:fC,r:[8,3.2,1.4]});
    return o;}
  /* ---------- dibujo de un cuadro ---------- */
  const W={tr:11,th:6.5,sh:5.5,ft:3.5,ua:5.5,fa:4.8,hd:4.2};
  function piezas(D,J,cam,fit,o){const pr=q=>{const p=cam.pr(q,fit.c);return [fit.ox+p[0]*fit.s,fit.oy+p[1]*fit.s,p[2]];},s=fit.s,tc=cam.tc,out=[];
    const prof=q=>dot(sub(q,fit.c),tc);
    /* la profundidad del centro no alcanza con piezas largas (el torso, la barra): se tira un rayo desde la pieza hacia la cámara; si pega
       en el torso (un cilindro achatado: 9 de ancho en los hombros, 6,5 en la cintura, 4,5 de fondo) o en la cabeza, la pieza va antes;
       si el torso o la cabeza quedan detrás (el rayo para el otro lado), va después */
    const kTr=()=>out.find(p=>p.tr===1).k,Hp=pr(J.H);
    const enTorso=q=>{const v=sub(q,J.P),t=dot(v,J.up)/L3.t;if(t<-.08||t>1.08)return false;const a=t>.78?9.5:t>.55?7.5:6.5,x=dot(v,J.leftC)/a,y=dot(v,J.fwdC)/4.6;return x*x+y*y<1;};
    const enCab=q=>len(sub(q,J.H))<HEAD;
    const golpe=(p3,sg,f)=>{for(let k=2;k<=34;k+=1.5)if(f(add(p3,mul(tc,sg*k))))return true;return false;};
    const ordenar=p=>{if(!p.p3||p.tr)return;if(golpe(p.p3,1,enTorso))p.k=Math.min(p.k,kTr()-.1);else if(golpe(p.p3,-1,enTorso))p.k=Math.max(p.k,kTr()+.1);
      if(!p.cab){const q=pr(p.p3);if(Math.hypot(q[0]-Hp[0],q[1]-Hp[1])<(HEAD+4)*s){if(golpe(p.p3,1,enCab))p.k=Math.min(p.k,Hp[2]-.1);else if(golpe(p.p3,-1,enCab))p.k=Math.max(p.k,Hp[2]+.1);}}};
    const linea=(a,b,cls,w,key,extra)=>{const A=pr(a),B=pr(b);out.push({p3:mix(a,b,.5),k:key!=null?key:(A[2]+B[2])/2,h:'<line class="mk-hl"'+(extra||'')+' stroke-width="'+f1((w+2.2)*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/><line class="'+cls+'"'+(extra||'')+' stroke-width="'+f1(w*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});const p=out[out.length-1];if(out.length>1)ordenar(p);return p.k;};
    const keys={};
    /* el lado que queda lejos de la cámara va un poco más tenue (como mk-far en el motor de frente) */
    /* v107 (Juan: "cosas se transparentan de la nada"): antes era sí o no (al cruzar el umbral el brazo o la pierna se aclaraba de golpe, al
       girar o en el movimiento); ahora se aclara de a poco entre -0,1 y -0,5, hasta el 80 %. Va como estilo (gana sobre .mk-far del css) */
    /* v111 (Juan: "partes se transparentan"): el lado lejano ya no se aclara (ni de golpe ni de a poco); la profundidad la da el orden de dibujo */
    const lejos=()=>'';
    /* el torso: la columna en 2 tramos (lumbar y dorsal) como un solo trazo, con su borde abajo (así no se ve la unión) */
    {/* la espalda: la dorsal redondeada (o arqueada) se dibuja como una curva que se abomba hacia la espalda, un poco exagerada (×3) para que
         se lea en un trazo de 11 de ancho: es lo que pidió Juan ("en la planche la espalda no está recta"). La medida no cambia */
      const A=pr(J.P),Mp=pr(J.M),B=pr(J.N),ctl=pr(add(mix(J.M,J.N,.5),mul(J.fwdD,-(J.col.dorsal/45)*9))),d='M'+f1(A[0])+' '+f1(A[1])+' L'+f1(Mp[0])+' '+f1(Mp[1])+' Q'+f1(ctl[0])+' '+f1(ctl[1])+' '+f1(B[0])+' '+f1(B[1]),t=(c,w)=>'<path class="'+c+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+f1(w*s)+'" d="'+d+'"/>';
      out.push({p3:J.M,k:(A[2]+Mp[2]+B[2])/3,tr:1,h:t('mk-hl',W.tr+2.2)+t('mk-tr',W.tr)});keys.tr=out[out.length-1].k;}
    /* los hombros: de un hombro al otro, del color del torso y sin borde (tapan lo que pasa por detrás, como la barra en la sentadilla) */
    {const A=pr(J.SL),B=pr(J.SR);out.push({k:keys.tr+.001,tr:2,h:'<line class="mk-tr" stroke-width="'+f1(6.4*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});}
    for(const sd of ['L','R']){const lf=lejos(sd);
      if(J['K'+sd]){keys['th'+sd]=linea(J['H'+sd],J['K'+sd],'mk-th'+lf,W.th);keys['sh'+sd]=linea(J['K'+sd],J['A'+sd],'mk-sh'+lf,W.sh);linea(J['L'+sd],J['T'+sd],'mk-ft'+lf,W.ft);
        /* el short: la parte de arriba del muslo */
        const kk=keys['th'+sd]+.03,A=pr(J['H'+sd]),B=pr(mix(J['H'+sd],J['K'+sd],.32));out.push({k:kk,h:'<line class="mk-short" stroke-width="'+f1(7.2*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});}
      if(J['E'+sd]){keys['ua'+sd]=linea(J['S'+sd],J['E'+sd],'mk-ua'+lf,W.ua);keys['fa'+sd]=linea(J['E'+sd],J['W'+sd],'mk-fa'+lf,W.fa);
        /* la mano: un poco por delante de lo que agarra */
        linea(J['W'+sd],J['Gd'+sd]||J['G'+sd],'mk-hd'+lf,W.hd,null);out[out.length-1].k+=.6;
        const E=pr(J['E'+sd]);out.push({k:keys['fa'+sd]+.01,h:'<circle class="tq-j" cx="'+f1(E[0])+'" cy="'+f1(E[1])+'" r="'+f1(2*s)+'"/>'});}}
    /* short en la cadera */
    {const A=pr(mix(J.P,J.N,-.06)),B=pr(mix(J.P,J.N,.14));out.push({k:keys.tr+.03,h:'<line class="mk-short" stroke-width="'+f1(11.6*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});}
    /* cabeza, pelo (atrás de la cara) y nariz (si se ve de costado) */
    {const H=pr(J.H),kH=H[2];out.push({k:kH,cab:1,tr:1,h:'<circle class="tq-h" cx="'+f1(H[0])+'" cy="'+f1(H[1])+'" r="'+f1(HEAD*s)+'"/>'});
      if(!o.lite){/* SW-13 (jefe: "no se sabe para dónde mira"): el pelo cubre la nuca y la coronilla (asoma atrás), la nariz sobresale de la cara y las
           orejas van a los costados; cada una con su profundidad: lo que queda del otro lado de la cabeza no se ve */
        const pc=add(add(J.H,mul(J.face,-2.6)),mul(J.hd,1.5)),Pc=pr(pc);out.push({k:dot(J.face,tc)>-.3?kH-.1:kH+.1,cab:1,h:'<circle class="mk-pelo" cx="'+f1(Pc[0])+'" cy="'+f1(Pc[1])+'" r="'+f1((HEAD-.9)*s)+'"/>'});
        const lH=nz(cross(J.hd,J.face));for(const sg of [1,-1]){const oj=add(add(J.H,mul(lH,sg*(HEAD-.4))),mul(J.face,-.6)),Op=pr(oj),fo=dot(mul(lH,sg),tc);
          if(fo>.05)out.push({k:kH+.15,h:'<ellipse class="mk-oreja" cx="'+f1(Op[0])+'" cy="'+f1(Op[1])+'" rx="'+f1(1.6*s)+'" ry="'+f1(2.2*s)+'"/>'});}
        const nar=add(J.H,mul(J.face,HEAD+.5)),Np=pr(nar),fn=dot(J.face,tc);
        if(fn>-.35)out.push({k:fn>0?kH+.2:kH-.2,h:'<circle class="mk-nariz" cx="'+f1(Np[0])+'" cy="'+f1(Np[1])+'" r="'+f1(2*s)+'"/>'});}}
    /* músculos (principal, secundario o sin trabajar) */
    /* v111 (Juan: "los músculos aparecen a manchas sueltas que cambian o desaparecen al girar"): cada músculo del ejercicio (rojo los
       principales, azul los secundarios) es una franja a lo largo de su parte del cuerpo, encima de ella y sin salirse del borde. Si dos comparten
       la parte, queda arriba el que mira a la cámara. Los que no trabajan ya no se dibujan en 3D (eran las manchas oscuras) */
    if(!o.lite){const M=o.musc||{p:[],s:[]},EJE={th:['H','K'],sh:['K','A'],ua:['S','E'],fa:['E','W']},ANCHO={th:W.th,sh:W.sh,ua:W.ua,fa:W.fa};
      for(const q of musculos(J)){const st=M.p.includes(q.m)?'mp':M.s.includes(q.m)?'ms':null;if(!st)continue;const fac=dot(q.n,tc);
        /* v112 (Juan: "el abdomen se ve a través de la espalda"): cada músculo solo cuando su cara mira a la cámara (de costado, apenas
           pasado el perfil, todavía se ve el borde) */
        if(fac<-.12)continue;
        const seg=q.par.slice(0,2),ej=EJE[seg],sd=q.par.slice(2);let C=q.C,ancho;
        if(ej){const A0=J[ej[0]+sd],B0=J[ej[1]+sd],ax=nz(sub(B0,A0)),t=dot(sub(C,A0),ax),Pa=add(A0,mul(ax,t));C=add(Pa,mul(sub(C,Pa),.35));ancho=Math.min(2*q.r[1]*.85,ANCHO[seg]-1.6);}
        else ancho=Math.min(2*q.r[1],5.8);
        const L=q.r[0]*.8,a=pr(add(C,mul(q.a,-L))),b=pr(add(C,mul(q.a,L)));
        const k=(keys[q.par]!=null?keys[q.par]:prof(C))+.04+.01*Math.max(-1,Math.min(1,fac))+(q.k||0);
        out.push({k,h:'<line class="mk-m mk-'+st+' m-'+q.m+'" stroke-linecap="round"'+' stroke-width="'+f1(ancho*s)+'" x1="'+f1(a[0])+'" y1="'+f1(a[1])+'" x2="'+f1(b[0])+'" y2="'+f1(b[1])+'"/>'});}}
    /* equipo */
    for(const e of D.eq||[])out.push(...eqPiezas(e,J,pr,prof,s,cam));
    if(J.bar&&D.barra)out.push(...barraPiezas(D.barra,J.bar,pr,s));
    /* el equipo (barra, discos, paralelas) también se ordena contra el torso y la cabeza */
    for(const p of out)if(p.eq)ordenar(p);
    return out;}
  /* la barra con sus discos: la barra en tramos (cada uno con su profundidad) y cada disco como un círculo en 3D */
  function barraPiezas(B,bar,pr,s){const out=[],Lg=B.largo||34,nT=8;
    for(let i=0;i<nT;i++){const a=add(bar.c,mul(bar.ax,-Lg+2*Lg*i/nT)),b=add(bar.c,mul(bar.ax,-Lg+2*Lg*(i+1)/nT)),A=pr(a),Bp=pr(b);
      out.push({eq:1,p3:mix(a,b,.5),k:(A[2]+Bp[2])/2-.3,h:'<line class="tq-bar3" stroke-width="'+f1(2.2*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(Bp[0])+'" y2="'+f1(Bp[1])+'"/>'});}
    const u=nz(perp([0,1,0],bar.ax)),v=cross(bar.ax,u);
    for(const sg of [-1,1])for(const [x,r] of B.discos||[[27,9]]){const c=add(bar.c,mul(bar.ax,sg*x)),pts=[];
      for(let i=0;i<20;i++){const t=i/20*2*Math.PI;pts.push(pr(add(c,add(mul(u,r*Math.cos(t)),mul(v,r*Math.sin(t))))));}
      const pc=pr(c);out.push({eq:1,p3:c,k:pc[2],h:'<polygon class="tq-plate" stroke-width="'+f1(1.5*s)+'" points="'+pts.map(q=>f1(q[0])+','+f1(q[1])).join(' ')+'"/><circle class="tq-hub" cx="'+f1(pc[0])+'" cy="'+f1(pc[1])+'" r="'+f1(1.6*s)+'"/>'});}
    return out;}
  /* equipo que acompaña al cuerpo (rel: una articulación o dos, y entonces su punto medio): sus puntos se suman a esa articulación en cada
     cuadro (el rodillo sobre el tobillo, la plataforma de la prensa, las almohadillas de los hombros) */
  function relEq(e,J){if(!e.rel)return e;const ks=[].concat(e.rel),o=ks.map(k=>J[k]).filter(Boolean);if(!o.length)return e;let b=o.reduce((a,q)=>add(a,mul(q,1/o.length)),[0,0,0]);const r=Object.assign({},e);
    /* riel: la pieza corre por la recta o + d·s y su cara (normal n, que pasa por o) toca lo que sigue (el carro de la prensa, apoyado en la punta del pie) */
    if(e.riel){const R=e.riel;b=add(R.o,mul(R.d,dot(sub(b,R.o),R.n)/dot(R.d,R.n)));}
    /* sigue: [desde, hasta] (listas de articulaciones): la pieza se corre dist en esa dirección (la pesa rusa, colgada más allá de las manos) */
    if(e.sigue){const m=ks=>{const q=ks.map(k=>J[k]).filter(Boolean);return q.reduce((a,x)=>add(a,mul(x,1/q.length)),[0,0,0]);};b=add(b,mul(nz(sub(m(e.sigue[1]),m(e.sigue[0]))),e.dist||0));}
    for(const k of ['a','b','c'])if(e[k])r[k]=add(e[k],b);return r;}
  function eqPiezas(e,J,pr,prof,s,cam){e=relEq(e,J);const out=[],pts=P=>P.map(q=>{const p=pr(q);return f1(p[0])+','+f1(p[1]);}).join(' ');
    if(e.t==='piso'){const P=[];for(let i=0;i<32;i++){const a=i/32*2*Math.PI;P.push([e.c[0]+Math.cos(a)*e.r,0,e.c[2]+Math.sin(a)*e.r]);}
      out.push({k:-1e6,h:'<polygon class="tq-piso" points="'+pts(P)+'"/>'});
      /* sombras de contacto: los pies (y las manos si se apoyan en el piso) */
      /* una sombra es un punto ('AL') o {j, r:[rx, rz]} (más grande: la cadera en el aire de los soportes, para que se lea el hueco) */
      for(const j0 of e.sombras||[]){const q=J[j0.j||j0],r=j0.r||[4.5,3.2];if(!q)continue;const S=[];for(let i=0;i<16;i++){const a=i/16*2*Math.PI;S.push([q[0]+Math.cos(a)*r[0],0,q[2]+Math.sin(a)*r[1]]);}
        out.push({k:-1e6+1,h:'<polygon class="tq-sombra" points="'+pts(S)+'"/>'});}}
    else if(e.t==='caja'){/* una caja (banco, soporte): las caras que miran a la cámara, cada una con su profundidad */
      const [x0,y0,z0]=e.a,[x1,y1,z1]=e.b,V=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
      const F=[[[0,1,2,3],[0,0,-1]],[[4,5,6,7],[0,0,1]],[[0,1,5,4],[0,-1,0]],[[3,2,6,7],[0,1,0]],[[0,3,7,4],[-1,0,0]],[[1,2,6,5],[1,0,0]]];
      const cen=mix(e.a,e.b,.5),kc=prof(cen)+(e.dk||0);
      for(const [ix,n] of F){if(dot(n,cam.tc)<=0)continue;const P=ix.map(i=>V[i]);out.push({k:kc,h:'<polygon class="'+(n[1]>0&&e.tapa?e.tapa:e.cls||'tq-eq')+'" stroke-width="'+f1(1.2*s)+'" points="'+pts(P)+'"/>'});}}
    else if(e.t==='losa'){/* caja orientada (respaldo inclinado, asiento, almohadilla): las caras que miran a la cámara; la de +v con la clase de tapa */
      const [u,v,w]=e.ejes.map(nz),[a,b,c]=e.med,C=e.c,P=(i,j,k)=>add(C,add(add(mul(u,i*a),mul(v,j*b)),mul(w,k*c)));
      const caras=[[u,[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]]],[mul(u,-1),[[-1,-1,-1],[-1,1,-1],[-1,1,1],[-1,-1,1]]],[v,[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]],[mul(v,-1),[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[w,[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[mul(w,-1),[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]]]];
      const kc=prof(C)+(e.dk||0);for(const [n,q] of caras){if(dot(n,cam.tc)<=0)continue;out.push({eq:1,p3:C,k:kc,h:'<polygon class="'+(n===v&&e.tapa?e.tapa:e.cls||'tq-banco')+'" stroke-width="'+f1(1.2*s)+'" points="'+pts(q.map(([i,j,k])=>P(i,j,k)))+'"/>'});}}
    else if(e.t==='cable'){/* el cable: de la polea (un punto) a una mano (GL, GR) o al centro de la barra ('bar'); la polea, un círculo */
      const b=e.a2==='bar'?(J.bar&&J.bar.c):e.a2?J[e.a2]:e.b;if(b){const A=pr(e.a),B=pr(b);out.push({eq:1,p3:mix(e.a,b,.5),k:(A[2]+B[2])/2-.2,h:'<line class="'+(e.cls||'tq-cab')+'" stroke-width="'+f1((e.w||1.4)*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});
        if(!e.sinPolea)out.push({eq:1,p3:e.a,k:A[2],h:'<circle class="tq-eq" cx="'+f1(A[0])+'" cy="'+f1(A[1])+'" r="'+f1(2.6*s)+'"/>'});}}
    else if(e.t==='db3'){/* mancuerna: la manija en la mano (en la dirección ax: 'lat' = de lado a lado, 'fwd' = adelante) y un disco en cada punta */
      const G=J[e.at];if(G){const ax=nz(e.ax==='fwd'?J.fwdC:e.ax==='lat'?J.leftC:e.ax==='up'?J.up:e.ax),u0=nz(Math.abs(dot(ax,[0,1,0]))>.9?cross(ax,[1,0,0]):cross(ax,[0,1,0])),v0=cross(ax,u0);
        const a=add(G,mul(ax,-5)),b=add(G,mul(ax,5)),A=pr(a),B=pr(b),kG=pr(G)[2];out.push({eq:1,p3:G,k:kG-.4,h:'<line class="tq-bar3" stroke-width="'+f1(1.8*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});
        for(const c of [a,b]){const P=[];for(let i=0;i<14;i++){const t=i/14*2*Math.PI;P.push(add(c,add(mul(u0,3.6*Math.cos(t)),mul(v0,3.6*Math.sin(t)))));}out.push({eq:1,p3:c,k:pr(c)[2],h:'<polygon class="tq-plate" stroke-width="'+f1(1.2*s)+'" points="'+pts(P)+'"/>'});}}}
    else if(e.t==='bola'){/* pelota (giro ruso) o rueda (rueda abdominal): un círculo en el punto (rel: entre las manos) */
      const C=pr(e.c);out.push({eq:1,p3:e.c,k:C[2]+(e.dk||0),h:'<circle class="'+(e.cls||'tq-ball')+'" stroke-width="'+f1(1.4*s)+'" cx="'+f1(C[0])+'" cy="'+f1(C[1])+'" r="'+f1((e.r||5)*s)+'"/>'});}
    else if(e.t==='rodillo'){/* almohadilla redonda (los rodillos del jalón y del declinado): un cilindro corto visto como línea gruesa */
      const A=pr(e.a),B=pr(e.b);out.push({eq:1,p3:mix(e.a,e.b,.5),k:(A[2]+B[2])/2,h:'<line class="tq-pad" stroke-width="'+f1((e.w||5)*s)+'" x1="'+f1(A[0])+'" y1="'+f1(A[1])+'" x2="'+f1(B[0])+'" y2="'+f1(B[1])+'"/>'});}
    else if(e.t==='soga'){/* la soga de saltar: de una mano (a) a la otra (b), un arco que gira alrededor de la recta entre las manos: en u = 0
         arriba, en u = 0,5 debajo de los pies (va de adelante para atrás por abajo); r: el radio del medio, n: los tramos */
      const A0=J[e.a||'GL'],B0=J[e.b||'GR'];if(A0&&B0){const th=2*Math.PI*((J.u||0)-.5),d=[0,-Math.cos(th),-Math.sin(th)],n=e.n||14,R=e.r||40;
        const q=i=>{const t=i/n;return add(mix(A0,B0,t),mul(d,R*Math.sin(Math.PI*t)));};
        for(let i=0;i<n;i++){const a=q(i),b=q(i+1),pa=pr(a),pb=pr(b);out.push({eq:1,p3:mix(a,b,.5),k:(pa[2]+pb[2])/2,h:'<line class="'+(e.cls||'tq-soga')+'" stroke-width="'+f1((e.w||1.2)*s)+'" x1="'+f1(pa[0])+'" y1="'+f1(pa[1])+'" x2="'+f1(pb[0])+'" y2="'+f1(pb[1])+'"/>'});}}}
    else if(e.t==='linea'){const A=pr(e.a),B=pr(e.b),k=e.k!=null?e.k:(A[2]+B[2])/2,n=e.tramos||1;
      for(let i=0;i<n;i++){const a=pr(mix(e.a,e.b,i/n)),b=pr(mix(e.a,e.b,(i+1)/n));out.push({eq:1,p3:mix(e.a,e.b,(i+.5)/n),k:n>1?(a[2]+b[2])/2+(e.dk||0):k,h:'<line class="'+(e.cls||'tq-eq')+'" stroke-width="'+f1((e.w||3)*s)+'" x1="'+f1(a[0])+'" y1="'+f1(a[1])+'" x2="'+f1(b[0])+'" y2="'+f1(b[1])+'"/>'});}}
    return out;}
  /* ---------- SVG ---------- */
  const NF=ESQ.N;
  /* los elementos de un cuadro, ya ordenados, cada uno con su nombre fijo (tipo + clase + número de aparición al armarlo + su lugar en la
     pieza): el mismo elemento se llama igual en todos los cuadros, aunque cambie el orden de pintado */
  const firma=t=>(t.match(/^<([a-z]+)/)||[])[1]+'|'+(t.match(/class="([^"]*)"/)||[])[1];
  function cuadroEls(D,u,o){const cam=camara(o.cam||D.cam),fit=vista(D,cam),J=jointsAt(D,u),P=piezas(D,J,cam,fit,o),c={};
    for(const p of P){const f=firma(p.h);c[f]=(c[f]||0)+1;p.id=f+'#'+c[f];}P.sort((a,b)=>a.k-b.k);
    return P.map(p=>({id:p.id,els:p.h.match(/<[a-z]+\b[^>]*\/>/g)||[]}));}
  function svgCuadro(D,u,o){return cuadroEls(D,u,o).map(e=>e.els.join('')).join('');}
  function svg(D,o){o=o||{};const id=o.id||D.id,musc=typeof MK!=='undefined'&&typeof EX!=='undefined'?MK.muscDe(MKD[id]||D,id):{p:[],s:[]};
    if(o.stat&&o.u==null&&!o.detalle&&o.lite==null)o=Object.assign({},o,{lite:1});o=Object.assign({},o,{musc});
    const ee=o.raw||D.ciclo?(x=>x):ESQ.ease;let body;
    if(o.u!=null||o.stat)body=svgCuadro(D,ee(o.u||0),o);
    else{/* la ficha: los cuadros como animación SMIL. El orden de pintado es el del medio del recorrido; cada atributo se anima */
      const us=[];for(let i=0;i<=NF;i++)us.push(ee(i/NF));const fr=us.map(u=>cuadroEls(D,u,o));body=animar(fr,D,o);
      if(D.fwd)body='<g><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.94;1" dur="2.8s" repeatCount="indefinite"/>'+body+'</g>';}
    /* el agarre (el cuadradito de manos si el ejercicio lo tiene, ag:1) en la esquina que no tapa la figura */
    let gr='';if(!o.noGrip&&D.grip&&typeof MK!=='undefined'){const D2=MKD[id]||D,ag=D2.ag&&typeof agMini==='function',w=ag?(typeof AGW!=='undefined'?AGW:46):38*.9,h=ag?(typeof AGH!=='undefined'?AGH:40):26*.9,box=esquina(D,o,w,h);
      gr=ag?agMini(D2,{x:box.x,y:box.y,s:1},id):MK.gripGlyph(D.grip,{x:box.x,y:box.y,s:.9});}
    return '<svg class="tq mk mk-fr mk3'+(o.u!=null||o.stat?' st':'')+'" viewBox="'+(o.vb||'0 0 120 120')+'" role="img" aria-label="Cómo se hace (en 3D'+((o.cam||D.cam).yaw>90||(o.cam||D.cam).yaw<-90?', vista de atrás':'')+')">'+body+gr+'</svg>';}
  /* la esquina libre: la que menos puntos de la figura y del equipo tiene adentro (en 3 momentos del recorrido) */
  function esquina(D,o,w,h){const cam=camara(o.cam||D.cam),fit=vista(D,cam),pts=[];
    for(const u of [0,.5,1]){const J=jointsAt(D,u);for(const k of ['P','N','H','SL','SR','EL','ER','GL','GR','KL','KR','AL','AR','TL','TR'])if(J[k]){const p=cam.pr(J[k],fit.c);pts.push([fit.ox+p[0]*fit.s,fit.oy+p[1]*fit.s]);}
      if(J.bar){for(const t of [-1,-.5,0,.5,1]){const p=cam.pr(add(J.bar.c,mul(J.bar.ax,t*((D.barra||{}).largo||34))),fit.c);pts.push([fit.ox+p[0]*fit.s,fit.oy+p[1]*fit.s]);}}}
    const C=[[2,2],[118-w,2],[2,118-h],[118-w,118-h]].map(([x,y])=>({x,y,n:pts.filter(p=>p[0]>x-6&&p[0]<x+w+6&&p[1]>y-6&&p[1]<y+h+6).length}));
    return C.slice().sort((a,b)=>a.n-b.n)[0];}
  /* anima los cuadros. v112 (Juan: "partes se ponen negras en la animación, las rodillas se cambian y se superponen"): antes se usaba el
     orden de pintado del cuadro del medio para todo el recorrido y cada elemento se buscaba en los otros cuadros por su clase, así que
     cuando el orden cambiaba se mezclaban piezas (el borde oscuro de una pierna terminaba sobre el muslo de la otra). Ahora cada tramo del
     recorrido con el mismo orden de pintado es un grupo propio, con cada elemento buscado por su nombre fijo; los grupos se turnan (se ve
     uno solo por vez, y cambian a mitad de camino entre dos cuadros). Si el orden no cambia nunca, queda un solo grupo, como antes */
  function animar(fr,D,o){const n=fr.length-1;
    /* D.fwd (saltos que se desplazan): solo de ida, como en el 2D; el último cuadro se sostiene y la figura se funde (ver svg) */
    /* D.ciclo (caminar: A y B son la misma pose y el recorrido es una vuelta entera): de ida, sin pausa, sin fundido y sin la curva de ESQ.ease */
    const T=[];if(D.ciclo)for(let i=0;i<=n;i++)T.push([i/n,i]);
    else if(D.fwd){for(let i=0;i<=n;i++)T.push([.9*i/n,i]);T.push([1,n]);}
    else{for(let i=0;i<=n;i++)T.push([.45*i/n,i]);for(let i=0;i<=n;i++)T.push([.55+.45*i/n,n-i]);}
    const M=fr.map(L=>{const m=new Map();for(const e of L)m.set(e.id,e.els);return m;});
    /* solo importa el orden entre elementos que se tocan en la pantalla: cuadros seguidos van en el mismo grupo si un solo orden sirve
       para todos (los mismos elementos y, para cada par que se toca en alguno, el mismo orden); el orden del grupo sale de juntar esas
       condiciones (orden topológico, desempatando por el primer cuadro) */
    const caja=t=>{const w=+((t.match(/ stroke-width="([\d.]+)"/)||[])[1]||0)/2,r=+((t.match(/ r="([\d.]+)"/)||[])[1]||0),rx=+((t.match(/ rx="([\d.]+)"/)||[])[1]||0),ry=+((t.match(/ ry="([\d.]+)"/)||[])[1]||0);
      let xs=[],ys=[];const g=a=>{const m=t.match(new RegExp(' '+a+'="([^"]*)"'));return m?m[1]:null;};
      if(g('x1')!=null){xs=[+g('x1'),+g('x2')];ys=[+g('y1'),+g('y2')];}else if(g('cx')!=null){xs=[+g('cx')-r-rx,+g('cx')+r+rx];ys=[+g('cy')-r-ry,+g('cy')+r+ry];}
      else{const q=(g('points')||g('d')||'').match(/-?\d+(?:\.\d+)?/g)||[];for(let k=0;k+1<q.length;k+=2){xs.push(+q[k]);ys.push(+q[k+1]);}}
      if(!xs.length)return [0,0,0,0];return [Math.min(...xs)-w,Math.min(...ys)-w,Math.max(...xs)+w,Math.max(...ys)+w];};
    /* forma de cada elemento: las líneas como cápsulas (segmento y medio ancho), los círculos como discos y lo demás por su caja */
    const forma1=t=>{const n=a=>{const m=t.match(new RegExp(' '+a+'="([^"]*)"'));return m?+m[1]:null;},w=(n('stroke-width')||0)/2;
      if(n('x1')!=null)return {s:[n('x1'),n('y1'),n('x2'),n('y2')],r:w,b:caja(t)};if(/^<circle/.test(t))return {s:[n('cx'),n('cy'),n('cx'),n('cy')],r:n('r')+w,b:caja(t)};return {b:caja(t)};};
    const dSeg=(p,q)=>{/* distancia entre dos segmentos: 0 si se cruzan; si no, la menor de las 4 puntas contra el otro */
      const dp=(x,y,s)=>{const vx=s[2]-s[0],vy=s[3]-s[1],l=vx*vx+vy*vy,t=l?Math.max(0,Math.min(1,((x-s[0])*vx+(y-s[1])*vy)/l)):0;return Math.hypot(x-s[0]-t*vx,y-s[1]-t*vy);};
      const o=(ax,ay,bx,by,cx,cy)=>(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
      if(o(p[0],p[1],p[2],p[3],q[0],q[1])*o(p[0],p[1],p[2],p[3],q[2],q[3])<0&&o(q[0],q[1],q[2],q[3],p[0],p[1])*o(q[0],q[1],q[2],q[3],p[2],p[3])<0)return 0;
      return Math.min(dp(p[0],p[1],q),dp(p[2],p[3],q),dp(q[0],q[1],p),dp(q[2],q[3],p));};
    /* una pieza (el miembro con su borde, el disco con su centro) se ordena entera: su forma es la de su primer elemento si es una
       línea o un círculo (el borde, el más ancho), o la caja de todos */
    const forma=els=>{const f=forma1(els[0]);if(f.s||els.length===1)return f;const bs=els.map(caja);return {b:[Math.min(...bs.map(b=>b[0])),Math.min(...bs.map(b=>b[1])),Math.max(...bs.map(b=>b[2])),Math.max(...bs.map(b=>b[3]))]};};
    const B=fr.map(L=>L.map(e=>forma(e.els))),toca=(A,C)=>{const a=A.b,b=C.b;if(!(a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3]))return false;return A.s&&C.s?dSeg(A.s,C.s)<A.r+C.r:true;};
    const pares=fr.map((L,f)=>{const o=[];for(let x=0;x<L.length;x++)for(let y=x+1;y<L.length;y++)if(toca(B[f][x],B[f][y]))o.push([L[x].id,L[y].id]);return o;});
    const orden=fs=>{const ids=[],pos=new Map();for(const f of fs)fr[f].forEach((e,k)=>{if(!pos.has(e.id)){pos.set(e.id,k+f*.001);ids.push(e.id);}});
      const suc=new Map(ids.map(x=>[x,new Set()])),ent=new Map(ids.map(x=>[x,0]));
      for(const f of fs)for(const [a,b] of pares[f])if(!suc.get(a).has(b)){suc.get(a).add(b);ent.set(b,ent.get(b)+1);}
      const listos=ids.filter(x=>!ent.get(x)),res=[];while(listos.length){listos.sort((a,b)=>pos.get(a)-pos.get(b));const x=listos.shift();res.push(x);for(const y of suc.get(x)){ent.set(y,ent.get(y)-1);if(!ent.get(y))listos.push(y);}}
      return res.length===ids.length?res:null;};
    const grupos=[],gDe=[];let cur=[0],ord=orden([0]);for(let i=1;i<=n;i++){const o2=orden(cur.concat(i));if(o2){cur.push(i);ord=o2;}else{grupos.push({fs:cur,ord});cur=[i];ord=orden([i]);}}
    grupos.push({fs:cur,ord});grupos.forEach((g,k)=>g.fs.forEach(f=>gDe[f]=k));
    const tag=(id,i)=>{for(let d=0;d<=n;d++){if(i-d>=0&&M[i-d].has(id))return M[i-d].get(id);if(i+d<=n&&M[i+d].has(id))return M[i+d].get(id);}return null;};
    /* visible/oculto en el tiempo (sí o no en cada momento de Tx): cambia a mitad de camino entre dos momentos */
    const visAn=(si,Tx)=>{const kt=[0],vv=[si[0]];for(let k=1;k<Tx.length;k++)if(si[k]!==si[k-1]){kt.push(+((Tx[k-1][0]+Tx[k][0])/2).toFixed(4));vv.push(si[k]);}
      return kt.length>1?'<animate attributeName="visibility" calcMode="discrete" values="'+vv.map(x=>x?'visible':'hidden').join(';')+'" keyTimes="'+kt.join(';')+'" dur="2.8s" repeatCount="indefinite"/>':'';};
    const grupo=g=>{const G=grupos[g];
      /* con varios grupos, cada uno lleva solo los momentos en que se ve (y el de al lado de cada punta): el resto del tiempo está oculto */
      const vis=T.map(([,i])=>grupos.length===1||gDe[i]===g),Tg=T.filter((x,k)=>k===0||k===T.length-1||vis[k]||vis[k-1]||vis[k+1]),KTg=Tg.map(x=>+x[0].toFixed(4)).join(';');
      return G.ord.map(id=>{const f0=G.fs.find(f=>M[f].has(id));return M[f0].get(id).map((t,j)=>{const attrs=(t.match(/ (x1|y1|x2|y2|cx|cy|d|points)="/g)||[]).map(x=>x.trim().slice(0,-2));let an='';
        for(const a of attrs){const re=new RegExp(' '+a+'="([^"]*)"'),v=Tg.map(([,i])=>(((tag(id,i)||[])[j]||t).match(re)||[])[1]);if(v.every(x=>x===v[0]))continue;
          an+='<animate attributeName="'+a+'" values="'+v.join(';')+'" keyTimes="'+KTg+'" dur="2.8s" repeatCount="indefinite"/>';}
        /* lo que aparece y desaparece en el recorrido (un músculo que pasa a mirar a la cámara, la nariz, una oreja) */
        const esta=Tg.map(([,i])=>M[i].has(id));let ini='';if(esta.some(x=>!x)){an+=visAn(esta,Tg);if(!esta[0])ini=' visibility="hidden"';}
        return an||ini?t.replace(/\/>$/,ini+'>'+an+'</'+t.match(/^<([a-z]+)/)[1]+'>'):t;}).join('');}).join('');};
    if(grupos.length===1)return grupo(0);
    return grupos.map((x,g)=>{const vis=T.map(([,i])=>gDe[i]===g);return '<g visibility="'+(vis[0]?'visible':'hidden')+'">'+visAn(vis,T)+grupo(g)+'</g>';}).join('');}
  /* ---------- validador 3D ---------- */
  /* límites: codo y rodilla 0–150 de flexión; hombro: el brazo no va más de 60° detrás del torso; cadera: flexión hasta 135, extensión 30,
     abducción hasta 55; cuello: la cabeza no se dobla más de 50 respecto del torso; las rodillas siguen la punta del pie (rotación ≤ 35°) */
  /* SW-13 etapa 1.5: hombro hacia atrás hasta 75 (fondos en anillas abajo, qa lote 5), abducción de cadera hasta 65 (front lever abierto),
     columna (lumbar −30 a 45, dorsal −25 a 50, cuello −45 a 50 respecto de la dorsal), pelvis (−20 a 25), escápulas (pro −25 a 25, elev −15 a 40,
     rotación hacia arriba 0 a 60) y giro del pecho (±45). Fuentes: AAOS y Norkin y White para la columna; Kibler y McMullen para la escápula */
  const LIM3={codo:150,rodilla:150,hombroAtras:75,caderaFlex:135,caderaExt:30,caderaAbd:65,cuello:[-45,50],rodPie:35,
    lumbar:[-30,45],dorsal:[-25,50],pelvis:[-20,25],pro:[-25,25],elev:[-15,40],rot:[0,60],giro:[-45,45]};
  function check3(D,pasos){pasos=pasos||40;const mal=[],largo=[],apoyo=[];
    for(let i=0;i<=pasos;i++){const u=i/pasos,J=jointsAt(D,u),K=poseAt(D,u),q=(m,v)=>mal.push(m+' en '+Math.round(u*100)+' %');
      const ck=(a,b,L,n)=>{const d=len(sub(a,b));if(Math.abs(d-L)>.05)largo.push(n+' mide '+d.toFixed(2)+' (va '+L+') en '+Math.round(u*100)+' %');};
      ck(J.P,J.M,LUM,'lumbar');ck(J.M,J.N,DOR,'dorsal');ck(J.N,J.H,L3.nk,'cuello');
      const fuera=(v,r,n)=>{if(v<r[0]-.01||v>r[1]+.01)q(n+' '+Math.round(v)+'° (va de '+r[0]+' a '+r[1]+')');};
      const cv=deg(Math.atan2(dot(J.hd,J.fwdD),dot(J.hd,J.dd)));fuera(cv,LIM3.cuello,'cuello');
      fuera(J.col.lumbar,LIM3.lumbar,'columna lumbar');fuera(J.col.dorsal,LIM3.dorsal,'columna dorsal');fuera(J.col.pelvis,LIM3.pelvis,'pelvis');fuera(K.giro||0,LIM3.giro,'giro del pecho');
      for(const sd of ['L','R']){const e=J.esc[sd];fuera(e.pro,LIM3.pro,'escápula '+sd+' (protracción)');fuera(e.elev,LIM3.elev,'escápula '+sd+' (elevación)');fuera(e.rot,LIM3.rot,'escápula '+sd+' (rotación)');}
      for(const sd of ['L','R']){const m=sd==='L'?1:-1;
        if(J['E'+sd]){ck(J['S'+sd],J['E'+sd],L3.ua,'brazo '+sd);ck(J['E'+sd],J['W'+sd],L3.fa,'antebrazo '+sd);ck(J['W'+sd],J['G'+sd],J['hp'+sd]||L3.hd,'mano '+sd);
          const fl=180-angDeg(sub(J['S'+sd],J['E'+sd]),sub(J['W'+sd],J['E'+sd]));if(fl>((D.lim3&&D.lim3.codo)||LIM3.codo))q('codo '+sd+' '+Math.round(fl)+'°'); /* D.lim3: un límite ampliado por el ejercicio, con su motivo en la definición */
          const ua=nz(sub(J['E'+sd],J['S'+sd])),atras=deg(Math.asin(Math.max(0,Math.min(1,-dot(ua,J.fwdC)))));if(atras>LIM3.hombroAtras)q('hombro '+sd+' muy atrás ('+Math.round(atras)+'°)');
          if(!J.ok['G'+sd].llega)apoyo.push('la mano '+sd+' no llega a donde agarra ('+J.ok['G'+sd].D.toFixed(1)+') en '+Math.round(u*100)+' %');}
        if(J['K'+sd]){ck(J['H'+sd],J['K'+sd],L3.th,'muslo '+sd);ck(J['K'+sd],J['A'+sd],L3.sh,'pierna '+sd);
          const fl=180-angDeg(sub(J['H'+sd],J['K'+sd]),sub(J['A'+sd],J['K'+sd]));if(fl>LIM3.rodilla)q('rodilla '+sd+' '+Math.round(fl)+'°');
          const th=nz(sub(J['K'+sd],J['H'+sd])),dn=mul(J.up,-1),fx=dot(th,J.fwd),ab=dot(th,mul(J.left,m));
          const flex=deg(Math.atan2(fx,dot(th,dn)));if(flex>((D.lim3&&D.lim3.caderaFlex)||LIM3.caderaFlex))q('cadera '+sd+' flexión '+Math.round(flex)+'°');if(flex<-LIM3.caderaExt)q('cadera '+sd+' extensión '+Math.round(-flex)+'°');
          if(deg(Math.asin(Math.max(-1,Math.min(1,ab))))>LIM3.caderaAbd)q('cadera '+sd+' abierta de más');
          /* rodilla hacia la punta del pie (vistas desde arriba) */
          const kd=perp(sub(J['K'+sd],mix(J['H'+sd],J['A'+sd],.5)),[0,1,0]);if(J['rp'+sd]&&len(kd)>2){const fd=J['F'+sd],a=angDeg([kd[0],0,kd[2]],[fd[0],0,fd[2]]);if(a>LIM3.rodPie)q('rodilla '+sd+' no va hacia la punta del pie ('+Math.round(a)+'°)');}
          if(!J.ok['A'+sd].llega)apoyo.push('el pie '+sd+' no llega ('+J.ok['A'+sd].D.toFixed(1)+') en '+Math.round(u*100)+' %');
          if(((D.apoyo||[]).includes('pies')||(D.apoyo||[]).includes('pie'+sd))&&Math.abs(J['L'+sd][1])>.6)apoyo.push('el pie '+sd+' no está en el piso en '+Math.round(u*100)+' %');}}
      /* acostado en el banco: la espalda (cadera y cuello) sobre la tapa */
      if(D.banco){const t=D.banco+W.tr/2;for(const j of ['P','N'])if(Math.abs(J[j][1]-t)>1.2)apoyo.push(j+' no está sobre el banco ('+J[j][1].toFixed(1)+') en '+Math.round(u*100)+' %');}}
    const uniq=a=>[...new Set(a.map(s=>s.replace(/ en \d+ %$/,'')))];return {mal:uniq(mal),largo:uniq(largo),apoyo:uniq(apoyo)};}
  /* ---------- medidas (las de las fichas de técnica: .equipo/SW-13/tecnica/convenciones.md) ----------
     tronco: la línea cadera → hombros con la vertical (0 = parado, 90 = horizontal). Por lado: codo (flexión), hombro (flexión en el plano
     del tronco: 0 colgando, 90 al frente, 180 arriba, − atrás; pasado de 180 sigue creciendo hasta 240, así la vertical no salta de 180 a −180), codoTorso (abducción vista de frente: 0 pegado, 90 en cruz; con el brazo arriba de la cabeza no dice nada), brazoPoste (el brazo hombro → mano contra la vertical del mundo, la del poste: 0 hacia abajo, 180 hacia arriba; para las banderas), cadera (flexión,
     − extensión), abdCadera, rodilla (flexión), tobillo (+ dorsiflexión), apertura del pie (grados hacia afuera), rodillaPie (cuánto se
     aparta la rodilla de la punta del pie, visto desde arriba). Columna: lumbar, dorsal, cuello (cervical), pelvis; escápulas por lado (pro,
     elev, rot); giro del pecho; agarre (ancho entre manos en anchos de hombros: 18 = 1,0) y ancho de pies (en anchos de cadera: 10 = 1,0) */
  function medir(D,u){const J=jointsAt(D,u),K=poseAt(D,u),dn=mul(J.up,-1),o={u};
    o.tronco=angDeg(sub(mix(J.SL,J.SR,.5),J.P),[0,1,0]);o.lumbar=J.col.lumbar;o.dorsal=J.col.dorsal;o.pelvis=J.col.pelvis;o.giro=K.giro||0;
    o.cuello=deg(Math.atan2(dot(J.hd,J.fwdD),dot(J.hd,J.dd)));
    if(J.GL&&J.GR)o.agarre=len(sub(J.GL,J.GR))/(2*L3.hombro);if(J.AL&&J.AR){o.pies=len(sub(J.AL,J.AR))/(2*L3.cadera);o.piesH=len(sub(J.AL,J.AR))/(2*L3.hombro);}
    for(const [sd,m] of [['L',1],['R',-1]]){const s={},lat=mul(J.leftC,m);o[sd]=s;Object.assign(s,{pro:J.esc[sd].pro,elev:J.esc[sd].elev,rot:J.esc[sd].rot});
      if(J['E'+sd]){const ua=nz(sub(J['E'+sd],J['S'+sd]));s.codo=180-angDeg(sub(J['S'+sd],J['E'+sd]),sub(J['W'+sd],J['E'+sd]));
        s.hombro=deg(Math.atan2(dot(ua,J.fwdC),dot(ua,dn)));if(s.hombro<-120)s.hombro+=360;s.muneca=angDeg(sub(J['W'+sd],J['E'+sd]),sub(J['G'+sd],J['W'+sd]));s.codoTorso=deg(Math.atan2(Math.abs(dot(ua,lat)),Math.max(0,dot(ua,dn))+1e-9));if(J['G'+sd]){const br=nz(sub(J['G'+sd],J['S'+sd]));s.brazoPoste=deg(Math.acos(Math.max(-1,Math.min(1,-br[1]))));}}
      if(J['K'+sd]){const th=nz(sub(J['K'+sd],J['H'+sd])),su=nz(sub(J['K'+sd],J['A'+sd])),fd=J['F'+sd];
        s.rodilla=180-angDeg(sub(J['H'+sd],J['K'+sd]),sub(J['A'+sd],J['K'+sd]));/* la cadera respecto de la pelvis (la base de la lumbar), no de la cuerda del tronco: si la columna se enrolla, la cadera no cambia */const dP=mul(J.pu0,-1),fP=nz(perp(J.fwd,J.pu0));s.cadera=deg(Math.atan2(dot(th,fP),dot(th,dP)));
        s.abdCadera=deg(Math.asin(Math.max(-1,Math.min(1,dot(th,mul(J.left,m))))));s.tobillo=90-angDeg(su,fd);
        s.apertura=deg(Math.atan2(dot([fd[0],0,fd[2]],mul(J.left,m)),dot([fd[0],0,fd[2]],nz([J.fwd[0],0,J.fwd[2]]))));
        const kd=perp(sub(J['K'+sd],mix(J['H'+sd],J['A'+sd],.5)),[0,1,0]);s.rodillaPie=len(kd)>2?angDeg([kd[0],0,kd[2]],[fd[0],0,fd[2]]):0;}}
    return o;}
  /* ---------- exportPose 3D (para un rig o el juego): como ESQ.exportPose, pero con la pose real en 3D y 19 huesos (los 17 de siempre más
     las clavículas, shoulder.L / shoulder.R: Mixamo LeftShoulder, Unity LeftShoulder, VRM leftShoulder). Ejes de glTF: X = izquierda del
     personaje, Y = arriba, Z = adelante (son los del mundo de M3). La cadera lleva la rotación completa de la pelvis (con su giro); el resto,
     el arco más corto desde la dirección de reposo (pose "I"), como en ESQ. ---------- */
  const HUESOS3=[['hips',null],['spine','hips'],['chest','spine'],['neck','chest'],['head','neck'],
    ...['L','R'].flatMap(s=>[['shoulder.'+s,'chest'],['upperArm.'+s,'shoulder.'+s],['lowerArm.'+s,'upperArm.'+s],['hand.'+s,'lowerArm.'+s],['upperLeg.'+s,'hips'],['lowerLeg.'+s,'upperLeg.'+s],['foot.'+s,'lowerLeg.'+s]])];
  function qDeBase(x,y,z){const m=[[x[0],y[0],z[0]],[x[1],y[1],z[1]],[x[2],y[2],z[2]]],t=m[0][0]+m[1][1]+m[2][2];let q;
    if(t>0){const S=Math.sqrt(t+1)*2;q=[(m[2][1]-m[1][2])/S,(m[0][2]-m[2][0])/S,(m[1][0]-m[0][1])/S,S/4];}
    else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){const S=Math.sqrt(1+m[0][0]-m[1][1]-m[2][2])*2;q=[S/4,(m[0][1]+m[1][0])/S,(m[0][2]+m[2][0])/S,(m[2][1]-m[1][2])/S];}
    else if(m[1][1]>m[2][2]){const S=Math.sqrt(1+m[1][1]-m[0][0]-m[2][2])*2;q=[(m[0][1]+m[1][0])/S,S/4,(m[1][2]+m[2][1])/S,(m[0][2]-m[2][0])/S];}
    else{const S=Math.sqrt(1+m[2][2]-m[0][0]-m[1][1])*2;q=[(m[0][2]+m[2][0])/S,(m[1][2]+m[2][1])/S,S/4,(m[1][0]-m[0][1])/S];}
    const l=Math.hypot(...q);return q.map(v=>v/l);}
  function exportPose(id,u){const D=typeof id==='string'?de(typeof MKD!=='undefined'?MKD[id]:null,id):id;if(!D)throw new Error('exportPose 3D: no existe el ejercicio '+id);
    u=u==null?0:u;const J=jointsAt(D,u),me=medir(D,u),r4=a=>a.map(x=>Math.round(x*1e4)/1e4);
    const seg={spine:[J.P,J.M],chest:[J.M,J.N],neck:[J.N,J.H],head:[J.N,J.H]};
    const REP={spine:[0,1,0],chest:[0,1,0],neck:[0,1,0],head:[0,1,0],upperArm:[0,-1,0],lowerArm:[0,-1,0],hand:[0,-1,0],upperLeg:[0,-1,0],lowerLeg:[0,-1,0],foot:[0,0,1]};
    for(const s of ['L','R']){seg['shoulder.'+s]=[J['C'+s],J['S'+s]];seg['upperArm.'+s]=[J['S'+s],J['E'+s]];seg['lowerArm.'+s]=[J['E'+s],J['W'+s]];seg['hand.'+s]=[J['W'+s],J['G'+s]];
      seg['upperLeg.'+s]=[J['H'+s],J['K'+s]];seg['lowerLeg.'+s]=[J['K'+s],J['A'+s]];seg['foot.'+s]=[J['L'+s],J['T'+s]];}
    /* la clavícula y los brazos de un lado sin mano (no agarran nada) quedan colgando */
    const ang={spine:['lumbar',LIM3.lumbar],chest:['dorsal',LIM3.dorsal],neck:['cuello',LIM3.cuello]};
    const out={id:D.id||'',u,vista:'3d',ejes:'X izquierda, Y arriba, Z adelante (glTF)',mPorU:+ESQ.M_POR_U.toFixed(5),raiz:{pos:r4(J.P),posM:r4(mul(J.P,ESQ.M_POR_U))},huesos:{}};
    const mundo={};
    for(const [nom,padre] of HUESOS3){let qw,dir;
      if(nom==='hips'){const z=nz(cross(J.left,J.pu));qw=qDeBase(J.left,J.pu,z);dir=J.pu;}
      else{const s=seg[nom];if(!s||!s[0]||!s[1])continue;dir=nz(sub(s[1],s[0]));const b=nom.split('.')[0],rep=b==='shoulder'?(nom.endsWith('L')?[1,0,0]:[-1,0,0]):REP[b];qw=ESQ.qDesde(rep,dir);}
      mundo[nom]=qw;const ql=padre&&mundo[padre]?ESQ.qMul(ESQ.qInv(mundo[padre]),qw):qw;const h={dir:r4(dir),q:r4(qw),qLocal:r4(ql)},sd=nom.slice(-1);
      if(ang[nom]){h.ang=+me[ang[nom][0]].toFixed(1);h.lim=ang[nom][1];}
      else if(nom.startsWith('shoulder.')){h.ang=+me[sd].pro.toFixed(1);h.lim=LIM3.pro;h.elev=+me[sd].elev.toFixed(1);}
      /* el brazo: su elevación respecto del tronco (0 colgando, 180 arriba), que vale en cualquier plano; la flexión en el plano del tronco va aparte (flex) */
      else if(nom.startsWith('upperArm.')&&me[sd].hombro!=null){h.ang=+angDeg(sub(J['E'+sd],J['S'+sd]),mul(J.up,-1)).toFixed(1);h.lim=[0,180];h.flex=+me[sd].hombro.toFixed(1);}
      else if(nom.startsWith('lowerArm.')&&me[sd].codo!=null){h.ang=+me[sd].codo.toFixed(1);h.lim=[0,(D.lim3&&D.lim3.codo)||LIM3.codo];}
      else if(nom.startsWith('upperLeg.')&&me[sd].cadera!=null){h.ang=+me[sd].cadera.toFixed(1);h.lim=[-LIM3.caderaExt,LIM3.caderaFlex];}
      else if(nom.startsWith('lowerLeg.')&&me[sd].rodilla!=null){h.ang=+me[sd].rodilla.toFixed(1);h.lim=[0,LIM3.rodilla];}
      out.huesos[nom]=h;}
    return out;}
  /* lo que ocupa el dibujo (para el visor y los tests: nada se sale de 0–120) */
  function caja(){return {x:2,y:2,w:116,h:116};}
  const DEFS={};
  /* el 3D de un ejercicio (por su definición de siempre, MKD[id]); null si no está en ON. El agarre sale de la definición de siempre */
  const IDS=new Map();
  const de=(D,id)=>{if(!D)return null;if(D.id&&DEFS[D.id]===D)return ON.includes(D.id)?D:null;if(!id){if(!IDS.has(D))IDS.set(D,typeof MKD!=='undefined'?Object.keys(MKD).find(k=>MKD[k]===D)||'':'');id=IDS.get(D);}
    if(!ON.includes(id)||!DEFS[id])return null;const d=DEFS[id];if(!d.id){d.id=id;if(!d.grip&&typeof MKD!=='undefined'&&MKD[id])d.grip=MKD[id].grip;}return d;};
  /* SW-13 (jefe): las articulaciones como se dibujan con la cámara recomendada, en el recuadro de 120 (para comparar dibujos) */
  function plano(D,u,cam){const cm=camara(cam||D.cam),v=vista(D,cm),J=jointsAt(D,u),o={};
    for(const k of ['P','N','H','SL','SR','EL','ER','WL','WR','GL','GR','HL','HR','KL','KR','AL','AR','TL','TR'])if(J[k]){const p=cm.pr(J[k],v.c);o[k]=[v.ox+p[0]*v.s,v.oy+p[1]*v.s];}return o;}
  return {ON,DEFS,de,svg,plano,svgCuadro,cuadroEls,joints,jointsAt,poseAt,camara,encuadre,check3,caja,musculos,L3,LIM3,medir,exportPose,HUESOS3,LUM,DOR};
})();
if(typeof module!=='undefined')module.exports=M3;
