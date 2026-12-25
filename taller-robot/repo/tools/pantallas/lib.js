const http=require('http'),fs=require('fs'),path=require('path');
const {chromium,webkit}=require('playwright-core');const WK=!!process.env.WK;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
exports.serve=(r0)=>{const root=path.resolve(r0);return new Promise(r=>{const s=http.createServer((q,a)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
  if(!f.startsWith(path.resolve(root))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){a.writeHead(404);return a.end();}
  a.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(a);});s.listen(0,()=>r({port:s.address().port,close:()=>s.close()}));});};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
exports.D=D;
exports.seed=(o={})=>{let n=0;const id=()=>'q'+(++n);const S=(kg,reps,k)=>Array.from({length:k},()=>({kg,reps,done:true}));
 const logs=[];for(let i=1;i<=24;i++){const w=i%3;const e=w===0?[['squat',100-i,6],['legpress',160-i,10]]:w===1?[['bench',82.5-i*.5,6],['ohp',50-i*.5,8]]:[['deadlift',130-i,5],['pullup',0,9]];
   logs.push({id:id(),date:D(-i*2),name:['Piernas pesadas','Empuje: pecho, hombro y tríceps','Tirón'][w],dur:62+i,t:Date.now()-i*2*864e5,entries:e.map(x=>({ex:x[0],sets:S(x[1],x[2],4)})),prs:i<4?[e[0][0]]:[]});}
 const weights=[];for(let i=0;i<20;i++)weights.push({date:D(-i*4),kg:Math.round((78.4-i*.15)*10)/10});
 const creatine={},water={};for(let i=0;i<15;i++){if(i%4)creatine[D(-i)]=1;water[D(-i)]=4+i%5;}
 const dow=new Date().getDay();
 return {v:1,profile:{sex:'m',age:17,height:178,weight:78.4,goal:'bulk',nick:'Prueba',sports:['futbol','gym'].slice(0,1),week:{1:{gym:'solo'},3:{gym:'solo',act:''},5:{gym:'solo'},2:{act:'ent:futbol',gym:''},6:{act:'par:futbol',gym:''}},activity:'auto',trains:1},
  routines:[{id:'r1',name:'Empuje: pecho, hombro y tríceps',days:[1,dow],since:D(-20),rest:120,min:65,items:[{ex:'bench',sets:4,reps:6},{ex:'ohp',sets:3,reps:8},{ex:'incbench',sets:3,reps:10},{ex:'lateral',sets:3,reps:15}]},
   {id:'r2',name:'Piernas pesadas',days:[3],since:D(-20),rest:150,items:[{ex:'squat',sets:5,reps:5},{ex:'legpress',sets:3,reps:10}]},{id:'r3',name:'Tirón',days:[5],since:D(-20),rest:90,items:[{ex:'deadlift',sets:3,reps:5},{ex:'pullup',sets:4,reps:8}]}],
  customEx:[],plan:{},logs,weights,creatine,water,settings:{theme:o.theme||'dark',look2:1,welcomed:1,tourSeen:1,rest:90,remind:{on:false,time:'09:00'},lastRemind:'',gen:{goals:['hip'],eq:'gym',lvl:'int',min:60}},active:null,clock:{},del:{},ach:{},
  tests:[{id:id(),date:D(-3),ex:'bench',kg:90,reps:3},{id:id(),date:D(-9),ex:'squat',kg:120,reps:2}],goals:[{id:id(),ex:'bench',L:9,v0:80,since:D(-30)}],
  meas:[{date:D(-30),cintura:80,pecho:100},{date:D(-1),cintura:79,pecho:102}],
  meals:[{id:id(),date:D(0),m:'des',n:'Avena',g:60,fid:'avena',k:230,p:8,c:40,f:4},{id:id(),date:D(0),m:'alm',n:'Milanesa de carne con puré de papas y ensalada',g:350,k:780,p:42,c:60,f:38},{id:id(),date:D(-1),m:'cen',n:'Pechuga de pollo',g:200,k:330,p:62,c:0,f:7}],foods:[]};};
/* Navegadores: en Windows usa Edge; en Linux/Mac, el Chromium de Playwright (o la ruta en CHROMIUM). WK=1 usa el motor de Safari:
   el que haya en ms-playwright, o la ruta en WEBKIT. */
const wkExe=()=>{if(process.env.WEBKIT)return process.env.WEBKIT;const b=process.env.LOCALAPPDATA&&path.join(process.env.LOCALAPPDATA,'ms-playwright');if(!b||!fs.existsSync(b))return;const v=fs.readdirSync(b).filter(x=>/^webkit-\d+$/.test(x)).sort().pop();return v&&path.join(b,v,'Playwright.exe');};
exports.WK=WK;exports.browser=()=>{const e=WK?wkExe():process.env.CHROMIUM,o=e?{executablePath:e}:{};return WK?webkit.launch(o):chromium.launch(e||process.platform!=='win32'?o:{channel:'msedge'});};
exports.page=async(b,port,w,h,data,o={})=>{
 const c=await b.newContext({viewport:{width:w,height:h},screen:{width:w,height:h},deviceScaleFactor:o.dsf||1,isMobile:true,hasTouch:true,serviceWorkers:'block',locale:'es-UY',colorScheme:'dark',userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',reducedMotion:o.rm?'reduce':'no-preference'});
 const p=await c.newPage();p.errs=[];
 p.on('pageerror',e=>p.errs.push('PAGEERROR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load resource/.test(m.text()))p.errs.push('CONSOLE '+m.text().slice(0,300));});
 await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='localhost'||/^fonts\./.test(u.hostname)||u.protocol==='data:'||u.protocol==='blob:')return r.continue();return r.abort();});
 const cdp=WK?null:await c.newCDPSession(p);p.cdp=cdp;
 if(WK);else if(process.env.SAFARI)try{await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:0,bottom:0}});}catch(e){}else if(w>=375)try{await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:47,bottom:34}});}catch(e){console.log('sin safe area',e.message.slice(0,80));}
 p.boot=async(d)=>{await p.goto('http://localhost:'+port+'/icons/logo.svg');await p.evaluate(s=>{localStorage.clear();if(s)localStorage.setItem('swole.v1',s);},d?JSON.stringify(d):null);await p.goto('http://localhost:'+port+'/',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof ACTIONS!=='undefined'&&document.querySelector('#nav button')&&!document.querySelector('#splash:not(.out):not([hidden])')||performance.now()>4000);await p.evaluate(()=>Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))]));await p.waitForTimeout(500);};
 await p.boot(data);return p;};
