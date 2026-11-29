// Añade una línea a TO-DO.md desde el comando /todo del bot de Telegram.
//
// Sin LLM y sin dependencias: el texto se toma de la env TODO (no de un argv
// interpolado por GitHub Actions en el shell) y cada línea no vacía se añade
// como una entrada distinta al final de TO-DO.md.
import { appendFile, readFile } from "node:fs/promises";
import { join } from "node:path";

/** Líneas Markdown que se añadirán al final del archivo, una por tarea. */
export function lineasTodo(texto: string): string[] {
  const tareas = texto
    .split(/\r?\n/)
    .map((linea) => linea.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (tareas.length === 0) throw new Error("Falta el texto del TODO");
  return tareas.map((tarea) => `- ${tarea}\n`);
}

/** Añade las líneas al final de `raiz/TO-DO.md`; crea el archivo si no existe. */
export async function anadirTodo(texto: string, raiz = "."): Promise<void> {
  const lineas = lineasTodo(texto);
  const ruta = join(raiz, "TO-DO.md");
  const contenido = await readFile(ruta, "utf8").catch((error: unknown) => {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  });
  const separador = contenido && !contenido.endsWith("\n") ? "\n" : "";
  await appendFile(ruta, separador + lineas.join(""), "utf8");
}

// Ejecución directa (patrón de los demás scripts): al importarlo desde los
// tests no se escribe nada.
const esEjecucionDirecta =
  process.argv[1] !== undefined &&
  import.meta.url ===
    new URL(`file://${process.argv[1].replace(/\\/g, "/")}`).href;

if (esEjecucionDirecta) {
  await anadirTodo(process.env.TODO ?? "");
}
