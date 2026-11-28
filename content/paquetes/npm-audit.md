---
titulo: "npm audit"
resumen: "Comando de la CLI de npm que consulta el registro por defecto y lista vulnerabilidades conocidas en las dependencias del proyecto."
categoria: herramienta
tags: [seguridad, terminal]
alias: []
relacionados: [npm, dependabot, github-advisory-database, lockfile, cve, codeql]
fuentes: [https://docs.npmjs.com/cli/v11/commands/npm-audit, https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities, https://docs.npmjs.com/about-audit-reports]
autoenlace: true
alternativas: [dependabot]
npm: "npm"
web: https://docs.npmjs.com/about-audit-reports
---

## Qué es

`npm audit` es un subcomando de la CLI de npm que pide al registro por defecto un informe de vulnerabilidades conocidas de las dependencias del proyecto. Para ello envía la descripción del árbol de dependencias y recibe avisos con gravedad, paquete afectado, ruta de dependencia, versión corregida y enlace al aviso. Se ejecuta sobre `package.json` y su lockfile; la guía oficial indica que revisa dependencias directas, de desarrollo, agrupadas y opcionales, pero no `peerDependencies`.

La distinción clave es dónde vive: es un comando que se ejecuta en la terminal o en CI, contra el registro, no un servicio que vigila el repositorio. Dependabot hace eso segundo y abre pull requests; CodeQL mira el código fuente en lugar de las dependencias.

## Para qué sirve

Da una radiografía rápida antes de publicar o al investigar una alerta. `npm audit fix` aplica actualizaciones compatibles con el rango semver declarado; cuando el arreglo exige un cambio rompiente, el informe lo señala y hay que decidirlo a mano. En integración continua, `--audit-level` cambia el umbral a partir del cual el comando termina con código de error; no filtra lo que se muestra.

## Cuándo usarlo

Cuando quieres comprobar el estado de un proyecto en un momento concreto: antes de una publicación, al heredar el código de otra persona o dentro de un workflow que falla si aparece una vulnerabilidad grave. También cuando necesitas ver la ruta exacta de dependencia para saber qué paquete introduce el problema.

## Cuándo no

Como única barrera: el informe depende del registro y de la existencia del lockfile, y un aviso publicado después de tu última ejecución no aparecerá hasta que vuelvas a correrlo. Si necesitas avisos continuos sobre el repositorio, usa Dependabot. Si el fallo está en tu código, npm audit no lo verá: ahí entra CodeQL.

## Alternativas

Dependabot vigila el mismo tipo de problema desde GitHub y propone pull requests sin que nadie ejecute un comando. La diferencia de criterio es si prefieres un informe puntual bajo tu control o una vigilancia automática con cambios esperando revisión; muchas veces se usan las dos.

## Ejemplo

```bash
npm audit                      # informe completo
npm audit fix                  # actualizaciones compatibles
npm audit --audit-level=high   # falla si hay gravedad alta o crítica
```

La salida incluye el enlace al aviso: ese identificador es el que permite contrastar la vulnerabilidad con bases de datos como GitHub Advisory Database.
