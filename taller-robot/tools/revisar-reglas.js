/* Revisa las reglas del cuerpo (src/reglas.js) en los 6 ejercicios, cuadro por cuadro. Falla (sale con 1) si alguna se rompe.
   Uso: servir la carpeta (p. ej. python -m http.server 8777) y correr  node tools/revisar-reglas.js [ejercicios] [url]  (necesita playwright) */
const { webkit } = require("playwright");
(async () => {
  const b = await webkit.launch(); const p = await (await b.newContext({ viewport: { width: 360, height: 640 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto((process.argv[3] || 'http://127.0.0.1:8777/') + '?dbg'); await p.waitForFunction(() => window.__listo && window.__dbg, null, { timeout: 30000 });
  let total = 0;
  for (const id of (process.argv[2] || 'squat,frontsquat,bench,incbench,pullup,chinup').split(',')) {
    const r = await p.evaluate(i => __dbg.reglas(i, .02), id);
    total += r.malos.length;
    console.log('\n' + id + (r.malos.length ? '  FALLA ' + r.malos.length : '  OK'));
    console.log('  ' + Object.entries(r.rango).map(([k, v]) => k + ' ' + v.join('…')).join(' | '));
    const vistos = {}; for (const m of r.malos) { const k = m[1]; if (!vistos[k]) { vistos[k] = 1; console.log('  ✗ u=' + m[0] + ' ' + m[1] + ' = ' + m[2] + ' (límite ' + m[3] + '…' + m[4] + ')'); } }
  }
  console.log('\nerrores', errs, 'violaciones', total); await b.close(); process.exit(total || errs.length ? 1 : 0);
})();
