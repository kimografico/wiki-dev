---
titulo: "CAPTCHA"
resumen: "Prueba que intenta distinguir personas de programas: un desafío que un humano resuelve y un bot automatizado no."
categoria: concepto
tags: ["seguridad", "backend"]
alias: []
relacionados: [bot, autenticacion, ciberseguridad, honeypot, recaptcha, akismet]
fuentes: [https://en.wikipedia.org/wiki/CAPTCHA, https://link.springer.com/chapter/10.1007/3-540-39200-9_18, https://developers.cloudflare.com/turnstile/]
autoenlace: true
---

## Definición

CAPTCHA son las siglas de *Completely Automated Public Turing test to tell Computers and Humans Apart*: un test automatizado que las personas pueden superar y los programas, en teoría, no. El término aparece en 2003 en un trabajo de Luis von Ahn, Manuel Blum, Nicholas J. Hopper y John Langford, que lo definen como una prueba que separa humanos de máquinas por la vía de pedir algo que al programa le cuesta hacer.

## Por qué importa

Porque los formularios públicos reciben envíos automatizados: registros masivos, comentarios con enlaces, intentos de rellenar cupones. Un CAPTCHA encarece ese abuso sin bloquear a quien escribe a mano. Pero no es una barrera de seguridad: no autentica a nadie, no cifra nada y no sustituye a una validación en el servidor ni a un límite de peticiones. Además tiene un coste real de accesibilidad, porque algunos desafíos visuales o auditivos dejan fuera a personas con discapacidad; por eso existen variantes no interactivas que analizan señales del navegador en lugar de pedir un puzle.

## Ejemplo

```html
<form action="/contacto" method="post">
  <textarea name="mensaje"></textarea>
  <div class="cf-turnstile" data-sitekey="CLAVE_PUBLICA"></div>
  <button type="submit">Enviar</button>
</form>
```

El widget añade un token al envío; el servidor debe verificarlo contra el servicio antes de aceptar el formulario. Sin esa comprobación en el servidor, el desafío es decorativo.

## Se confunde con

- **Un servicio concreto**: reCAPTCHA, hCaptcha y Turnstile son implementaciones. CAPTCHA es la categoría; el nombre comercial no define el mecanismo.
- **Honeypot**: el honeypot no pide nada a la persona; es un campo invisible que solo rellena un bot. Se complementan: uno filtra lo obvio, el otro pone un desafío.
- **Una defensa completa**: un CAPTCHA frena bots baratos, no atacantes dirigidos. La validación de datos, el control de permisos y el límite de frecuencia siguen haciendo falta.
- **Una prueba de humanidad**: no verifica identidad ni intención; solo estima la probabilidad de que detrás haya un programa.
- **Un filtro de contenido**: Akismet clasifica el mensaje sin pedir acción; la comparativa Filtros de spam en formularios sitúa ambas capas.
