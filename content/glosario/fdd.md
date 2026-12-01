---
titulo: "FDD"
resumen: "Metodología ágil que entrega funcionalidades pequeñas con valor para el cliente en ciclos de dos semanas como máximo."
categoria: concepto
tags: ["backend"]
alias: ["Feature-Driven Development"]
relacionados: [feature, metodologias-agiles, metodologias-de-desarrollo, scrum, tdd]
fuentes: [https://en.wikipedia.org/wiki/Feature-driven_development, https://agilemodeling.com/essays/fdd.htm]
autoenlace: true
---

## Definición

FDD (*Feature-Driven Development*) es un proceso ágil iterativo e incremental creado por Jeff De Luca en 1997 para un proyecto bancario en Singapur. Consta de cinco actividades: Develop an Overall Model, Build a Features List, Plan by Feature, Design by Feature y Build by Feature. Las dos primeras son secuenciales; las tres últimas se repiten para cada funcionalidad.

## Por qué importa

Porque define una unidad de entrega con nombre y límite. Una feature es una función pequeña con valor para el cliente, escrita como `<action> <result> <object>` —«Calculate the total of a sale»— y no debe superar las dos semanas; si excede, se descompone. El progreso se mide por hitos, no por sensaciones.

## Ejemplo

```text
Calculate the total of a sale
  -> Plan by Feature
  -> Design by Feature
  -> Build by Feature
```

Cuando una funcionalidad toca varias clases, sus dueños forman un *feature team*. FDD asigna propiedad individual de clase, rasgo que lo distingue de XP.

## Se confunde con

Con la sigla FTD: las fuentes consultadas documentan FDD, no FTD, y «Failure-Test-Driven» y «Flow-To-Done» carecen de fuente citable. La atribución que a veces se da con otros nombres no coincide con las fuentes: la primera descripción publicada fue un capítulo de *Java Modeling in Color with UML* (1999) y la guía general es de Palmer y Felsing (2002).
