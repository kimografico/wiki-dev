---
titulo: "Dependabot frente a npm audit y CodeQL"
resumen: "Tres maneras de encontrar fallos: dependencias vigiladas en GitHub, dependencias auditadas desde la CLI y código fuente analizado con consultas."
categoria: herramienta
tags: [seguridad, terminal]
alias: []
relacionados: [dependabot, npm-audit, codeql, github-advisory-database, cve, cwe, vulnerabilidad]
fuentes: [https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts, https://docs.npmjs.com/cli/v11/commands/npm-audit, https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql]
autoenlace: true
entidades: [dependabot, npm-audit, codeql]
contexto: "Las tres producen avisos de seguridad, pero miran objetivos distintos y se activan de formas distintas."
---

## Contexto

Cuando aparece un aviso de seguridad, la primera pregunta útil es qué se analizó. Dependabot y npm audit miran las dependencias; CodeQL mira el código fuente del repositorio. Dentro de las dos primeras, la diferencia está en dónde se ejecutan: Dependabot vigila el repositorio en GitHub, npm audit se lanza desde la terminal o desde CI contra el registro por defecto.

Confundirlas lleva a revisar el sitio equivocado: buscar en el código una vulnerabilidad que viene de una librería, o esperar que un escáner de dependencias detecte una expresión regular escrita en el proyecto.

## Criterios

| Criterio | Dependabot | npm audit | CodeQL |
|---|---|---|---|
| Qué analiza | Grafo de dependencias | Dependencias desde `package.json` y lockfile | Código fuente |
| Dónde se ejecuta | GitHub, sobre el repositorio | CLI local o CI | GitHub Actions o CLI |
| Resultado | Alertas y pull requests | Informe en terminal, con código de salida | Alertas de *code scanning* |
| Se activa | Ante avisos nuevos o cambios del grafo | Al ejecutar el comando | En cada análisis configurado |
| Fuente de datos | GitHub Advisory Database | Registro por defecto | Consultas QL sobre la base de datos del código |

Los identificadores también difieren: un aviso de dependencia suele traer GHSA o CVE, mientras que un hallazgo de CodeQL apunta a una línea de código y a la consulta que lo detectó. En ambos casos, CWE describe la clase de debilidad.

## Cuándo elegir cada una

Empieza por **npm audit** cuando quieres un informe inmediato y bajo control: antes de publicar, al heredar un proyecto o en un workflow que falla según la gravedad. Es una fotografía del momento.

Usa **Dependabot** cuando quieres vigilancia continua sobre el repositorio sin ejecutar nada a mano: avisa y propone pull requests que alguien revisa y fusiona. Necesita un workflow que ejecute tests sobre esos pull requests; por sí solo no los verifica.

Usa **CodeQL** cuando el riesgo está en tu código: lógica de negocio, consultas, validaciones o patrones como ReDoS. No sustituye a las otras dos: un proyecto con dependencias y código propio necesita ambas señales.

## Ejemplos

```bash
npm audit --audit-level=high
```

Ese comando falla en CI si hay gravedad alta o crítica. En paralelo, un flujo de GitHub Actions con CodeQL puede señalar una expresión regular costosa en el código del proyecto, y Dependabot abrir un pull request cuando esa misma librería de regex publica una versión corregida. Tres avisos, tres orígenes distintos.
