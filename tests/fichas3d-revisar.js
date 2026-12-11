'use strict';
/* SW-13: compara una pose 3D (M3) con los valores de su ficha (tests/fichas3d.js). Devuelve la lista de lo que queda fuera, con la fase,
   el lado, el valor medido y el rango. La usan tests/tecnica3d.test.js y .equipo/SW-13/medir.js */
const LADO = ['codo', 'hombro', 'codoTorso', 'brazoPoste', 'cadera', 'abdCadera', 'rodilla', 'tobillo', 'apertura', 'rodillaPie', 'pro', 'elev', 'rot', 'muneca'];
const ANCHOS = ['agarre', 'pies', 'piesH'];
function revisar(M3, D, ficha, pasos) {
  pasos = pasos || 20; const mal = [];
  const fases = Object.keys(ficha).filter(k => k !== 'lote' && k !== 'tol');
  for (const f of fases) {
    const us = f === 'todo' ? Array.from({ length: pasos + 1 }, (_, i) => i / pasos) : [f === 'A' ? 0 : f === 'B' ? 1 : +f];
    for (const [clave, rango] of Object.entries(ficha[f])) {
      const [lado, k] = clave.includes('.') ? clave.split('.') : [null, clave];
      const tol = (ficha.tol && ficha.tol[k]) != null ? ficha.tol[k] : ANCHOS.includes(k) ? .1 : 10;
      for (const u of us) {
        const m = M3.medir(D, u), vals = LADO.includes(k) ? (lado ? [[lado, m[lado][k]]] : [['L', m.L[k]], ['R', m.R[k]]]) : [['', m[k]]];
        for (const [sd, v] of vals) {
          if (v == null) { mal.push(f + ' ' + clave + (sd ? ' ' + sd : '') + ': no se puede medir'); continue; }
          if (v < rango[0] - tol || v > rango[1] + tol) mal.push(f + ' (u=' + u + ') ' + k + (sd ? ' ' + sd : '') + ': ' + (+v.toFixed(2)) + ' (ficha ' + rango.join('…') + ' ±' + tol + ')');
        }
      }
    }
  }
  /* "todo" da muchos cuadros: un renglón por medida */
  const vistos = new Set(); return mal.filter(x => { const k = x.replace(/ \(u=[\d.]+\)/, '').replace(/: [-\d.]+ \(/, ' ('); if (vistos.has(k)) return false; vistos.add(k); return true; });
}
module.exports = { revisar };
