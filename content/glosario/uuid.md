---
titulo: "UUID"
resumen: "Identificador de 128 bits generado sin registro central, pensado para distinguir entidades; no es una huella del contenido."
categoria: concepto
tags: [backend]
alias: ["Universally Unique Identifier"]
relacionados: [hash, idempotencia, base64, token]
fuentes: [https://www.rfc-editor.org/rfc/rfc9562.html, https://developer.mozilla.org/en-US/docs/Glossary/UUID, https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID]
autoenlace: true
---

## Definición

Un UUID es un identificador de 128 bits que se genera sin necesidad de un registro central. La RFC 9562, que sustituye a la RFC 4122, describe varias versiones: la 4 se forma con bits aleatorios, mientras que la 3 y la 5 derivan de un namespace y un nombre mediante MD5 y SHA-1. En texto se representa con 36 caracteres y guiones.

El objetivo es distinguir entidades —un pedido, una fila, una petición— sin depender de un contador compartido. La especificación advierte de que no se puede garantizar unicidad absoluta sin un esquema de conocimiento compartido: la unicidad es práctica, no matemática. También recomienda tratar el valor como opaco: nadie debe interpretar su estructura para sacar información.

## Por qué importa

Cuando dos sistemas generan identificadores por separado y luego los juntan, un contador autoincremental colisiona; un UUID reduce esa posibilidad sin coordinación previa. Sirve también como clave de idempotencia en reintentos de API, donde lo importante es que el valor sea único y estable durante la operación.

## Ejemplo

```js
const id = crypto.randomUUID();
// cadena de 36 caracteres con guiones, generada con un RNG seguro
```

La API web `crypto.randomUUID()` produce un UUID de versión 4 usando un generador criptográficamente seguro.

## Se confunde con

Con Hash: el UUID es un **identificador** que distingue entidades; una función hash resume una entrada de longitud variable en una huella de longitud fija para comprobar integridad. Las versiones 3 y 5 de UUID usan internamente MD5 o SHA-1, pero el resultado sigue siendo un identificador opaco, no una huella pensada para verificar el contenido del objeto. Tampoco es cifrado: no oculta nada ni puede invertirse para recuperar un original, porque no hay original que recuperar.
