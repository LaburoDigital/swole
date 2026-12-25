/* poses que la app no tiene, para el video del personaje cansado (mismas unidades que js/macaco3d-ej.js) */
const nz=a=>{const l=Math.hypot(...a);return a.map(x=>x/l);},lados=f=>({L:f(1),R:f(-1)}),cam={yaw:40,pitch:10},eq=[{t:'piso',c:[0,0,0],r:26}];
const sent=s=>Object.assign({P:[0,5.6,-3],up:nz([0,1,.18+s]),fwd:[0,0,1],head:nz([0,.55,.85+s]),columna:{lumbar:8,dorsal:26},pelvis:-15,escapulas:{pro:14,elev:-4}},lados(m=>({A:[m*7,1.8,24],pie:[m*.12,0,1],rodilla:[m*.25,1,.3],G:[m*5.5,17.5,20.5],codo:[m*1,-.5,-.2]})));
const dor=s=>Object.assign({P:[0,5.4,0],up:nz([0,.0+s,-1]),fwd:[0,1,0],head:nz([.12,.1,-1]),face:nz([.35,1,0]),columna:{lumbar:0,dorsal:0}},lados(m=>({A:[m*7.5,3.4,38.2],pie:[m*.55,1,.35],rodilla:[m*.35,1,0],G:[m*16.5,3.2,-4.5],codo:[m*1,-.1,-.2]})));
const par=s=>Object.assign({P:[0,40.6,-.5],up:nz([0,1,.02]),fwd:[0,0,1],head:nz([0,1,.05+s]),columna:{lumbar:0,dorsal:4}},lados(m=>({A:[m*6.5,1.8,0],pie:[m*.22,0,1],rodilla:[m*.15,0,1],G:[m*12.5,37.5+s*8,3],codo:[m*.6,-.2,-1]})));
module.exports={
 sentado:{cam,eq,A:sent(0),B:sent(.05)}, dormido:{cam,eq,A:dor(0),B:dor(.02)}, parado:{cam,eq,A:par(0),B:par(.04)},
 levanta:{cam,eq,A:dor(0),fases:[Object.assign({u:.34},{P:[0,5.6,-2],up:nz([0,1,-.05]),fwd:[0,0,1],head:nz([0,1,.25]),columna:{lumbar:4,dorsal:16}},lados(m=>({A:[m*7.5,1.8,18],pie:[m*.2,0,1],rodilla:[m*.3,1,.3],G:[m*13,8,12],codo:[m*1,-.5,-.6]}))),
  Object.assign({u:.62},{P:[0,17,2],up:nz([0,.8,.62]),fwd:[0,0,1],head:nz([0,1,.4]),columna:{lumbar:4,dorsal:8}},lados(m=>({A:[m*7.5,1.8,9],pie:[m*.2,0,1],rodilla:[m*.35,0,1],G:[m*10,22,30],codo:[m*1,-.5,-.3]})))],
  B:Object.assign({},par(0),{P:[0,40.6,8.5]},lados(m=>({A:[m*7.5,1.8,9],pie:[m*.2,0,1],rodilla:[m*.2,0,1],G:[m*12.5,37.5,12],codo:[m*.6,-.2,-1]})))}};
