// junta capturas en una sola imagen: node hoja.js carpeta salida.png altoMaximo nombre1 nombre2…
const L=require('./lib'),fs=require('fs'),path=require('path');
const [,,dir,out,h,...n]=process.argv;(async()=>{const b=await L.browser(),p=await (await b.newContext({viewport:{width:1600,height:900}})).newPage();
const im=n.map(x=>`<figure style="margin:0"><figcaption style="font:12px sans-serif;color:#000">${x}</figcaption><img style="max-height:${h}px;display:block;border:1px solid #888" src="data:image/png;base64,${fs.readFileSync(path.join(dir,x+'.png')).toString('base64')}"></figure>`).join('');
await p.setContent(`<div id=a style="display:flex;flex-wrap:wrap;width:1580px;gap:6px;background:#ccc;padding:8px;align-items:flex-start">${im}</div>`);await p.waitForTimeout(200);await (await p.$('#a')).screenshot({path:out});await b.close();})();
