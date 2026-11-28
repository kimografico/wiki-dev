---
titulo: "Atomicidad"
resumen: "Propiedad de una transacción por la que sus cambios se aplican completos o no se aplican, nunca a medias."
categoria: concepto
tags: [backend]
alias: []
relacionados: [idempotencia, condicion-de-carrera, api]
fuentes: [https://www.postgresql.org/docs/current/tutorial-transactions.html]
autoenlace: true
---

## Definición

La atomicidad es la garantía de que una transacción se aplica por completo o no se aplica. Si falla uno de sus pasos, se descartan todos los cambios anteriores: no queda un estado intermedio a medias. La documentación de PostgreSQL lo resume diciendo que, desde el punto de vista de otras transacciones, la transacción ocurre por completo o no ocurre.

Los pasos se agrupan entre `BEGIN` y `COMMIT`. Si algo va mal, `ROLLBACK` devuelve el estado anterior. Una sentencia ejecutada sin `BEGIN` queda dentro de una transacción implícita.

## Por qué importa

Piensa en una transferencia: descontar de una cuenta y abonar en otra son dos escrituras. Si la segunda falla, sin atomicidad el dinero desaparece. Con ella, las dos escrituras se confirman juntas o ninguna.

## Ejemplo

```sql
BEGIN;
UPDATE cuentas SET saldo = saldo - 50 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 50 WHERE id = 2;
COMMIT;
```

Si la segunda actualización falla, un `ROLLBACK` deja el saldo de la cuenta 1 como estaba.

## Se confunde con

Con Idempotencia: la atomicidad responde a qué ocurre si la transacción falla a mitad; la idempotencia responde a qué ocurre si se repite. Son independientes: reintentar una transacción atómica puede duplicar el efecto si no hay una clave de idempotencia, y una petición idempotente no es atómica por el hecho de serlo. Con Condición de carrera: agrupar pasos en una transacción no sustituye el control de concurrencia; la invisibilidad de los estados intermedios pertenece al aislamiento, que se cita junto a la atomicidad dentro de las garantías de transacción.
