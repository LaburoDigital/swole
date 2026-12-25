// textos con contraste bajo: node contraste.js ANCHO ALTO [dark|light] [filtro]
const L=require('./lib'),{T,list}=require('./pantallas');const root=__dirname+'/../..',[,,W,H,theme='dark',filt='']=process.argv;
const chk=()=>{const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});const C={};
 const rgba=c=>{if(C[c])return C[c];cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return C[c]=[d[0],d[1],d[2],d[3]/255];};
 const over=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1),lum=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;});return .2126*f[0]+.7152*f[1]+.0722*f[2];},k=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);};
 const cols=s=>(s.match(/(?:rgba?|color|oklab|oklch|lab)\([^()]*\)|#[0-9a-f]{3,8}/gi)||[]);
 const out={},base=rgba(getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#000');
 const mid=document.elementFromPoint(innerWidth/2,innerHeight*.55),rt=mid&&mid.closest('#tour,#modal2,#modal,#picker,#sess')||document.body;
 const tw=document.createTreeWalker(rt,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(!n.nodeValue.trim())continue;const p=n.parentElement;if(!p||p.closest('svg,script,style,option,[aria-hidden=true],[disabled]'))continue;const r=p.getBoundingClientRect();if(!r.width||!r.height)continue;
  let op=1,ls=[],bad=false;for(let e=p;e;e=e.parentElement){const c=getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none'){bad=true;break;}op*=+c.opacity;const bg=rgba(c.backgroundColor);const im=c.backgroundImage;if(im.includes('url(')){bad=true;break;}if(im!=='none')ls.push(cols(im).map(rgba));if(bg[3]>0){ls.push([bg]);if(bg[3]>.99)break;}}
  if(bad||op<.3)continue;let bs=[base];ls.reverse().forEach(l=>{const o=[];bs.forEach(b=>l.forEach(x=>o.push(over(x,b))));bs=o.slice(0,60);});
  const cs=getComputedStyle(p),f=rgba(cs.color),fs=parseFloat(cs.fontSize),big=fs>=24||(fs>=18.6&&+cs.fontWeight>=700);const w=Math.min(...bs.map(b=>k(over([f[0],f[1],f[2],f[3]*op],b),b)));
  if(w<(big?3:4.5)){const key=p.tagName.toLowerCase()+'.'+String(p.className).trim().split(/\s+/).slice(0,3).join('.')+' < '+String(p.parentElement.className).split(' ').slice(0,2).join('.');if(!out[key]||out[key][0]>w)out[key]=[+w.toFixed(2),n.nodeValue.trim().slice(0,30),fs,cs.color];}}
 return out;};
(async()=>{const s=await L.serve(root),b=await L.browser(),seed=L.seed({theme}),all={};const q=list.filter(x=>!filt||new RegExp(filt).test(x[0]));
 const run=async()=>{const p=await L.page(b,s.port,+W,+H,seed,{rm:true});while(q.length){const [n,code,w]=q.shift();try{await p.boot(seed);await p.waitForTimeout(700);await p.evaluate(()=>{S.modal=null;render();});await p.evaluate('(()=>{'+T+code+'})()');await p.waitForTimeout(w||500);const r=await p.evaluate(chk);for(const k in r)if(!all[k]||all[k][0]>r[k][0])all[k]=r[k].concat(n);}catch(e){console.log('FALLO',n,e.message.slice(0,150));}}};
 await Promise.all([run(),run(),run(),run()]);Object.entries(all).sort((a,b)=>a[1][0]-b[1][0]).forEach(([k,v])=>console.log(v[0],k,'|',v.slice(1).join(' | ')));await b.close();s.close();})();
