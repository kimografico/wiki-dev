---
titulo: "Idempotencia"
resumen: "Propiedad de una operación que, repetida con la misma entrada, no cambia el efecto intencionado después de la primera aplicación."
categoria: concepto
tags: [backend]
alias: []
relacionados: [metodos-http, rest, atomicidad, inmutabilidad, funcion-pura, uuid]
fuentes: [https://www.rfc-editor.org/rfc/rfc9110.html, https://developer.mozilla.org/en-US/docs/Glossary/Idempotent, https://docs.stripe.com/api/idempotent_requests]
autoenlace: true
---

## Definición

La idempotencia es la propiedad de una operación que puede aplicarse varias veces sin que el efecto intencionado cambie después de la primera. En funciones se escribe `f(f(x)) = f(x)`: aplicar dos veces equivale a aplicar una. En HTTP, la especificación define que el efecto intencionado en el servidor de varias peticiones idénticas es el mismo que el de una sola.

En los Métodos HTTP son idempotentes `PUT`, `DELETE` y los métodos seguros (`GET`, `HEAD`, `OPTIONS`, `TRACE`). `POST` no lo es por definición: dos peticiones iguales pueden crear dos recursos.

## Por qué importa

Permite reintentar con seguridad. Si una petición se pierde por el camino, el cliente puede volver a enviarla sin miedo a duplicar el efecto. Por eso un proxy no debe reintentar métodos no idempotentes. Ojo con el matiz: la respuesta puede cambiar entre intentos —`DELETE` devuelve `200` la primera vez y `404` después— sin que por eso deje de ser idempotente; lo que permanece es el efecto intencionado, no el código de estado.

Cuando una operación no es idempotente por naturaleza, se añade una clave de idempotencia: un valor único que el servidor recuerda para devolver la misma respuesta al repetir la petición. Stripe la usa en sus `POST` y recomienda generarla con un UUID.

## Ejemplo

```http
PUT /pedidos/42
Content-Type: application/json

{"estado": "enviado"}
```

Repetir esa petición deja el pedido en el mismo estado. En cambio, `POST /pedidos` con el mismo cuerpo puede crear varios pedidos.

## Se confunde con

Con Inmutabilidad: la idempotencia juzga el efecto de repetir una operación; la inmutabilidad exige que un valor no se modifique sin crear uno nuevo. `PUT` cambia el servidor y aun así es idempotente. Con Atomicidad: «todo o nada» no implica que reintentar sea seguro; una transacción atómica puede duplicar efectos si se repite sin clave de idempotencia. Tampoco es lo mismo que «seguro» en HTTP: `PUT` y `DELETE` son idempotentes y no seguros, porque sí cambian el servidor.
