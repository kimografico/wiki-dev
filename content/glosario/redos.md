---
titulo: "ReDoS"
resumen: "Clase de vulnerabilidad en la que una expresión regular con backtracking hace crecer el tiempo de respuesta con la entrada."
categoria: concepto
tags: [seguridad, backend]
alias: ["Regular Expression Denial of Service"]
relacionados: [vulnerabilidad, cwe, cve, codeql, ciberseguridad]
fuentes: [https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS, https://codeql.github.com/codeql-query-help/javascript/js-redos/]
autoenlace: true
---

## Definición

ReDoS (*Regular expression Denial of Service*) es una clase de vulnerabilidad: una expresión regular con backtracking cuyo tiempo de ejecución crece de forma desproporcionada con el tamaño de la entrada. El patrón típico agrupa una repetición dentro de otra, o alternativas que se solapan, de modo que el motor prueba muchas combinaciones antes de decidir que no hay coincidencia.

## Por qué importa

Una petición que incluya ese texto en un parámetro puede mantener ocupado al proceso mucho tiempo. No hace falta enviar gran volumen: unas decenas de caracteres bastan para disparar el coste en los patrones más costosos. El efecto es una denegación de servicio por agotamiento de CPU, no por inundación de red.

## Ejemplo

```js
const vulnerable = /^(a+)+$/;
vulnerable.test("a".repeat(30) + "!"); // falla tras mucho backtracking

const seguro = /^a+$/; // misma intención, sin agrupación anidada
```

La documentación de CodeQL usa otro par para la consulta `js/redos`: `/^_(__|.)+_$/` es problemático y `/^_(__|[^_])+_$/` acota la repetición.

## Se confunde con

Con una herramienta o con un CVE: ReDoS es el **mecanismo del fallo**, no quien lo detecta ni el identificador del caso concreto. Un hallazgo de CodeQL puede señalar ReDoS en tu código, y un aviso de dependencia puede describir ReDoS con un CVE propio. Tampoco es igual a CWE: CWE clasifica la debilidad en un catálogo, mientras que ReDoS nombra el patrón que dispara el coste.
