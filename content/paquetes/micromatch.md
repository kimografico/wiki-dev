---
titulo: "Micromatch"
resumen: "Emparejador de globs que trabaja sobre listas de rutas y se presenta como alternativa más rápida a Minimatch."
categoria: herramienta
tags: ["terminal"]
alias: []
relacionados: [minimatch, path, eslint, dependencia]
fuentes: [https://github.com/micromatch/micromatch/blob/master/README.md, https://registry.npmjs.org/micromatch]
autoenlace: true
alternativas: [minimatch]
web: https://github.com/micromatch/micromatch
npm: micromatch
---

## Qué es

Micromatch es una librería de Node.js para emparejar rutas con patrones glob. Su README la presenta como «glob matching for javascript/node.js» y como un reemplazo más rápido de Minimatch y multimatch. La diferencia de forma está en la entrada: la función principal recibe una lista de cadenas y devuelve las que coinciden, en lugar de comprobar una ruta suelta.

Comparte con Minimatch la sintaxis glob —`*`, `**`, `?`, llaves, extglobs y clases de caracteres— porque ambas implementan la misma familia de patrones. Lo que cambia es la API y el motor que resuelve el patrón.

## Para qué sirve

Para filtrar colecciones de rutas: los archivos de un directorio, las entradas de un manifiesto, los nombres que llegan de un formulario. `micromatch(lista, patrones)` devuelve las coincidencias, `micromatch.isMatch(cadena, patrones)` responde sí o no y `micromatch.matcher(patron)` construye un predicado reutilizable. Admite listas de patrones con negaciones en el mismo array, y opciones como `basename`, `ignore`, `nocase` o `noextglob`.

## Cuándo usarlo

Cuando el dato de partida ya es una lista y se quiere una sola llamada para obtener el subconjunto que encaja. También cuando se reutiliza el mismo patrón muchas veces y conviene precompilar un predicado con `matcher`. En herramientas que procesan muchos nombres a la vez, la diferencia de velocidad que declara el proyecto puede notarse.

## Cuándo no

Si solo hay que comprobar si una ruta concreta encaja y no se quiere añadir otra dependencia, Minimatch ya está en el árbol de muchas herramientas. Tampoco sustituye a recorrer el sistema de archivos: empareja cadenas, no lee discos. Y si el patrón viene de fuera, ninguna de las dos librerías garantiza que sea barato: la entrada hay que acotarla.

## Ejemplo

```js
import micromatch from "micromatch";

const rutas = ["content/a.md", "content/b.txt", "notas/c.md"];

micromatch(rutas, "content/*.md");                    // ["content/a.md"]
micromatch(rutas, ["**/*.md", "!content/**"]);        // ["notas/c.md"]
micromatch.isMatch("content/paquetes/vite.md", "**/*.md"); // true
```

El patrón `content/*.md` se detiene en la barra; para atravesar carpetas hace falta `**`. Las negaciones se aplican sobre el conjunto, no dentro de un mismo patrón.

## Alternativas

| Opción | Cuándo conviene |
| --- | --- |
| Micromatch | Se parte de una lista y se quieren coincidencias en una llamada, con varios patrones a la vez |
| Minimatch | Se comprueba una ruta suelta o el proyecto ya lo usa como dependencia transitiva |

## Matices

«Más rápido» es una afirmación del proyecto, no una garantía general: su README publica cifras de un banco de pruebas con fecha concreta, y el resultado depende del patrón, del número de cadenas y del motor de cada versión. Lo otro que conviene retener es que el paquete mantiene objetos de caché internos y que la exportación principal es una función con propiedades, no una clase: quien espera la forma de Minimatch escribe `new Micromatch(...)` y no encuentra nada.
