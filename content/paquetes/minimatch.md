---
titulo: Minimatch
resumen: Librería que comprueba si una ruta cumple un patrón glob con `*`, `**`, `?` y negación inicial.
categoria: herramienta
tags: [terminal]
alias: []
relacionados: [eslint, npm, path, redos]
alternativas: [micromatch]
web: https://github.com/isaacs/minimatch
npm: minimatch
fuentes: [https://github.com/isaacs/minimatch/blob/main/README.md, https://registry.npmjs.org/minimatch/latest, https://github.com/isaacs/nonrecursive-glob-match/blob/main/README.md, https://raw.githubusercontent.com/npm/cli/latest/package.json, https://raw.githubusercontent.com/eslint/eslint/main/package.json, https://github.com/micromatch/micromatch/blob/master/README.md]
---

## Qué es

Minimatch es una librería de Node.js que decide si una cadena encaja con un patrón glob. Un glob es un patrón pensado para rutas: `/` separa segmentos, `*` equivale a cero o más caracteres dentro de un segmento, `?` a un carácter, `[abc]` a una clase y `**` —el *globstar*— a varios segmentos. La librería divide la expresión por `/` y comprueba cada porción por separado. Es el emparejador que usa internamente `node-glob` y una dependencia declarada por herramientas como npm y ESLint.

El patrón y su intérprete son cosas distintas: la sintaxis glob es el lenguaje, Minimatch es el código que la ejecuta. Tampoco es lo mismo que un Path: el módulo `node:path` compone y normaliza rutas, mientras Minimatch solo decide si una cadena cumple un patrón.

## Para qué sirve

Filtrar listas de archivos en herramientas de línea de comandos, elegir qué rutas entran en un pipeline y aplicar reglas de inclusión y exclusión. En esta wiki aparece como dependencia transitiva de desarrollo, en la cadena que se documenta al actualizar ESLint y typescript-eslint: no se invoca desde el contenido, pero forma parte del árbol que instala npm.

## Cuándo usarlo

- Cuando la regla se expresa naturalmente como ruta: `src/**/*.ts`, `*.md` o `!**/node_modules/**`.
- Cuando necesitas una misma sintaxis para incluir y excluir, con opciones como `dot` para decidir si `*` ve los archivos ocultos.
- Cuando otra utilidad ya usa glob y quieres comprobar su comportamiento con la misma semántica.

## Cuándo no

- Cuando emparejas texto libre sin noción de rutas: una expresión regular describe mejor ese caso.
- Cuando necesitas recorrer el disco en busca de archivos; ahí hace falta un listado de directorios, no solo un emparejador.
- Cuando el patrón lo introduce una persona externa y no se valida su coste: ningún emparejador es gratuito con entrada arbitraria.

## Matices

### Glob no es una expresión regular

En una regex, `.*` cruza barras sin más; en Minimatch, `*` se detiene en `/`. Para cruzar segmentos existe `**`, y solo actúa como globstar cuando ocupa toda una porción del patrón: `a/**/b` encuentra `a/x/y/b`, pero `a/**b` no. Otro detalle: el `!` niega solo cuando encabeza el patrón completo; para negar una parte se usa un extglob como `!(...)`. Con `dot: false`, que es el valor por defecto, `*.js` no empareja `.js`.

`glob`, el emparejador del que surge esta librería, no tiene entrada en esta wiki: por eso no figura como alternativa enlazada y la comparación se hace en prosa.

La seguridad tampoco es idéntica. Las expresiones regulares pueden sufrir ReDoS cuando se construyen con entrada arbitraria. Minimatch, desde la versión 11, no compila el patrón a expresión regular —salvo las clases de caracteres— y apoya el emparejamiento en un autómata; aun así su documentación mantiene la advertencia: un emparejador alimentado por datos del usuario puede tener casos patológicos.

### Frente a Micromatch

Micromatch se presenta como reemplazo y alternativa más rápida a Minimatch, y la diferencia práctica está en la forma de llamarla: la exportación principal de Micromatch recibe una lista de rutas y devuelve las que encajan, mientras que `minimatch(path, pattern)` responde sí o no para una ruta concreta. Para filtrar una colección, Minimatch obliga a recorrerla y a llamar una vez por elemento —o a usar `minimatch.match`, que existe para eso—; Micromatch lo resuelve en una sola llamada y admite varios patrones con negaciones en el mismo array. La velocidad que anuncia su README procede de un banco de pruebas publicado con fecha concreta, no de una garantía general: depende del patrón, del número de cadenas y de la versión de cada motor. Lo que no cambia entre ambas es la sintaxis glob, salvo matices de opciones y de casos límite.

### En Windows

Los patrones se escriben con `/` aunque el sistema use `\` como separador de rutas. Mezclar ambos separadores en el patrón produce emparejamientos distintos según la plataforma.

## Ejemplo

```js
import { minimatch } from "minimatch";

minimatch("content/paquetes/katex.md", "content/**/*.md"); // true
minimatch("content/paquetes/katex.md", "content/*.md");    // false
minimatch(".env", "*.env");                                // false
minimatch(".env", "*.env", { dot: true });                 // true
```

`minimatch(path, pattern, options)` devuelve un booleano. El primer patrón incluye la ficha de KaTeX; el segundo solo busca archivos directamente dentro de `content/`. Las dos últimas llamadas muestran el efecto de `dot`: sin él, `*` no empieza por un punto. Para filtrar una lista completa existe `minimatch.match(lista, patrón, opciones)`; para reutilizar un patrón muchas veces, la clase `Minimatch` expone `match()` y `hasMagic()`. La función principal ya conserva en caché los últimos objetos creados.
