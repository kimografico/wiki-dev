import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CAMPOS_RELACION,
  CATEGORIAS,
  COLECCIONES,
  ETIQUETAS,
  SECCIONES_GENERADAS,
  SECCIONES_OBLIGATORIAS,
} from "../src/lib/content/esquemas.ts";
import { lineas } from "./contexto-wiki.ts";
import { MIN_PALABRAS } from "./validate-content.ts";

/** Ruta del script con barras normales, como la compara su ejecución directa. */
const RUTA_SCRIPT = fileURLToPath(
  new URL("./contexto-wiki.ts", import.meta.url),
).replace(/\\/g, "/");

const raices: string[] = [];

afterEach(async () => {
  vi.restoreAllMocks();
  await Promise.all(
    raices.map((raiz) => rm(raiz, { recursive: true, force: true })),
  );
  raices.length = 0;
});

/** Checkout mínimo: plantillas, carpetas de contenido y sin entradas. */
async function raizContexto(): Promise<string> {
  const raiz = await mkdtemp(join(tmpdir(), "wiki-contexto-"));
  raices.push(raiz);
  await mkdir(join(raiz, "specs", "plantillas"), { recursive: true });
  for (const coleccion of COLECCIONES) {
    await mkdir(join(raiz, "content", coleccion), { recursive: true });
  }
  return raiz;
}

async function escribirEntrada(
  raiz: string,
  coleccion: string,
  slug: string,
  frontmatter: string,
  cuerpo = "texto",
): Promise<void> {
  await writeFile(
    join(raiz, "content", coleccion, `${slug}.md`),
    `---\n${frontmatter}\n---\n\n${cuerpo}\n`,
  );
}

/** Dos entradas para comprobar que el filtro mira slug, título y alias. */
async function raizConIndice(): Promise<string> {
  const raiz = await raizContexto();
  await escribirEntrada(
    raiz,
    "glosario",
    "integracion",
    "titulo: Integración continua\nalias:\n  - Jenkins\n  - CI",
    "cuerpo irrelevante",
  );
  await escribirEntrada(
    raiz,
    "tecnologias",
    "lockfile",
    "titulo: Lockfile",
    "cuerpo irrelevante",
  );
  return raiz;
}

async function contexto(filtro: string[], raiz: string): Promise<string> {
  return (await lineas(filtro, raiz)).join("\n");
}

describe("lineas", () => {
  it("muestra las reglas vigentes tomadas de los esquemas", async () => {
    const texto = await contexto([], await raizContexto());

    expect(texto).toContain("# Contexto de la wiki");
    expect(texto).toContain(
      "Generado en caliente del checkout; no editar. Fuentes: `specs/MANUAL.md`,",
    );
    expect(texto).toContain(`- Colecciones: ${COLECCIONES.join(", ")}`);
    expect(texto).toContain(`- Categorías: ${CATEGORIAS.join(", ")}`);
    expect(texto).toContain(`- Etiquetas: ${ETIQUETAS.join(", ")}`);
    expect(texto).toContain(
      `- Secciones generadas por el layout (no escribirlas): ${SECCIONES_GENERADAS.join(", ")}`,
    );
    expect(texto).toContain(
      `- Extensión: glosario ${MIN_PALABRAS.glosario}–250 palabras; fichas ${MIN_PALABRAS.tecnologias}–600 (mínimo ${MIN_PALABRAS.tecnologias}; 600 es objetivo).`,
    );
  });

  it("detalla las secciones obligatorias y las relaciones de cada colección", async () => {
    const texto = await contexto([], await raizContexto());

    expect(texto).toContain("Secciones obligatorias y campos de relación:");
    for (const coleccion of COLECCIONES) {
      expect(texto).toContain(
        `- \`${coleccion}\`: ${SECCIONES_OBLIGATORIAS[coleccion].join(" · ")}. Relación: ${CAMPOS_RELACION[coleccion].join(", ") || "ninguna"}.`,
      );
    }
  });

  it("incluye cada plantilla con su ruta y sin espacios finales", async () => {
    const raiz = await raizContexto();
    const plantilla = join(raiz, "specs", "plantillas", "glosario.md");
    await mkdir(join(raiz, "specs", "plantillas", "sub"), { recursive: true });
    const anidada = join(raiz, "specs", "plantillas", "sub", "patron.md");
    await writeFile(plantilla, "  plantilla glosario  \n\n");
    await writeFile(anidada, "plantilla patrón\n\n");
    await writeFile(join(raiz, "specs", "plantillas", "ignorado.txt"), "no");

    const texto = await contexto([], raiz);

    expect(texto).toContain("## Plantillas");
    expect(texto).toContain(`### glosario (\`${plantilla}\`)`);
    expect(texto).toContain(`### patron (\`${anidada}\`)`);
    expect(texto).toContain("  plantilla glosario\n");
    expect(texto).toContain("plantilla patrón\n");
    expect(texto).not.toContain("ignorado");
  });

  it("indexa el slug, título, categoría, palabras y alias de cada entrada", async () => {
    const raiz = await raizContexto();
    await escribirEntrada(
      raiz,
      "glosario",
      "alfa",
      "titulo: Alfa\ncategoria: concepto\nalias:\n  - Beta\n  - Gamma",
      "una dos tres",
    );
    await escribirEntrada(
      raiz,
      "glosario",
      "beta",
      "alias: 42",
      "cuatro cinco",
    );
    await escribirEntrada(
      raiz,
      "tecnologias",
      "zeta",
      "titulo: Zeta\ncategoria: framework",
      "seis siete ocho nueve",
    );
    await writeFile(join(raiz, "content", "glosario", "notas.txt"), "ignorado");

    const texto = await contexto([], raiz);

    expect(texto).toContain("## Índice de contenido");
    expect(texto).toContain(
      "`slug` — título · colección/categoría · palabras · alias",
    );
    expect(texto).toContain(
      "- `alfa` — Alfa · glosario/concepto · 3 p. · alias: Beta, Gamma",
    );
    expect(texto).toContain("- `beta` —  · glosario/ · 2 p.");
    expect(texto).toContain("- `zeta` — Zeta · tecnologias/framework · 4 p.");
    expect(texto).not.toContain("notas.txt");
  });

  it("filtra el índice por slug, título o alias", async () => {
    const raiz = await raizConIndice();

    expect(await contexto(["integracion"], raiz)).toContain(
      "- `integracion` —",
    );
    expect(await contexto(["continua"], raiz)).toContain("- `integracion` —");
    expect(await contexto(["jenkins"], raiz)).toContain("- `integracion` —");
    expect(await contexto(["lockfile"], raiz)).not.toContain(
      "- `integracion` —",
    );
  });

  it("acepta varios términos y busca solo en el índice", async () => {
    const raiz = await raizConIndice();

    const ambos = await contexto(["integracion", "lockfile"], raiz);
    expect(ambos).toContain("- `integracion` —");
    expect(ambos).toContain("- `lockfile` —");

    const ninguno = await contexto(["irrelevante"], raiz);
    expect(ninguno).toContain("# Contexto de la wiki");
    expect(ninguno).not.toContain("- `integracion` —");
    expect(ninguno).not.toContain("- `lockfile` —");
  });
});

describe("ejecución directa", () => {
  it("imprime el contexto filtrado con los términos en mayúsculas", async () => {
    const base = await raizConIndice();

    const salida = await ejecutarScript(base, ["JENKINS"]);

    expect(salida).toContain("# Contexto de la wiki");
    expect(salida).toContain("- `integracion` —");
    expect(salida).not.toContain("- `lockfile` —");
  });
});

/**
 * Importa el script como si se ejecutara desde la terminal: `argv[1]` es su
 * ruta, los términos van después y el directorio actual contiene el checkout.
 */
async function ejecutarScript(
  base: string,
  terminos: string[],
): Promise<string> {
  const argv = [...process.argv];
  const cwd = process.cwd();
  process.argv = [argv[0]!, RUTA_SCRIPT, ...terminos];
  process.chdir(base);
  try {
    vi.resetModules();
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    await import("./contexto-wiki.ts");
    expect(log).toHaveBeenCalledTimes(1);
    return log.mock.calls[0]![0] as string;
  } finally {
    process.chdir(cwd);
    process.argv = argv;
  }
}
