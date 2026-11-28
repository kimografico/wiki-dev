---
titulo: "REST"
resumen: "Estilo arquitectónico para sistemas distribuidos basado en restricciones como interfaz uniforme, ausencia de estado y caché; no es un protocolo."
categoria: datos-api
tags: [backend]
alias: ["Representational State Transfer"]
relacionados: [api, metodos-http, idempotencia, cabeceras-http, codigos-http]
fuentes: [https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm, https://developer.mozilla.org/en-US/docs/Glossary/REST]
autoenlace: true
---

## Definición

REST (*Representational State Transfer*) es un estilo arquitectónico definido por Roy Fielding para sistemas hipermedia distribuidos. No es un protocolo ni una biblioteca: es un conjunto de restricciones. Las principales son cliente-servidor, ausencia de estado, caché, interfaz uniforme, sistema en capas y código bajo demanda opcional.

La interfaz uniforme se concreta en cuatro ideas: identificar recursos, manipularlos mediante representaciones, usar mensajes autodescriptivos y emplear hipermedia como motor del estado. La tesis deja explícito que REST no limita la comunicación a un protocolo concreto; en la Web ese protocolo es HTTP.

## Por qué importa

Fija expectativas: si el servidor no guarda estado de sesión entre peticiones, cada petición debe traer lo necesario para entenderse. Eso facilita escalar, cachear respuestas y reintentar llamadas. La ausencia de estado no significa que la aplicación no tenga datos persistentes: significa que el servidor no depende de recordar la petición anterior para interpretar la actual.

## Ejemplo

```http
GET /pedidos/42 HTTP/1.1
Host: ejemplo.com
Accept: application/json
```

La petición identifica el recurso con la URL y pide una representación concreta mediante la cabecera `Accept`. El servidor responde con el estado y la representación, sin necesidad de una sesión previa.

## Se confunde con

Con HTTP: REST es el estilo y HTTP es el protocolo que lo transporta en la Web. Usar `GET`, `POST` y `PUT` no convierte una API en RESTful; MDN señala que muchas APIs HTTP se llaman así sin cumplir todas las restricciones. Con los Métodos HTTP: que `PUT` y `DELETE` sean idempotentes es semántica de HTTP, no una restricción REST añadida. Con una API en general: una API es el contrato de acceso; REST es una manera de diseñarlo.
