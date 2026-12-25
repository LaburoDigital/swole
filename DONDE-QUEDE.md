# Swole: dónde quedó
Actualizado el 25/12/2026. Si hacés un cambio, actualizá esta hoja en la misma vuelta. Las reglas están en `CLAUDE.md` y el detalle por versión en `PLAN.md`.

## Hoy
- **Publicada:** v122 (look nuevo) en https://laburodigital.github.io/swole/ (24/12/2026).
- **Listas, sin publicar:** v123 (colores con más vida y barra al borde, diseño aprobado por Juan), v124 (niveles, ejercicios y árbol corregidos) y v125 (movimiento), las tres en la rama `escala-elite`. Falta el OK de Juan para publicar. Para publicarla: pasar la rama a `main`, `npm test` en verde y push. Se publican juntas.
- **Volver atrás, si después de publicarla no gusta:** en `main`, `git revert --no-edit v124..v125` (saca solo el movimiento), `git revert --no-edit v123..v125` (deja los colores y vuelve a los niveles de antes) o `git revert --no-edit v122..v125` (vuelve a la v122), después `node tools/version.js 126`, `npm test`, commit y push. El número siempre sube: si no, los celulares se quedan con lo guardado. Los datos de la gente no cambian ni se pierden: el nivel se calcula de nuevo con las mismas marcas.
- **Regla vigente:** nada de funciones nuevas hasta tener 5 testers reales.

## Qué trae la v125 (movimiento)
- **Curvas y tiempos:** todas las animaciones usan las variables `--e-out`, `--e-mov`, `--e-sheet`, `--e-in` y `--e-salto` (`app.css`). Las hojas entran en 0,4 s y salen en 0,22 s. No agregar curvas sueltas: lo controla `tests/v125.test.js`.
- **La barra del entreno:** un disco por ejercicio arriba del entreno (`barraHTML`, `barraPone`, `barraEntreno`). El nodo se conserva entre dibujos.
- **La barra de abajo** ya no se rearma en cada toque (`navPone`).
- **Arreglado:** cerrar una ventana y tocar una pestaña enseguida podía sacar de la app en Safari (`syncLayers` espera al "volver" anterior).
- **El motor (`js/movimiento.js`, `Mov`):** todo pasa por ahí. Las ventanas crecen desde lo tocado y vuelven a eso; las listas se corren cuando algo entra o sale; las pantallas entran en fila; gráficos, aros y barras se trazan cuando llegan a la vista, una vez por visita; con una ventana encima, lo de atrás se aleja; el tema cambia con un círculo desde el botón; Perfil se abre desde la foto; el logo de la carga viaja hasta el encabezado; mientras algo se baja hay un esqueleto (`esqHTML`).
- **Para usarlo:** `data-k` identifica lo que se corre, `data-n` un número que gira, `data-pasa="nombre:número"` lo que pasa de página (mes, día, serie). Ojo: con una ventana abierta `#app` está achicado, así que se mide con `Mov.recta`, no con `getBoundingClientRect`.
- **Por qué en el iPhone se veía menos:** un toque corto no llegaba a hundir el botón, cada toque redibujaba 154 ejercicios (ahora salen por tandas, el mapita de las filas lejanas se dibuja al acercarse y la pantalla de atrás no se rearma al abrir una ventana) y "Reducir movimiento" apagaba todo (ahora deja fundidos y Perfil lo avisa).
- **Sin View Transitions:** en el iPhone instalado rompían la barra (v109). Lo controla `tests/temblor.test.js`.
- **No se anima a propósito:** ±kg, ±repeticiones y el buscador, porque se usan cientos de veces.
- La escena de subida de rango se adelanta con un toque; la pantalla de carga dura 0,7 s.

## Qué trae la v124 (niveles, ejercicios y árbol)
Juan pidió que la información sea correcta. La escala la aprobó él: Élite es el tope y nada se corta antes.
- **Niveles por repeticiones:** 5 flexiones arquero valen más que 100 comunes. Las variantes fáciles suben cada vez menos después de unas 50 repeticiones. Todos los ejercicios con tu peso llegan a Élite dentro del límite, que ahora es 300 repeticiones (antes 200). En `js/datos.js`: `CURVA`, `LARGA`, `TOPE` y `repEf`.
- **Ejemplo (hombre, 75 kg, 25 años):** flexiones 50 = Diamante I, 100 = Diamante III, 200 = Élite; 5 arquero = Campeón I; 1 a un brazo = Campeón II; dominadas 10 = Plata III, 30 = Campeón I, 60 = Élite.
- **Quién baja:** quien tenía el nivel por muchas repeticiones de algo fácil, o por pocas de pistol, L-sit, muscle-up, fondos en anillas o shrimp. Los logros ya ganados quedan.
- **Dominadas supinas:** no tenían tabla propia y 10 daban Bronce I; ahora usan la de las dominadas.
- **Músculos y textos corregidos:** sentadillas (aductores, no isquios), peso muerto, los 4 back lever, L-sit, fondos imposibles, flexión pike, nórdico, Copenhagen y colgarse.
- **Árbol nuevo:** antes eran diez columnas, igual que la lista. Ahora son cuatro árboles (Empuje, Tirón, Core y Piernas) que crecen de abajo hacia arriba y se abren en caminos: de Flexiones salen un brazo, planche y vertical; de Dominadas, muscle-up, un brazo, front lever y back lever. Las ramas se llenan con tu avance, lo hecho tiene hojas y una tarjeta abajo dice qué te falta.
- **La lista** ahora muestra "Te toca ahora", de lo más cerca a lo más lejos, y el resto guardado por rama.
- **11 escalones nuevos** (63 en total), todos ejercicios que Swole ya tenía: colgarse, negativas, plancha, hollow, piernas arriba, rueda, plancha lateral, búlgara, sissy, puente a una pierna y nórdico. La idea de los escalones sale del árbol de WINGS, sin copiar textos ni diseño. No son metas del generador de rutinas (`x:1` en `TREE`).
- **Dónde se toca:** de quién sale cada habilidad, en `PADRES` y `BROTE` (`js/progreso.js`); su lugar en el dibujo, en `ARBOL` (`js/extras.js`).
- **Orden:** la pistol a cajón va antes que la shrimp, y el muscle-up más abajo que la dominada arquero. La seudo plancha va camino a la planche, no después de la de un brazo.
- **Lo que WINGS tiene y Swole no**, porque falta crear el ejercicio con su figura: dragon flag, dominada escapular y al pecho, un brazo asistida, half lay, maltese, vertical a un brazo.
- **Pendiente en `swole-3d`:** ahí la sentadilla todavía lista los isquios. La app lo corrige en `js/m3d.js`, afuera del bloque horneado.
- **Sin confirmar:** los músculos secundarios del face pull. No hay estudio con electrodos del back lever.
- **Visor de los ejercicios (Juan lo probó en el iPhone):** el texto de abajo ya no es una caja con scroll propio; la hoja se mueve entera, primero las claves de cada fase y después las generales y el error común. El botón del agarre pasó a la fila de los controles (tapaba el disco).
- **Imagen fantasma:** el dibujo viejo ya no aparece mientras carga el muñeco 3D (queda solo si el 3D no puede), cada ventana tiene su propio lienzo y las ventanas entran enteras, sin transparentarse.
- **Dibujos corregidos:** banco Scott, press de pecho y de hombros en máquina, dominadas asistidas, Pallof, rotación externa, sentadilla española, soga, balón medicinal, tríceps sobre la cabeza, fondos en banco, saltos al cajón, curl de muñeca, crunch en polea y gemelos de pie.

## Qué trae la v123 (colores con vida y barra al borde)
Juan dijo que la v122 "parece muerta" y eligió la versión 3 de tres muestras, cuidando que los colores no saturen.
- **Cada dato tiene su color:** músculos en rojo (los que ayudan, en rosa), agua celeste, sueño violeta, creatina rosa, calorías naranja, series hechas y progreso en verde, récords dorado. El fondo sigue tranquilo.
- **Tarjetas llenas, solo tres:** la rutina de hoy (violeta), la temporada (naranja) y el progreso de fuerza (verde).
- **Barra de abajo pegada al borde**, de lado a lado. Debajo de los botones queda solo lo que reserva el celu: `env(safe-area-inset-bottom)` en Android y 13 px menos en iPhone, justo arriba de la rayita de inicio. Está en `--nb`, en `app.css`.
- **iPhone que deja una franja abajo** (`ios-corto`, falla de iOS con apps instaladas): la franja toma el color de lo que toca el borde (`colorBorde()`, en `js/extras.js`).

## Qué trae la v122 (look nuevo)
La pidió Juan después de ver la muestra de Inicio y Entrenar. Cambia cómo se ve, no lo que hace.
- **Colores planos:** sin degradés ni luces de fondo. Violeta noche en la barra de abajo y en lo elegido; durazno con texto oscuro solo en el botón principal; violeta en músculos y progreso. (La v123 cambió los colores de los datos.)
- **Letra:** Manrope en todo y una palabra en cursiva (Instrument Serif) en el título de cada pantalla.
- **Tarjetas** más redondas, sin borde y con sombra suave; botones píldora.
- **Animaciones cortas:** las tarjetas entran una atrás de otra, los números de calorías, rango y récords giran hasta su valor y las secciones de Nivel aparecen fundidas. Con "Menos animaciones" o "Reducir movimiento" no hay ninguna.
- **Se quedan con brillo:** el logo, las medallas, la carta y la pantalla de subir de rango. La página de presentación (`info/`) no se tocó.
- Los colores están una vez por tema arriba de `app.css`; la capa del look va al final.

## Qué trae la v121 (muñeco 3D, etapa 1)
La pidió Juan: es la excepción a la regla de no sumar funciones.
- El muñeco 3D aparece en 6 ejercicios: sentadilla, sentadilla frontal, press plano, press inclinado, dominadas y dominadas supinas. Se mueve en la ficha, entrenando y al elegir ejercicio; al tocarlo se abre grande y se gira. Los otros 148 siguen con su figura.
- Se baja recién al abrir uno de esos ejercicios (unos 310 KB la primera vez, de 3 a 10 KB cada uno de los demás) y después anda sin conexión.
- Sus músculos salen de la lista revisada en `swole-3d`. El volumen semanal y el rango siguen con las listas de siempre: falta decidir si se unifican.
- **Falta:** probarlo en un iPhone real antes de sumar más ejercicios. La primera vez que se abre, la pantalla se traba cerca de un segundo en la compu de prueba.

## Qué trae la v120
Sale de la revisión externa de la v119: https://claude.ai/artifact/FA3AoXhkyTjddpRw3h25Ki (se abre con la cuenta de Juan).
- **Errores:** al actualizarse, Swole borraba lo guardado sin conexión de las otras apps de la misma dirección; el brillo Élite no se veía; el botón principal se leía mal; no se podía hacer zoom; en tema claro, la X del resumen semanal era blanca sobre blanco; la barra del entreno en curso tapaba "Continuar" en Inicio.
- **Inicio:** hoy, tu rango, temporada y tu día (sueño, agua, creatina). Lo demás, en "Ver más".
- **Entrenar:** "Empezar ahora" arriba y un solo "Nueva" para crear rutinas.
- **Se fue:** la conexión con Spotify, el selector de color y el código VIP del celu. Las misiones ahora son los "Retos de la semana" de la Temporada; los puntos ganados siguen.
- **Nuevo:** "Reportar un problema" en Perfil, en el buscador y en la pantalla de error.

## Qué falta para darla por sólida
**Depende de Juan**
1. **Cuentas nuevas.** Crear una cuenta funciona: "Confirm email" está apagado y las 4 cuentas que hay entraron bien (mirado en Supabase el 23/12). Lo que no anda para otra gente es "Me olvidé la contraseña", porque el mail no les llega. Hace falta un dominio propio y un servicio de mail conectado a Supabase (pasos en `LEEME.md`). Con eso andando conviene volver a prender la confirmación.
2. **Textos legales.** Leer y aprobar `info/terminos.html` e `info/privacidad.html`, y elegir un mail de soporte (va en `SOPORTE_MAIL`, en `info/legal.js`).
3. **Android real.** Nunca se probó en uno. Con uno prestado, 20 minutos con `docs/checklist-celu.md`. Lo que más interesa: atrás, sin conexión, fluidez y foto de comida.
4. **5 testers reales** de la edad a la que apunta, y anotar qué usan y dónde se traban.
5. **Mirar los reportes.** Quedan en Supabase, tabla `swole_report`, y no avisan solos.

**Se puede hacer sin esperar a nadie, si Juan lo elige**
- Rango más honesto: el puntaje general puede sumar hasta 8 puntos, y pocos ejercicios se comparan con tablas reales de gente que entrena. Falta decirlo en la app o ajustarlo.
- Botones chicos: en la lista de ejercicios, el "+" mide 40×28.
- Texto con el color del rango (Oro, Platino, Diamante, Élite): se lee poco, entre 2 y 3 de contraste.
- Lo que ve un menor en Amigos y en Nutrición: comentarios y calorías.
- Ordenar `app.css`: tiene capas de estilo una encima de otra (Etapa 6 de `PLAN.md`).
- Figuras viejas que ya no se usan si el 3D las cubre. Coordinar con `swole-3d`.
- El espacio que ocupa lo guardado en el celu cuando hay años de entrenos.

**Con dominio propio se arreglan juntas:** el mail de recuperar contraseña y compartir dirección con las otras apps (la de jarvis todavía puede borrar lo guardado sin conexión de Swole al actualizarse).

## Sin verificar
- iPhone real: la v122 y la v123 se probaron en Edge con medidas de iPhone y Android y con el motor de Safari para compu, no en un teléfono.
- Copias de seguridad de Supabase: con el plan gratis, la exportación desde Perfil es el único respaldo seguro.
