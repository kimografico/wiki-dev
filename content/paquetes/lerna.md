---
titulo: "Lerna"
resumen: "Herramienta de monorepos JavaScript: ejecuta tareas sobre varios paquetes, cachea resultados y publica versiones; hoy la mantiene el equipo de Nx."
categoria: herramienta
tags: ["terminal"]
alias: []
relacionados: [pnpm, yarn, npm, workspace, dependencia, lockfile]
fuentes: [https://lerna.js.org/docs/introduction, https://lerna.js.org/docs/getting-started, https://lerna.js.org/docs/features, https://github.com/lerna/lerna/blob/main/README.md]
autoenlace: true
alternativas: [pnpm]
web: https://lerna.js.org
npm: lerna
---

## Qué es

Lerna es una herramienta para trabajar con monorepos: un único repositorio que contiene varios paquetes JavaScript o TypeScript, cada uno con su `package.json`. Su documentación la presenta como la herramienta original de este tipo de repositorios, y su README actual la describe como un sistema de construcción y publicación de múltiples paquetes. Hoy el proyecto está bajo tutela del equipo de Nx, que figura en la documentación y en el pie del sitio.

No es un gestor de paquetes y no instala dependencias: esa tarea la hace npm, Yarn, pnpm o Bun mediante *workspaces*. Lerna se apoya en ellos y añade la capa de orquestación encima.

## Para qué sirve

Para tres cosas que un monorepo necesita en cuanto crece. Primero, ejecutar tareas: lanzar el build, los tests o el lint de todos los paquetes afectados, no de todos los existentes. Segundo, cachear resultados y compartir esa caché, de modo que un paquete sin cambios no se reconstruya. Tercero, versionar y publicar: decidir qué paquetes cambian, qué número de versión reciben y subirlos al registro en el orden que exige el grafo de dependencias internas. La documentación añade exploración del grafo y ejecución distribuida.

## Cuándo usarlo

Cuando el repositorio ya contiene varios paquetes publicables y el problema real es versionarlos y publicarlos de forma coordinada. También cuando se quiere caché de tareas sobre un monorepo existente sin cambiar de gestor de paquetes. En un repositorio con un solo paquete, Lerna no aporta nada que no haga el propio gestor.

## Cuándo no

Si el monorepo solo necesita enlazar paquetes internos y ejecutar scripts, los workspaces del gestor bastan. Si el problema es decidir versiones y generar notas de cambio, una herramienta de versionado por cambios encaja mejor y es más simple. Y si se adopta Nx como eje del repositorio, Lerna puede convivir con él, pero añadir las dos capas sin motivo multiplica configuración.

## Ejemplo

```bash
npx lerna init            # crea lerna.json y adapta workspaces
npx lerna run build       # ejecuta el script build en los paquetes afectados
npx lerna publish         # publica los paquetes que hayan cambiado
```

`lerna init` no instala nada: prepara la configuración para que el gestor de paquetes haga los enlaces. `lerna run` respeta el orden del grafo, de modo que un paquete no se construye antes que sus dependencias internas.

## Alternativas

| Opción | Cuándo conviene |
| --- | --- |
| Lerna | Monorepo con varios paquetes publicados y necesidad de orquestar tareas y publicaciones |
| Workspaces de pnpm o npm | Enlazar paquetes internos y ejecutar scripts, sin capa extra |
| Nx | Proyecto que además quiere grafo de tareas, generadores y caché distribuida como eje |

## Matices

Lerna y Nx no se excluyen: la documentación de Lerna dedica secciones a usarlos juntos y a intercambiarlos para caché y ejecución de tareas. Lo que cambia es quién manda en la configuración. Tampoco conviene leer el aviso de cambio de tutela como abandono: el proyecto sigue publicando versiones y su documentación mantiene la matriz de compatibilidad entre Lerna y Nx.
