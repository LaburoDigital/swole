/* El movimiento de la app en un solo lugar (v125). Reglas: nada aparece de golpe, todo crece desde donde se tocó y vuelve ahí, lo que se
   va deja su lugar y los vecinos se corren. Es element.animate con las curvas de app.css: se puede cortar a la mitad y nunca frena un toque.
   "Menos animaciones" (Perfil): nada. "Reducir movimiento" del celu: nada se desplaza, quedan fundidos cortos. */
const Mov=(()=>{
  const nada=()=>!!(db.settings&&db.settings.calm),poco=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CV={},cv=n=>CV[n]||(CV[n]=(getComputedStyle(document.documentElement).getPropertyValue('--e-'+n)||'').trim()||'ease-out');
  const anima=(el,k,ms,c,o)=>{try{return el.animate(k,Object.assign({duration:ms,easing:cv(c||'out'),fill:'backwards'},o||{}));}catch(e){return null;}};
  const caja=el=>{const r=recta(el);return{x:r.left,y:r.top,w:r.width,h:r.height,b:r.bottom};};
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
  /* la fila que quedó a medias debajo de la cabecera o de la barra de abajo: la copia se corta justo ahí, si no la tapa y al final salta */
  function tapado(v,r){if(!v.closest('#view'))return[0,0];const c=document.getElementById('cab'),n=document.getElementById('nav');return[c?Math.max(0,recta(c).bottom-r.y):0,n?Math.max(0,r.b-recta(n).top):0].map(x=>Math.min(x,r.h*.9));}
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
    h.getAnimations().forEach(a=>a.cancel());capa.querySelectorAll('.mov-c').forEach(x=>x.remove());h.style.animation='none';const f=caja(h),dy=r.y-f.y,[ar,ab]=tapado(v,r);
    anima(h,[de,{transform:'translateY('+dy+'px)',clipPath:recorte(f,{x:r.x,w:r.w,h:r.h-ab},st.borderTopLeftRadius).replace('inset(0px','inset('+ar.toFixed(1)+'px')}],ms,'sheet',{fill:'both'});
    [...h.children].forEach(x=>anima(x,[{opacity:1},{opacity:0,offset:.18},{opacity:0}],ms,'out',{fill:'both',easing:'linear'}));
    const fondo=h.parentElement;if(fondo.matches('.mback.full'))anima(fondo,[{backgroundColor:'transparent'},{backgroundColor:'transparent'}],ms,'out',{fill:'both'});
    const c=copia(v,r,st.backgroundColor,st.borderTopLeftRadius);c.style.top=r.y+'px';capa.appendChild(c);
    anima(c,[{transform:'translateY('+(-dy)+'px)',clipPath:'inset(0px 0px 0px 0px)'},{transform:'none',clipPath:ar||ab?'inset('+ar.toFixed(1)+'px 0px '+ab.toFixed(1)+'px 0px)':'inset(0px 0px 0px 0px)'}],ms,'sheet',{fill:'both'});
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
  const entra=(v,dir,dl)=>{if(!carga())fila(piezas(v).filter(x=>!dir||!x.matches('.seg')),dir?dir*34:0,dir?0:20,dl||(dir?45:0));};
  /* lo que había en la sección anterior se va para el otro lado mientras entra lo nuevo: sin esto quedaba un instante vacío */
  function piso(v){if(nada()||poco()||!v.children)return null;const l=[];for(const n of piezas(v)){if(n.matches('.seg'))continue;const r=n.getBoundingClientRect();if(r.top>innerHeight||l.length>7)break;if(r.bottom>0&&r.height)l.push({n,r});}return l;}
  function sale(l,dir){if(!l)return;const sc=document.getElementById('scroller');l.forEach(({n,r})=>{const c=copia(n,{x:r.left,w:r.width,h:r.height},'','');c.style.borderRadius='';c.style.top=r.top+'px';c.style.zIndex=1;sc.appendChild(c);
    const a=anima(c,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*26)+'px)'}],80,'out',{fill:'both',easing:'linear'});if(a)a.onfinish=()=>c.remove();else c.remove();});}
  /* otro paso de la misma ventana */
  function paso(h,dir){const b=h&&h.querySelector('.mbody');if(b)fila([...b.children].filter(x=>!x.matches('.stick')),(dir||1)*28,0);}

  /* ---- 7. antes y después: vecinos que se corren, lo nuevo crece, lo que se va se achica, la marca se desliza y los números giran ---- */
  const IDS=new WeakMap();let nid=0;const id=o=>{let i=IDS.get(o);if(!i)IDS.set(o,i='k'+(++nid));return i;};
  const segs=()=>[...document.querySelectorAll('.seg')].filter(s=>!s.closest('.leaving')).map(s=>{const b=[...s.children].filter(x=>x.tagName==='BUTTON');return{s,b,k:b.map(x=>x.dataset.a+x.dataset.v).join(),on:b.findIndex(x=>x.classList.contains('on'))};}).filter(x=>x.on>=0);
  /* las tarjetas sueltas de cada pantalla también se reconocen entre un dibujo y otro: por su clase propia o por su título */
  function nombra(root){if(root.id!=='view')return;const q={};root.querySelectorAll('.home-l>*,.home-r>*,.subview>*,:scope>*').forEach(x=>{if(x.dataset.k||x.matches('.home,.home-l,.home-r,.subview,.pg,.pg-cab,.seg,.field,.scroll-x,.ex-resto,#exres'))return;
      const c=[...x.classList].filter(y=>!/^(card|rv|in|row|lleno|por-dib|empty)$/.test(y))[0],pa=x.querySelector('[data-pasa]'),t=pa?pa.dataset.pasa.split(':')[0]:c||((x.querySelector('h3,b')||x).textContent||'').slice(0,28);x.dataset.k='t'+t+(q[t]=(q[t]||0)+1);});}
  function cosas(root){nombra(root);const m=new Map(),vh=innerHeight;let fin=null;/* de una lista larga se mide solo lo que está cerca */
    root.querySelectorAll('[data-k]').forEach(n=>{if(n.parentElement===fin||n.closest('.leaving'))return;const r=recta(n);if(r.top>=vh*1.5)fin=n.parentElement;else if(r.height&&r.bottom>-vh*.5){const p=n.parentElement.closest('[data-k]');m.set((p?p.dataset.k+'>':'')+n.dataset.k,{n,r,p});}});
    /* lo que viene después de la lista (botones, notas) también se corre */
    root.querySelectorAll('.mbody,.subview,.sess-in,.entry').forEach(c=>{const h=[...c.children];let u=-1;h.forEach((x,i)=>{if(x.matches('[data-k]')||x.querySelector('[data-k]'))u=i;});if(u<0)return;
      const pk=c.closest('[data-k]');h.slice(u+1).forEach((x,i,l)=>{if(x.matches('.stick,.sess-fin'))return;const r=recta(x);if(r.height&&r.top<vh*1.5)m.set((pk?pk.dataset.k:c.className)+'/'+(l.length-i),{n:x,r,p:pk});});});
    return m;}
  function antes(root){if(nada()||!root||!root.querySelectorAll)return null;
    const c=estados(root),e=root.querySelectorAll('.esq')[0];c.forEach(tinta);return{c,e:e?recta(e).top:null,p:paginas(root),b:[...root.querySelectorAll('.bar>i')].map(x=>parseFloat(x.style.width)||0),a:[...root.querySelectorAll('.lh-ring,.jt-ring svg,.fd-ring')].map(x=>(aro(x)||{}).v),m:cosas(root),s:segs(),n:[...root.querySelectorAll('[data-n]')].map(x=>x.textContent),w:[...root.querySelectorAll('.sw')].map(x=>x.classList.contains('on')),capa:!!document.querySelector('#modal>.mback:not(.leaving),#modal2>.mback:not(.leaving),#picker>.pick:not(.leaving)')};}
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
    if(!p){cambiados(root,a.c,estados(root));pasan(root,a.p);
      const br=[...root.querySelectorAll('.bar>i')];if(br.length===a.b.length)br.forEach((x,i)=>{const v=parseFloat(x.style.width)||0;if(v&&Math.abs(v-a.b[i])>.4)anima(x,[{transform:'scaleX('+(a.b[i]/v).toFixed(3)+')'},{transform:'none'}],480,'out',{delay:dl});});
      const ar=[...root.querySelectorAll('.lh-ring,.jt-ring svg,.fd-ring')].map(aro);if(ar.length===a.a.length)ar.forEach((x,i)=>{if(x&&a.a[i]!=null&&x.v!==a.a[i])gira(x,a.a[i],620);});}
    /* llegó lo que se estaba cargando: donde estaba el esqueleto, entra en fila */
    if(a.e!=null&&!root.querySelectorAll('.esq').length)fila([...root.querySelectorAll('.mbody>*,.pgrid>*,.lb>*')].filter(x=>recta(x).top>=a.e-6&&!x.querySelector('.lb')),0,14);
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
  /* ---- 8. profundidad: con una ventana encima, la pantalla de atrás se aleja un poco. Lo que se mide ahí adentro se pasa a su tamaño real ---- */
  let hz=0;const raiz=document.documentElement;
  function recta(n){const r=n.getBoundingClientRect(),a=document.getElementById('app');
    if(!a||!n.closest||performance.now()>hz&&!raiz.classList.contains('hondo')||!n.closest('#app'))return r;
    let z=1;try{z=new DOMMatrixReadOnly(getComputedStyle(a).transform).a||1;}catch(e){}if(z===1)return r;
    const cx=a.offsetWidth/2,cy=a.offsetHeight/2,x=cx+(r.left-cx)/z,y=cy+(r.top-cy)/z,w=r.width/z,h=r.height/z;return{left:x,top:y,width:w,height:h,right:x+w,bottom:y+h};}
  function fondo(on){if(raiz.classList.contains('hondo')===!!on)return;on=!!on&&!nada()&&!poco();if(raiz.classList.contains('hondo')===on)return;hz=performance.now()+600;raiz.classList.toggle('hondo',on);}

  /* ---- 9. lo que se dibuja: gráficos, aros, barras y el mapa de músculos se trazan cuando llegan a la pantalla, una sola vez por visita ---- */
  const DIB=new Set(),IO=('IntersectionObserver' in window)?new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;IO.unobserve(e.target);const f=e.target._dib;e.target._dib=null;if(f)f();}),{rootMargin:'0px 0px -6% 0px'}):null;
  const traza=(p,ms,dl)=>{let L=0;try{L=Math.ceil(p.getTotalLength());}catch(e){}if(L)anima(p,[{strokeDasharray:L+' '+L,strokeDashoffset:L},{strokeDasharray:L+' '+L,strokeDashoffset:0}],ms,'mov',{delay:dl||0});};
  const aro=n=>{const c=n.querySelector('.lh-fg');if(c)return{n:c,p:'strokeDashoffset',v:parseFloat(c.style.getPropertyValue('--off'))||0,cero:365};
    const j=n.querySelector('.jt-prog');if(j){const d=String(j.style.strokeDasharray).split(/[ ,]+/);return{n:j,p:'strokeDasharray',v:parseFloat(d[0])||0,cero:0,f:v=>v+' '+(parseFloat(d[1])||264)};}
    return n.matches('.fd-ring')?{n,p:'--fp',v:parseFloat(n.style.getPropertyValue('--fp'))||0,cero:0}:null;};
  const gira=(a,de,ms)=>{const f=a.f||(v=>v);anima(a.n,[{[a.p]:f(de)},{[a.p]:f(a.v)}],ms);};
  const PINTA={
    chart(n){const ln=n.querySelector('.ln'),ar=n.querySelector('.ar'),tr=n.querySelector('.tr'),pt=[...n.querySelectorAll('circle,.pr-dot')].filter(x=>!x.parentNode.closest('.pr-dot'));if(ln)traza(ln,820);
      if(ar)anima(ar,[{opacity:0},{opacity:0,offset:.4},{}],1000,'out',{easing:'linear'});if(tr)anima(tr,[{opacity:0},{}],420,'out',{delay:480});
      pt.forEach((c,i)=>anima(c,[{opacity:0,transform:'scale(.4)'},{}],240,'salto',{delay:90+640*i/Math.max(1,pt.length)}));},
    aro(n){const a=aro(n);if(a)gira(a,a.cero,1000);},
    bar(n){anima(n,[{transform:'scaleX(0)'},{transform:'none'}],620);},
    mapa(){}};
  const QUE='svg.chart,.lh-ring,.jt-ring svg,.fd-ring,.bar>i,svg.bm.live',tipo=n=>n.matches('.chart')?'chart':n.matches('.bm')?'mapa':n.tagName==='I'?'bar':'aro';
  function dibuja(root,capa,nuevo){if(!root||!root.querySelectorAll||!IO||nada()||poco()||carga())return;
    if(nuevo)[...DIB].forEach(k=>{if(k.startsWith(capa+'|'))DIB.delete(k);});const c={};
    root.querySelectorAll(QUE).forEach(n=>{if(n.closest('.leaving,.mov-c,.rv-bar,.restb'))return;const t=tipo(n),i=c[t]=(c[t]||0)+1,k=capa+'|'+t+'|'+(t==='chart'?n.dataset.pts||i:i);
      if(DIB.has(k)){if(t==='mapa')n.classList.add('ya');return;}
      n.classList.add('por-dib');n._dib=()=>{DIB.add(k);n.classList.remove('por-dib');PINTA[t](n);};IO.observe(n);});}

  /* ---- 10. lo que cambia de estado en su lugar: el filtro que se prende, el botón que pasa a "Entrando…", la tilde que se traza ---- */
  const CTRL='.chip[data-a],.day[data-a],.ib[data-a],.btn[data-a],.opt button,.sleep-o button,.ptile,.wkp-r,.fd-row[data-a],.set[data-k],.set .chk',prende=n=>/\b(on|ok|sel|ck|done|pri)\b/.test(n.className)||!!n.closest('.set.done');
  function estados(root){const m=new Map(),q={};root.querySelectorAll(CTRL).forEach(n=>{if(n.closest('.leaving,.mov-c')||m.size>90)return;const r=recta(n);if(!r.height||r.bottom<0||r.top>innerHeight)return;
      const d=n.dataset,b=[d.k,d.a,d.v,d.e,d.s,d.f].join('|'),k=b+'#'+(q[b]=(q[b]||0)+1);m.set(k,{n,r,on:prende(n)});});return m;}
  const tinta=x=>{const c=getComputedStyle(x.n);x.bg=c.backgroundColor;x.co=c.color;return x;};
  const tilde=n=>n.querySelectorAll('.ic path').forEach(p=>{if(/^M5 12\.5/.test(p.getAttribute('d')||''))traza(p,300,40);});
  function cambiados(root,a,b){b.forEach((x,k)=>{const o=a.get(k);if(!o)return;
      if(o.on!==x.on){anima(x.n,[{backgroundColor:o.bg,color:o.co},{}],220,'out',{easing:'ease'});if(x.on&&!x.n.matches('.set'))tilde(x.n);}
      if(!x.n.matches('.btn')||o.n===x.n||o.n.innerHTML===x.n.innerHTML||Math.abs(o.r.top-x.r.top)>2)return;
      /* el mismo botón dice otra cosa: lo de antes se funde encima */
      const c=copia(o.n,{x:o.r.left,w:o.r.width,h:o.r.height},o.bg,'');c.style.borderRadius='';c.style.top=o.r.top+'px';pone(root,c);
      const an=anima(c,[{opacity:1},{opacity:0}],180,'out',{fill:'both',easing:'linear'});if(an)an.onfinish=()=>c.remove();else c.remove();});}
  const pone=(root,c)=>{const v=root.id==='view';c.style.zIndex=v?1:'';(v?document.getElementById('scroller'):root).appendChild(c);};

  /* ---- 11. páginas: el mes, el día o el ejercicio siguiente entran desde su lado y lo anterior se va para el otro. data-pasa="nombre:número" ---- */
  const paginas=root=>[...root.querySelectorAll('[data-pasa]')].filter(n=>!n.closest('.leaving,.mov-c')).map(n=>{const p=n.dataset.pasa.split(':');return{n,k:p[0],v:+p[1],r:recta(n)};});
  function pasan(root,l){paginas(root).forEach(x=>{const o=l.find(y=>y.k===x.k);if(!o||o.v===x.v||!x.r.height||x.r.top>innerHeight)return;const d=x.v>o.v?1:-1;
      const c=copia(o.n,{x:o.r.left,w:o.r.width,h:o.r.height},'','');c.style.borderRadius='';c.style.top=o.r.top+'px';pone(root,c);
      const an=anima(c,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-d*24)+'px)'}],90,'out',{fill:'both',easing:'linear'});if(an)an.onfinish=()=>c.remove();else c.remove();
      anima(x.n,[{opacity:0,transform:'translateX('+d*36+'px)'},{opacity:1,transform:'none'}],320,'out',{delay:50});});}

  /* ---- 12. la barra de descanso y la del entreno suben desde el borde y se van por ahí ---- */
  function flota(el,html){const v=el.firstElementChild,r=v&&!html?v.getBoundingClientRect():null;el.innerHTML=html;if(nada())return;const p=poco();
    if(html&&!v)anima(el.firstElementChild,p?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(36px) scale(.94)'},{opacity:1,transform:'none'}],p?180:360,'sheet');
    else if(r&&r.height&&!document.querySelector('#sess>.leaving')){const c=copia(v,{x:r.left,w:r.width,h:r.height},'','');c.style.borderRadius='';c.style.top=r.top+'px';document.body.appendChild(c);
      const an=anima(c,[{opacity:1,transform:'none'},{opacity:0,transform:p?'none':'translateY(28px) scale(.96)'}],200,'in',{fill:'both'});if(an)an.onfinish=()=>c.remove();else c.remove();}}

  /* ---- 13. escenas: el tema nuevo se abre en un círculo desde el botón, Perfil desde tu foto y la app desde el logo ---- */
  const lejos=(x,y)=>Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)));
  /* sin View Transitions: en el iPhone instalado la foto de la barra perdía el desenfoque (v109). Un círculo del color nuevo tapa y se funde */
  function tema(f){const o=toma();if(!o||nada()||poco()){f();return;}const x=o.r.x+o.r.w/2,y=o.r.y+o.r.h/2,d=raiz.dataset,v=d.theme;
    d.theme=db.settings.theme;const c=document.createElement('div');c.className='tema-c';c.style.background=getComputedStyle(raiz).getPropertyValue('--bg');if(v)d.theme=v;else delete d.theme;document.body.appendChild(c);
    let ya=0;const sigue=()=>{if(ya++)return;f();const b=anima(c,[{opacity:1},{opacity:0}],240,'out',{fill:'both'});if(b)b.onfinish=()=>c.remove();else c.remove();setTimeout(()=>c.remove(),400);};
    const a=anima(c,[{clipPath:'circle(0px at '+x+'px '+y+'px)'},{clipPath:'circle('+lejos(x,y)+'px at '+x+'px '+y+'px)'}],320,'mov',{fill:'both'});if(a)a.onfinish=sigue;else sigue();setTimeout(sigue,420);}
  /* true si la pantalla se abrió desde la foto: entonces no hace falta la entrada en fila */
  function desdeFoto(){const o=O;if(!o||nada()||poco()||performance.now()-o.t>900||!o.n.matches('.avatar'))return false;const sc=document.getElementById('scroller'),s=sc.getBoundingClientRect(),x=Math.round(o.r.x+o.r.w/2-s.left),y=Math.round(o.r.y+o.r.h/2-s.top);
    return!!anima(sc,[{clipPath:'circle(12px at '+x+'px '+y+'px)'},{clipPath:'circle('+lejos(x,y)+'px at '+x+'px '+y+'px)'}],520,'sheet');}
  /* mientras está la pantalla de carga no se anima nada: se vería recién al irse */
  const carga=()=>{const s=document.getElementById('splash');return!!(s&&s.classList&&!s.classList.contains('out'));};
  function arranca(s){const v=document.getElementById('view'),l=s.querySelector('svg'),m=document.querySelector('.mark svg'),tapa=S.modal||S.m2||S.sessOpen||S.picker;s.classList.add('out');
    if(nada()||poco()||!l||!m||tapa||!l.animate){setTimeout(()=>s.remove(),300);if(!tapa)dibuja(v,'view',true);return;}
    s.classList.add('vuela');const a=l.getBoundingClientRect(),b=m.getBoundingClientRect(),t=s.querySelector('b'),ms=520;
    if(t)anima(t,[{opacity:1},{opacity:0}],120,'out',{fill:'both'});anima(m,[{opacity:0},{opacity:0,offset:.98},{opacity:1}],ms,'out',{easing:'linear'});
    anima(s,[{backgroundColor:getComputedStyle(s).backgroundColor},{backgroundColor:'transparent'}],260,'out',{fill:'both'});
    const f=anima(l,[{transform:'none'},{transform:'translate('+(b.left+b.width/2-a.left-a.width/2).toFixed(1)+'px,'+(b.top+b.height/2-a.top-a.height/2).toFixed(1)+'px) scale('+(b.width/a.width).toFixed(3)+')'}],ms,'sheet',{fill:'both'});
    if(f)f.onfinish=()=>s.remove();setTimeout(()=>s.remove(),ms+120);entra(v,0,90);countUp(v);dibuja(v,'view',true);}
  /* al soltar algo arrastrado va a su lugar desde donde quedó el dedo */
  const vuelveA=el=>{const t=el.style.transform;el.style.transform='';if(t&&!nada()&&!poco())anima(el,[{transform:t},{transform:'none'}],260,'sheet');};
  const salta=el=>{if(!nada()&&!poco()&&!carga())anima(el,[esc_(.7),esc_(1)],360,'salto');};
  return{piso,sale,abre,cierra,guarda,detras,relevo,entra,paso,antes,despues,cambia,marcas,segs,id,falta,poco,nada,recta,fondo,dibuja,flota,tema,desdeFoto,arranca,vuelveA,salta};
})();
