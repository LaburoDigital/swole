# Swole: dónde quedó
Actualizado el 25/12/2026. Si hacés un cambio, actualizá esta hoja en la misma vuelta. Las reglas están en `CLAUDE.md` y el detalle por versión en `PLAN.md`.

## Hoy
- **Publicada:** v125 en https://laburodigital.github.io/swole/ (25/12/2026, con el OK de Juan: "Sí, publicala"). Incluye la v123 y la v124. No hay nada a medias.
- **Muñecos:** los dibujados de siempre en los 154 ejercicios. El robot 3D salió de la app.
- **Copia para probar sin tocar datos reales** (solo la ve Juan): https://claude.ai/artifact/Sv8oZZJsTLKi99UpPuLfW5. Se arma con `tools/pantallas/copia.js`.
- **Regla vigente:** nada de funciones nuevas hasta tener 5 testers reales.
- **Sigue:** el primer video, que se arranca aparte.

## Ramas
- `main`: lo publicado. Etiquetas `v121` a `v125`.
- `munecos-robot`: todo el robot, en pausa. Tiene el robot en 6 ejercicios de la app y, en `taller-robot/`, 13 poses más. Primero hay que ver los Reels de técnica de cada ejercicio. Cómo retomarlo: `taller-robot/LEEME.md`, en esa rama. El maniquí original (`xbot.glb`) está en el repo `swole-3d` y no va en este.

## Volver atrás, si algo no gusta
En `main`: `git revert --no-edit v124..v125` (saca las animaciones), `v123..v125` (deja los colores y vuelve a los niveles de antes) o `v122..v125` (vuelve al look de la v122). Las tres están probadas y no chocan, pero **traen de vuelta el robot en 6 ejercicios**, porque esas versiones lo tenían: si no se quiere, hay que sacarlo otra vez (mirar qué toca el commit "Sale el robot"). Después `node tools/version.js 126`, `npm test`, commit y push. El número siempre sube: si no, los celulares se quedan con lo guardado. Los datos de la gente no se pierden.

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
- **Sin confirmar:** los músculos secundarios del face pull. No hay estudio con electrodos del back lever.
- **Visor de los ejercicios (Juan lo probó en el iPhone):** el texto de abajo ya no es una caja con scroll propio; la hoja se mueve entera, primero las claves de cada fase y después las generales y el error común. El botón del agarre pasó a la fila de los controles (tapaba el disco).
- **Ventanas:** entran enteras, sin transparentarse, para que no se vea la de atrás.
- **Dibujos corregidos:** banco Scott, press de pecho y de hombros en máquina, dominadas asistidas, Pallof, rotación externa, sentadilla española, soga, balón medicinal, tríceps sobre la cabeza, fondos en banco, saltos al cajón, curl de muñeca, crunch en polea y gemelos de pie.

## Qué falta para darla por sólida
**Depende de Juan**
1. **Cuentas nuevas.** Crear una cuenta funciona: "Confirm email" está apagado y las 4 cuentas que hay entraron bien (mirado en Supabase el 23/12). Lo que no anda para otra gente es "Me olvidé la contraseña", porque el mail no les llega. Hace falta un dominio propio y un servicio de mail conectado a Supabase (pasos en `LEEME.md`). Con eso andando conviene volver a prender la confirmación.
2. **Textos legales.** Leer y aprobar `info/terminos.html` e `info/privacidad.html`, y elegir un mail de soporte (va en `SOPORTE_MAIL`, en `info/legal.js`).
3. **Android real.** Nunca se probó en uno. Con uno prestado, 20 minutos con `docs/checklist-celu.md`. Lo que más interesa: atrás, sin conexión, fluidez y foto de comida.
4. **5 testers reales** de la edad a la que apunta, y anotar qué usan y dónde se traban.
5. **Mirar los reportes.** Quedan en Supabase, tabla `swole_report`, y no avisan solos.

**Se puede hacer sin esperar a nadie, si Juan lo elige**
- Rango más honesto: el puntaje general puede sumar hasta 8 puntos, y pocos ejercicios se comparan con tablas reales de gente que entrena. Falta decirlo en la app o ajustarlo.
- Detalles vistos al revisar la v125: el resumen dice "1 minutos" y "1 series"; el aviso "Quitaste…" tapa unos segundos el descanso si justo está corriendo.
- Botones chicos: en la lista de ejercicios, el "+" mide 40×28.
- Texto con el color del rango (Oro, Platino, Diamante, Élite): se lee poco, entre 2 y 3 de contraste.
- Lo que ve un menor en Amigos y en Nutrición: comentarios y calorías.
- Ordenar `app.css`: tiene capas de estilo una encima de otra (Etapa 6 de `PLAN.md`).
- El espacio que ocupa lo guardado en el celu cuando hay años de entrenos.

**Con dominio propio se arreglan juntas:** el mail de recuperar contraseña y compartir dirección con las otras apps (la de jarvis todavía puede borrar lo guardado sin conexión de Swole al actualizarse).

## Versiones anteriores, en corto
- **v123, colores con vida:** cada dato tiene su color (músculos rojo, agua celeste, sueño violeta, creatina rosa, calorías naranja, progreso verde, récords dorado). Solo tres tarjetas llenas. Barra de abajo pegada al borde con `--nb` (`app.css`); en el iPhone que deja una franja (`ios-corto`), la franja toma el color de lo que toca (`colorBorde()`, en `js/extras.js`).
- **v122, look nuevo:** colores planos, durazno solo en el botón principal, Manrope y una palabra en cursiva por título. Los colores están una vez por tema arriba de `app.css`; la capa del look va al final. Se quedan con brillo el logo, las medallas, la carta y la subida de rango.
- **v121, robot 3D en 6 ejercicios:** salió en la v125.
- **v120, revisión externa** (https://claude.ai/artifact/FA3AoXhkyTjddpRw3h25Ki): Inicio y Entrenar más simples, "Reportar un problema", y el service worker borra solo lo de Swole. Se fueron Spotify, el selector de color y el código VIP del celu.

## Sin verificar
- iPhone y Android reales: la v125 publicada se probó en esta compu con el motor de Safari y con Edge, en medidas de celular. Juan probó la copia privada ("quedó hermoso, 10 de 10"), cuando todavía tenía el robot.
- Copias de seguridad de Supabase: con el plan gratis, la exportación desde Perfil es el único respaldo seguro.
