---
titulo: "Metodologías ágiles"
resumen: "Marcos de trabajo iterativos que priorizan entregas pequeñas, feedback frecuente y adaptación al cambio."
categoria: concepto
tags: ["frontend"]
alias: []
relacionados: [metodologias-de-desarrollo, issue, workflow, sdd, scrum, kanban, scrumban, kanban-scrum-y-scrumban, fdd]
fuentes: [https://scrumguides.org/scrum-guide.html, https://kanbanguides.org/es-es/the-kanban-guide/2025.5/, https://agilealliance.org/glossary/scrumban/]
autoenlace: true
---

## Definición

Las metodologías ágiles son marcos de trabajo iterativos: en lugar de una única entrega final, dividen el proyecto en ciclos cortos que producen incrementos verificables. Scrum y Kanban son dos ejemplos; Scrumban reúne prácticas que combinan iteraciones de Scrum con control de flujo de Kanban, sin definición normativa única. Comparten valores —personas sobre procesos, respuesta al cambio sobre seguir un plan fijo— pero se organizan distinto.

## Por qué importa

Convierten una lista de deseos en entregas que se pueden probar. En un equipo de cuatro personas, un sprint de dos semanas con daily, revisión y retrospectiva hace visible lo que se bloqueó y permite corregir el rumbo antes de invertir meses. Un MVP (producto mínimo viable, la versión más pequeña que se puede entregar y probar) y la priorización MoSCoW —Must, Should, Could, Won't: imprescindible, deseable, opcional y descartado— ayudan a decidir qué entra primero. El riesgo es la «agilidad de nombre»: ceremonias sin incrementos reales.

## Ejemplo

Un sprint que termina con una entrada publicada y una retrospectiva donde se anotó que faltó el paso de validación antes de abrir el Pull request.

## Se confunde con

Con ausencia de planificación. Agile planifica con frecuencia: hay plan de sprint, estimaciones y prioridades, solo que se revisan cada ciclo. Tampoco es sinónimo de «rápido»: la meta es feedback temprano, no más horas. FDD es otro marco ágil: organiza la entrega en funcionalidades pequeñas con propiedad individual de clase, en lugar de sprints o columnas de flujo.

## Scrum, Kanban y Scrumban

| | Scrum | Kanban | Scrumban |
|---|---|---|---|
| Cadencia | Sprints fijos | Sin cadencia prescrita | Iteraciones con *time-box* y extracción |
| Medida | Burn-down, burn-up y flujo acumulativo | WIP, rendimiento, antigüedad y tiempo de ciclo | Tiempo de ciclo y flujo acumulativo |
| Cambio | Se decide al planificar | Se prioriza al aparecer capacidad | Punto de pedido y desacople |

Scrum exige el conjunto completo para llamarse Scrum; la Guía Kanban no prescribe roles ni cadencia, y no exige flujo continuo como resultado. Scrumban carece de definición normativa única. No son marcos excluyentes: la Guía Kanban permite usar Kanban para potenciar otras técnicas de entrega. La comparativa Kanban frente a Scrum y Scrumban los delimita entre sí.
