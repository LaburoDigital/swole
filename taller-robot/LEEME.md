# Taller del robot (el muñeco 3D en todos los ejercicios)
En pausa desde el 25/12/2026. La v125 salió con los muñecos dibujados de siempre; todo lo del robot vive en esta rama, `munecos-robot`.

## Qué hay
- **En la app (esta rama):** el robot en 6 ejercicios (sentadilla, sentadilla frontal, press plano, press inclinado, dominadas y supinas): `js/m3d.js`, `m3d/`, `tools/m3d/`, `tests/m3d.test.js` y sus enganches en `js/visor.js`, `app.css`, `sw.js` e `index.html`.
- **En esta carpeta:** la copia de trabajo de `LaburoDigital/swole-3d` con 13 poses más, casi todas con el propio peso. `armar.js` agrega el modo que apoya manos y pies en puntos exactos, así el esqueleto de la app (`M3.jointsAt`) puede mover al robot en cualquier ejercicio (unos 4 KB cada uno). `propias.js` son poses que la app no tiene; `motorv.js`, el motor con sombra; `repo/m3d/` lo ya horneado; `ver.js` y `probar.js` hacen hojas de fotos (`ver.png`, `tomas.png`).
- **No está `xbot.glb`:** la licencia de Mixamo no deja repartirlo suelto y este repo es público. Copialo del repo `swole-3d` a esta carpeta para trabajar, y no lo subas: `.gitignore` lo frena.

## Qué falta
1. Ver los Reels de técnica de cada ejercicio, antes de seguir haciendo poses.
2. Las 13 poses solo se revisaron en fotos quietas: falta verlas moverse.
3. Mancuernas, poleas y máquinas no están hechas.
4. Definir con Juan el orden, y probarlo en un iPhone real.

## Cómo retomarlo
Los scripts buscan dos carpetas al lado de esta: `swole122` (una copia del repo de la app, con `npm install` en `tools/m3d` y `tools/pantallas`) y `s3d` (una copia de `swole-3d`).
Para volver a ponerlo en la app: desde `main`, hacer una rama y revertir el commit "Sale el robot, vuelven los muñecos de siempre". Eso trae de vuelta los enganches con lo que haya cambiado después. No hace falta mezclar esta rama entera.
