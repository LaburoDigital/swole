// corre dentro de la página
module.exports=function(){
 const W=innerWidth,H=innerHeight,out=[];
 const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;for(let x=e;x;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<.02)return false;}return true;};
 const name=e=>{let s=e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):'');if(e.dataset&&e.dataset.a)s+='['+e.dataset.a+(e.dataset.v?'='+e.dataset.v.slice(0,20):'')+']';const t=(e.innerText||e.getAttribute('aria-label')||e.placeholder||'').trim().replace(/\s+/g,' ').slice(0,46);return s+(t?' "'+t+'"':'');};
 const mid=document.elementFromPoint(W/2,H*.55),root=mid&&(mid.closest('#tour,#modal2,#modal,#picker,#sess'))||document.body;
 const all=[...root.querySelectorAll('*')].filter(e=>!e.closest('svg')||e.tagName==='svg');
 const scx=e=>{for(let x=e.parentElement;x&&x!==document.documentElement;x=x.parentElement){const o=getComputedStyle(x).overflowX;if(o==='auto'||o==='scroll')return 'scroll';if((o==='hidden'||o==='clip')&&x!==document.body&&x.id!=='app'&&x.id!=='scroller')return 'clip';}return '';};
 const seen=new Set(),add=(k,e,x)=>{const s=k+' | '+name(e)+(x?' | '+x:'');if(!seen.has(s)){seen.add(s);out.push(s);}};
 // 1 fuera de pantalla
 for(const e of all){if(!vis(e))continue;const r=e.getBoundingClientRect();if((r.right>W+.6||r.left<-.6)&&!scx(e)&&!e.closest('.bgfx,[aria-hidden=true]'))add('FUERA',e,Math.round(r.left)+'..'+Math.round(r.right));}
 for(const e of all){if(e.closest('svg'))continue;const c=getComputedStyle(e);if((c.overflowX==='auto'||c.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+1&&vis(e)&&!e.matches('.scroll-x'))add('SCROLL-X',e,e.scrollWidth+'>'+e.clientWidth);}
 // 2 textos cortados / que se salen de su caja
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=tw.nextNode()){if(!n.nodeValue.trim())continue;const p=n.parentElement;if(!p||p.closest('svg,script,style,textarea,option,select')||!vis(p))continue;
   const rg=document.createRange();rg.selectNodeContents(n);const rs=[...rg.getClientRects()].filter(r=>r.width>0);if(!rs.length)continue;const L=Math.min(...rs.map(r=>r.left)),R=Math.max(...rs.map(r=>r.right)),T=Math.min(...rs.map(r=>r.top)),B=Math.max(...rs.map(r=>r.bottom));
   for(let x=p,i=0;x&&x!==root&&i<9;x=x.parentElement,i++){const c=getComputedStyle(x),r=x.getBoundingClientRect(),hid=/hidden|clip/.test(c.overflowX),hidY=/hidden|clip/.test(c.overflowY);if(/auto|scroll/.test(c.overflowX+c.overflowY)&&!(hid||hidY))break;
     const box=x.matches('button,.btn,.chip,.card,.tag,input,.pill,.ptile,.qtile,.seg');
     if((hid||box)&&(R>r.right+1||L<r.left-1)){add(hid?(c.textOverflow==='ellipsis'?'PUNTITOS':'CORTADO-X'):'SE-SALE-X',x,JSON.stringify(n.nodeValue.trim().slice(0,50))+' '+Math.round(Math.max(R-r.right,r.left-L))+'px');break;}
     if((hidY||box)&&(B-3>r.bottom||T+3<r.top)&&r.height>0){add(hidY?'CORTADO-Y':'SE-SALE-Y',x,JSON.stringify(n.nodeValue.trim().slice(0,50))+' '+Math.round(Math.max(B-r.bottom,r.top-T))+'px');break;}
     if(/scroll|auto/.test(c.overflowX))break;}
 }
 // 3 botones: tapados, chicos, encimados
 const I=all.filter(e=>e.matches('button,a[href],input:not([type=hidden]),select,textarea,[data-a][role=button]')&&vis(e)&&!e.disabled);
 const inX=e=>{const s=e.closest('.scroll-x');return !!s;};
 const rects=I.map(e=>e.getBoundingClientRect());
 I.forEach((e,i)=>{const r=rects[i];if((r.height<30||r.width<30)&&!e.matches('input[type=checkbox],input[type=radio],input[type=range]')&&!(e.tagName==='A'))add('CHICO',e,Math.round(r.width)+'x'+Math.round(r.height));
   for(let j=i+1;j<I.length;j++){const f=I[j];if(e.contains(f)||f.contains(e))continue;const q=rects[j],ox=Math.min(r.right,q.right)-Math.max(r.left,q.left),oy=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top);if(ox>2&&oy>2){const fx=x=>{for(;x&&x!==document.body;x=x.parentElement){const p=getComputedStyle(x).position;if(p==='fixed'||p==='sticky')return x;}return null;};if(fx(e)===fx(f)&&!inX(e)&&!inX(f))add('ENCIMADOS',e,'con '+name(f)+' '+Math.round(ox)+'x'+Math.round(oy));}}});
 const pos=[...document.querySelectorAll('*')].filter(e=>e.scrollTop>0||e.scrollLeft>0).map(e=>[e,e.scrollTop,e.scrollLeft]);
 for(const e of I){if(e.closest('.scroll-x')&&e.closest('.scroll-x').scrollWidth>W)e.scrollIntoView({block:'center',inline:'center',behavior:'instant'});else e.scrollIntoView({block:'center',behavior:'instant'});
   const r=e.getBoundingClientRect(),pts=[[.5,.5],[.5,.2],[.5,.8],[.15,.5],[.85,.5]];let bad=0,who=null;for(const[a,b]of pts){const x=r.left+r.width*a,y=r.top+r.height*b,h=document.elementFromPoint(x,y);if(!(h&&(h===e||e.contains(h)||(h.closest&&h.closest('label')&&h.closest('label').contains(e))||h.contains(e)&&h.tagName==='LABEL'))){if(h&&e.contains(h.closest('[data-a]')))continue;bad++;who=who||h;}}
   if(bad)add(bad>=3?'TAPADO':'TAPADO-PARTE',e,bad+'/5 por '+(who?name(who).slice(0,80):'nada (fuera de pantalla)'));}
 document.querySelectorAll('*').forEach(e=>{if(e.scrollTop>0&&!pos.some(q=>q[0]===e))e.scrollTop=0;});pos.forEach(([e,t,l])=>{e.scrollTop=t;e.scrollLeft=l;});
 if(document.documentElement.scrollTop||document.body.scrollTop)out.push('VENTANA SCROLLEADA');
 // 4 "undefined", NaN, etc
 const tx=root.innerText||'';const m=tx.match(/.{0,30}(undefined|NaN|\[object|null\b).{0,30}/);if(m)out.push('TEXTO RARO | '+m[0]);
 // 5 íconos en medio de un texto, íconos vacíos, controles sin estilo, botones de dos líneas
 for(const e of root.querySelectorAll('svg.ic')){if(!vis(e))continue;const p=e.parentElement,pd=getComputedStyle(p).display;if(!e.children.length||/undefined/.test(e.innerHTML))add('ICONO-VACIO',p,e.getAttribute('class'));
   if(/^(block|inline|inline-block|table-cell|list-item)$/.test(pd)&&getComputedStyle(e).display==='block'&&[...p.childNodes].some(n=>n!==e&&(n.textContent||'').trim()))add('ICONO-CORTA-TEXTO',p,pd);}
 for(const e of root.querySelectorAll('input,select,textarea')){if(!vis(e)||/checkbox|radio|range/.test(e.type))continue;const c=getComputedStyle(e);if(/inset|outset/.test(c.borderTopStyle))add('SIN-ESTILO',e,c.borderTopStyle);if(/mono/i.test(c.fontFamily))add('MONO',e);if(parseFloat(c.fontSize)<16)add('ZOOM-IOS',e,c.fontSize);}
 for(const e of root.querySelectorAll('.btn,.chip')){if(!vis(e))continue;const c=getComputedStyle(e),rg=document.createRange();rg.selectNodeContents(e);const tn=[...e.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());for(const t of tn){rg.selectNodeContents(t);const ys=new Set([...rg.getClientRects()].map(r=>Math.round(r.top)));if(ys.size>1)add('BOTON-2-LINEAS',e,ys.size+' en '+Math.round(e.getBoundingClientRect().width));}}
 return out;};