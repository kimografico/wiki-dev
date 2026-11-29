---
titulo: "Query"
resumen: "Parte de una URL que va tras ? y transporta pares clave/valor para filtrar, buscar o paginar sin cambiar la ruta."
categoria: datos-api
tags: [frontend, backend, nivel-0]
alias: ["query string", "query params", "parámetros de consulta"]
relacionados: [url, path, codigos-http, cabeceras-http, metodos-http]
fuentes:
  - "https://developer.mozilla.org/en-US/docs/Web/API/URL/search"
  - "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams"
  - "https://www.rfc-editor.org/rfc/rfc3986.html#section-3.4"
  - "https://www.rfc-editor.org/rfc/rfc9110.html#section-17.9"
autoenlace: true
terminoEn: "URL query string"
---

## Definición

En una URL, la query es lo que va tras el primer `?` hasta `#` o el final: pares clave/valor separados por `&`, como `?estado=enviado&pagina=2`. Forma parte de la dirección, no del cuerpo. `URL.search` la devuelve codificada y con el `?`; `URL.searchParams` la expone como pares.

## Por qué importa

Viaja en la barra de direcciones: se copia, se marca y se comparte. Por eso sirve para filtros, búsquedas y paginación que deben sobrevivir a una recarga. Es visible, editable y queda en registros: contraseñas, tokens y datos personales van en el cuerpo o en las Cabeceras HTTP, nunca aquí.

## Ejemplo

```js
const url = new URL("/pedidos", window.location.origin);
url.searchParams.append("estado", "enviado");
url.searchParams.set("pagina", "2");
url.searchParams.toString(); // "estado=enviado&pagina=2"
```

`URLSearchParams` codifica los valores: concatenar texto a mano rompe espacios y acentos. Cambiar el objeto actualiza `url.search`; para navegar hay que usar `url.href`. Si una clave se repite, `get()` da la primera y `getAll()` todas; `set()` sustituye y `append()` añade. `URL.search` codifica el espacio como `%20` y `URLSearchParams` como `+`: mezclar codificaciones propias con `toString()` duplica la codificación.

## Se confunde con

- **Path**: identifica el recurso (`/pedidos/1`); la query añade opciones (`?detalle=si`).
- **Cuerpo y cabeceras**: el cuerpo lleva datos en POST o PATCH; las Cabeceras HTTP describen formato y autenticación. Nada de eso queda en la URL.
- **Consulta a base de datos**: allí «query» es una instrucción SQL; aquí, un componente de la dirección.
