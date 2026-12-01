---
titulo: "Netlify"
resumen: "Plataforma que construye un sitio desde un repositorio Git y añade funciones, formularios y redirecciones; rival de Vercel."
categoria: despliegue
tags: ["frontend", "backend"]
alias: []
relacionados: [vercel, github-pages, cloudflare, despliegue, ci-cd, akismet, recaptcha, honeypot]
fuentes: [https://docs.netlify.com/, https://docs.netlify.com/forms/spam-filters/, https://www.netlify.com/pricing/]
autoenlace: true
alternativas: [vercel, github-pages]
web: https://www.netlify.com
---

## Qué es

Netlify es una plataforma de despliegue web: conecta un repositorio, ejecuta el comando de construcción que se le indique, publica la carpeta resultante y la sirve en una URL. Sobre ese gesto básico añade piezas que antes había que montar aparte: funciones que se ejecutan por petición, redirecciones y cabeceras declaradas en un archivo, y un servicio de formularios que recibe envíos sin backend propio. No es un framework ni un generador de sitios: puede publicar Astro, Next.js o HTML a mano.

La diferencia con un hosting estático tradicional es el flujo: cada rama y cada pull request obtiene su propia URL de vista previa, construida con el mismo comando, para revisar el cambio antes de fusionarlo. Después, la fusión promociona ese build a producción.

## Para qué sirve

Para no administrar servidores cuando el proyecto necesita algo más que archivos: un formulario de contacto, una función que firma una subida, una redirección con lógica o una cabecera de seguridad. También para separar entornos —preview, producción— sin crear infraestructura duplicada. El build y el despliegue quedan ligados al repositorio, así que el resultado de cada commit es reproducible desde la plataforma.

## Cuándo usarla

Cuando el sitio se construye desde Git y hace falta alguna capacidad de servidor ligera sin montar un backend completo; cuando el equipo valora vistas previas por rama como parte de la revisión; o cuando se quiere el formulario resuelto por la plataforma en lugar de por un servicio propio.

## Cuándo no

Cuando el sitio es puramente estático y ya se publica en GitHub Pages o en una plataforma cercana al repositorio: añadir otro proveedor suma cuentas y permisos sin cambiar el resultado. Tampoco es la opción natural si la organización exige alojar en su propia infraestructura, si el backend tiene requisitos de proceso largo o si se necesita control directo de la red y del DNS.

## Ejemplo

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/wiki/*"
  to = "/:splat"
  status = 301
```

La plataforma ejecuta el comando, toma la carpeta `publish` y aplica las reglas de `redirects`. Desde la terminal se puede probar el despliegue con la CLI del proveedor, pero el flujo normal es dejar que el repositorio lo dispare.

## Frente a Vercel y GitHub Pages

| Criterio | Netlify | Vercel | GitHub Pages |
| --- | --- | --- | --- |
| Origen | Repositorio Git, con o sin framework | Repositorio Git, muy orientado a Next.js | Repositorio alojado en GitHub |
| Capacidades extra | Funciones, formularios, redirecciones | Funciones y despliegues previos | Solo archivos estáticos |
| Decisión | Formularios y reglas de servidor sin backend | Ecosistema Next.js y observabilidad | Publicación sencilla de un sitio ya generado |

## Matices

La plataforma aplica Akismet a los formularios antes de que el envío llegue a la bandeja, y permite reforzarlo con honeypot, con reCAPTCHA o con ambos; lo que atrapan esos refuerzos no aparece siquiera en la lista de spam. La comparativa Filtros de spam en formularios explica qué detecta cada capa. Es un buen ejemplo de que «tener un formulario» incluye decidir qué se descarta y dónde queda registrado. Los planes y sus límites cambian con el tiempo: conviene consultar la página de precios antes de decidir, en lugar de fiarse de una cifra recordada.
