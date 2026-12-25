# Swole: reglas para trabajar acá

Swole es la app de entrenamiento de Juan: una PWA en español rioplatense, sin framework ni compilación, publicada en https://laburodigital.github.io/swole/. Este repo es público y todo lo que hay en la raíz queda en la web: nunca subas claves, mails ni datos de usuarios.

Antes de arrancar leé `DONDE-QUEDE.md` (cómo está hoy y qué falta). Si necesitás el porqué de algo, está en `PLAN.md`.

## Cómo trabajar con Juan
- Hablale en rioplatense, corto y concreto. Usa todo desde el iPhone: nada de "abrí la terminal" ni pasos en la compu, salvo que sea imposible de otra forma.
- Hacele pocas preguntas. Lo que se puede averiguar en el código o decidir con sentido común, resolvelo y contáselo.
- **No publiques sin su OK para esa versión.** Un push a `main` publica al instante. El OK de una versión no sirve para la siguiente.
- Antes de construir algo nuevo, charlalo y definilo con Juan: así no se gastan créditos en algo que no quería.
- **Funciones nuevas congeladas** hasta tener 5 testers reales. Sí van arreglos, simplificar y sacar.
- En cada revisión proponé también qué sacar o unificar, no solo qué agregar. Lo que quede muerto o repetido se limpia en la misma vuelta.
- Al terminar: qué cambió, qué probar en el celu, qué no pudiste verificar y cuánto costó (medido, no estimado). Recordale que lo pruebe y anote las fallas.

## Antes de decir que está listo
Probá vos primero; no le pidas a Juan que encuentre los errores.
1. Mirá las capturas, no solo la auditoría: Juan rechazó un botón que "andaba" porque se veía feo.
2. Tamaños: iPhone con la barra de Safari (390×664 y 320×480) y Android (360×640 y 412×780), en tema oscuro y claro.
3. En cada ventana de abajo revisá el principio, el medio y el final del scroll.
4. Revisá la app desde todos los puntos (diseño, botones, textos, rendimiento, accesibilidad, datos), no solo la pantalla que tocaste.
5. `npm test` completo: tarda unos 20 minutos en la compu de Juan. Corrélo de fondo y no edites archivos mientras tanto.

Herramientas en `tools/pantallas/` (la primera vez, `npm i` ahí adentro):
```
WK=1 node movimiento.js 390 664 out/m dark ficha   una hoja con los cuadros de cada animación, en el motor de Safari (RM=1: con "Reducir movimiento")
WK=1 node recorrido.js 390 664 out/r                 toca todo como una persona: ficha, visor, rutinas, entreno, tema, Perfil
WK=1 node recorrido.js 390 664 munecos 0/2           cada ejercicio con su dibujo, ficha y visor (después 1/2)
node copia.js <carpeta>                              arma la copia privada para que Juan pruebe
SAFARI=1 node capturas.js 390 664 out/a 0 dark       todas las pantallas a tamaño real + auditoría (out/a/rep.json)
SAFARI=1 node capturas.js 390 664 out/b 1 light '^z_'  de largo entero, solo las que empiezan con z_
WK=1 node capturas.js 390 664 out/w 0 light          con el motor de Safari
node hoja.js out/a out/hoja.png 330 z_ini z_rut      varias capturas en una imagen
node contraste.js 390 664 light                      textos que se leen mal
node flujo.js 320 480                                toca los botones principales con el servidor simulado
node sin-uso.js                                      clases, animaciones y acciones muertas
```
Las pantallas están listadas en `pantallas.js`: si agregás o cambiás una ventana, sumala ahí. `SAFARI=1` saca la zona segura, como con Safari abierto; sin eso simula la app instalada. La auditoría marca como cortado lo que está más abajo en el scroll: eso no es un error.

Al probar no crees cuentas, torneos ni reportes reales: simulá `Social` y `Sync`. No cambies la base ni la configuración de Supabase sin preguntarle a Juan.

## El código
- `index.html` carga `app.css` y los `js/` en orden; son globales compartidos: `db` (datos guardados), `S` (estado de la pantalla), `ACTIONS` (lo que hace cada botón), `render()` y `renderModal()`.
- Botones: `data-a="acción" data-v="valor"`. Campos: `data-i`. Ventanas de abajo: `sheet(título, cuerpo)`; `S.modal` es el primer nivel y `S.m2` el segundo.
- Qué hay en cada archivo: `datos` (ejercicios, alimentos, guardado), `entreno` (rutinas, generador), `progreso` (niveles, amigos, temporada), `extras` (buscador, retos, plan), `camino` (próximo rango), `pantallas` (las vistas), `movimiento` (todas las animaciones), `acciones`, `tour`, `sync` (Supabase). La figura dibujada son `macaco*` y `esqueleto`; `visor` es la ventana que la muestra en grande.
- Los muñecos son los dibujados (`macaco*`) en los 154 ejercicios. El robot 3D está en pausa en la rama `munecos-robot`: no lo mezcles en `main` sin que Juan lo pida. El `.glb` del maniquí no se sube nunca (licencia).
- Lo que escribe una persona pasa siempre por `esc()` antes de ir al HTML.
- `localStorage` y las cajas del service worker se comparten con las otras apps de laburodigital.github.io: usá siempre claves `swole…` y borrá solo lo propio.

## Diseño
Sobrio, sin emojis, íconos con `ic()`, un solo color de acento, colores por variable, esquinas redondeadas. Un solo botón principal por pantalla (`btn pri`). Textos de 4,5:1 de contraste o más. Campos de 16 px o más, porque si no el iPhone hace zoom. Animaciones cortas y que respeten "menos movimiento". Botones que no se parten en dos renglones a 320 px.

## Ejercicios
Investigá cada uno antes de entregarlo: qué músculos trabaja de verdad, el agarre, el recorrido y el error común, con fuentes. La figura tiene que mostrar esa técnica; los tests la controlan, pero no reemplazan mirarla.

## Ramas
`main` es lo publicado. Lo que está en curso va en una rama con nombre claro, sale de `main`, y se borra cuando se publica. `munecos-robot` guarda el robot. Cada versión publicada lleva su etiqueta (`v125`).

## Publicar (solo con el OK de Juan)
1. `node tools/version.js N` cambia `sw.js` y los `?v=` de `index.html`. Sin eso los celulares se quedan con la versión vieja.
2. Actualizá `DONDE-QUEDE.md` y la tabla de versiones de `PLAN.md`.
3. `npm test` en verde, commit y push a `main`.
4. Etiquetá la versión (`git tag vN`) y subí la etiqueta.
5. Esperá un minuto y confirmá en la web publicada, en vista iPhone, que diga la versión nueva.
