---
titulo: "Operación segura, idempotencia, función pura y atomicidad"
resumen: "Cuatro propiedades que se confunden al hablar de estado y reintentos: qué cambia, qué se repite y qué problema evita cada una."
categoria: concepto
tags: [backend]
alias: []
relacionados: [operacion-segura, idempotencia, funcion-pura, atomicidad, metodos-http, rest, pureza-determinismo-idempotencia-e-inmutabilidad]
fuentes: [https://www.rfc-editor.org/rfc9110.html, https://www.rfc-editor.org/rfc10008.html, https://developer.mozilla.org/en-US/docs/Glossary/Idempotent, https://redux.js.org/style-guide/, https://www.postgresql.org/docs/current/tutorial-transactions.html]
autoenlace: true
entidades: [operacion-segura, idempotencia, funcion-pura, atomicidad]
contexto: "Dos ejes explican la mayor parte de la confusión: si la operación altera el estado y si repetirla cambia el efecto."
---

## Contexto

Estas cuatro propiedades se citan como si compitieran, pero responden a preguntas distintas. Dos ejes ordenan la comparación: **si se altera el estado** y **qué ocurre al repetir**. Un tercer eje, el enfoque, dice qué problema evita cada una.

Tampoco están en el mismo plano: «seguro» califica la semántica de un método HTTP, «puro» califica una función, «atómica» una transacción e «idempotente» una operación ante reintentos. Para el contraste entre pureza, determinismo, idempotencia e inmutabilidad hay una comparativa específica; esta se centra en el estado y la repetición, e incorpora la operación segura y la atomicidad.

## Criterios

| Concepto | ¿Altera el estado? | ¿Mismo resultado al repetir? | Enfoque principal |
|---|---|---|---|
| Idempotencia | Sí (la 1.ª vez) | Sí (mismo estado final; la respuesta puede cambiar) | Evitar efectos duplicados ante reintentos |
| Función pura | No | Sí (mismo valor de retorno) | Predecibilidad y ausencia de efectos secundarios |
| Operación segura | No altera el estado solicitado (admite efectos colaterales como logs) | Sí (es idempotente por ser solo lectura) | Consultar sin modificar recursos |
| Atomicidad | Sí (todo o nada) | No necesariamente | Integridad de transacciones ante fallos |

Dos matices evitan errores al leer la tabla. «No altera el estado» describe la semántica que pide el cliente, no la ausencia absoluta de escrituras: RFC 9110 permite que un `GET` escriba en el log. Y «mismo resultado» en idempotencia significa mismo efecto intencionado, no misma respuesta: un `DELETE` puede devolver `200` la primera vez y `404` después.

La relación entre seguros e idempotentes es de inclusión: todo método seguro es idempotente, pero `PUT` y `DELETE` son idempotentes sin ser seguros.

## Cuándo elegir cada una

Piensa en **operación segura** al diseñar consultas: `GET`, `HEAD`, `OPTIONS` y `TRACE` son seguros en RFC 9110, y `QUERY` se registró después. Si la petición debe poder repetirse por un proxy o un rastreador sin consecuencias sobre los datos, esa es la propiedad que buscas.

Piensa en **idempotencia** al diseñar reintentos. `PUT` y `DELETE` la cumplen por definición HTTP; `POST` no la garantiza, y para reintentarla se añade una clave de idempotencia. Lo que se mantiene es el estado final, no el código de respuesta.

Piensa en **función pura** al escribir transformaciones o reducers: mismo valor para los mismos argumentos y ningún efecto observable fuera del retorno. Es una propiedad del código, no del protocolo.

Piensa en **atomicidad** al agrupar escrituras que deben confirmarse juntas o descartarse juntas. «Todo o nada» no dice nada sobre reintentos: ejecutar dos veces una transferencia atómica mueve el dinero dos veces. Para eso hace falta, además, idempotencia.

## Ejemplos

```http
GET /pedidos/42    # segura e idempotente
PUT /pedidos/42    # idempotente, no segura
POST /pedidos      # ni segura ni idempotente por defecto
```

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 50 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 50 WHERE id = 2;
COMMIT;
```

La transacción es atómica: si falla el abono, un `ROLLBACK` descarta el cargo. Repetirla con éxito, en cambio, mueve el dinero dos veces; la atomicidad por sí sola no evita duplicados.
