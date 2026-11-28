---
titulo: "Axios"
resumen: "Cliente HTTP basado en promesas para navegador y Node.js, con interceptores, timeouts y configuración por petición."
categoria: datos-api
tags: [frontend, backend]
alias: []
relacionados: [api, rest, cors, swr]
fuentes: [https://axios-http.com/docs/intro, https://axios-http.com/docs/interceptors, https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch]
autoenlace: true
alternativas: []
web: https://axios-http.com
npm: axios
---

## Qué es

Axios es un cliente HTTP basado en promesas que funciona en el navegador y en Node.js. Expone métodos como `axios.get` y `axios.post`, además de `axios.request` para configurar la petición al completo. La diferencia con la API `fetch` del navegador no es `async/await` —ambas devuelven promesas— sino la capa alrededor: configuración compartida, interceptores y adaptadores de transporte.

## Para qué sirve

Centraliza decisiones que con `fetch` tendrías que repetir en cada llamada: un `timeout`, una cabecera de autenticación o la transformación de respuestas. Los interceptores permiten añadir un token antes de enviar la petición o reaccionar a las respuestas en un solo lugar. La propia guía recomienda fijar `timeout` en producción: sin él, una petición colgada no termina nunca.

## Cuándo usarlo

Cuando el proyecto hace varias peticiones y conviene un único punto para interceptores, timeouts y manejo de errores. También cuando el mismo código debe funcionar en navegador y en Node.js.

## Cuándo no

Para una o dos peticiones puntuales sin necesidades especiales, `fetch` ya viene en el entorno y evita una dependencia. Si lo que se busca es cachear y revalidar datos en React, una librería de estado de servidor como SWR resuelve ese problema antes que un cliente HTTP.

## Ejemplo

```js
import axios from "axios";

const response = await axios.get("https://example.com/data", {
  timeout: 5000,
});
```

## Matices

«Axios es `fetch` con otro nombre» no describe lo que aporta: los interceptores y los adaptadores son API propia. Tampoco hace falta Axios para usar `async/await`. La elección real es entre una capa con convenciones y la API nativa.
