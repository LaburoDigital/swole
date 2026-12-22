'use strict';
/* v118 (Juan: en L-sit, 1 segundo decía Bronce I en un lado y Diamante II en otro). La cuenta del nivel era una sola; los textos no salían de ella:
   sin marca, el próximo objetivo era siempre Bronce I, y la ficha prometía la base de la escala con 1 segundo cuando hacen falta 3. */
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('vm');
const { cargarApp } = require('./cargar.js');

function app(perfil) {
  const a = cargarApp({ antes(s) { const orig = s.document.querySelector, cache = {}; s.document.querySelector = sel => cache[sel] || (cache[sel] = orig(sel)); } });
  const run = code => vm.runInContext(code, a.ctx);
  run('db.profile=' + JSON.stringify(Object.assign({ sex: 'm', age: 17, height: 178, weight: 78, goal: 'recomp', nick: 'prueba', sports: [], week: {}, activity: 'auto' }, perfil)));
  return run;
}
const texto = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

test('v118: L-sit sin marca dice lo mismo en el objetivo y en el aviso, y es lo que da la marca', () => {
  const run = app(), t = texto(run('exDetail("lsit")'));
  assert.match(t, /Próximo objetivo Diamante II · 3 s/);
  assert.match(t, /Con 3 s ya entrás en Diamante II\./);
  assert.doesNotMatch(t, /Bronce I/);
  assert.equal(run('lvlName(levelIdx(exById("lsit"),3))'), 'Diamante II');
  assert.equal(run('lvlName(levelIdx(exById("lsit"),1))'), 'Diamante I');
});

test('v118: con 1 s cargado, la ficha muestra Diamante I y pide 3 s para Diamante II', () => {
  const run = app();
  run('db.tests=[{id:"t1",date:today(),ex:"lsit",kg:0,reps:1}];DATA_V++;');
  const t = texto(run('exDetail("lsit")'));
  assert.match(t, /Próximo objetivo Diamante II · 3 s/);
  assert.match(t, /Para Diamante II: 3 s/);
});

test('v118: en todas las habilidades, lo que pide cada nivel alcanza justo para ese nivel', () => {
  for (const perfil of [{}, { sex: 'f', age: 30, weight: 58 }, { sex: 'x', age: 60, weight: 95 }]) {
    const mal = app(perfil)(`(()=>{const mal=[];for(const ex of EX){if(!ex.sk||!hasRank(ex))continue;const f=firstL(ex);
      for(let L=f;L<=18;L++){const q=/^(\\d+) (s|reps?)$/.exec(needTxt(ex,L));if(!q){if(L===f)mal.push(ex.id+' sin entrada');continue;}
        if(levelIdx(ex,+q[1])<L)mal.push(ex.id+' '+q[0]+' no llega a '+lvlName(L));
        if(+q[1]>1&&levelIdx(ex,+q[1]-1)>=L)mal.push(ex.id+' '+q[0]+' pide de más para '+lvlName(L));}}return mal.join('; ');})()`);
    assert.equal(mal, '', JSON.stringify(perfil));
  }
});

test('v118: los ejercicios con peso siguen arrancando en Bronce I', () => {
  const run = app(), t = texto(run('exDetail("bench")'));
  assert.match(t, /Próximo objetivo Bronce I ·/);
  assert.match(t, /Para llegar a Bronce I necesitás/);
});
