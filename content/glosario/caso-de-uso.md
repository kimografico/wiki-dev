---
titulo: "Caso de uso"
resumen: "Conjunto de acciones de un sistema que produce un resultado observable valioso para uno o más actores."
categoria: concepto
tags: [backend]
alias: ["Use Case"]
relacionados: [historia-de-usuario, feature, issue, api]
fuentes: [https://www.omg.org/spec/UML/20161101/UML.xmi, https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2015/modeling/uml-use-case-diagrams-guidelines?view=vs-2015]
autoenlace: true
---

## Definición

Un caso de uso especifica un conjunto de acciones realizadas por un sistema que produce un resultado observable valioso para uno o más actores. Es un concepto del metamodelo UML 2.5.1: describe **qué** se ofrece y para quién, no cómo se implementa.

El actor es un papel, no una persona concreta: puede serlo un usuario, una organización o un sistema externo. Cada caso de uso se acompaña de escenarios —secuencias de pasos— con variantes de éxito, excepción o fallo. El diagrama muestra los casos y sus relaciones, pero no el orden de los pasos: ese orden vive en los escenarios.

## Por qué importa

Fuerza a escribir el valor antes de decidir la interfaz o las tablas. Si no puedes nombrar un resultado observable y un actor, todavía no has delimitado qué construir. También revela sistemas externos que participan, que suelen olvidarse cuando solo se piensa en pantallas.

## Ejemplo

```text
Caso de uso: Realizar pedido
Actor principal: Cliente
Actor secundario: Pasarela de pago

Escenario principal: elegir productos → introducir dirección → pagar → recibir confirmación
Escenario alternativo: pago rechazado → ofrecer otro método de pago
```

La meta del actor es el pedido confirmado; la secuencia de pasos es el escenario.

## Se confunde con

Con Historia de usuario: el caso de uso es un concepto UML centrado en acciones y resultados; la historia es una descripción breve del valor desde la perspectiva del usuario y una convención ágil, no un artefacto de UML. Con el diagrama: el diagrama de casos de uso no representa el flujo paso a paso. Con Feature: un caso de uso delimita comportamiento observable; una feature es una unidad de trabajo de una herramienta de planificación. Las relaciones UML `include` y `extend` tampoco son subtareas: indican que un caso incorpora comportamiento de otro o lo inserta en puntos concretos.
