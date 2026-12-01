---
titulo: "Akismet"
resumen: "Servicio de Automattic que filtra spam en comentarios y formularios analizando el contenido en segundo plano, sin pedir un CAPTCHA."
categoria: herramienta
tags: ["backend", "seguridad"]
alias: []
relacionados: [netlify, honeypot, captcha, recaptcha]
fuentes: [https://akismet.com/, https://akismet.com/developers/comment-check/, https://akismet.com/openapi.yaml, https://akismet.com/blog/introducing-the-official-akismet-javascript-sdk/, https://docs.netlify.com/forms/spam-filters/]
autoenlace: true
alternativas: []
web: https://akismet.com
---

## Qué es

Akismet es un servicio de Automattic que clasifica comentarios, formularios, reseñas y mensajes de foro como spam o como contenido legítimo. Lo hace en segundo plano: analiza lo que se ha enviado, no le pide a nadie que resuelva un puzle. Se usa como plugin en WordPress y, desde el servidor o desde cualquier aplicación, mediante una API HTTP con clave. La especificación abierta del servicio documenta `https://rest.akismet.com` como base y operaciones como `verify-key`, `comment-check`, `submit-spam` y `submit-ham`.

El resultado de `comment-check` es texto plano: `true`, `false` o `invalid`. Puede llegar acompañado de cabeceras con información adicional, como una recomendación de descartar directamente el mensaje.

## Para qué sirve

Para decidir qué hacer con un envío antes de publicarlo o de entregarlo a una bandeja. En un blog con comentarios abiertos, el contenido pasa por el filtro y el autor solo revisa lo que ha quedado en la cola de sospechosos. Los formularios de Netlify aplican Akismet a todas las sumisiones antes de clasificarlas; ahí es donde un proyecto puede encontrárselo sin haber contratado nada por su cuenta.

## Cuándo usarla

Cuando el contenido enviado contiene señales útiles para decidir —texto, dirección IP, agente de usuario, autor— y se acepta enviar esos datos a un servicio externo. Encaja especialmente bien en comentarios, formularios de contacto y reseñas: el filtro actúa sin añadir fricción a la persona que escribe.

## Cuándo no

Cuando las normas de privacidad del proyecto impiden remitir el contenido del mensaje y datos de contexto a un tercero: la documentación recomienda enviar cuantos más datos se tengan, y entre los parámetros están `comment_author`, `comment_content` y `user_ip`. Tampoco aporta mucho en un formulario interno al que solo accede personal autenticado, donde un control de permisos resuelve el problema de forma más directa. Y no sustituye a un CAPTCHA cuando lo que se quiere es frenar un abuso masivo de envíos automatizados.

## Ejemplo

```bash
curl -X POST https://rest.akismet.com/1.1/comment-check \
  -d api_key=CLAVE_API \
  -d blog=https://ejemplo.com \
  -d user_ip=203.0.113.4 \
  -d comment_type=comment \
  -d comment_content="Enlace promocional..."
```

Con `true`, la aplicación puede registrar el mensaje como spam o pedir revisión; con `false`, sigue el flujo normal. Es importante comprobar la respuesta antes de actuar: `invalid` indica que la clave no es válida, no que el mensaje sea legítimo.

## Matices

Akismet no es un CAPTCHA, sino una capa distinta: clasifica contenido y puede combinarse con un honeypot o con reCAPTCHA, como hace la plataforma que lo integra. Los planes y sus condiciones cambian con el tiempo; la documentación oficial es la fuente para decidir. El blog del servicio anuncia un SDK oficial de TypeScript, `@automattic/akismet`, que es otra forma de acceder a la misma API, no un producto aparte.
