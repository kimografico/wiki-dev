---
titulo: "reCAPTCHA"
resumen: "Servicio de Google que produce un token de verificación para formularios: la clave pública va al cliente y la secreta solo al servidor."
categoria: herramienta
tags: ["seguridad", "backend"]
alias: ["Google reCAPTCHA"]
relacionados: [captcha, honeypot, akismet, netlify]
fuentes: [https://developers.google.com/recaptcha/docs/versions, https://developers.google.com/recaptcha/docs/verify, https://developers.google.com/recaptcha/intro]
autoenlace: true
alternativas: []
web: https://www.google.com/recaptcha/
---

## Qué es

reCAPTCHA es un servicio de Google que intenta distinguir personas de bots y lo hace entregando un token que la aplicación debe verificar. No es la categoría CAPTCHA, sino una implementación concreta: la documentación describe la modalidad v2 con casilla «No soy un robot», la v2 invisible, la v3 basada en puntuación sin interacción y la edición Enterprise sobre Google Cloud. La versión 1 se apagó en marzo de 2018 según la propia documentación, así que los ejemplos antiguos no sirven.

La integración web usa un par de claves: una pública, que viaja al navegador, y una secreta, que permanece en el servidor. El widget obtiene un token de respuesta y el backend lo comprueba; sin esa comprobación, el widget no protege nada.

## Para qué sirve

Para encarecer el envío automatizado de formularios públicos sin montar un sistema propio de desafíos. En la modalidad con casilla, la persona interviene de forma explícita; en la v3, el resultado es una puntuación que la aplicación interpreta. En ambos casos lo que llega al servidor es un token, no una respuesta a una pregunta.

## Cuándo usarla

Cuando un formulario abierto recibe abuso automatizado y se dispone de un servidor donde verificar el token. Tiene más sentido en registros, comentarios y peticiones de contacto que no exigen identidad, y conviene combinarla con filtrado de contenido: un token válido no dice nada sobre lo que el mensaje dice.

## Cuándo no

En formularios internos detrás de autenticación, donde el control de acceso ya limita quién puede enviar. Tampoco es la única opción si el objetivo es evitar fricción: el propio ecosistema ofrece alternativas no interactivas y los filtros de contenido funcionan sin pedir nada. Si se decide usarla, conviene revisar qué modalidad se elige: v2 Invisible no es lo mismo que v3, aunque ambas eviten la casilla.

## Ejemplo

```html
<script src="https://www.google.com/recaptcha/api.js" async defer></script>
<div class="g-recaptcha" data-sitekey="CLAVE_PUBLICA"></div>
```

```bash
curl -X POST https://www.google.com/recaptcha/api/siteverify \
  -d secret=CLAVE_SECRETA \
  -d response=TOKEN_DEL_CLIENTE
```

La respuesta incluye `success`, `challenge_ts`, `hostname` y, si algo falla, `error-codes`. El token es válido durante dos minutos y solo puede verificarse una vez: reutilizarlo o verificarlo tarde devuelve `timeout-or-duplicate`.

## Matices

El error más frecuente es enviar la clave secreta desde el navegador: la pública y la secreta no son intercambiables y la verificación siempre ocurre en backend. El segundo es tratar el token como prueba de identidad: solo dice algo sobre la interacción con el widget. Por último, la existencia de modalidades sin casilla no elimina la discusión de accesibilidad: sigue siendo una decisión de diseño comprobar qué ocurre con quien no puede completar el desafío.
