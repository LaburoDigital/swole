# SW-13 (macaco 3D, v105): dónde quedé

Se trabaja solo, sin equipo de sesiones ni vigía. Si se corta, leer esta nota y seguir desde "Sigue".
Los detalles del trabajo anterior y las hojas de imágenes están en `.equipo/SW-13/`, que no se sube a git: `progreso.md`, `diseno-final.md` (la revisión de diseño) y `cierre-encargos.md` (la lista de archivos de la v105).

## Hecho (en el working tree)
- **A1:** en las flexiones con pies elevados, las puntas de los pies quedan sobre el cajón, con el cajón y su sombra debajo de los pies. El cajón bajó de 32 a 26 para que los ángulos queden como estaban.
  - De paso, en pushup, plank, diamond, archerpush, pppush y oapush las puntas de los pies estaban 5 unidades debajo del piso. Ahora el tobillo va a 8,4.
  - Test nuevo en tests/tres-d.test.js ("flexiones: la punta de los pies apoya…").
- **M1:** las cámaras de tucklsit (60/30), lsit (30/12) y vsit (25/35) ahora muestran el abdomen, y salieron de las excepciones en musculos.test.js y tres-d.test.js.
  - oapush pasó a 30/12: con los pies a la altura nueva, el pecho había bajado de 20.
- Imágenes: `.equipo/SW-13/a1-m1/hoja-{dark,light}.png`.

## Sigue
1. `npm test` completo en verde, y commit "SW-13: el macaco en 3D…".
2. QA en Chrome: CPU 4× (ms por cuadro de los 154) y sin conexión, con `qa3d.js` en el scratchpad. Si no está, se rehace: un servidor estático, Chrome con CDP y `Emulation.setCPUThrottlingRate`.
3. `node tools/version.js 105`, `npm test`, commit, push a main (el CI "Pruebas" tiene que quedar verde) y la fila de la v105 en PLAN.md.
4. Para la tanda siguiente: M2 (figuras chicas en la ficha), B1 (sombra de los colgados), B2 (el recuadro del agarre roza el banco en declbench) y B3 (zoom del visor). Toes debajo del piso todavía en glutekick (−4,2), lunge (−3,7), cablecrunch y abwheel (−1,2).
