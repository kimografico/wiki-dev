// @vitest-environment happy-dom

import { Window } from "happy-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const navigate = vi.fn();
const aplicarTema = vi.fn();
const aplicarEstilos = vi.fn();
const temaInicial = vi.fn(() => "light");

vi.mock("astro:transitions/client", () => ({ navigate }));

vi.mock("../lib/preferencias/tema.ts", () => ({
  alternarTema: vi.fn(),
  aplicarTema,
  temaInicial,
}));

vi.mock("../lib/preferencias/aprendidas.ts", () => ({
  EVENTO_PREFERENCIAS: "wiki:preferencias",
  alternarAprendida: vi.fn(),
  aplicarEstilos,
  esAprendida: vi.fn(() => false),
  guardarSoloPendientes: vi.fn(),
  hayAlmacenamiento: vi.fn(() => true),
  leerAprendidas: vi.fn(() => []),
  leerSoloPendientes: vi.fn(() => false),
}));

vi.mock("../lib/content/catalogo.ts", () => ({
  CATALOGO: {},
  LISTA_COLECCIONES: [],
}));

interface FichaNav {
  slug: string;
  titulo: string;
  url: string;
}

function ficha(slug: string): FichaNav {
  return { slug, titulo: slug, url: `/glosario/${slug}/` };
}

function montarFicha(actual: FichaNav, secuencia: FichaNav[] = [actual]) {
  document.body.innerHTML = `
    <main id="contenido">
      <article data-ficha data-slug="${actual.slug}">
        <p>contenido</p>
      </article>
      <wiki-navegacion data-secuencia slug="${actual.slug}">
        <script type="application/json" data-secuencia>${JSON.stringify(secuencia)}</script>
        <nav data-nav>
          <a data-direccion="anterior" href="#"><span data-titulo></span></a>
          <a data-direccion="siguiente" href="#"><span data-titulo></span></a>
        </nav>
      </wiki-navegacion>
    </main>
  `;
  return {
    main: document.getElementById("contenido") as HTMLElement,
    nav: document.querySelector("wiki-navegacion") as HTMLElement,
  };
}

function eventoToque(
  tipo: "touchstart" | "touchmove" | "touchend" | "touchcancel",
  toques: Array<{ x: number; y: number; target?: EventTarget }> = [],
) {
  const puntos = toques.map(
    (t) =>
      ({
        clientX: t.x,
        clientY: t.y,
        target: t.target ?? document.body,
        identifier: 0,
        pageX: t.x,
        pageY: t.y,
        screenX: t.x,
        screenY: t.y,
        radiusX: 0,
        radiusY: 0,
        rotationAngle: 0,
        force: 0,
      }) as unknown as Touch,
  );
  const evento = new Event(tipo, {
    bubbles: true,
    cancelable: true,
  }) as TouchEvent;
  Object.defineProperty(evento, "touches", {
    value: tipo === "touchend" || tipo === "touchcancel" ? [] : puntos,
  });
  Object.defineProperty(evento, "changedTouches", { value: puntos });
  Object.defineProperty(evento, "targetTouches", {
    value: tipo === "touchend" || tipo === "touchcancel" ? [] : puntos,
  });
  return evento;
}

function swipe(
  target: EventTarget,
  dx: number,
  dy: number,
  duracionMs = 200,
  opciones: { mover?: boolean; inicioX?: number; inicioY?: number } = {},
) {
  const x0 = opciones.inicioX ?? 200;
  const y0 = opciones.inicioY ?? 300;
  target.dispatchEvent(eventoToque("touchstart", [{ x: x0, y: y0, target }]));
  if (opciones.mover !== false) {
    target.dispatchEvent(
      eventoToque("touchmove", [{ x: x0 + dx / 2, y: y0 + dy / 2, target }]),
    );
  }
  vi.advanceTimersByTime(duracionMs);
  target.dispatchEvent(
    eventoToque("touchend", [{ x: x0 + dx, y: y0 + dy, target }]),
  );
}

async function cargarModulo() {
  vi.resetModules();
  navigate.mockReset().mockResolvedValue(undefined);
  aplicarTema.mockReset();
  aplicarEstilos.mockReset();
  temaInicial.mockReset().mockReturnValue("light");
  return import("./islas.ts");
}

function stubMatchMedia(reduce = false) {
  const mm = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  vi.stubGlobal("matchMedia", mm);
  return mm;
}

function stubFetch(htmlPorUrl: Record<string, string> = {}) {
  const fetchMock = vi.fn(async (url: string) => {
    const html = htmlPorUrl[url] ?? "";
    return {
      ok: html.length > 0,
      text: async () => html,
    } as Response;
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function htmlFichaVecina(slug: string) {
  return `<!doctype html><html><body><main id="contenido"><article data-ficha data-slug="${slug}"><script>window.x=1</script><h2 id="titulo">T</h2><p>vecina ${slug}</p></article></main></body></html>`;
}

function eventoAstro<T extends Record<string, unknown>>(
  nombre: string,
  props: T,
) {
  const evento = new win.Event(nombre) as unknown as T & Event;
  for (const [clave, valor] of Object.entries(props)) {
    Object.defineProperty(evento, clave, {
      value: valor,
      writable: true,
      configurable: true,
    });
  }
  return evento;
}

async function flush() {
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}

async function montarNavegacion(
  actual: FichaNav,
  secuencia: FichaNav[],
  htmlPorUrl: Record<string, string> = {},
) {
  stubFetch(htmlPorUrl);
  const { registrarNavegacion } = await cargarModulo();
  const montado = montarFicha(actual, secuencia);
  registrarNavegacion();
  await flush();
  await vi.runAllTimersAsync();
  await flush();
  return { ...montado, registrarNavegacion };
}

describe("swipe y transición - registrarNavegacion", () => {
  it("marca el swipe como direction swipe y omite la animación secundaria", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarNavegacion(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    const skipTransition = vi.fn();
    const preparacion = eventoAstro("astro:before-preparation", {
      direction: "forward",
      info: "siguiente",
      sourceElement: document.querySelector("wiki-navegacion"),
      to: new URL(b.url, "http://localhost"),
      loader: undefined as unknown,
      newDocument: undefined as unknown,
    });
    document.dispatchEvent(preparacion);
    expect((preparacion as unknown as { direction: string }).direction).toBe(
      "swipe",
    );
    expect(typeof (preparacion as unknown as { loader?: unknown }).loader).toBe(
      "function",
    );

    const swap = eventoAstro("astro:before-swap", {
      direction: "swipe",
      viewTransition: { skipTransition },
    });
    document.dispatchEvent(swap);
    expect(skipTransition).toHaveBeenCalledTimes(1);
  });

  it("no omite la animación en navegaciones back/forward de botones", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarNavegacion(a, [a, b]);

    const skipBack = vi.fn();
    document.dispatchEvent(
      eventoAstro("astro:before-swap", {
        direction: "back",
        viewTransition: { skipTransition: skipBack },
      }),
    );
    document.dispatchEvent(
      eventoAstro("astro:before-swap", {
        direction: "forward",
        viewTransition: { skipTransition: vi.fn() },
      }),
    );
    expect(skipBack).not.toHaveBeenCalled();
  });

  it("convierte el botón anterior en direction back", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarNavegacion(b, [a, b]);
    const botonAnterior = document.querySelector('[data-direccion="anterior"]');
    const preparacion = eventoAstro("astro:before-preparation", {
      direction: "forward",
      info: undefined,
      sourceElement: botonAnterior,
      to: new URL(a.url, "http://localhost"),
    });
    document.dispatchEvent(preparacion);
    expect((preparacion as unknown as { direction: string }).direction).toBe(
      "back",
    );
  });

  it("no toca la dirección en una navegación normal", async () => {
    const a = ficha("a");
    await montarNavegacion(a, [a]);
    const preparacion = eventoAstro("astro:before-preparation", {
      direction: "forward",
      info: undefined,
      sourceElement: document.body,
      to: new URL("/otra/", "http://localhost"),
    });
    document.dispatchEvent(preparacion);
    expect((preparacion as unknown as { direction: string }).direction).toBe(
      "forward",
    );
  });

  it("inyecta el HTML precargado en el loader del swipe", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarNavegacion(a, [a, b], {
      [b.url]: `<!doctype html><html><body><noscript>x</noscript><main id="contenido"><article data-ficha>ok</article></main></body></html>`,
    });

    const preparacion = eventoAstro("astro:before-preparation", {
      direction: "forward",
      info: "siguiente",
      sourceElement: document.querySelector("wiki-navegacion"),
      to: new URL(b.url, "http://localhost"),
      loader: undefined as unknown,
      newDocument: undefined as unknown,
    });
    document.dispatchEvent(preparacion);
    const loader = (preparacion as unknown as { loader: () => Promise<void> })
      .loader;
    await loader();
    const newDocument = (preparacion as unknown as { newDocument: Document })
      .newDocument;
    expect(newDocument.querySelector("noscript")).toBeNull();
    expect(newDocument.querySelector("[data-ficha]")?.textContent).toBe("ok");
  });

  it("reaplica tema y estilos tras astro:after-swap", async () => {
    const a = ficha("a");
    await montarNavegacion(a, [a]);
    document.dispatchEvent(new Event("astro:after-swap"));
    expect(temaInicial).toHaveBeenCalled();
    expect(aplicarTema).toHaveBeenCalledWith("light");
    expect(aplicarEstilos).toHaveBeenCalled();
  });

  it("registra la navegación una sola vez", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarNavegacion(a, [a, b]);
    const { registrarNavegacion } = await import("./islas.ts");
    registrarNavegacion();
    registrarNavegacion();

    const skipTransition = vi.fn();
    document.dispatchEvent(
      eventoAstro("astro:before-swap", {
        direction: "swipe",
        viewTransition: { skipTransition },
      }),
    );
    expect(skipTransition).toHaveBeenCalledTimes(1);
  });

  it("skipTransition solo se aplica al swipe, no al clic en botones", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarNavegacion(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    const skipSwipe = vi.fn();
    const prepSwipe = eventoAstro("astro:before-preparation", {
      direction: "forward",
      info: "siguiente",
      sourceElement: document.querySelector("wiki-navegacion"),
      to: new URL(b.url, "http://localhost"),
      loader: undefined as unknown,
      newDocument: undefined as unknown,
    });
    document.dispatchEvent(prepSwipe);
    document.dispatchEvent(
      eventoAstro("astro:before-swap", {
        direction: (prepSwipe as unknown as { direction: string }).direction,
        viewTransition: { skipTransition: skipSwipe },
      }),
    );

    const skipBoton = vi.fn();
    const botonSiguiente = document.querySelector(
      '[data-direccion="siguiente"]',
    );
    const prepBoton = eventoAstro("astro:before-preparation", {
      direction: "forward",
      info: undefined,
      sourceElement: botonSiguiente,
      to: new URL(b.url, "http://localhost"),
    });
    document.dispatchEvent(prepBoton);
    document.dispatchEvent(
      eventoAstro("astro:before-swap", {
        direction: (prepBoton as unknown as { direction: string }).direction,
        viewTransition: { skipTransition: skipBoton },
      }),
    );

    expect(skipSwipe).toHaveBeenCalledTimes(1);
    expect(skipBoton).not.toHaveBeenCalled();
    expect((prepBoton as unknown as { direction: string }).direction).toBe(
      "forward",
    );
  });
});

function stubLayoutFicha(ancho = 360, gap = 24) {
  const fichaEl = document.querySelector<HTMLElement>("[data-ficha]");
  if (fichaEl) {
    fichaEl.getBoundingClientRect = () =>
      ({
        width: ancho,
        height: 800,
        top: 0,
        left: 0,
        right: ancho,
        bottom: 800,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }) as DOMRect;
  }
  const original = win.getComputedStyle.bind(
    win,
  ) as unknown as typeof getComputedStyle;
  vi.stubGlobal("getComputedStyle", (el: Element) => {
    const estilo = original(el);
    if (el instanceof HTMLElement && el.classList.contains("ficha-carrusel")) {
      return new Proxy(estilo as unknown as object, {
        get(obj, prop) {
          if (prop === "columnGap") return `${gap}px`;
          const valor = (obj as Record<string | symbol, unknown>)[prop];
          return typeof valor === "function"
            ? (valor as (...args: unknown[]) => unknown).bind(obj)
            : valor;
        },
      }) as unknown as CSSStyleDeclaration;
    }
    return estilo;
  });
}

async function montarSwipe(
  actual: FichaNav,
  secuencia: FichaNav[],
  htmlPorUrl: Record<string, string> = {},
) {
  const montado = await montarNavegacion(actual, secuencia, htmlPorUrl);
  stubLayoutFicha();
  return montado;
}

describe("swipe y transición - gesto WikiNavegacion", () => {
  it("navega a la siguiente ficha con swipe izquierda válido", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    swipe(document.body, -120, 0, 200);
    await vi.advanceTimersByTimeAsync(200);
    await flush();

    expect(navigate).toHaveBeenCalledWith(
      b.url,
      expect.objectContaining({ info: "siguiente" }),
    );
  });

  it("navega a la ficha anterior con swipe derecha válido", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(b, [a, b], { [a.url]: htmlFichaVecina("a") });

    swipe(document.body, 120, 0, 200);
    await vi.advanceTimersByTimeAsync(200);
    await flush();

    expect(navigate).toHaveBeenCalledWith(
      a.url,
      expect.objectContaining({ info: "anterior" }),
    );
  });

  it("ignora un gesto vertical dominante", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    swipe(document.body, -20, -120, 200);
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("vuelve al origen si el gesto horizontal no es válido al soltar", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    swipe(document.body, -40, 0, 200); // por debajo del umbral
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("no inicia swipe desde una zona excluida", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });
    const enlace = document.createElement("a");
    enlace.href = "#";
    document.body.appendChild(enlace);

    swipe(enlace, -120, 0, 200);
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("no navega con prefers-reduced-motion pero respeta el gesto válido", async () => {
    stubMatchMedia(true);
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    swipe(document.body, -120, 0, 200);
    await flush();

    expect(navigate).toHaveBeenCalledWith(
      b.url,
      expect.objectContaining({ info: "siguiente" }),
    );
    expect(document.querySelector(".ficha-carrusel")).toBeNull();
  });

  it("bloquea un segundo gesto mientras hay navegación en curso", async () => {
    const a = ficha("a");
    const b = ficha("b");
    const c = ficha("c");
    await montarSwipe(b, [a, b, c], {
      [a.url]: htmlFichaVecina("a"),
      [c.url]: htmlFichaVecina("c"),
    });

    swipe(document.body, -120, 0, 200);
    swipe(document.body, 120, 0, 200);
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith(
      c.url,
      expect.objectContaining({ info: "siguiente" }),
    );
  });

  it("restablece el estado tras pageshow persistido (bfcache)", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    swipe(document.body, -120, 0, 200);
    await vi.advanceTimersByTimeAsync(200);
    await flush();
    expect(navigate).toHaveBeenCalledTimes(1);

    const pageShow = new Event("pageshow") as unknown as PageTransitionEvent;
    Object.defineProperty(pageShow, "persisted", { value: true });
    window.dispatchEvent(pageShow);
    await flush();

    navigate.mockClear();
    swipe(document.body, -120, 0, 200);
    await vi.advanceTimersByTimeAsync(300);
    await flush();
    expect(navigate).toHaveBeenCalledTimes(1);
  });

  it("no navega si no hay vecina en esa dirección", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    swipe(document.body, 120, 0, 200); // anterior desde el primer elemento
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("cancela el gesto en multitouch", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    document.body.dispatchEvent(
      eventoToque("touchstart", [
        { x: 200, y: 300, target: document.body },
        { x: 220, y: 300, target: document.body },
      ]),
    );
    document.body.dispatchEvent(
      eventoToque("touchend", [{ x: 80, y: 300, target: document.body }]),
    );
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("cancela el gesto en touchcancel", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    document.body.dispatchEvent(
      eventoToque("touchstart", [{ x: 200, y: 300, target: document.body }]),
    );
    document.body.dispatchEvent(
      eventoToque("touchmove", [{ x: 100, y: 300, target: document.body }]),
    );
    document.body.dispatchEvent(
      eventoToque("touchcancel", [{ x: 100, y: 300, target: document.body }]),
    );
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("recoloca la vecina si el gesto cambia de sentido", async () => {
    const a = ficha("a");
    const b = ficha("b");
    const c = ficha("c");
    await montarSwipe(b, [a, b, c], {
      [a.url]: htmlFichaVecina("a"),
      [c.url]: htmlFichaVecina("c"),
    });

    const target = document.body;
    target.dispatchEvent(
      eventoToque("touchstart", [{ x: 200, y: 300, target }]),
    );
    target.dispatchEvent(eventoToque("touchmove", [{ x: 80, y: 300, target }])); // izquierda => siguiente
    await flush();
    expect(
      document.querySelector('[data-ficha-vecina][data-url="/glosario/c/"]'),
    ).not.toBeNull();

    target.dispatchEvent(
      eventoToque("touchmove", [{ x: 320, y: 300, target }]),
    ); // derecha => anterior
    await flush();
    expect(
      document.querySelector('[data-ficha-vecina][data-url="/glosario/a/"]'),
    ).not.toBeNull();
    expect(document.querySelectorAll("[data-ficha-vecina]")).toHaveLength(1);

    vi.advanceTimersByTime(200);
    target.dispatchEvent(eventoToque("touchend", [{ x: 320, y: 300, target }]));
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(navigate).toHaveBeenCalledWith(
      a.url,
      expect.objectContaining({ info: "anterior" }),
    );
  });

  it("monta el carrusel con la vecina bajada al scroll actual", async () => {
    Object.defineProperty(win, "scrollY", {
      value: 420,
      writable: true,
      configurable: true,
    });
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });

    const target = document.body;
    target.dispatchEvent(
      eventoToque("touchstart", [{ x: 200, y: 300, target }]),
    );
    target.dispatchEvent(eventoToque("touchmove", [{ x: 80, y: 300, target }]));
    await flush();

    const vecina = document.querySelector<HTMLElement>("[data-ficha-vecina]");
    expect(vecina).not.toBeNull();
    expect(vecina?.style.transform).toBe("translateY(420px)");
    expect(vecina?.getAttribute("inert")).toBe("");
    expect(vecina?.getAttribute("aria-hidden")).toBe("true");
    expect(
      document
        .getElementById("contenido")
        ?.classList.contains("carrusel-activo"),
    ).toBe(true);
  });

  it("si la vecina tarda, navega tras el tope sin bloquear el gesto", async () => {
    const a = ficha("a");
    const b = ficha("b");
    let resolver!: (v: string) => void;
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolver = (html: string) =>
            resolve({ ok: true, text: async () => html } as Response);
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const { registrarNavegacion } = await cargarModulo();
    montarFicha(a, [a, b]);
    registrarNavegacion();
    stubLayoutFicha();
    await flush();

    swipe(document.body, -120, 0, 200);
    await vi.advanceTimersByTimeAsync(1200); // 200ms salida + 1000ms tope
    await flush();

    expect(navigate).toHaveBeenCalledWith(
      b.url,
      expect.objectContaining({ info: "siguiente" }),
    );
    resolver(htmlFichaVecina("b")); // evita promesa colgada
    await flush();
  });

  it("restablece el carrusel si navigate falla", async () => {
    const a = ficha("a");
    const b = ficha("b");
    await montarSwipe(a, [a, b], { [b.url]: htmlFichaVecina("b") });
    navigate.mockRejectedValueOnce(new Error("fallo"));

    swipe(document.body, -120, 0, 200);
    await vi.advanceTimersByTimeAsync(300);
    await flush();

    expect(document.querySelector(".ficha-carrusel")).toBeNull();
    expect(
      document
        .getElementById("contenido")
        ?.classList.contains("carrusel-activo"),
    ).toBe(false);
  });
});

describe("swipe y transición - contrato CSS", () => {
  it("anula la animación nativa solo para data-astro-transition=swipe", async () => {
    const { readFileSync } = await import("node:fs");
    const { resolve } = await import("node:path");
    const css = readFileSync(
      resolve(process.cwd(), "src/styles/global.css"),
      "utf8",
    );

    expect(css).toContain(
      'html[data-astro-transition="swipe"]::view-transition-old(root)',
    );
    expect(css).toContain(
      'html[data-astro-transition="swipe"]::view-transition-new(root)',
    );
    expect(css).toMatch(
      /html\[data-astro-transition="swipe"\]::view-transition-old\(root\),\s*html\[data-astro-transition="swipe"\]::view-transition-new\(root\)\s*\{[\s\S]*?animation:\s*none\s*!important;/,
    );
  });

  it("conserva las animaciones direccionales para back/forward", async () => {
    const { readFileSync } = await import("node:fs");
    const { resolve } = await import("node:path");
    const css = readFileSync(
      resolve(process.cwd(), "src/styles/global.css"),
      "utf8",
    );

    expect(css).toContain("::view-transition-old(root)");
    expect(css).toContain("wiki-ficha-salir-izquierda");
    expect(css).toContain("wiki-ficha-entrar-derecha");
    expect(css).toContain(
      '[data-astro-transition="back"]::view-transition-old(root)',
    );
    expect(css).toContain("wiki-ficha-salir-derecha");
    expect(css).toContain("wiki-ficha-entrar-izquierda");
  });

  it("define la estructura del carrusel táctil", async () => {
    const { readFileSync } = await import("node:fs");
    const { resolve } = await import("node:path");
    const css = readFileSync(
      resolve(process.cwd(), "src/styles/global.css"),
      "utf8",
    );

    expect(css).toContain(".carrusel-activo");
    expect(css).toContain("overflow: hidden");
    expect(css).toContain(".ficha-carrusel");
    expect(css).toContain("display: flex");
  });
});

let win: Window;

beforeEach(() => {
  win = new Window({ url: "http://localhost/glosario/a/" });
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", win.document);
  vi.stubGlobal("HTMLElement", win.HTMLElement);
  vi.stubGlobal("Element", win.Element);
  vi.stubGlobal("Node", win.Node);
  vi.stubGlobal("Event", win.Event);
  vi.stubGlobal("CustomEvent", win.CustomEvent);
  vi.stubGlobal("CustomElementRegistry", win.CustomElementRegistry);
  vi.stubGlobal("customElements", win.customElements);
  vi.stubGlobal("DOMParser", win.DOMParser);
  vi.stubGlobal("getComputedStyle", win.getComputedStyle.bind(win));
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) =>
    setTimeout(() => cb(Date.now()), 16),
  );
  vi.stubGlobal("cancelAnimationFrame", (id: number) => clearTimeout(id));
  vi.stubGlobal("location", win.location);
  vi.useFakeTimers();
  win.setTimeout = globalThis.setTimeout.bind(
    globalThis,
  ) as unknown as typeof win.setTimeout;
  win.clearTimeout = globalThis.clearTimeout.bind(
    globalThis,
  ) as unknown as typeof win.clearTimeout;
  stubMatchMedia(false);
  stubFetch();
  Object.defineProperty(win, "scrollY", {
    value: 0,
    writable: true,
    configurable: true,
  });
  Object.defineProperty(win, "innerWidth", {
    value: 390,
    writable: true,
    configurable: true,
  });
});

afterEach(async () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  await win.happyDOM.abort();
  win.close();
});
