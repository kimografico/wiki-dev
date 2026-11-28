---
titulo: "Determinismo"
resumen: "Propiedad de un proceso que produce siempre el mismo resultado para la misma entrada y recorre la misma secuencia de estados."
categoria: concepto
tags: [backend]
alias: []
relacionados: [funcion-pura, inmutabilidad, hash, funcion]
fuentes: [https://en.wikipedia.org/wiki/Deterministic_algorithm, https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers]
autoenlace: true
---

## Definición

Un proceso determinista produce siempre el mismo resultado para una entrada concreta y recorre la misma secuencia de estados hasta llegar a él. Un algoritmo determinista calcula, en esencia, una función matemática: no hay azar ni decisiones dependientes del entorno en el camino.

Lo que se mantiene es la relación entrada-salida. El proceso puede, además, hacer cosas visibles por fuera sin dejar de ser determinista: escribir siempre la misma línea en un log sigue siendo igual de previsible en su resultado.

## Por qué importa

Permite reproducir fallos y verificar resultados. Si una prueba falla con una entrada concreta, un proceso determinista permite repetirla y obtener el mismo fallo. Si intervienen la hora actual o un número aleatorio, hace falta fijar esos valores para reproducir el caso.

## Ejemplo

```js
function etiqueta(id) {
  console.log("generando etiqueta"); // efecto secundario
  return `pedido-${id}`;             // mismo resultado para el mismo id
}

function etiquetaAleatoria(id) {
  return `pedido-${id}-${Date.now()}`; // depende del reloj
}
```

`etiqueta` es determinista aunque escribe en la consola. `etiquetaAleatoria` no lo es: la misma entrada da salidas distintas según cuándo se llame.

## Se confunde con

Con Función pura: la pureza exige determinismo **y** ausencia de efectos secundarios; el determinismo solo exige la relación entre la entrada y la salida. El ejemplo con `console.log` muestra la diferencia. Con Inmutabilidad: el determinismo describe al proceso; la inmutabilidad describe a los valores con los que trabaja. Un proceso determinista puede mutar sus argumentos y seguir devolviendo siempre lo mismo.
