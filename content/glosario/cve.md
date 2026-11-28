---
titulo: "CVE"
resumen: "Identificador público único para una vulnerabilidad divulgada; no es una herramienta de escaneo ni una puntuación de gravedad."
categoria: concepto
tags: [seguridad]
alias: ["Common Vulnerabilities and Exposures"]
relacionados: [cwe, github-advisory-database, vulnerabilidad, ciberseguridad, dependabot]
fuentes: [https://www.cve.org/About/Overview, https://csrc.nist.gov/glossary/term/common_vulnerabilities_and_exposures]
autoenlace: true
---

## Definición

CVE (*Common Vulnerabilities and Exposures*) es un programa que mantiene un registro abierto de vulnerabilidades conocidas públicamente. A cada entrada le asigna un CVE ID, un identificador único formado por el prefijo `CVE`, un año y una secuencia de dígitos. El NIST describe cada entrada como un número identificador, una descripción y al menos una referencia pública; esa lista alimenta bases como NVD.

## Por qué importa

Permite que herramientas distintas hablen del mismo hallazgo. Un informe de seguridad, un aviso de dependencia y una entrada de base de datos pueden citar el mismo identificador y así correlacionarse sin depender del nombre comercial de cada producto. El año del identificador corresponde a la reserva del ID o a la divulgación pública, no al momento en que se descubrió el fallo.

## Ejemplo

```text
CVE-<año>-<secuencia>
```

El identificador viaja en el informe; la descripción y las referencias viven en el registro y en las bases que lo consumen.

## Se confunde con

Con CWE: un CWE clasifica una clase de debilidad, mientras que un CVE identifica una vulnerabilidad concreta ya divulgada. Con las herramientas: CVE no escanea nada; la detección la hacen CodeQL, Dependabot o npm audit sobre su objetivo. Con la gravedad: el identificador no dice cuánto duele el fallo; para eso se usan escalas separadas, que además cambian de versión.
