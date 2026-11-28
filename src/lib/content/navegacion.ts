// Navegación entre fichas de una misma colección. TypeScript puro: no conoce
// Astro ni el almacenamiento del navegador, así que el build y la isla pueden
// usar la misma función (RNF-07).

/** Datos mínimos ya resueltos en build para enlazar una ficha vecina. */
export interface FichaNav {
  slug: string;
  titulo: string;
  url: string;
}

/** Vecinas inmediatas según la secuencia y las preferencias del lector. */
export interface Vecinas {
  anterior?: FichaNav;
  siguiente?: FichaNav;
}

/** Lado hacia el que se navega, compartido por botones y swipe. */
export type DireccionNav = "anterior" | "siguiente";

/** Desplazamiento mínimo del dedo para considerar el gesto un swipe (px). */
const UMBRAL_SWIPE = 64;
/** Velocidad mínima del gesto (px/ms): descarta arrastres lentos de lectura. */
const VELOCIDAD_SWIPE_MIN = 0.1;
/** Un gesto más largo es una selección o un scroll, no un swipe. */
const DURACION_GESTO_MAX = 800;

/**
 * Convierte el desplazamiento de un gesto táctil en una dirección de ficha.
 * `dx`/`dy` son final menos inicio, en píxeles. Exige movimiento horizontal
 * dominante para no robarle el scroll vertical al lector.
 */
export function direccionSwipe(
  dx: number,
  dy: number,
): DireccionNav | undefined {
  if (Math.abs(dx) < UMBRAL_SWIPE) return undefined;
  if (Math.abs(dx) <= Math.abs(dy) * 1.5) return undefined;
  return dx < 0 ? "siguiente" : "anterior";
}

/**
 * Filtro completo del swipe: distancia, dominancia horizontal, velocidad y
 * duración. La isla llama a esta función con el dedo ya levantado.
 */
export function esSwipeValido(
  dx: number,
  dy: number,
  duracionMs: number,
): DireccionNav | undefined {
  if (duracionMs <= 0 || duracionMs > DURACION_GESTO_MAX) return undefined;
  const direccion = direccionSwipe(dx, dy);
  if (!direccion) return undefined;
  if (Math.abs(dx) / duracionMs < VELOCIDAD_SWIPE_MIN) return undefined;
  return direccion;
}

/**
 * Busca la ficha vecina anterior y la siguiente en `secuencia`.
 *
 * Con «solo pendientes» se omiten las aprendidas: se toma la última candidata
 * antes de la actual y la primera después. La ficha actual se localiza por su
 * posición original, así que funciona incluso si ella misma está aprendida.
 * Sin candidata en un lado, ese lado queda ausente (no hay salto circular).
 */
export function vecinas(
  secuencia: readonly FichaNav[],
  slugActual: string,
  aprendidas: readonly string[] = [],
  soloPendientes = false,
): Vecinas {
  const indiceActual = secuencia.findIndex((ficha) => ficha.slug === slugActual);
  if (indiceActual === -1) return {};

  const excluidas = new Set(aprendidas);
  const resultado: Vecinas = {};

  for (let indice = 0; indice < secuencia.length; indice++) {
    const ficha = secuencia[indice]!;
    if (ficha.slug === slugActual) continue;
    if (soloPendientes && excluidas.has(ficha.slug)) continue;

    if (indice < indiceActual) resultado.anterior = ficha;
    if (indice > indiceActual) {
      resultado.siguiente = ficha;
      break;
    }
  }

  return resultado;
}
