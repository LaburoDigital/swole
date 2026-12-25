/* El movimiento de la app en un solo lugar (v125). Reglas: nada aparece de golpe, todo crece desde donde se tocó y vuelve ahí, lo que se
   va deja su lugar y los vecinos se corren. Es element.animate con las curvas de app.css: se puede cortar a la mitad y nunca frena un toque.
   "Menos animaciones" (Perfil): nada. "Reducir movimiento" del celu: nada se desplaza, quedan fundidos cortos. */
const Mov=(()=>{
  const nada=()=>!!(db.settings&&db.settings.calm),poco=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CV={},cv=n=>CV[n]||(CV[n]=(getComputedStyle(document.documentElement).getPropertyValue('--e-'+n)||'').trim()||'ease-out');
  const anima=(el,k,ms,c,o)=>{try{return el.animate(k,Object.assign({duration:ms,easing:cv(c||'out'),fill:'backwards'},o||{}));}catch(e){return null;}};
  const caja=el=>{const r=el.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height,b:r.bottom};};
  let hasta=0;/* mientras una ventana crece, lo pesado (el muñeco 3D) espera: si no, la animación se traba en el celu */
  const falta=()=>Math.max(0,hasta-performance.now());

  /* ---- cada botón y cada tarjeta se puede volver a encontrar después de redibujar ---- */
  const RAIZ='#picker,#modal2,#modal,#sess,#pill,#view,#nav,#cab';
  function clave(el){const r=el.closest(RAIZ),d=el.dataset;if(!d||!d.a)return null;
    return{raiz:r?'#'+r.id:'body',q:['a','v','e','s'].filter(k=>d[k]!=null).map(k=>'[data-'+k+'="'+CSS.escape(d[k])+'"]').join('')};}
  const vuelve=k=>{if(!k)return null;const n=[...document.querySelectorAll(k.raiz+' '+k.q)].find(x=>!x.closest('.leaving'));return n&&k.sube?n.closest(k.sube):n;};

  /* ---- 1. el toque: se hunde y vuelve. En el iPhone un toque corto no llegaba a mostrar :active, y al redibujar se perdía el botón ---- */
  const ES=typeof CSS!=='undefined'&&CSS.supports&&CSS.supports('scale','1'),esc_=(v)=>ES?{scale:String(v)}:{transform:'scale('+v+')'};
  let P=null,O=null;
  const NO='.mback,.wkp-d,input,select,textarea,a,[data-a="act"],.lnk,:disabled';
  document.addEventListener('pointerdown',e=>{
    if(e.button>0||nada()||poco())return;const el=e.target.closest('[data-a]');if(!el||el.matches(NO))return;
    const w=el.offsetWidth||60,s=w>240?.965:w>110?.945:.88;clearTimeout(P&&P.t);
    P={el,k:clave(el),s,a:anima(el,[esc_(1),esc_(s)],130,'out',{fill:'both'})};},{capture:true,passive:true});
  function suelta(toco){const p=P;if(!p)return;P=null;clearTimeout(p.t);const v=p.el.isConnected?p.el:vuelve(p.k);
    let ya=1;try{const c=getComputedStyle(p.el);ya=ES?parseFloat(c.scale)||1:1;}catch(e){}if(p.a)p.a.cancel();if(!v)return;
    if(toco)anima(v,[Object.assign(esc_(ya),{easing:cv('out')}),Object.assign(esc_(p.s),{offset:.24,easing:cv('salto')}),esc_(1)],380);
    else anima(v,[esc_(ya),esc_(1)],220);}
  document.addEventListener('pointerup',()=>{if(P)P.t=setTimeout(()=>suelta(false),70);},{capture:true,passive:true});
  document.addEventListener('pointercancel',()=>suelta(false),{capture:true,passive:true});

  /* ---- 2. de dónde sale: lo último que se tocó. Editar una rutina sale de su tarjeta, no del botón ---- */
  const SUBE={editR:'.card',exMenu:'.entry',editLog:'.row'};
  document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');O=null;if(!el||el.matches('.mback'))return;
    const a=el.dataset.a,k=clave(el),su=SUBE[a]&&el.closest(SUBE[a]);if(su)k.sube=SUBE[a];const n=su||(a==='exInfo'&&el.closest('.entry')?el.closest('.row'):el);if(!su&&n!==el)k.sube='.row';
    const r=caja(n);if(r.w)O={n,k,r,t:performance.now(),rd:getComputedStyle(n).borderTopLeftRadius,bg:getComputedStyle(n).backgroundColor};
    /* corre después de la acción: el botón ya puede ser otro nodo */
    if(P)setTimeout(()=>suelta(true),0);},true);
  function toma(){const o=O;O=null;return o&&performance.now()-o.t<900?o:null;}
  const visible=r=>r.w>0&&r.h>0&&r.b>40&&r.y<innerHeight-24;
  /* una copia de lo tocado viaja con la ventana y se funde con ella */
  function copia(n,r,bg,rd){const solo=!!n.closest('#nav')||r.h>innerHeight*.7,c=solo?document.createElement('div'):n.cloneNode(true);c.classList.add('mov-c');c.setAttribute('aria-hidden','true');c.removeAttribute('data-a');
    c.querySelectorAll('[id],[data-a],[data-m3d]').forEach(x=>{x.removeAttribute('id');x.removeAttribute('data-a');x.removeAttribute('data-m3d');});
    c.style.cssText+=';left:'+r.x+'px;width:'+r.w+'px;height:'+r.h+'px;border-radius:'+(rd||'20px')+(bg&&bg!=='rgba(0, 0, 0, 0)'?';background-color:'+bg:'');return c;}
  const recorte=(f,r,rd)=>'inset(0px '+Math.max(0,f.x+f.w-r.x-r.w).toFixed(1)+'px '+Math.max(0,f.h-r.h).toFixed(1)+'px '+Math.max(0,r.x-f.x).toFixed(1)+'px round '+(rd||'20px')+')';
  const llano=h=>{const b=getComputedStyle(h);return 'inset(0px 0px 0px 0px round '+[b.borderTopLeftRadius,b.borderTopRightRadius,b.borderBottomRightRadius,b.borderBottomLeftRadius].join(' ')+')';};
  const APARTE='.cmd,.carta-sheet',FONDO='.onb,.wel,.recap,.carta-back';

  /* ---- 3. la ventana crece desde lo que se tocó ---- */
  function abre(capa,h){if(!h||nada()||!h.animate||h.matches(APARTE)||h.closest(FONDO))return;
    const o=toma();capa._or=null;
    if(poco()){h.style.animation='none';anima(h,[{opacity:0},{opacity:1}],180);return;}
    if(!o)return;h.style.animation='none';const f=caja(h);if(!f.w||!visible(o.r)){h.style.animation='';return;}
    capa._or=o.k;const dy=o.r.y-f.y,ms=440;hasta=performance.now()+ms+30;
    const fondo=h.parentElement;if(fondo.matches('.mback.full'))anima(fondo,[{backgroundColor:'transparent'},{backgroundColor:'transparent',offset:.85},{}],ms);
    anima(h,[{transform:'translateY('+dy+'px)',clipPath:recorte(f,o.r,o.rd)},{transform:'translateY(0px)',clipPath:llano(h)}],ms,'sheet').id='abre';
    [...h.children].forEach(x=>anima(x,[{opacity:0},{opacity:0,offset:.12},{opacity:1,offset:.42},{opacity:1}],ms,'out',{easing:'linear'}));
    const c=copia(o.n,o.r,o.bg,o.rd);c.style.top=f.y+'px';capa.appendChild(c);
    anima(c,[{transform:'translateY('+dy+'px)'},{transform:'translateY(0px)'}],ms,'sheet');
    const a=anima(c,[{opacity:1},{opacity:0}],100,'out',{fill:'both',easing:'linear'});if(a)a.onfinish=()=>c.remove();else c.remove();
    const v=vuelve(o.k);if(v)anima(v,[{opacity:0},{opacity:0,offset:.6},{opacity:1}],ms,'out',{easing:'linear'});}

  /* ---- 4. y vuelve a su lugar. Devuelve cuánto tarda, o 0 si sale como siempre (para abajo) ---- */
  function cierra(capa,h,sesion){if(!h||nada()||!h.animate||h.matches(APARTE)||h.closest(FONDO))return 0;const k=capa._or;capa._or=null;
    if(poco()){anima(h,[{opacity:1},{opacity:0}],150,'out',{fill:'both'});return 150;}
    /* si la bajó con el dedo, sigue para abajo */
    if((!k&&!sesion)||h.style.transform)return 0;
    /* la barra del entreno todavía se está acomodando: se mide donde va a quedar */
    const dk=sesion&&document.getElementById('dock');if(dk){dk.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{dk.style.transition='';}));}
    const v=sesion?['#pill','#view','#nav'].map(q=>document.querySelector(q+' [data-a="sessOpen"]')).find(x=>x&&visible(caja(x))):vuelve(k);
    if(!v)return 0;const r=caja(v);if(!visible(r))return 0;
    const cs=getComputedStyle(h),de={transform:cs.transform==='none'?'translateY(0px)':cs.transform,clipPath:cs.clipPath&&cs.clipPath!=='none'?cs.clipPath:llano(h)},st=getComputedStyle(v),ms=300;
    h.getAnimations().forEach(a=>a.cancel());capa.querySelectorAll('.mov-c').forEach(x=>x.remove());h.style.animation='none';const f=caja(h),dy=r.y-f.y;
    anima(h,[de,{transform:'translateY('+dy+'px)',clipPath:recorte(f,r,st.borderTopLeftRadius)}],ms,'sheet',{fill:'both'});
    [...h.children].forEach(x=>anima(x,[{opacity:1},{opacity:0,offset:.18},{opacity:0}],ms,'out',{fill:'both',easing:'linear'}));
    const fondo=h.parentElement;if(fondo.matches('.mback.full'))anima(fondo,[{backgroundColor:'transparent'},{backgroundColor:'transparent'}],ms,'out',{fill:'both'});
    const c=copia(v,r,st.backgroundColor,st.borderTopLeftRadius);c.style.top=r.y+'px';capa.appendChild(c);
    anima(c,[{transform:'translateY('+(-dy)+'px)'},{transform:'none'}],ms,'sheet',{fill:'both'});
    /* primero se va lo de la ventana y recién ahí aparece la tarjeta: nunca los dos textos encimados */
    anima(c,[{opacity:0},{opacity:0,offset:.16},{opacity:1,offset:.4},{opacity:1}],ms,'out',{fill:'both',easing:'linear'});
    anima(v,[{opacity:0},{opacity:0}],ms);return ms;}

  /* ---- 5. una ventana reemplaza a otra en el mismo lugar: la de antes queda quieta debajo (o se achica encima) hasta que termina ---- */
  function detras(capa,vieja,arriba){if(!vieja||nada()||poco()||!vieja.animate)return null;const st=vieja._st||0;vieja.classList.add('leaving','mov-f');vieja.setAttribute('aria-hidden','true');
    const nueva=[...capa.children].find(x=>x!==vieja);capa.appendChild(vieja);[vieja,...vieja.querySelectorAll('.msheet')].forEach(x=>{if(x._st)x.scrollTop=x._st;});if(st)vieja.scrollTop=st;
    const z=parseInt(getComputedStyle(nueva||vieja).zIndex)||60;vieja.style.zIndex=arriba?z+1:z-1;return vieja;}
  const guarda=x=>{if(x){x._st=x.scrollTop;x.querySelectorAll('.msheet').forEach(m=>{m._st=m.scrollTop;});}return x;};
  /* lista -> ficha y ficha -> lista adentro del selector */
  function relevo(capa,vieja,nueva,vuelta){if(!vieja||!nueva)return;
    if(poco()&&!nada()){anima(nueva,[{opacity:0},{opacity:1}],180);return;}
    const k=capa._or;if(!detras(capa,vieja,vuelta))return;let ms=0;
    if(vuelta){capa._or=capa._fila;const o=capa._ent;ms=cierra(capa,vieja);capa._or=o||null;if(!ms){anima(vieja,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(40px)'}],ms=200,'out',{fill:'both'});}}
    else{capa._ent=k;abre(capa,nueva);capa._fila=capa._or;capa._or=k;ms=450;if(!capa._fila)anima(nueva,[{opacity:0,transform:'translateX(40px)'},{opacity:1,transform:'none'}],280);}
    setTimeout(()=>vieja.remove(),ms+10);}

  /* ---- 6. entrar en fila: los primeros de la pantalla, cada vez más juntos ---- */
  const espera=i=>Math.round(160*(1-Math.pow(.8,i)));
  function piezas(v){const o=[];const ab=x=>{if(x.matches('.subview,.home-l,.home-r,.exgrid,.gap,.dlist'))[...x.children].forEach(ab);else if(!x.matches('.pg,.pg-cab,.rv'))o.push(x);};[...v.children].forEach(ab);return o;}
  function fila(l,dx,dy,dl){if(nada())return;let i=0;const p=poco();
    for(const x of l){if(i>=12)break;const r=x.getBoundingClientRect();if(r.bottom<0||!r.height)continue;if(r.top>innerHeight)break;
      if(p)anima(x,[{opacity:0},{opacity:1}],180);else anima(x,[{opacity:0,transform:'translate('+(dx||0)+'px,'+(dy||0)+'px) scale(.97)'},{opacity:1,offset:.55},{opacity:1,transform:'none'}],380,'out',{delay:(dl||0)+espera(i)});i++;}}
  /* dir: 0 = otra pestaña (sube), 1 y -1 = sección de al lado (entra desde ese lado) */
  const entra=(v,dir)=>fila(piezas(v).filter(x=>!dir||!x.matches('.seg')),dir?dir*34:0,dir?0:20,dir?45:0);
  /* lo que había en la sección anterior se va para el otro lado mientras entra lo nuevo: sin esto quedaba un instante vacío */
  function piso(v){if(nada()||poco()||!v.children)return null;const l=[];for(const n of piezas(v)){if(n.matches('.seg'))continue;const r=n.getBoundingClientRect();if(r.top>innerHeight||l.length>7)break;if(r.bottom>0&&r.height)l.push({n,r});}return l;}
  function sale(l,dir){if(!l)return;const sc=document.getElementById('scroller');l.forEach(({n,r})=>{const c=copia(n,{x:r.left,w:r.width,h:r.height},'','');c.style.borderRadius='';c.style.top=r.top+'px';c.style.zIndex=1;sc.appendChild(c);
    const a=anima(c,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*26)+'px)'}],80,'out',{fill:'both',easing:'linear'});if(a)a.onfinish=()=>c.remove();else c.remove();});}
  /* otro paso de la misma ventana */
  function paso(h,dir){const b=h&&h.querySelector('.mbody');if(b)fila([...b.children].filter(x=>!x.matches('.stick')),(dir||1)*28,0);}

  /* ---- 7. antes y después: vecinos que se corren, lo nuevo crece, lo que se va se achica, la marca se desliza y los números giran ---- */
  const IDS=new WeakMap();let nid=0;const id=o=>{let i=IDS.get(o);if(!i)IDS.set(o,i='k'+(++nid));return i;};
  const segs=()=>[...document.querySelectorAll('.seg')].filter(s=>!s.closest('.leaving')).map(s=>{const b=[...s.children].filter(x=>x.tagName==='BUTTON');return{s,b,k:b.map(x=>x.dataset.a+x.dataset.v).join(),on:b.findIndex(x=>x.classList.contains('on'))};}).filter(x=>x.on>=0);
  function cosas(root){const m=new Map(),vh=innerHeight;
    root.querySelectorAll('[data-k]').forEach(n=>{if(n.closest('.leaving'))return;const r=n.getBoundingClientRect();if(r.height&&r.bottom>-vh*.5&&r.top<vh*1.5){const p=n.parentElement.closest('[data-k]');m.set((p?p.dataset.k+'>':'')+n.dataset.k,{n,r,p});}});
    /* lo que viene después de la lista (botones, notas) también se corre */
    root.querySelectorAll('.mbody,.subview,.sess-in,.entry').forEach(c=>{const h=[...c.children];let u=-1;h.forEach((x,i)=>{if(x.matches('[data-k]')||x.querySelector('[data-k]'))u=i;});if(u<0)return;
      const pk=c.closest('[data-k]');h.slice(u+1).forEach((x,i,l)=>{if(x.matches('.stick,.sess-fin'))return;const r=x.getBoundingClientRect();if(r.height&&r.top<vh*1.5)m.set((pk?pk.dataset.k:c.className)+'/'+(l.length-i),{n:x,r,p:pk});});});
    return m;}
  function antes(root){if(nada()||!root||!root.querySelectorAll)return null;
    return{m:cosas(root),s:segs(),n:[...root.querySelectorAll('[data-n]')].map(x=>x.textContent),w:[...root.querySelectorAll('.sw')].map(x=>x.classList.contains('on')),capa:!!document.querySelector('#modal>.mback:not(.leaving),#modal2>.mback:not(.leaving),#picker>.pick:not(.leaving)')};}
  function despues(root,a){if(!a||nada())return;const p=poco(),dl=a.capa&&!(S.modal||S.m2||S.picker)?130:0,b=cosas(root),nuevos=[];
    b.forEach((x,k)=>{const o=a.m.get(k);
      if(!o){if(x.r.top<innerHeight&&!(x.p&&!a.m.has(x.p.dataset.k)))nuevos.push(x);return;}
      if(p)return;let dx=o.r.left-x.r.left,dy=o.r.top-x.r.top;
      /* si la tarjeta de afuera ya se corre, adentro solo la diferencia */
      const q=x.p&&b.get(x.p.dataset.k),qo=x.p&&a.m.get(x.p.dataset.k);if(q&&qo){dx-=qo.r.left-q.r.left;dy-=qo.r.top-q.r.top;}
      if(Math.abs(dx)>1||Math.abs(dy)>1)anima(x.n,[{transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)'},{transform:'none'}],360,'sheet',{delay:dl});
      const g=x.r.height-o.r.height;if(g>4&&!x.p&&x.n.matches('.card'))anima(x.n,[{clipPath:'inset(0px 0px '+g.toFixed(1)+'px 0px round 24px)'},{clipPath:'inset(0px 0px 0px 0px round 24px)'}],360,'sheet',{delay:dl});});
    if(nuevos.length>3)fila(nuevos.map(x=>x.n),0,18,dl);
    else nuevos.forEach(x=>anima(x.n,p?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],340,'out',{delay:dl+70}));
    /* lo que se fue: su copia se achica en el lugar donde estaba */
    const idos=[...a.m].filter(([k,o])=>!b.has(k)&&!k.includes('/')&&o.r.bottom>0&&o.r.top<innerHeight&&!(o.p&&!b.has(o.p.dataset.k)));
    if(!p&&idos.length&&idos.length<4)idos.forEach(([,o])=>{const c=copia(o.n,{x:o.r.left,w:o.r.width,h:o.r.height},'','');c.style.borderRadius='';c.style.top=o.r.top+'px';c.style.zIndex=root.id==='view'?1:'';(root.id==='view'?document.getElementById('scroller'):root).appendChild(c);
      const an=anima(c,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.88)'}],200,'out',{delay:dl,fill:'both'});if(an)an.onfinish=()=>c.remove();else c.remove();});
    /* interruptores y números */
    const w=[...root.querySelectorAll('.sw')];if(!p&&w.length===a.w.length)w.forEach((x,i)=>{const on=x.classList.contains('on');if(on!==a.w[i])try{x.animate([{transform:'translateX('+(on?0:18)+'px)'},{transform:'translateX('+(on?18:0)+'px)'}],{duration:260,easing:cv('salto'),pseudoElement:'::after'});}catch(e){}});
    const n=[...root.querySelectorAll('[data-n]')];if(!p&&n.length===a.n.length)n.forEach((x,i)=>{if(x.textContent!==a.n[i])giraNum(x,a.n[i]);});
    marcas(a.s);}
  /* la marca de lo elegido se estira hacia el lado nuevo: primero llega el borde de adelante y después el de atrás */
  function marcas(l){if(!l||nada()||poco())return;segs().forEach(x=>{const o=l.find(y=>y.k===x.k);if(!o||o.on===x.on)return;
      const s=x.s.getBoundingClientRect(),q=i=>{const r=x.b[i].getBoundingClientRect();return[r.left-s.left,s.right-r.right,r.top-s.top,s.bottom-r.bottom];},A=q(o.on),B=q(x.on),der=x.on>o.on;if(Math.abs(A[2]-B[2])>4||!s.width)return;
      const f=(u,w)=>'inset('+B[2]+'px '+(A[1]+(B[1]-A[1])*(der?u:w)).toFixed(1)+'px '+B[3]+'px '+(A[0]+(B[0]-A[0])*(der?w:u)).toFixed(1)+'px round 99px)',on=x.b[x.on],m=document.createElement('i');
      x.s.querySelectorAll('.seg-m').forEach(y=>y.remove());m.className='seg-m';m.style.background=getComputedStyle(on).backgroundColor;x.s.classList.add('mueve');x.s.prepend(m);
      const an=anima(m,[{clipPath:f(0,0)},{clipPath:f(.88,.3),offset:.4},{clipPath:f(1,1)}],380,'out',{fill:'both'}),fin=()=>{m.remove();if(!x.s.querySelector('.seg-m'))x.s.classList.remove('mueve');};if(an)an.onfinish=fin;else fin();});}
  /* cada cifra gira desde la que había hasta la nueva */
  function giraNum(el,de){const txt=el.textContent;if(el.children.length||!/\d/.test(txt)||!/\d/.test(de||''))return;const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    const D=[...de].filter(c=>/\d/.test(c)).reverse(),tot=(txt.match(/\d/g)||[]).length;let k=0;
    el.innerHTML=[...txt].map(c=>{if(!/\d/.test(c))return esc(c);const j=tot-1-k,v=D[j]||0;k++;return '<var class="odo" style="--de:'+v+';--d:'+c+';--k:'+j+'">'+c+'<i aria-hidden="true">'+[0,1,2,3,4,5,6,7,8,9].map(n=>'<u>'+n+'</u>').join('')+'</i></var>';}).join('');
    setTimeout(()=>{if(el.isConnected)el.textContent=txt;},560+k*40);}
  /* cambia algo de una lista ya dibujada */
  function cambia(root,f){const a=antes(root);f();despues(root,a);}
  return{piso,sale,abre,cierra,guarda,detras,relevo,entra,paso,antes,despues,cambia,marcas,id,falta,poco,nada};
})();
