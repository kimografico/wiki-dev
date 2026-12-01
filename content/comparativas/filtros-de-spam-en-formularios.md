---
titulo: "Filtros de spam en formularios"
resumen: "Akismet, reCAPTCHA y honeypot no compiten entre sí: clasifican contenido, verifican una interacción y atrapan bots sin preguntar."
categoria: concepto
tags: ["seguridad", "backend"]
alias: ["Akismet frente a reCAPTCHA y honeypot"]
relacionados: [akismet, recaptcha, honeypot, captcha, netlify]
fuentes: [https://akismet.com/developers/comment-check/, https://developers.google.com/recaptcha/docs/verify, https://docs.netlify.com/forms/spam-filters/, https://developers.cloudflare.com/turnstile/]
autoenlace: true
entidades: [akismet, recaptcha, honeypot]
contexto: "Un formulario público recibe envíos automatizados y hay que decidir qué capas de filtrado se montan antes de entregar el mensaje."
---

## Contexto

Las tres respuestas al spam de formularios actúan en momentos distintos. Akismet clasifica el contenido una vez enviado; reCAPTCHA produce un token que intenta acreditar una interacción humana; el honeypot es un campo invisible que solo rellena quien recorre el formulario sin mirarlo. Presentarlas como opciones rivales lleva a esperar que una sola resuelva todo, cuando la práctica habitual es combinarlas.

La documentación de Netlify Forms es un ejemplo concreto: aplica Akismet a todas las sumisiones y permite añadir honeypot, reCAPTCHA o ambos como refuerzo.

## Criterios

| Criterio | Akismet | reCAPTCHA | Honeypot |
| --- | --- | --- | --- |
| Qué examina | Contenido y contexto: texto, autor, IP, agente de usuario | Interacción o señales del cliente, resumidas en un token | Un campo que la persona no debería rellenar |
| Dónde decide | En el servidor, contra la API del servicio | En el servidor, verificando el token | En el servidor, al comprobar el campo |
| Fricción para quien envía | Ninguna | Según modalidad: casilla, invisible o puntuación | Ninguna |
| Qué detecta | Mensajes con rasgos de spam | Envíos probablemente automatizados | Bots que rellenan todos los campos |
| Límite | Requiere enviar datos a un tercero | El token válido no describe el contenido | Un bot que lea el HTML puede evitarlo |

Ninguna de las tres comprueba por sí sola que el mensaje sea adecuado. La validación de campos, los permisos y el límite de frecuencia siguen siendo responsabilidad de la aplicación.

## Cuándo elegir cada una

**Akismet** encaja cuando el mensaje importa: comentarios, contacto o reseñas. Es la capa que decide qué contenido se publica o se entrega, y no añade nada a la pantalla.

**reCAPTCHA** encaja cuando el problema es el volumen de envíos automatizados y hace falta un servidor donde verificar el token. Conviene elegir modalidad con cuidado: la v2 con casilla pide una acción, la v2 invisible y la v3 no, y la v3 devuelve una puntuación que la aplicación debe interpretar.

**Honeypot** encaja como primera capa barata: unas líneas de HTML y una comprobación en el servidor. Funciona bien contra bots simples y se cae cuando el bot entiende el marcado. Por eso se usa como refuerzo, no como única defensa.

## Ejemplos

```html
<form name="contacto" netlify-honeypot="bot-field" data-netlify-recaptcha="true">
  <p hidden>
    <label>No rellenar <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
  </p>
  <textarea name="mensaje"></textarea>
  <div class="g-recaptcha" data-sitekey="CLAVE_PUBLICA"></div>
  <button type="submit">Enviar</button>
</form>
```

En ese formulario conviven dos capas: el campo trampa descarta al bot que rellena todo y el widget entrega un token que la plataforma verifica. Akismet actúa después, sobre el contenido de los envíos que llegan.

## Matices

«Sin CAPTCHA» no significa «sin verificación en servidor»: las alternativas no interactivas, como Turnstile, siguen exigiendo comprobar el token en backend. Y «filtro de spam» no significa «control de acceso»: un mensaje puede pasar todas estas capas y ser aún un abuso que solo se frena con límites, autenticación o revisión humana.
