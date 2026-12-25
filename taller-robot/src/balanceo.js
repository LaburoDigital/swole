/* Balanceo: lo que el propio movimiento le hace al cuerpo. Dos reglas generales, para cualquier ejercicio:
   1) equilibrio: el centro de masa queda sobre el apoyo (colgado: debajo de la barra; de pie: sobre los pies). Si una parte se va para
      un lado, otra compensa: en las dominadas el torso se va atrás para que la cabeza pase la barra y las piernas se van adelante.
   2) inercia: el cuerpo no cambia de postura al instante. Cada ajuste sigue a su objetivo con retraso y un poco de rebote (oscilador
      amortiguado), y colgado el cuerpo entero es un péndulo que cuelga de las manos: si el centro de masa queda corrido, se mece.
   Las cuentas se hacen una vez por ejercicio sobre el ciclo entero (2,8 s), hasta que el balanceo se repite igual en cada vuelta.
   Masas de cada segmento (proporción del peso) y dónde queda su centro: Dempster (1955), según Winter, Biomechanics and Motor Control
   of Human Movement (4.ª ed., tabla 4.1). Unidades de la app (1 ≈ 2,3 cm). */
import * as THREE from 'three';

export const CM = .023;   /* metros por unidad de la app */
/* [masa, desde, hasta, dónde queda el centro (0 = desde, 1 = hasta)] */
const SEGMENTOS = [
  [.081, 'N', 'H', 1],      /* cabeza y cuello */
  [.497, 'P', 'N', .5],     /* tronco (el centro de masa queda a media altura entre la cadera y los hombros) */
];
for (const s of ['L', 'R']) SEGMENTOS.push(
  [.028, 'S' + s, 'E' + s, .436], [.016, 'E' + s, 'W' + s, .43], [.006, 'W' + s, 'G' + s, .5],
  [.1, 'H' + s, 'K' + s, .433], [.0465, 'K' + s, 'A' + s, .433], [.0145, 'L' + s, 'T' + s, .5]);

export function centroMasa(J, out = new THREE.Vector3()) {
  out.set(0, 0, 0); let m = 0;
  for (const [w, a, b, t] of SEGMENTOS) {
    const A = J[a], Bp = J[b] || A; if (!A) continue;
    out.x += w * (A.x + (Bp.x - A.x) * t); out.y += w * (A.y + (Bp.y - A.y) * t); out.z += w * (A.z + (Bp.z - A.z) * t); m += w;
  }
  return out.multiplyScalar(1 / m);
}

/* Sigue una señal periódica (n muestras en el ciclo de T segundos) con inercia: x'' = w²·(objetivo − x) − 2·z·w·x'.
   w = qué tan rápido responde (rad/s), z = amortiguación (1 = sin rebote). Se dan varias vueltas y queda la última (ya estable).
   w puede ser una lista (cambia a lo largo del ciclo: el péndulo es más rápido con el cuerpo arriba, más corto). */
export function seguir(obj, T, w, z, vueltas = 6) {
  const n = obj.length, dt = T / n, sub = 8, h = dt / sub, out = new Array(n);
  let x = obj[0], v = 0;
  for (let k = 0; k < vueltas; k++) for (let i = 0; i < n; i++) {
    const a = obj[i], b = obj[(i + 1) % n], wi = Array.isArray(w) ? w[i] : w;
    for (let j = 0; j < sub; j++) {
      const o = a + (b - a) * (j / sub);
      v += (wi * wi * (o - x) - 2 * z * wi * v) * h; x += v * h;
    }
    if (k === vueltas - 1) out[i] = x;
  }
  /* lo guardado en i es el valor al final de su tramo, o sea en la muestra i + 1 */
  return out.map((_, i) => out[(i + n - 1) % n]);
}

/* frecuencia propia del cuerpo colgado con el centro de masa a L unidades de la barra (rad/s): la de un péndulo (g/L) más lo que
   endurecen los hombros y el abdomen al sostenerse firmes (activo, en (rad/s)²): sin eso se hamacaría mucho más de lo que se ve */
export const wPendulo = (L, activo = 0) => Math.sqrt(9.81 / Math.max(.2, L * CM) + activo);
