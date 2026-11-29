// Islas nativas del lector: tema, aprendidas, filtro, buscador y navegación.
// ASTRO: el `<script>` del layout base empaqueta este módulo una sola vez y
// registra custom elements que mejoran HTML ya renderizado en servidor (RF-12).
// REACT+VITE: cada isla llamaría a `hydrateRoot` sobre su propio contenedor.

import { navigate } from "astro:transitions/client";
import type {
  TransitionBeforePreparationEvent,
  TransitionBeforeSwapEvent,
} from "astro:transitions/client";
import { CATALOGO } from "../lib/content/catalogo.ts";
import type { Coleccion } from "../lib/content/esquemas.ts";
import {
  esSwipeValido,
  vecinas,
  type DireccionNav,
  type FichaNav,
  type Vecinas,
} from "../lib/content/navegacion.ts";
import {
  EVENTO_PREFERENCIAS,
  alternarAprendida,
  aplicarEstilos,
  esAprendida,
  guardarSoloPendientes,
  hayAlmacenamiento,
  leerAprendidas,
  leerSoloPendientes,
} from "../lib/preferencias/aprendidas.ts";
import {
  alternarTema,
  aplicarTema,
  temaInicial,
} from "../lib/preferencias/tema.ts";

interface Resultado {
  slug: string;
  coleccion: Coleccion;
  titulo: string;
  resumen: string;
  categoria: string;
  tags: string[];
  alias: string[];
  url: string;
}

let registrado = false;
let navegacionRegistrada = false;
/** Solo el par anterior/siguiente conserva la transición; el resto la salta. */
let animarTransicion = true;

/** HTML completo de las vecinas ya descargadas, listo para `navigate()`. */
const htmlVecinas = new Map<string, string>();

/** Movimiento mínimo para decidir si el dedo va en horizontal o vertical. */
const UMBRAL_EJE_PX = 8;
/** Al no haber vecina, el contenido cede pero no se va del todo. */
const RESISTENCIA_EXTREMO = 0.3;
/** Duración de la salida manual previa a `navigate()` y del retorno. */
const DURACION_SALIDA_MS = 200;

function reduceMovimiento(): boolean {
  return (
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Zonas donde el dedo manda desplazar o interactuar, no navegar: enlaces,
 * botones, campos, código, tablas, carruseles y contenedores con scroll
 * horizontal propio (RNF-08).
 */
function esZonaExcluida(objetivo: EventTarget | null): boolean {
  if (!(objetivo instanceof Element)) return false;
  if (
    objetivo.closest(
      "a, button, summary, label, input, textarea, select, [contenteditable], [role='button'], .swiper, .carrusel, .carousel, pre, table",
    )
  ) {
    return true;
  }

  for (
    let elemento: Element | null = objetivo;
    elemento && elemento !== document.body;
    elemento = elemento.parentElement
  ) {
    const overflow = getComputedStyle(elemento).overflowX;
    const desborda =
      overflow === "auto" || overflow === "scroll" || overflow === "overlay";
    if (desborda && elemento.scrollWidth > elemento.clientWidth) return true;
  }
  return false;
}

function temaActual(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

class WikiTema extends HTMLElement {
  private control?: AbortController;

  connectedCallback() {
    const boton = this.querySelector("button");
    if (!boton) return;

    this.control = new AbortController();
    const { signal } = this.control;
    boton.addEventListener("click", this.alternar, { signal });
    this.sincronizar();
  }

  disconnectedCallback() {
    this.control?.abort();
  }

  private alternar = () => {
    alternarTema(temaActual());
    this.sincronizar();
  };

  private sincronizar() {
    const boton = this.querySelector("button");
    if (!boton) return;
    const oscuro = temaActual() === "dark";
    boton.setAttribute("aria-pressed", String(oscuro));
    boton.title = oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro";
    const texto = boton.querySelector<HTMLElement>("[data-texto]");
    if (texto) texto.textContent = oscuro ? "Oscuro" : "Claro";
  }
}

class WikiFiltro extends HTMLElement {
  private control?: AbortController;

  connectedCallback() {
    const boton = this.querySelector("button");
    if (!boton) return;

    this.control = new AbortController();
    const { signal } = this.control;
    boton.addEventListener("click", this.alternar, { signal });
    window.addEventListener(EVENTO_PREFERENCIAS, this.sincronizar, { signal });
    window.addEventListener("pageshow", this.alCambioPagina, { signal });
    this.sincronizar();
  }

  disconnectedCallback() {
    this.control?.abort();
  }

  private alternar = () => {
    if (!hayAlmacenamiento()) return;
    guardarSoloPendientes(!leerSoloPendientes());
    aplicarEstilos();
    this.sincronizar();
  };

  private alCambioPagina = (evento: PageTransitionEvent) => {
    if (evento.persisted) aplicarEstilos();
  };

  private sincronizar = () => {
    const boton = this.querySelector("button");
    if (!boton) return;
    const solo = leerSoloPendientes();
    boton.setAttribute("aria-pressed", String(solo));
    boton.disabled = !hayAlmacenamiento();
    boton.title = !hayAlmacenamiento()
      ? "Este navegador no permite guardar preferencias"
      : solo
        ? "Mostrar también las entradas aprendidas"
        : "Mostrar solo lo que queda por aprender";
    boton.setAttribute(
      "aria-label",
      solo ? "Mostrar: solo pendientes" : "Mostrar: todo",
    );
  };
}

class WikiAprendida extends HTMLElement {
  private control?: AbortController;

  connectedCallback() {
    const boton = this.querySelector("button");
    if (!boton) return;

    this.control = new AbortController();
    const { signal } = this.control;
    boton.addEventListener("click", this.alternar, { signal });
    window.addEventListener(EVENTO_PREFERENCIAS, this.sincronizar, { signal });
    this.sincronizar();
  }

  disconnectedCallback() {
    this.control?.abort();
  }

  private alternar = () => {
    if (!hayAlmacenamiento()) return;
    alternarAprendida(this.getAttribute("slug") ?? "");
    aplicarEstilos();
    this.sincronizar();
  };

  private sincronizar = () => {
    const boton = this.querySelector("button");
    if (!boton) return;
    const aprendida = esAprendida(this.getAttribute("slug") ?? "");
    const disponible = hayAlmacenamiento();

    this.dataset.aprendida = String(aprendida);
    boton.setAttribute("aria-pressed", String(aprendida));
    const texto = boton.querySelector<HTMLElement>("[data-texto]");
    const etiqueta = texto
      ? aprendida
        ? "Marcar como no aprendido"
        : "Marcar como aprendido"
      : undefined;
    if (texto && etiqueta) texto.textContent = etiqueta;
    const nombre =
      etiqueta ?? (aprendida ? "Aprendida" : "Marcar como aprendida");
    boton.setAttribute("aria-label", nombre);
    boton.disabled = !disponible;
    boton.title = !disponible
      ? "Este navegador no permite guardar preferencias"
      : (etiqueta ??
        (aprendida
          ? "Aprendida: pulsa para desmarcarla"
          : "Marcar como aprendida"));
  };
}

/**
 * Par de botones y swipe horizontal entre fichas. El HTML de partida ya trae
 * los vecinos inmediatos; esta isla los ajusta cuando cambian las preferencias.
 * Durante el gesto monta en un carrusel la vecina ya precargada, para que se
 * vean las dos fichas, y al soltar termina el movimiento antes de `navigate()`.
 */
class WikiNavegacion extends HTMLElement {
  private control?: AbortController;
  private secuencia: FichaNav[] = [];
  private destinos: Vecinas = {};
  private paneles = new Map<string, HTMLElement>();
  private cargas = new Map<string, Promise<void>>();
  private navegando = false;
  /** Desplazamiento inicial del track: -paso si la vecina va antes. */
  private baseCarrusel = 0;
  private temporizador?: number;
  private inicio?: {
    x: number;
    y: number;
    tiempo: number;
    eje: "x" | "y" | null;
  };

  connectedCallback() {
    const crudo =
      this.querySelector<HTMLScriptElement>("[data-secuencia]")?.textContent;
    if (!crudo) return;
    try {
      const parseado: unknown = JSON.parse(crudo);
      if (!Array.isArray(parseado)) return;
      this.secuencia = parseado as FichaNav[];
    } catch {
      // Sin datos válidos se conserva el HTML renderizado en el build.
      return;
    }

    this.control = new AbortController();
    const { signal } = this.control;
    window.addEventListener(EVENTO_PREFERENCIAS, this.sincronizar, { signal });
    window.addEventListener("pageshow", this.alCambioPagina, { signal });
    document.addEventListener("touchstart", this.alTocar, {
      signal,
      passive: true,
    });
    // No pasivo: en cuanto el eje es horizontal, paramos el scroll del dedo.
    document.addEventListener("touchmove", this.alMover, {
      signal,
      passive: false,
    });
    // No pasivo: si el gesto navega, cancelamos el clic del dedo.
    document.addEventListener("touchend", this.alSoltar, {
      signal,
      passive: false,
    });
    document.addEventListener("touchcancel", this.alCancelar, {
      signal,
      passive: true,
    });
    this.sincronizar();
  }

  disconnectedCallback() {
    this.cancelarTemporizador();
    this.control?.abort();
  }

  private cancelarTemporizador() {
    if (this.temporizador === undefined) return;
    window.clearTimeout(this.temporizador);
    this.temporizador = undefined;
  }

  /** Encadena la salida manual con `navigate()` sin solapar animaciones. */
  private programar(accion: () => void) {
    this.cancelarTemporizador();
    this.temporizador = window.setTimeout(() => {
      this.temporizador = undefined;
      accion();
    }, DURACION_SALIDA_MS);
  }

  /** Navegación real: `info` fija la dirección de la transición de Astro. */
  private navegar(destino: FichaNav, direccion: DireccionNav) {
    this.navegando = true;
    void navigate(destino.url, { info: direccion, sourceElement: this }).catch(
      this.restablecer,
    );
  }

  /** Descarga las vecinas en paralelo y una sola vez por URL. */
  private async precargarVecinas() {
    if (reduceMovimiento() || !this.control) return;
    const cargas: Promise<void>[] = [];
    for (const destino of Object.values(this.destinos)) {
      if (!destino || this.paneles.has(destino.url)) continue;
      let carga = this.cargas.get(destino.url);
      if (!carga) {
        carga = fetch(destino.url, {
          cache: "force-cache",
          signal: this.control.signal,
        })
          .then((respuesta) => (respuesta.ok ? respuesta.text() : ""))
          .then((html) => {
            if (!html) return;
            htmlVecinas.set(new URL(destino.url, location.href).href, html);
            const documento = new DOMParser().parseFromString(
              html,
              "text/html",
            );
            const panel = documento.querySelector<HTMLElement>(
              "#contenido [data-ficha]",
            );
            if (!panel) return;
            // La vecina es solo una vista previa: sin scripts, sin ids
            // duplicados y sin islas que escuchen document.
            panel
              .querySelectorAll("script")
              .forEach((script) => script.remove());
            panel
              .querySelectorAll("[id]")
              .forEach((nodo) => nodo.removeAttribute("id"));
            panel.removeAttribute("data-ficha");
            panel.setAttribute("data-ficha-vecina", "");
            panel.dataset.url = destino.url;
            panel.setAttribute("inert", "");
            panel.setAttribute("aria-hidden", "true");
            this.paneles.set(destino.url, panel);
          })
          .catch(() => undefined)
          .finally(() => this.cargas.delete(destino.url));
        this.cargas.set(destino.url, carga);
      }
      cargas.push(carga);
    }
    await Promise.all(cargas);
  }

  /** Envuelve la ficha actual en el track del carrusel, una sola vez. */
  private asegurarCarrusel(): HTMLElement | null {
    const main = document.getElementById("contenido");
    const actual = main?.querySelector<HTMLElement>("[data-ficha]");
    if (!main || !actual) return null;
    let track = actual.parentElement;
    if (!track?.classList.contains("ficha-carrusel")) {
      track = document.createElement("div");
      track.className = "ficha-carrusel";
      main.insertBefore(track, actual);
      track.appendChild(actual);
      main.classList.add("carrusel-activo");
    }
    return track;
  }

  /**
   * Coloca la vecina antes o después según el lado hacia el que se arrastra.
   * Devuelve false si aún no está descargada: no hay panel que mostrar.
   */
  private asegurarVecina(direccion: DireccionNav, destino: FichaNav): boolean {
    const plantilla = this.paneles.get(destino.url);
    const track = plantilla ? this.asegurarCarrusel() : null;
    if (!plantilla || !track) {
      this.baseCarrusel = 0;
      return false;
    }
    // Se recoloca en cada movimiento: así un cambio de sentido dentro del
    // mismo gesto mueve la vecina al lado correcto.
    track
      .querySelectorAll("[data-ficha-vecina]")
      .forEach((nodo) => nodo.remove());
    const vecina = document.importNode(plantilla, true) as HTMLElement;
    vecina.dataset.url = destino.url;
    // El router vuelve al scroll 0 al intercambiar el body. Bajar la vecina lo
    // que la página está desplazada deja su alta donde quedará tras el swap,
    // así que el reinicio del scroll no se ve como un salto vertical.
    vecina.style.transform = `translateY(${window.scrollY}px)`;
    const actual = track.querySelector<HTMLElement>("[data-ficha]");
    if (direccion === "anterior" && actual) track.insertBefore(vecina, actual);
    else track.appendChild(vecina);
    // Si la vecina va antes, el track arranca ya desplazado a la izquierda;
    // de lo contrario al arrastrar hacia la derecha quedaría un hueco.
    this.baseCarrusel = direccion === "anterior" ? -this.paso() : 0;
    return true;
  }

  /** Ancho de una ficha más el hueco: lo que hay que desplazar el track. */
  private paso(): number {
    const actual = document.querySelector<HTMLElement>(
      ".ficha-carrusel > [data-ficha]",
    );
    const track = actual?.parentElement;
    if (!actual || !track) return window.innerWidth;
    const hueco = parseFloat(getComputedStyle(track).columnGap) || 0;
    return actual.getBoundingClientRect().width + hueco;
  }

  private moverCarrusel(dx: number, animar = false) {
    const actual = document.querySelector<HTMLElement>(
      ".ficha-carrusel > [data-ficha]",
    );
    const track = actual?.parentElement;
    if (!track) return;
    track.style.transition = animar
      ? "transform var(--dur-2) var(--ease-out)"
      : "none";
    track.style.transform = `translate3d(${dx}px, 0, 0)`;
  }

  private limpiarCarrusel = () => {
    this.baseCarrusel = 0;
    const track = document.querySelector<HTMLElement>(".ficha-carrusel");
    const main = document.getElementById("contenido");
    if (!track || !main) return;
    const actual = track.querySelector<HTMLElement>("[data-ficha]");
    if (actual) main.insertBefore(actual, track);
    track.remove();
    main.classList.remove("carrusel-activo");
  };

  private restablecer = () => {
    this.navegando = false;
    this.limpiarCarrusel();
  };

  private alCambioPagina = (evento: PageTransitionEvent) => {
    if (!evento.persisted) return;
    // bfcache restaura el estado: el swipe vuelve a estar disponible.
    this.navegando = false;
    this.inicio = undefined;
    this.cancelarTemporizador();
    this.limpiarCarrusel();
    this.sincronizar();
  };

  /** Guarda el inicio del gesto solo si no es multitouch ni zona excluida. */
  private alTocar = (evento: TouchEvent) => {
    if (this.navegando || evento.touches.length !== 1) {
      this.alCancelar();
      return;
    }
    const toque = evento.touches[0]!;
    if (esZonaExcluida(toque.target)) {
      this.alCancelar();
      return;
    }
    this.cancelarTemporizador();
    // Si la precarga inicial aún no terminó (o se canceló), se reintenta aquí.
    void this.precargarVecinas();
    this.inicio = {
      x: toque.clientX,
      y: toque.clientY,
      tiempo: Date.now(),
      eje: null,
    };
  };

  /** Sigue al dedo en horizontal; en vertical deja que la página se desplace. */
  private alMover = (evento: TouchEvent) => {
    const inicio = this.inicio;
    if (!inicio || this.navegando || evento.touches.length !== 1) return;

    const toque = evento.touches[0]!;
    const mx = toque.clientX - inicio.x;
    const my = toque.clientY - inicio.y;
    if (
      inicio.eje === null &&
      (Math.abs(mx) > UMBRAL_EJE_PX || Math.abs(my) > UMBRAL_EJE_PX)
    ) {
      inicio.eje = Math.abs(mx) > Math.abs(my) ? "x" : "y";
    }
    if (inicio.eje !== "x") return;
    // Sin animación no se arrastra nada, pero el swipe sigue navegando al soltar.
    if (reduceMovimiento()) return;

    evento.preventDefault();
    this.asegurarCarrusel();
    const direccion = mx < 0 ? "siguiente" : "anterior";
    const destino = this.destinos[direccion];
    const conVecina = destino ? this.asegurarVecina(direccion, destino) : false;
    if (!conVecina) this.baseCarrusel = 0;
    const paso = this.paso();
    // Sin vecina todavía, el contenido cede pero no deja un hueco negro.
    const desplazamiento = conVecina ? mx : mx * RESISTENCIA_EXTREMO;
    this.moverCarrusel(
      this.baseCarrusel + Math.max(-paso, Math.min(paso, desplazamiento)),
    );
  };

  /** Con el dedo levantado, decide si el gesto es un swipe navegable. */
  private alSoltar = (evento: TouchEvent) => {
    const inicio = this.inicio;
    this.inicio = undefined;
    if (!inicio || this.navegando || evento.changedTouches.length !== 1) return;
    if (inicio.eje !== "x") return;

    const fin = evento.changedTouches[0]!;
    const direccion = esSwipeValido(
      fin.clientX - inicio.x,
      fin.clientY - inicio.y,
      Date.now() - inicio.tiempo,
    );
    const destino = direccion ? this.destinos[direccion] : undefined;
    // Que el navegador no convierta el dedo en un clic extra.
    evento.preventDefault();

    if (reduceMovimiento()) {
      if (direccion && destino) this.navegar(destino, direccion);
      return;
    }

    if (!direccion || !destino) {
      this.moverCarrusel(0, true);
      this.programar(this.limpiarCarrusel);
      return;
    }

    // Bloquea nuevos gestos mientras termina la descarga de la vecina.
    this.navegando = true;
    void this.salirConVecina(destino, direccion);
  };

  /**
   * Espera la descarga ya en curso antes de desplazar el track, para que la
   * vecina esté en pantalla en el momento de navegar. Si falla, se navega sin
   * arrastre en lugar de dejar un hueco.
   */
  private async salirConVecina(destino: FichaNav, direccion: DireccionNav) {
    const carga = this.cargas.get(destino.url);
    if (carga) {
      // Tope para no bloquear el gesto si la red se cuelga: sin vecina se
      // navega igual, solo que sin arrastre.
      await Promise.race([
        carga,
        new Promise<void>((res) => window.setTimeout(res, 1000)),
      ]);
    }
    const conVecina = this.asegurarVecina(direccion, destino);
    if (conVecina) {
      const avance = direccion === "siguiente" ? -this.paso() : this.paso();
      this.moverCarrusel(this.baseCarrusel + avance, true);
      this.programar(() => this.navegar(destino, direccion));
    } else {
      this.navegar(destino, direccion);
    }
  }

  private alCancelar = () => {
    this.inicio = undefined;
    if (this.navegando) return;
    this.cancelarTemporizador();
    this.limpiarCarrusel();
  };

  private sincronizar = () => {
    const nav = this.querySelector<HTMLElement>("[data-nav]");

    // Los destinos se actualizan aunque no haya botones: el swipe los reutiliza.
    this.destinos = vecinas(
      this.secuencia,
      this.getAttribute("slug") ?? "",
      leerAprendidas(),
      leerSoloPendientes(),
    );
    void this.precargarVecinas();
    if (!nav) return;

    let visibles = 0;
    this.querySelectorAll<HTMLAnchorElement>("[data-direccion]").forEach(
      (enlace) => {
        const direccion = enlace.dataset.direccion;
        if (direccion !== "anterior" && direccion !== "siguiente") return;
        const destino = this.destinos[direccion];
        enlace.hidden = !destino;
        if (!destino) return;

        visibles++;
        enlace.href = destino.url;
        enlace.setAttribute(
          "aria-label",
          `${direccion === "anterior" ? "Anterior" : "Siguiente"}: ${destino.titulo}`,
        );
        const titulo = enlace.querySelector<HTMLElement>("[data-titulo]");
        if (titulo) titulo.textContent = destino.titulo;
      },
    );

    nav.hidden = visibles === 0;
  };
}

class WikiBuscador extends HTMLElement {
  private control?: AbortController;
  private consulta = "";
  private filtro: Coleccion | "todas" = "todas";
  private datos?: Promise<Resultado[]>;
  private renderId = 0;

  connectedCallback() {
    const input = this.querySelector<HTMLInputElement>("[data-busqueda-input]");
    if (!input) return;

    this.control = new AbortController();
    const { signal } = this.control;
    input.addEventListener("input", this.alEscribir, { signal });
    input.addEventListener("keydown", this.alTeclaInput, { signal });
    document.addEventListener("keydown", this.alTecla, { signal });
    this.querySelector("[data-busqueda-limpiar]")?.addEventListener(
      "click",
      this.limpiarConsulta,
      { signal },
    );
    this.querySelectorAll<HTMLElement>("[data-chip]").forEach((chip) => {
      chip.addEventListener("click", this.alChip, { signal });
    });
    window.addEventListener(EVENTO_PREFERENCIAS, this.dibujar, { signal });
    void this.dibujar();
  }

  disconnectedCallback() {
    this.control?.abort();
  }

  private cargar(): Promise<Resultado[]> {
    if (!this.datos) {
      const base = this.getAttribute("base") ?? "/";
      this.datos = fetch(`${base}buscador.json`)
        .then((respuesta) => {
          if (!respuesta.ok)
            throw new Error("Índice de búsqueda no disponible");
          return respuesta.json() as Promise<Resultado[]>;
        })
        .catch(() => []);
    }
    return this.datos;
  }

  private alEscribir = (evento: Event) => {
    this.consulta = (evento.target as HTMLInputElement).value;
    void this.dibujar();
  };

  private alChip = (evento: Event) => {
    const clave = ((evento.currentTarget as HTMLElement).dataset.coleccion ??
      "todas") as Coleccion | "todas";
    // Repulsar el chip activo restaura «todas», que no tiene chip visible.
    this.filtro = this.filtro === clave && clave !== "todas" ? "todas" : clave;
    void this.dibujar();
  };

  private alTecla = (evento: KeyboardEvent) => {
    const input = this.querySelector<HTMLInputElement>("[data-busqueda-input]");
    if (!input) return;
    if (
      evento.key === "/" &&
      document.activeElement?.tagName !== "INPUT" &&
      document.activeElement?.tagName !== "TEXTAREA"
    ) {
      evento.preventDefault();
      input.focus();
    }
  };

  private alTeclaInput = (evento: KeyboardEvent) => {
    if (evento.key !== "Escape") return;
    this.limpiarTodo();
    (evento.target as HTMLInputElement).blur();
  };

  private limpiarConsulta = () => {
    const input = this.querySelector<HTMLInputElement>("[data-busqueda-input]");
    if (input) input.value = "";
    this.consulta = "";
    void this.dibujar();
    input?.focus();
  };

  private limpiarTodo = () => {
    const input = this.querySelector<HTMLInputElement>("[data-busqueda-input]");
    if (input) input.value = "";
    this.consulta = "";
    this.filtro = "todas";
    void this.dibujar();
  };

  private dibujar = async () => {
    const id = ++this.renderId;
    const activo = this.consulta.trim().length > 0 || this.filtro !== "todas";
    this.dataset.activo = String(activo);

    const panel = this.querySelector<HTMLElement>("[data-panel]");
    if (panel) panel.hidden = !activo;
    const limpiar = this.querySelector<HTMLElement>("[data-busqueda-limpiar]");
    if (limpiar) limpiar.style.display = this.consulta ? "" : "none";

    this.querySelectorAll<HTMLElement>("[data-chip]").forEach((chip) => {
      chip.setAttribute(
        "aria-pressed",
        String(chip.dataset.coleccion === this.filtro),
      );
    });

    if (!activo) return;
    const datos = await this.cargar();
    if (id !== this.renderId) return;

    const q = this.consulta.trim().toLowerCase();
    const aprendidas = new Set(leerAprendidas());
    const soloPendientes = leerSoloPendientes();
    const resultados = datos.filter((item) => {
      if (this.filtro !== "todas" && item.coleccion !== this.filtro)
        return false;
      if (soloPendientes && aprendidas.has(item.slug)) return false;
      if (!q) return true;
      return [
        item.titulo,
        item.resumen,
        item.categoria,
        ...item.tags,
        ...item.alias,
      ].some((campo) => campo.toLowerCase().includes(q));
    });

    const nombreFiltro =
      this.filtro === "todas"
        ? "todas las colecciones"
        : (CATALOGO[this.filtro]?.nombre ?? this.filtro);
    const etiqueta = this.querySelector<HTMLElement>("[data-etiqueta]");
    if (etiqueta) {
      etiqueta.textContent = q
        ? `Resultados para "${this.consulta}" en ${nombreFiltro} (${resultados.length})`
        : `Mostrando ${resultados.length} entradas de ${nombreFiltro}`;
    }

    const contenedor = this.querySelector<HTMLElement>("[data-resultados]");
    const plantilla =
      this.querySelector<HTMLTemplateElement>("[data-plantilla]");
    if (!contenedor || !plantilla) return;

    const fragmento = document.createDocumentFragment();
    for (const item of resultados) {
      const nodo = plantilla.content.firstElementChild?.cloneNode(true);
      if (!(nodo instanceof HTMLElement)) continue;
      const enlace = nodo.querySelector("a");
      if (enlace) enlace.href = item.url;
      const titulo = nodo.querySelector<HTMLElement>("[data-titulo]");
      if (titulo) titulo.textContent = item.titulo;
      const resumen = nodo.querySelector<HTMLElement>("[data-resumen]");
      if (resumen) resumen.textContent = item.resumen;
      fragmento.appendChild(nodo);
    }
    contenedor.replaceChildren(fragmento);
  };
}

/** Registra las cinco islas y el accordion global. Idempotente. */
export function registrarIslas(): void {
  if (registrado || typeof customElements === "undefined") return;
  registrado = true;

  if (!customElements.get("wiki-tema"))
    customElements.define("wiki-tema", WikiTema);
  if (!customElements.get("wiki-filtro"))
    customElements.define("wiki-filtro", WikiFiltro);
  if (!customElements.get("wiki-aprendida"))
    customElements.define("wiki-aprendida", WikiAprendida);
  if (!customElements.get("wiki-buscador"))
    customElements.define("wiki-buscador", WikiBuscador);
  if (!customElements.get("wiki-navegacion"))
    customElements.define("wiki-navegacion", WikiNavegacion);

  // «Mostrar todo» vive en los listados, fuera de la isla del filtro: se atiende
  // aquí, una sola vez, y se delega en la lógica compartida de preferencias.
  document.addEventListener("click", (evento) => {
    if (!(evento.target instanceof Element)) return;
    if (!evento.target.closest("[data-ver-todo]")) return;
    if (!leerSoloPendientes()) return;
    guardarSoloPendientes(false);
    aplicarEstilos();
  });
}

/**
 * Engancha la navegación con el router de Astro y registra las islas. Se llama
 * desde el layout base una sola vez: los listeners viven en `document`, que
 * sobrevive al swap del `<body>`, así que no se duplican tras cada navegación
 * (RF-14).
 *
 * ASTRO: `astro:before-preparation` permite cambiar `direction` (y el `loader`)
 * antes de que Astro fije `data-astro-transition` y elija las animaciones.
 * `astro:before-swap` expone `viewTransition.skipTransition()`: la forma
 * pública de Astro de suprimir la animación sin depender del CSS. El deslize
 * queda solo para los botones anterior/siguiente: cualquier otro enlace,
 * incluida la navegación del historial, cambia de página sin animación.
 * `astro:after-swap` reaplica tema y filtro: el router reemplaza los atributos
 * de `<html>` y el script inline del `<head>` no se vuelve a ejecutar.
 * REACT+VITE: sería un `useEffect` global con el router de la SPA.
 */
export function registrarNavegacion(): void {
  if (navegacionRegistrada || typeof document === "undefined") return;
  navegacionRegistrada = true;

  document.addEventListener("astro:after-swap", () => {
    aplicarTema(temaInicial());
    aplicarEstilos();
  });

  document.addEventListener(
    "astro:before-swap",
    (evento: TransitionBeforeSwapEvent) => {
      // El carrusel ya ha mostrado el movimiento y el resto de enlaces no
      // deben deslizarse; solo el par anterior/siguiente conserva la animación.
      if (evento.direction === "swipe" || !animarTransicion) {
        evento.viewTransition.skipTransition();
      }
    },
  );

  document.addEventListener(
    "astro:before-preparation",
    (evento: TransitionBeforePreparationEvent) => {
      // Solo los enlaces del pie de ficha deslizan; el resto (y el historial)
      // se salta la animación en `astro:before-swap`.
      const origen = evento.sourceElement;
      animarTransicion =
        origen instanceof Element &&
        origen.closest(
          '[data-direccion="anterior"], [data-direccion="siguiente"]',
        ) !== null;

      // Solo `navigate()` aporta `info`: los botones son enlaces normales.
      const esSwipe = evento.info === "anterior" || evento.info === "siguiente";
      if (esSwipe) {
        // Astro vuelca `direction` en data-astro-transition: el listener de
        // `astro:before-swap` salta la animación y el CSS es segunda barrera.
        evento.direction = "swipe";
        const html = htmlVecinas.get(evento.to.href);
        if (html) {
          // Sin segunda petición: la ficha está lista en el mismo swap en que
          // aparece, aunque el gesto haya sido muy rápido.
          evento.loader = async () => {
            const documento = new DOMParser().parseFromString(
              html,
              "text/html",
            );
            documento
              .querySelectorAll("noscript")
              .forEach((nodo) => nodo.remove());
            evento.newDocument = documento;
          };
        }
        return;
      }
      if (
        origen instanceof Element &&
        origen.closest('[data-direccion="anterior"]') !== null
      ) {
        evento.direction = "back";
      }
    },
  );
  registrarIslas();
}
