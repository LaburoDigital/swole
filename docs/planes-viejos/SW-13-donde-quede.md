> Nota histórica del muñeco 3D (v105 a v114). El estado actual de la app está en `DONDE-QUEDE.md`, en la raíz; el robot que lo iba a reemplazar está en pausa en la rama `munecos-robot`.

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

## v107 (en curso): lo que vio Juan en el iPhone (11/12)
1. **La barra de abajo quedaba muy arriba:** se sumaba el área segura entera más 10 px, y quedaban 44 px vacíos. Ahora el margen es `max(10px, área segura − 20px)`: 14 px en el iPhone. La píldora/descanso (.dock) baja lo mismo.
2. **"Cosas se transparentan y se ponen negras":**
   - el centro del disco de la barra (`.tq-hub`) no tenía color y se pintaba negro: 18 ejercicios con barra;
   - el lado lejano del cuerpo se aclaraba de golpe al 80 % (sí o no): ahora es gradual, con un estilo de opacidad en js/macaco3d.js (`lejos`).
3. **El giro con el dedo:** sigue al dedo suavizado, de a 1°, con un dibujo por cuadro de pantalla e inercia al soltar. "Vista recomendada" corta la inercia.
- Tests en tests/tres-d.test.js ("v107…"). Scripts de revisión en el scratchpad: `negros.js` (busca figuras negras o transparentes en todos los cuadros) y `giro.js` (arrastra en el visor).
- Hecho: 511/511, versión 107, publicada.

## v109 (11/12): lo que siguió viendo Juan en el iPhone instalado
- Hueco abajo con un fondo liso cortado en recto: el contenedor medía `100dvh` y en el iPhone instalado puede no llegar al borde. Ahora `#app` es fijo y `ajustaAlto()` (js/extras.js) suma `--falta`, lo que la ventana mide menos que la pantalla, solo en iPhone instalado y vertical. El degradé del fondo pasó al `html`, con `background-size` 140 %, así llega hasta los bordes.
- La barra "redonda y después cuadrada" y la transición fea: venían de las View Transitions (la foto de la barra no lleva el desenfoque y la de la página se estiraba). Se sacaron: ahora entra solo el contenido, en una pieza, en 0,26 s.
- Sin verificar en un iPhone real: Chrome no emula el modo instalado. Si sigue el hueco, pedirle a Juan que abra la app instalada y anote cuánto mide la franja, o agregar un diagnóstico en Perfil (innerHeight, screen.height y el área segura).

## v110 (11/12): la v109 cortaba la barra por la mitad en el iPhone instalado
- Lo que se vio (iPhone de 2532 px = 844 de alto): la ventana de la app mide 797, 47 menos que la pantalla, que es el alto de la zona segura de arriba. Debajo de la ventana la página no puede pintar: iOS pone ahí un color plano. Por eso en la v109, al estirar la app 47 px (`--falta`), la barra quedaba cortada en recto.
- Arreglo:
  - la app entra en la ventana (`#app` fijo, alto 100 %);
  - con la ventana corta (iPhone instalado, vertical, 20 a 90 px menos que la pantalla) va `html.ios-corto`: la barra se apoya a 6 px del borde, sin la sombra de abajo, y la franja hace de zona segura;
  - los últimos 120 px de la app se funden al color liso del fondo;
  - las meta theme-color siguen al tema elegido en la app (`ajustaAlto()` en cada render).
- Probado en Chrome simulando la ventana de 797 en una pantalla de 844, con la franja pintada debajo: la barra entra entera y no se ve el corte, en los dos temas. **Falta verlo en el iPhone real.**
- Si sigue mal, la otra salida sería lograr que iOS dé la ventana entera (por ejemplo, otro estilo de barra de estado): probarlo solo con el iPhone en la mano.

## v111 (11/12): músculos del 3D completos y estables al girar
- Juan: en la sentadilla (y en general) partes del macaco se transparentaban y oscurecían, y los músculos marcados eran manchas sueltas que cambiaban o desaparecían al girar.
- Causas: (1) el lado lejano se aclaraba (`lejos`, opacidad hasta 80 %); (2) los músculos eran elipses que se descartaban al dar la espalda (`fac<-.55`) y saltaban de orden; (3) los que no trabajan (`mk-m0`) se pintaban más oscuros que la piel con borde: eran las manchas oscuras.
- Arreglo (`js/macaco3d.js`, `piezas()`):
  - cada músculo de la ficha es una franja (`<line class="mk-m mk-mp|mk-ms m-…">`, ancho como atributo) sobre su parte del cuerpo; en brazos y piernas va centrada en el hueso, siempre visible; los del torso nunca se esconden (de atrás quedan más finos, sin transparencia);
  - no se dibujan los que no trabajan; `lejos()` ya no aclara nada;
  - css: `.mk .mk-m:not(line)` para el borde viejo; `.mk line.mk-mp|ms` con el color pleno.
- Prueba nueva en `tests/tres-d.test.js`: los 154 × 12 ángulos tienen todos los principales y secundarios, sin `mk-m0`, `mk-far` ni opacidad en el cuerpo. La flexión declinada ya muestra el pecho (sale de las excepciones).
- Revisado a ojo girando: sentadilla, banca, dominadas, peso muerto, curl, giro ruso, L-sit, press militar (claro y oscuro). `negros.js`: solo la pared (que es tenue a propósito).

## v112 (12/12): animación de la ficha en orden, músculos solo de frente, piso centrado, texto del visor
- Juan probó la v111: en la animación de la ficha (press plano) los muslos y rodillas salían gris oscuro y las rodillas se cambiaban; el abdomen se veía a través de la espalda; en las flexiones el círculo del piso quedaba afuera; en el visor el texto del paso quedaba cortado debajo de los botones de velocidad.
- Causa de lo negro: la animación (SMIL) usaba el orden de pintado del cuadro del medio y buscaba cada elemento en los otros cuadros por su clase; cuando el orden cambiaba se mezclaban piezas (el borde oscuro `mk-hl` de una pierna caía sobre el muslo de otra).
- Arreglo (`js/macaco3d.js`):
  - `cuadroEls()`: cada pieza con nombre fijo (clase + número de aparición al armar el cuadro);
  - `animar()`: los cuadros seguidos van en un mismo grupo mientras un solo orden sirva para todos (solo cuentan los pares que se tocan en la pantalla: líneas como cápsulas, círculos como discos); los grupos se turnan con `visibility` discreta, y cada uno lleva solo sus momentos. Lo que aparece y desaparece (un músculo, la nariz) tiene su propia `visibility`. Peso: ~2,2× el de antes (15 MB los 154 contra 6,9), ~65 ms por ficha en la compu;
  - cada músculo solo si su cara mira a la cámara (`fac<-.12` no se dibuja); los del torso ya no van finos de atrás;
  - `centraPiso()`: el piso centrado debajo del tronco, la cabeza y las piernas (no las manos), con radio que cubre el cuerpo; una copia por ejercicio (había pisos compartidos).
- Cámaras: abwheel 60/5 (el abdomen mira al piso), seatlegcurl 60/5, seatedcalf 120/12. La flexión declinada vuelve a las excepciones (el pecho mira al piso).
- Visor (`js/visor.js` `visCueVer` y app.css): la lista de pasos para siempre al principio de un paso (también con el dedo: `scroll-snap`), con lugar al final para que el último pueda quedar arriba, y abajo se funde.
- Pruebas nuevas en `tests/tres-d.test.js`: la animación congelada en cada cuadro de la ida tiene los mismos elementos que el cuadro solo y el mismo orden en cada par que se toca (8 ejercicios); de frente no se ve el isquio y de atrás ni el cuádriceps ni el abdomen; el piso centrado.

## v113 (12/12): el cuerpo más redondeado, y la ficha animada con JS
- Juan: "mejorá el cuerpo actual sin cambiarlo por una figura nueva: formas más redondeadas, proporciones más reales y articulaciones que no se noten".
- Cuerpo (`js/macaco3d.js`, `piezas()`):
  - cada parte de brazo y pierna es un contorno (`polygon.mk-pz`, relleno piel y borde del color del fondo), con 5 estaciones: el ancho crece de la articulación al músculo y vuelve a afinarse en curva suave (`miembro()`); el gemelo va corrido hacia atrás;
  - rodillas, codos y hombros: `costura()` repinta un tramo corto de cada lado, sin borde, para tapar la unión;
  - el torso es un contorno de cadera a hombros (cintura más fina, pecho más ancho, ancho según desde dónde se lo mira), con cuello;
  - la cabeza se dibuja un poco más chica (`HEAD*.88`).
  - En las miniaturas quietas los contornos van con 3 estaciones (más livianas).
- La animación de la ficha ya no es SMIL: el grupo `g.m3a[data-m3]` lo redibuja JS (`animPaso` con requestAnimationFrame, 48 cuadros por recorrido guardados en memoria, `animU` da el momento y el fundido de los saltos). Cada momento es el cuadro entero con su orden de pintado. Con la CPU 4× va a ~25 ms por cuadro (como la v111; la v112 con SMIL agrupado iba a ~72). Con "movimiento reducido" se queda quieta en el medio.
- Vuelos posteriores: cámara 120/18 (desde 150 el hombro trasero no se veía).
- Revisado girando: sentadilla, flexiones, curl, dominadas, banca (animada), peso muerto. `negros.js`: solo la pared.

## v114 (13/12): tres arreglos que pidió Juan al probar la v113 en el iPhone (el muñeco 3D queda como está)
- "Armame una rutina": la barra con "Siguiente" tapaba "¿Qué días entrenás?" y los botones de los días. La barra que flota abajo de una hoja ahora queda arriba de la zona segura (`bottom: 12px + safe-area`), abajo de la lista hay lugar para ella (`.mbody:has(> .stick)::after`), y al elegir "Sí, ya entreno" / "Todavía no" la hoja baja sola hasta los días (`weekTrains`). Probado como app instalada a 390×844 y 390×797 (ios-corto).
- "En pausa de entrenamiento" sin ponerla: era la semana de descarga automática de las rutinas armadas por la app (cada 5.ª semana desde `since`: la tarjeta decía "Semana de descarga" y al empezar bajaba series y peso). Ahora la semana liviana es solo a mano: botón con la luna en la tarjeta de la rutina (`rLight`, guarda `r.dl`, dura 7 días; tocar de nuevo la saca). Powerlifting y 5/3/1 siguen con sus semanas propias del programa.
- Inicio sin rutinas: ya no muestra el entreno del día armado por recuperación; muestra "Todavía no tenés una rutina" con "Armame una rutina". El aviso de "hace N días que no entrenás" también lleva a armar una si no hay rutinas. Borrar una rutina ya la sacaba de los días planeados (`rDelGo`); queda probado.
- Pruebas: `tests/v114.test.js`.

## Swole en pausa (desde el 11/12/2026). Para retomar
Leer esta nota. Pendiente, en orden:
1. Que Juan pruebe la v107 en el iPhone: la barra de abajo, el giro con el dedo y si algo sigue poniéndose negro o transparente. Si pasa, anotar en qué ejercicio y en qué momento.
2. Diseño del 3D:
   - M2: figuras chicas en la ficha (muscle-up, levers, flexiones);
   - B1: la sombra de los colgados;
   - B2: el recuadro "Prono" roza el banco en declbench;
   - B3: zoom con dos dedos o doble toque en el visor.
3. Puntas de los pies debajo del piso en glutekick, lunge, cablecrunch y abwheel.
4. Rendimiento: ~7 ms por cuadro con CPU 4× (la meta era ~4). El test `rendimiento3d.serie.js` falla en la compu de Juan cuando Jarvis está corriendo, y en el CI pasa.
5. "Cosas feas": Juan pidió volver a botones los "Agregar" de Nutrición (hecho en la v108: `btn sm fd-add`, como antes de la v103). Si nombra otras, van acá.
