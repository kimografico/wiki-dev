---
titulo: "Pureza, determinismo, idempotencia e inmutabilidad"
resumen: "Cuatro propiedades que se citan como sinónimos: qué promete cada una, sobre qué recae y qué problema resuelve."
categoria: concepto
tags: [backend]
alias: []
relacionados: [funcion-pura, determinismo, idempotencia, inmutabilidad, atomicidad, funcion]
fuentes: [https://www.rfc-editor.org/rfc/rfc9110.html, https://www.postgresql.org/docs/current/tutorial-transactions.html, https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers, https://developer.mozilla.org/en-US/docs/Glossary/Immutable]
autoenlace: true
entidades: [funcion-pura, determinismo, idempotencia, inmutabilidad]
contexto: "Se usan de forma intercambiable en conversaciones de diseño aunque describen propiedades distintas de funciones, valores y operaciones repetidas."
---

## Contexto

Pureza, determinismo, idempotencia e inmutabilidad aparecen juntas en revisiones de código y en conversaciones de API. Tratarlas como sinónimos produce decisiones raras: prohibir `PUT` por «cambiar estado» en nombre de la inmutabilidad, o afirmar que una función es pura porque siempre devuelve lo mismo aunque escriba en un log.

La forma de ordenarlas es preguntar sobre qué recae la propiedad y qué problema evita.

## Criterios

| Propiedad | Pregunta que responde | Recae sobre | No garantiza |
|---|---|---|---|
| Función pura | ¿Depende solo de sus argumentos y no hace nada observable fuera? | Una función | Que sea rápida |
| Determinismo | ¿La misma entrada da siempre la misma salida? | Un proceso o algoritmo | Ausencia de efectos |
| Idempotencia | ¿Repetir la operación cambia el efecto intencionado? | Una operación | Ausencia de fallos parciales |
| Inmutabilidad | ¿El valor cambia sin crear uno nuevo? | Un valor | Que la operación sea pura |

Las tres primeras se parecen porque todas hablan de repetición, pero no repiten lo mismo: la pureza habla de dependencias, el determinismo de resultados y la idempotencia de efectos. La cuarta ni siquiera es una propiedad de una operación, sino de los datos.

## Cuándo elegir cada una

Invoca la **pureza** al diseñar reducers, transformaciones o cálculos que quieres probar sin preparar un entorno. Invoca el **determinismo** cuando necesitas reproducir un fallo: si entra la hora o el azar, fíjalos antes de comparar resultados.

Invoca la **idempotencia** al diseñar reintentos y métodos HTTP: `PUT` y `DELETE` la cumplen, `POST` no, y para reintentar `POST` hace falta una clave de idempotencia. Invoca la **inmutabilidad** al decidir cómo representar el estado: copiar valores en lugar de mutarlos permite detectar cambios por referencia.

La Atomicidad entra en juego al agrupar escrituras en una transacción. Un sistema serio combina varias: una transacción atómica con una clave de idempotencia y funciones puras para calcular los valores que escribe.

## Ejemplos

```js
const suma = (a, b) => a + b;        // pura y determinista
const conLog = (a, b) => { console.log(a); return a + b; }; // determinista, no pura
```

Repetir `conLog(1, 2)` devuelve `2` y escribe dos veces en la consola: el resultado es estable, el efecto no. Esa distinción, aplicada a una petición HTTP, es la que separa determinismo de idempotencia.
