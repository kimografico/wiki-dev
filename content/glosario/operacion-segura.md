---
titulo: "Operación segura"
resumen: "Método HTTP con semántica esencialmente de solo lectura: el cliente no pide cambiar el estado del servidor."
categoria: datos-api
tags: [backend]
alias: ["método seguro"]
relacionados: [metodos-http, idempotencia, funcion-pura, atomicidad, rest, cabeceras-http]
fuentes: [https://www.rfc-editor.org/rfc/rfc9110.html, https://www.rfc-editor.org/rfc10008.html, https://developer.mozilla.org/en-US/docs/Glossary/Safe]
autoenlace: true
---

## Definición

Una operación segura (*safe method*) es un método HTTP cuya semántica es esencialmente de solo lectura: el cliente no pide ni espera un cambio de estado en el servidor. RFC 9110 define como seguros `GET`, `HEAD`, `OPTIONS` y `TRACE`; RFC 10008 registró después `QUERY` con la misma propiedad.

«Seguro» califica lo que el cliente **solicita**, no todo lo que ocurre en el servidor. El propio RFC admite efectos colaterales no pedidos, como escribir una línea en el log de acceso o cargar una cuenta publicitaria al seguir un enlace. Un uso razonable de estos métodos no debería causar daño ni carga inusual, pero no es una garantía absoluta.

## Por qué importa

Permite que clientes, proxies y rastreadores hagan llamadas sin pedir permiso: si la semántica es de solo lectura, reintentar o precargar no debería cambiar los datos. Además, todo método seguro es idempotente, así que puede repetirse sin alterar el efecto intencionado. La implicación inversa no vale: `PUT` y `DELETE` son idempotentes y no seguros, porque sí cambian el recurso.

## Ejemplo

```http
GET /pedidos/42 HTTP/1.1
Host: ejemplo.com
```

Repetir esa petición consulta el mismo pedido. El servidor puede registrar ambas llamadas en su log y seguir siendo una operación segura: ese registro no es lo que el cliente pidió.

## Se confunde con

Con Idempotencia: ser seguro exige solo lectura; ser idempotente exige que repetir no cambie el efecto intencionado, aunque haya escritura. Con Función pura: «seguro» describe un método HTTP desde el punto de vista del cliente; «puro» describe las dependencias y los efectos de una función, y no son comparables directamente. Con Atomicidad: un `GET` seguro no agrupa escrituras; una transacción atómica sí las agrupa en «todo o nada» y no es segura.
