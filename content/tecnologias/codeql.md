---
titulo: "CodeQL"
resumen: "Motor de análisis estático de GitHub que convierte el código en una base de datos y ejecuta consultas para hallar vulnerabilidades."
categoria: herramienta
tags: [seguridad]
alias: []
relacionados: [github, github-actions, dependabot, npm-audit, vulnerabilidad, cwe, sonarqube]
fuentes: [https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql, https://codeql.github.com/docs/codeql-overview/about-codeql/, https://codeql.github.com/codeql-query-help/javascript/js-redos/]
autoenlace: true
alternativas: [sonarqube]
web: https://codeql.github.com/
---

## Qué es

CodeQL es el motor de análisis de código de GitHub. Convierte el código fuente en una base de datos relacional y ejecuta sobre ella consultas escritas en el lenguaje QL. Cada consulta describe un patrón problemático; cuando lo encuentra, el resultado aparece como una alerta de *code scanning* en el repositorio.

El contraste importante está en el objetivo: CodeQL analiza **tu código fuente**, mientras que Dependabot y npm audit analizan las **dependencias**. Si el fallo está en una expresión regular que escribiste, lo encontrará CodeQL; si está en una versión vulnerable de una librería, lo encontrará una herramienta de dependencias. Son señales complementarias, no sustitutos.

## Para qué sirve

Detecta clases de errores antes de fusionar: inyecciones, fugas de información o patrones de denegación de servicio. La configuración por defecto ejecuta un conjunto de consultas sin que tengas que escribirlas; la configuración avanzada permite añadir consultas propias o ajustar qué se analiza, mediante `github/codeql-action` en GitHub Actions o la CLI.

## Cuándo usarla

Cuando el repositorio tiene código propio con lógica delicada y quieres una revisión automática en cada cambio. Encaja especialmente si ya usas GitHub Actions: el análisis se integra en el flujo y las alertas conviven con los pull requests. También cuando necesitas cazar una familia concreta de fallos con una consulta específica.

## Cuándo no

Si el riesgo está solo en dependencias, empezar por CodeQL deja fuera ese frente: usa antes Dependabot o npm audit. Si el proyecto no tiene código en un lenguaje soportado, el análisis no cubrirá esa parte; la lista de lenguajes cambia, así que conviene comprobarla en la documentación vigente. En repositorios privados, el code scanning puede requerir una licencia de GitHub Code Security y consumir minutos de Actions.

## Alternativas

SonarQube cubre el análisis estático de código con otro modelo: se despliega por tu cuenta y organiza resultados en reglas y cuellos de calidad. CodeQL gana en integración con GitHub y en consultas QL; SonarQube, en control del despliegue y en variedad de lenguajes. La decisión suele depender de dónde vive el código y de quién administra el servidor de análisis.

## Ejemplo

```js
// Patrones que la consulta js/redos señala como problemáticos
const lento = /^_(__|.)+_$/;
const seguro = /^_(__|[^_])+_$/;
```

La consulta `js/redos` detecta expresiones regulares con backtracking costoso: el tiempo de ejecución crece con la entrada. La alerta apunta a la línea y explica el patrón; la corrección es acotar qué puede repetirse.
