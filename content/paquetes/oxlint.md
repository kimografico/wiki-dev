---
titulo: "Oxlint"
resumen: "Linter de JavaScript y TypeScript del proyecto Oxc, pensado para ejecutarse muy rápido y adoptarse de forma incremental frente a ESLint."
categoria: herramienta
tags: [frontend, terminal, nivel-0]
alias: []
relacionados: [eslint, linter, ci-cd, typescript]
fuentes: [https://oxc.rs/docs/guide/usage/linter.html, https://oxc.rs/docs/guide/usage/linter/quickstart.html, https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint.html]
autoenlace: true
alternativas: [eslint]
web: https://oxc.rs
npm: oxlint
---

## Qué es

Oxlint es el analizador estático de JavaScript y TypeScript dentro del proyecto Oxc. Recorre el código sin ejecutarlo y aplica reglas que detectan errores y prácticas dudosas. Su documentación lo presenta como una herramienta rápida y con adopción incremental: se puede probar sin crear antes un archivo de configuración.

## Para qué sirve

Se ejecuta como script del proyecto o de forma puntual con `npx`. La guía de inicio muestra `oxlint` para analizar y `oxlint --fix` para corregir automáticamente lo que se puede corregir. Al no exigir configuración inicial, sirve para tener una primera pasada de análisis en un repositorio que todavía no tiene reglas propias.

## Cuándo usarlo

Cuando interesa añadir un análisis rápido en local o en integración continua, o cuando se quiere migrar poco a poco un proyecto con ESLint. La propia guía de migración habla de adopción incremental: no hace falta sustituir toda la configuración de una vez.

## Cuándo no

Si el proyecto depende de reglas aún no disponibles o de plugins de ESLint que no están implementados de forma nativa, la migración no es uno a uno: la guía advierte que hay que convertir la configuración y puede hacer falta recurrir a plugins de JavaScript. Tampoco formatea el código: para eso está `oxfmt`, otra herramienta de Oxc.

## Ejemplo

```json
{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix"
  }
}
```

## Matices

«Oxlint sustituye a ESLint sin cambios» es demasiado optimista: la compatibilidad de reglas y plugins es el punto a revisar antes de eliminar ESLint. Son herramientas que compiten en el mismo nicho, no capas que se suman automáticamente.
