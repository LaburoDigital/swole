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

## Hecho después
- Commit 1c5eaa5: el 3D en los 154, con A1 y M1.
- `npm test`: 509/509. El test de rendimiento (`rendimiento3d.serie.js`) falla en esta compu en ejercicios distintos cada vez; con la versión de antes de A1 y M1 también falla (ohtri, kneepush). Es la carga de la máquina (Jarvis corriendo).
- QA en Chrome (scratchpad `qa3d.js`):
  - **sin conexión:** carga, dibuja los 154 en 3D y no hay errores en la consola;
  - **CPU 4×, después de una pasada para calentar:** media 6,9 ms por cuadro y el peor 10,8 (farmer). Supera los ~4 ms que se pedían, pero entra en los 16 ms de un cuadro a 60 por segundo.
- `node tools/version.js 105` hecho.

- **v105 publicada:** commit 58856e7, push a main, CI "Pruebas" en verde.

## Sigue (tanda siguiente; la v105 ya está cerrada)
   - M2: figuras chicas en la ficha.
   - B1: la sombra de los ejercicios colgados.
   - B2: el recuadro del agarre roza el banco en declbench.
   - B3: zoom del visor.
   - Puntas de los pies debajo del piso todavía en glutekick (−4,2), lunge (−3,7), cablecrunch y abwheel (−1,2).
   - Rendimiento: bajar a ~4 ms con CPU 4×.
   - Probar en un iPhone real el giro con el dedo.

## v106 (en curso): "desde la última está feo, el menú está más arriba" (Juan, 11/12)
- Causa: desde la v99, en Entrenar y Nivel el título grande se escondía (quedaba chico en la barra de arriba, sin el logo) y el menú subía pegado arriba. El segundo menú de Entrenar era texto subrayado. Inicio y Nutrición seguían con el título grande.
- Arreglo (js/pantallas.js syncTopSeg y app.css): dentro de la cabecera fija van el logo, el título grande (.top-pg) y el menú con botones, como en la v98. La cabecera sigue siendo un bloque fijo, así que el temblor de la v99 no vuelve.
- Capturas para comparar: scratchpad `capturas.js` (Chrome a 390×844, con perfil de prueba). Las versiones viejas se sacan con `git archive`.
- Hecho: 510/510, la captura bajando (el logo queda), versión 106, commit y push.
