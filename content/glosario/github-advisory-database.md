---
titulo: "GitHub Advisory Database"
resumen: "Base de datos pública de avisos de seguridad sobre vulnerabilidades y malware en paquetes de código abierto, con identificadores GHSA."
categoria: concepto
tags: [seguridad]
alias: []
relacionados: [cve, cwe, dependabot, npm-audit, vulnerabilidad]
fuentes: [https://docs.github.com/en/code-security/security-advisories/global-security-advisories/about-the-github-advisory-database]
autoenlace: true
---

## Definición

GitHub Advisory Database es un repositorio público de avisos de seguridad sobre vulnerabilidades y malware en paquetes de código abierto. Publica los avisos en formato OSV y reúne datos de GitHub, de NVD, de los registros de npm, PHP, Go, Python, Ruby y Rust, y de contribuciones de la comunidad. Cada aviso tiene un identificador propio, el GHSA ID.

## Por qué importa

Es la fuente que consultan herramientas como Dependabot para saber si una dependencia tiene un problema conocido. Un aviso de vulnerabilidad indica el rango de versiones afectadas y la primera versión corregida; uno de malware no tiene versión corregida porque ninguna versión del paquete es segura. GitHub revisa algunos avisos —los *reviewed*— y son esos los que generan alertas de Dependabot; los importados sin revisar no las generan.

## Ejemplo

```text
GHSA-xxxx-xxxx-xxxx  ← forma del identificador de un aviso
```

El aviso puede enlazar además a un CVE cuando la misma vulnerabilidad tiene identificador público. La relación no es recíproca: un aviso puede no tener CVE, y un CVE puede estar descrito en varias bases de datos.

## Se confunde con

Con CVE: CVE es el registro de vulnerabilidades divulgadas y su identificador; aquí el identificador garantizado es GHSA y el contenido es un aviso con contexto de paquete y versiones. Tampoco es una herramienta: la base de datos describe, y la detección la hacen Dependabot, npm audit o CodeQL sobre su propio objetivo.
