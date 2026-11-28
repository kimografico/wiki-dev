---
titulo: "Función pura"
resumen: "Función que devuelve el mismo resultado para los mismos argumentos y no produce efectos observables fuera de ese resultado."
categoria: lenguaje
tags: [backend]
alias: []
relacionados: [funcion, determinismo, inmutabilidad, metodo-frente-a-funcion]
fuentes: [https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers, https://developer.mozilla.org/en-US/docs/Glossary/Immutable, https://en.wikipedia.org/wiki/Pure_function]
autoenlace: true
---

## Definición

Una función pura devuelve el mismo resultado para los mismos argumentos y no produce efectos secundarios: no escribe en un archivo, no hace peticiones, no registra logs, no modifica sus argumentos ni consulta reloj o aleatoriedad. También se llama transparencia referencial: su resultado depende solo de la entrada y puede sustituirse por ese valor.

La documentación de Redux enumera como efectos todo cambio observable fuera del valor devuelto, e incluye ejemplos que sorprenden al principio: `Math.random()`, `Date.now()` y mutar el estado recibido.

## Por qué importa

Hace el código predecible y fácil de probar: para comprobarla basta llamarla con una entrada y comparar la salida, sin preparar un entorno ni limpiar efectos después. En gestión de estado, los reducers se escriben como funciones puras para que el mismo estado y la misma acción produzcan siempre el mismo estado siguiente.

## Ejemplo

```js
function total(productos) {
  return productos.reduce((suma, p) => suma + p.precio, 0);
}

function totalConLog(productos) {
  console.log("calculando"); // efecto secundario
  return productos.reduce((suma, p) => suma + p.precio, 0);
}
```

La primera es pura; la segunda devuelve lo mismo pero escribe en la consola, así que no lo es.

## Se confunde con

Con Determinismo: una función puede ser determinista y no pura si siempre escribe en un log. La pureza añade la ausencia de efectos a la igualdad de resultados. Con Inmutabilidad: la pureza es propiedad de la función; la inmutabilidad lo es de los datos. Una función pura que recibe un array no lo muta, y para lograrlo suele apoyarse en valores inmutables. Con Función en general: cualquier función puede tener efectos; la pureza es una propiedad adicional, no un sinónimo.
