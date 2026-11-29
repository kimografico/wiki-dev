// Genera una entrada de la wiki con Gemini a partir de un prompt (Telegram).
//
// Flujo:
//  1. Inyecta al modelo las plantillas (specs/plantillas), los enums y los
//     slugs existentes, leídos del repo — el prompt no lleva el schema
//     hardcodeado, así no se desincroniza de src/lib/content/esquemas.ts.
//  2. Pide JSON {coleccion, slug, contenido} — la colección, la categoría y
//     los tags los decide el modelo entre los enums inyectados — y escribe
//     content/<coleccion>/<slug>.md.
//  3. Valida con validarContenido(); si hay errores o la API falla, reintenta
//     esperando 30 s y alternando dos modelos (3.8 → 3.6 → 3.8 → 3.6),
//     alimentando al modelo con lo que falló. Si se agotan los intentos,
//     deja la frase del último error en ERROR_FILE (para la notificación de
//     Telegram), aborta con error y el job no hace push (main queda intacto).
//
// Requiere GEMINI_API_KEY y el prompt en argv[2] o en la env PROMPT.
// Escribe `ruta=`, `coleccion=`, `slug=` y `categoria=` en GITHUB_OUTPUT si existe.
//
// Modo sin API: `node scripts/add-concept.ts --slug <coleccion> <slug>` da de alta
// un slug en SECUENCIAS en orden alfabético, sin crear entrada ni llamar a Gemini.
import {
  appendFile,
  access,
  mkdir,
  readFile,
  unlink,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";
import { slugsDe } from "../src/lib/content/archivos.ts";
import {
  CATEGORIAS,
  COLECCIONES,
  ETIQUETAS,
  SECCIONES_OBLIGATORIAS,
} from "../src/lib/content/esquemas.ts";
import { CATALOGO } from "../src/lib/content/catalogo.ts";
import { validarContenido } from "./validate-content.ts";

/** Modelos alternados en cada intento */
const MODELOS = ["gemini-3.8-flash", "gemini-3.6-flash"];
const MAX_INTENTOS = MODELOS.length * 2;
/** Espera entre intentos; los tests la bajan con la env ESPERA_REINTENTO_MS. */
const ESPERA_REINTENTO_MS = 30 * 1000;

interface EntradaGenerada {
  coleccion: string;
  slug: string;
  contenido: string;
}

interface RespuestaGemini {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string; thought?: boolean }> };
  }>;
}

/** Espera `ms` milisegundos (entre intentos, para no saturar la API). */
function dormir(ms: number): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

/** Frase con el code, message y status del error de la API (o el cuerpo). */
async function describirError(res: Response): Promise<string> {
  const cuerpo = await res.text();
  try {
    const dato = JSON.parse(cuerpo) as {
      error?: { code?: number; message?: string; status?: string };
    };
    const detalle = dato.error;
    if (detalle?.message) {
      const codigo = detalle.code ?? res.status;
      const estado = detalle.status ? ` (${detalle.status})` : "";
      return `Gemini respondió ${codigo}${estado}: ${detalle.message}`;
    }
  } catch {
    // Cuerpo que no es JSON: se describe con el estado y el texto crudo.
  }
  return `Gemini respondió ${res.status}: ${cuerpo}`;
}

/** Llama a la API de Gemini y devuelve el texto (sin pensamientos). */
export async function llamarGemini(
  apiKey: string,
  system: string,
  usuario: string,
  modelo = MODELOS[0],
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: usuario }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 },
        maxOutputTokens: 16384,
      },
    }),
  });
  if (!res.ok) {
    throw new Error(await describirError(res));
  }
  const data = (await res.json()) as RespuestaGemini;
  const partes = data.candidates?.[0]?.content?.parts ?? [];
  const texto = partes.find((p) => !p.thought && p.text)?.text;
  if (!texto) throw new Error("Gemini devolvió una respuesta vacía");
  return texto;
}

/** Parsea la respuesta del modelo, aceptando también bloques ```json. */
export function parsearSalida(texto: string): EntradaGenerada {
  const limpio = texto
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const dato = JSON.parse(limpio) as Partial<EntradaGenerada>;
  if (
    typeof dato.coleccion !== "string" ||
    typeof dato.slug !== "string" ||
    typeof dato.contenido !== "string"
  ) {
    throw new Error(
      "La respuesta no tiene el formato {coleccion, slug, contenido}",
    );
  }
  return {
    coleccion: dato.coleccion,
    slug: dato.slug,
    contenido: dato.contenido,
  };
}

/** Ensambla el system prompt con plantillas, enums y slugs del repo. */
export async function construirSystem(raiz = "."): Promise<string> {
  const plantillas: string[] = [];
  for (const coleccion of COLECCIONES) {
    const texto = await readFile(
      join(raiz, "specs", "plantillas", CATALOGO[coleccion].plantilla),
      "utf8",
    );
    const secciones = SECCIONES_OBLIGATORIAS[coleccion]
      .map((s) => `## ${s}`)
      .join(", ");
    plantillas.push(
      `<${coleccion}>\nSecciones obligatorias: ${secciones}\nPlantilla:\n${texto}\n</${coleccion}>`,
    );
  }

  const existentes: string[] = [];
  for (const coleccion of COLECCIONES) {
    for (const slug of await slugsDe(join(raiz, "content", coleccion))) {
      existentes.push(`${coleccion}/${slug}`);
    }
  }

  return `Eres el redactor de entradas de una wiki técnica hecha con Astro (Markdown con frontmatter YAML, en español). Genera UNA sola entrada completa a partir de la petición del usuario.

## Colecciones disponibles (elige exactamente una; la eliges tú)
${plantillas.join("\n\n")}

## Cómo eliges la colección, la categoría y los tags
Las plantillas de arriba son solo estructura: sus valores de ejemplo (categoria, tags, web, npm...) NO son fijos por colección. Decide según la petición:
- glosario: término o concepto que se explica por sí solo (closure, CI/CD, hidratación).
- tecnologias: tecnología o producto que existe fuera de un paquete: lenguaje, framework, plataforma o servicio (React, Astro, GitHub Pages).
- paquetes: paquete instalable de npm (vite, zod).
- comparativas: la petición compara dos o más entradas existentes (Astro frente a Next.js).
- patrones: solución reutilizable a un problema recurrente, con estructura y ejemplo (Singleton, Observer, repositorio).
- ia: modelos, agentes, prompts o técnicas de inteligencia artificial (LLM, agente, RAG, prompt engineering).
- testing: herramientas, técnicas o conceptos de pruebas (cobertura, tests E2E, tests de carga).
- No elijas glosario por defecto: si la petición nombra un producto, un framework o un paquete concreto, va en tecnologias o paquetes; si describe cómo se resuelve un problema repetido, en patrones; si es de IA o de pruebas, en ia o testing.
- categoria: exactamente uno de: ${CATEGORIAS.join(", ")}. Elige la que mejor describa la entrada (framework para un framework, herramienta para un paquete, despliegue para un servicio de hosting, lenguaje para un lenguaje, concepto para un término del glosario); no te limites a la de la plantilla.
- tags: 1-3 de: ${ETIQUETAS.join(", ")} que describan de verdad la entrada. Usa [] solo si ninguna aplica.

## Reglas del frontmatter
- titulo: título de la entrada.
- resumen: máximo 200 caracteres, descripción concisa.
- fecha: NO la escribas. El script añade la fecha de alta (YYYY-MM-DD).
- categoria y tags: los que hayas elegido en la sección anterior.
- alias: array de sinónimos (puede ser []).
- relacionados: array con máximo 4 slugs de los existentes (puede ser []).
- fuentes: array de URLs http(s) reales; si no tienes fuentes fiables, [].
- autoenlace: true
- glosario: campo extra "terminoEn" opcional (idioma del término).
- tecnologias y paquetes: campo extra "alternativas" (slugs existentes) y "web" opcional (URL oficial).
- comparativas: campos extra "entidades" (mínimo 2 slugs existentes) y "contexto" (obligatorio, texto).

## Reglas del cuerpo
- Secciones obligatorias de la colección elegida, todas con contenido real (nada de secciones vacías). "Alternativas" es condicional: omítela si no hay una alternativa real, sin frases como "no hay una alternativa directa".
- Extensión: glosario 150-250 palabras; el resto 250-600 (mínimo 250, 600 es objetivo). Si la petición mezcla dos conceptos con entidad propia, elige uno para esta entrada o usa una ficha paraguas con un apartado por concepto.
- NO escribas "## Relacionados" ni "## Mencionado en": los genera el layout.
- Ejemplos de código con fences (\`\`\`js, \`\`\`python, ...).
- Español técnico y claro, tono de wiki de referencia.
- No dupliques ni divagues sobre entradas ya existentes.

## Entradas existentes (no las dupliques; solo de aquí salen relacionados/entidades/alternativas)
${existentes.join("\n")}

## Salida
Devuelve SOLO un JSON válido con exactamente esta forma, sin markdown ni comentarios:
{"coleccion":"paquetes","slug":"vite","contenido":"---\\n...frontmatter...\\n---\\n\\n## Qué es\\n..."}
- "coleccion" es la que hayas elegido; "contenido" es el archivo completo: frontmatter entre --- y cuerpo Markdown.
- slug en kebab-case minúsculas y sin acentos (ej: "static-site-generation").`;
}

/** Comprueba coleccion y slug (la existencia del archivo, main). */
export function comprobar(entrada: EntradaGenerada): string | null {
  if (!(COLECCIONES as readonly string[]).includes(entrada.coleccion)) {
    return `Colección "${entrada.coleccion}" no existe; usa una de: ${COLECCIONES.join(", ")}`;
  }
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entrada.slug) ||
    entrada.slug.length > 64
  ) {
    return `Slug "${entrada.slug}" inválido: usa kebab-case minúsculas (letras, dígitos y guiones)`;
  }
  return null;
}

/** Valor de `categoria:` del frontmatter (entre los --- iniciales) del contenido. */
function categoriaDe(contenido: string): string {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(contenido)?.[1] ?? "";
  const valor = /^categoria:\s*(.+)$/m.exec(frontmatter)?.[1] ?? "";
  return valor.trim().replace(/^["']|["']$/g, "");
}

/** Fecha local en formato ISO corto (`YYYY-MM-DD`). */
function formatearFecha(fecha: Date): string {
  const ano = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

/**
 * Inyecta `fecha: YYYY-MM-DD` como primer campo del frontmatter.
 *
 * La fecha la pone el script, no el modelo: así es la fecha real de alta y no
 * una inventada. Si el modelo ya hubiera escrito una, se sustituye. Los
 * frontmatter que no son YAML (p. ej. `---json`) se dejan intactos.
 */
export function conFechaDeAlta(contenido: string, fecha = new Date()): string {
  const coincidencia = /^---\r?\n([\s\S]*?)\r?\n---/.exec(contenido);
  if (!coincidencia) return contenido;
  const eol = coincidencia[0].includes("\r\n") ? "\r\n" : "\n";
  const campos = coincidencia[1]!
    .split(/\r?\n/)
    .filter((linea) => !/^fecha\s*:/.test(linea));
  const bloque = [
    "---",
    `fecha: ${formatearFecha(fecha)}`,
    ...campos,
    "---",
  ].join(eol);
  return contenido.replace(coincidencia[0], () => bloque);
}

/** Ruta del catálogo de orden editorial, relativa a la raíz del repo. */
const RUTA_SECUENCIAS = join("src", "lib", "content", "secuencias.ts");

/** Escapa un literal antes de interpolarlo en un RegExp. */
function escaparRegex(valor: string): string {
  return valor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Añade `slug` al array de `coleccion` en SECUENCIAS: al final por defecto
 * (bot) o en orden alfabético si se pide. Si ya está, no toca el archivo.
 * Devuelve el contenido anterior para poder revertir.
 */
export async function anadirASecuencias(
  raiz: string,
  coleccion: string,
  slug: string,
  orden: "final" | "alfabetico" = "final",
): Promise<string | null> {
  const ruta = join(raiz, RUTA_SECUENCIAS);
  const anterior = await readFile(ruta, "utf8");
  const slugEscapado = escaparRegex(slug);
  const patronArray = new RegExp(
    `(  ${escaparRegex(coleccion)}: \\[[\\s\\S]*?)(\\n  \\],)`,
    "m",
  );
  const coincidencia = patronArray.exec(anterior);
  if (coincidencia) {
    const cuerpo = coincidencia[1]!;
    if (new RegExp(`"${slugEscapado}"`).test(cuerpo)) return null;
    const posterior =
      orden === "alfabetico"
        ? [...cuerpo.matchAll(/"([^"]+)"/g)]
            .map((m) => m[1]!)
            .find((actual) => actual > slug)
        : undefined;
    const siguiente = posterior
      ? anterior.replace(
          `    "${posterior}",`,
          () => `    "${slug}",\n    "${posterior}",`,
        )
      : anterior.replace(patronArray, `$1\n    "${slug}",$2`);
    await writeFile(ruta, siguiente, "utf8");
    return anterior;
  }

  const patronVacio = new RegExp(
    `(  ${escaparRegex(coleccion)}: \\[)\\],`,
    "m",
  );
  if (patronVacio.test(anterior)) {
    if (new RegExp(`"${slugEscapado}"`).test(anterior)) return null;
    const siguiente = anterior.replace(patronVacio, `$1\n    "${slug}",\n  ],`);
    await writeFile(ruta, siguiente, "utf8");
    return anterior;
  }

  throw new Error(
    `No se encontró el array de "${coleccion}" en ${RUTA_SECUENCIAS}`,
  );
}

/** Lee SECUENCIAS desde el archivo del repo para validar con el estado en disco. */
export async function leerSecuencias(
  raiz: string,
): Promise<Record<string, string[]>> {
  const texto = await readFile(join(raiz, RUTA_SECUENCIAS), "utf8");
  const resultado: Record<string, string[]> = {};
  for (const coleccion of COLECCIONES) {
    const patron = new RegExp(`  ${coleccion}: \\[([\\s\\S]*?)\\n  \\],`, "m");
    const vacio = new RegExp(`  ${coleccion}: \\[\\],`, "m");
    if (vacio.test(texto)) {
      resultado[coleccion] = [];
      continue;
    }
    const m = patron.exec(texto);
    if (!m) {
      throw new Error(
        `No se encontró el array de "${coleccion}" en ${RUTA_SECUENCIAS}`,
      );
    }
    resultado[coleccion] = [...m[1]!.matchAll(/"([^"]+)"/g)].map((x) => x[1]!);
  }
  return resultado;
}

/** Da de alta un slug en SECUENCIAS en orden alfabético, sin API ni entrada. */
export async function anadirSlug(
  coleccion: string,
  slug: string,
  raiz = ".",
): Promise<void> {
  const problema = comprobar({ coleccion, slug, contenido: "" });
  if (problema) throw new Error(problema);
  const anterior = await anadirASecuencias(raiz, coleccion, slug, "alfabetico");
  console.log(
    anterior === null
      ? `${coleccion}/${slug} ya está en SECUENCIAS`
      : `${coleccion}/${slug} añadido en orden alfabético`,
  );
}

/** Genera, valida y escribe la entrada bajo `raiz` (repo; por defecto "."). */
export async function main(raiz = "."): Promise<void> {
  const apiKey = process.env.GEMINI_API_KEY;
  const prompt = process.argv[2] ?? process.env.PROMPT;
  if (!apiKey) throw new Error("Falta la env GEMINI_API_KEY");
  if (!prompt) throw new Error("Falta el prompt (argv[2] o env PROMPT)");

  const contentDir = join(raiz, "content");
  const system = await construirSystem(raiz);
  let feedback = "";
  const esperaMs = Number(
    process.env.ESPERA_REINTENTO_MS ?? ESPERA_REINTENTO_MS,
  );

  for (let intento = 1; intento <= MAX_INTENTOS; intento++) {
    // Espera entre intentos: los 503 de "alta demanda" suelen ser transitorios.
    if (intento > 1) await dormir(esperaMs);
    const modelo = MODELOS[(intento - 1) % MODELOS.length];
    const usuario =
      intento === 1
        ? `Entrada solicitada: ${prompt}`
        : `Entrada solicitada: ${prompt}\n\nTu intento anterior no pasó la validación. Corrígelo:\n${feedback}`;

    // Tanto errores de API como respuestas ilegibles se reintentan con
    // feedback; si se agotan los intentos, main lanza y el job no hace push.
    let salida: EntradaGenerada;
    try {
      salida = parsearSalida(
        await llamarGemini(apiKey, system, usuario, modelo),
      );
    } catch (error) {
      feedback = `No se pudo generar: ${error instanceof Error ? error.message : String(error)}`;
      console.error(`Intento ${intento} (${modelo}): ${feedback}`);
      continue;
    }
    console.log(`Intento ${intento}: ${salida.coleccion}/${salida.slug}`);

    const problema = comprobar(salida);
    if (problema) {
      feedback = problema;
      continue;
    }

    const ruta = join(contentDir, salida.coleccion, `${salida.slug}.md`);
    // Nunca sobrescribir una entrada existente: el validador no la marcaría
    // como duplicada (mismo nombre de archivo) y se perdería contenido.
    try {
      await access(ruta);
      feedback = `La entrada "${ruta}" ya existe. Elige otro slug más específico para el concepto solicitado.`;
      continue;
    } catch {
      // No existe: es el caso esperado.
    }
    await mkdir(join(contentDir, salida.coleccion), { recursive: true });
    // La fecha la pone el script, no el modelo.
    const contenido = conFechaDeAlta(salida.contenido);
    await writeFile(ruta, contenido, "utf8");

    // El orden editorial (SECUENCIAS) es código: hay que mantenerlo al alta.
    const secuenciasAnterior = await anadirASecuencias(
      raiz,
      salida.coleccion,
      salida.slug,
    );
    const secuencias = await leerSecuencias(raiz);

    const { errores } = await validarContenido(contentDir, { secuencias });
    const bloqueantes = errores.filter((e) => {
      if (e.includes(ruta)) return true;
      if (!e.includes("SECUENCIAS")) return false;
      // "falta X en SECUENCIAS" de otro slug preexistente no lo causamos nosotros.
      const faltaOtro = /^.+: falta "(.+)" en SECUENCIAS$/.exec(e);
      if (faltaOtro && faltaOtro[1] !== salida.slug) return false;
      return true;
    });
    if (bloqueantes.length === 0) {
      if (process.env.GITHUB_OUTPUT) {
        await appendFile(
          process.env.GITHUB_OUTPUT,
          `ruta=${ruta}\ncoleccion=${salida.coleccion}\nslug=${salida.slug}\ncategoria=${categoriaDe(contenido)}\n`,
        );
      }
      console.log(`Entrada generada y validada: ${ruta}`);
      return;
    }

    await unlink(ruta); // no dejar contenido inválido en el árbol
    if (secuenciasAnterior !== null) {
      await writeFile(join(raiz, RUTA_SECUENCIAS), secuenciasAnterior, "utf8");
    }
    feedback = bloqueantes.join("\n");
    console.error(`Validación fallida:\n${feedback}`);
  }

  throw new Error(
    `No se pudo generar una entrada válida tras ${MAX_INTENTOS} intentos.\n${feedback}`,
  );
}

/**
 * Deja la frase del último error en ERROR_FILE para que el workflow la
 * incluya en la notificación de Telegram (una sola línea, sin saltos).
 */
export async function guardarError(error: unknown): Promise<void> {
  const ruta = process.env.ERROR_FILE;
  if (!ruta) return;
  const frase = (error instanceof Error ? error.message : String(error))
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 600);
  await writeFile(ruta, frase, "utf8");
}

// Ejecución directa (patrón de validate-content.ts): al importar el módulo
// desde los tests no se lanza ningún trabajo.
const esEjecucionDirecta =
  process.argv[1] !== undefined &&
  import.meta.url ===
    new URL(`file://${process.argv[1].replace(/\\/g, "/")}`).href;

if (esEjecucionDirecta) {
  try {
    if (process.argv[2] === "--slug") {
      await anadirSlug(process.argv[3] ?? "", process.argv[4] ?? "");
    } else {
      await main();
    }
  } catch (error) {
    await guardarError(error);
    throw error;
  }
}
