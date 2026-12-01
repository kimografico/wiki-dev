---
titulo: "Honeypot"
resumen: "Campo trampa invisible en un formulario: si llega relleno, quien lo envió es un bot y se descarta el envío."
categoria: concepto
tags: ["seguridad", "frontend"]
alias: ["campo trampa"]
relacionados: [captcha, bot, ciberseguridad, web-scraping, akismet, recaptcha]
fuentes: [https://docs.netlify.com/forms/spam-filters/, "https://en.wikipedia.org/wiki/Honeypot_(computing)"]
autoenlace: true
---

## Definición

Un honeypot es un señuelo. En un formulario web, es un campo que las personas no ven ni rellenan —porque está oculto— y que los bots, que recorren el HTML rellenando todo lo que encuentren, sí completan. Al recibir el envío se comprueba ese campo: si viene con contenido, se descarta sin más. No hay desafío, no hay puzle y la persona legítima no percibe nada.

## Por qué importa

Porque es la defensa contra spam más barata que existe: unas líneas de HTML y una comprobación en el servidor. No añade latencia, no depende de un proveedor y no castiga a quien navega con lector de pantalla, siempre que se oculte con cuidado. Su límite es igual de claro: un bot que lea el HTML sabrá que ese campo no debe tocarse, y entonces el honeypot deja de filtrar. Por eso se combina con filtros de contenido como Akismet y, en casos hostiles, con un CAPTCHA como reCAPTCHA.

## Ejemplo

```html
<form name="contacto" netlify-honeypot="bot-field" action="/gracias">
  <p hidden>
    <label>No rellenar <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
  </p>
  <label>Mensaje <textarea name="mensaje"></textarea></label>
  <button type="submit">Enviar</button>
</form>
```

Netlify reconoce `netlify-honeypot` y descarta los envíos con ese campo relleno. En un servidor propio, la lógica es la misma: si el campo trampa llega vacío se procesa el formulario; si no, se responde como si se hubiera aceptado y se ignora.

## Se confunde con

- **El honeypot de red**: en seguridad perimetral, un honeypot es un sistema señuelo que atrae atacantes para observarlos. Comparte el principio del cebo, no la implementación: aquí es un campo dentro de un formulario.
- **Un CAPTCHA**: el CAPTCHA pide una acción a la persona; el honeypot no pide nada. Uno encarece el envío automatizado, el otro lo detecta. La comparativa Filtros de spam en formularios sitúa las tres capas.
- **Ocultar un campo con `display: none` y ya está**: un campo invisible para el diseño puede seguir existiendo para el teclado o el lector de pantalla si no se retira del recorrido con `tabindex="-1"` y no se marca como decorativo.
