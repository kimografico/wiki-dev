---
titulo: "Kanban frente a Scrum y Scrumban"
resumen: "Tres formas de organizar el trabajo que no son rivales: Scrum prescribe el conjunto, Kanban optimiza el flujo y Scrumban no tiene definición única."
categoria: concepto
tags: []
alias: ["Scrum, Kanban y Scrumban"]
relacionados: [kanban, scrum, scrumban, metodologias-agiles, backlog, feature-historia-e-issue]
fuentes: [https://scrumguides.org/scrum-guide.html, https://kanbanguides.org/es-es/the-kanban-guide/2025.5/, https://agilealliance.org/glossary/scrum/, https://agilealliance.org/glossary/scrumban/, https://www.infoq.com/articles/book-review-scrumban-revolution/, https://prokanban.org/certifications/]
autoenlace: true
entidades: [kanban, scrum, scrumban]
contexto: "Se citan como marcos excluyentes aunque uno exige el conjunto completo, otro no prescribe roles ni cadencia y el tercero carece de definición normativa única."
---

## Contexto

Kanban, Scrum y Scrumban se presentan como tres opciones rivales. No lo son igual: Scrum exige el conjunto completo para llamarse Scrum; la Guía Kanban es una estrategia de flujo que no prescribe roles ni reuniones con cadencia fija; Scrumban no tiene definición normativa única y sus fuentes fundacionales lo tratan como evolución, híbrido o marco de gestión. La confusión habitual no es elegir el «marco equivocado», sino adoptar una pieza sin el mecanismo que la sostiene.

Tampoco son excluyentes. La Guía Kanban señala que Kanban puede y debe potenciar técnicas de entrega existentes; la Guía Scrum envuelve prácticas ya presentes. Medir flujo dentro de un Sprint no lo convierte en otro marco.

## Criterios

| Criterio | Scrum | Kanban | Scrumban |
|---|---|---|---|
| Definición | Marco ligero e incompleto a propósito; aplicar partes no es Scrum | Tres prácticas y una Definición del Flujo de Trabajo | Sin definición normativa: evolución, híbrido o marco de gestión según la fuente |
| Cadencia | Sprint de duración fija, ≤ 1 mes | Sin cadencia prescrita; ENS con periodo y probabilidad | Iteraciones con *time-box* y extracción continua |
| Trabajo en curso | Sin límite numérico: se protege el Sprint Goal y la calidad | Control de WIP explícito en la definición del flujo | WIP sobre tarjetas y cola de «listo» en las fuentes fundacionales |
| Métricas | Burn-down, burn-up y flujo acumulativo como pronósticos; ni velocidad ni story points en la guía | Cuatro obligatorias: WIP, rendimiento, antigüedad y tiempo de ciclo | Tiempo de ciclo y flujo acumulativo (CFD) en Ladas; métricas ligadas a una insatisfacción en Reddy |
| Roles | Product Owner, Scrum Master y Developers | No prescribe roles | Conserva el equipo autoorganizado sin describir un rol nuevo |
| Cambio de alcance | Se negocia para no poner en peligro el Sprint Goal | Se prioriza al aparecer capacidad | Punto de pedido y desacople entre planificar y liberar |

La velocidad es práctica extendida, pero no aparece como métrica en la Guía Scrum. El límite de WIP es obligatorio como decisión explícita en la Guía Kanban, pero ninguna da una cifra.

## Cuándo elegir cada una

Elige **Scrum** cuando el equipo es multifuncional, el trabajo no es trivial y cabe repartirlo en iteraciones de dos a cuatro semanas —una orientación de Agile Alliance, no una norma— y necesita un objetivo por ciclo.

Elige **Kanban** cuando llegan peticiones de forma irregular, como en soporte o incidencias, y la prioridad cambia antes de cerrar un ciclo. La guía afirma que funciona en prácticamente cualquier flujo de trabajo y a cualquier escala, y que puede potenciar otras técnicas de entrega.

Elige **Scrumban** cuando se quiere pasar de Scrum a prácticas de flujo sin abandonar las iteraciones, o cuando el Sprint acumula trabajo sin límite. Ladas lo plantea como evolución por etapas: limitar la multitarea, crear una cola de «listo», controlar el WIP sobre las tarjetas, usar un punto de pedido y desacoplar planificación y liberación.

## Ejemplos

```text
Equipo de producto con entregas quincenales
  Scrum: Sprint de 2 semanas → Sprint Review → Retrospectiva
  Kanban dentro del mismo Sprint: WIP = 2 en «En curso», tiempo de ciclo y CFD
  Scrumban: misma cadencia con cola «Listo» y planificación por punto de pedido
```

Un equipo de soporte puede trabajar solo con la definición del flujo y la ENS: sin Sprint, la urgencia depende de la capacidad y del tiempo de ciclo.

## Matices

Poner límites de WIP a un Sprint no lo convierte en Scrumban: hace falta extracción, señal de capacidad y un cambio en cómo se planifica. La lectura que presenta Scrumban como «mitad Scrum, mitad Kanban» contradice a Reddy. Scrumban no aparece en el catálogo de certificaciones de ProKanban consultado; no se afirma nada sobre otros catálogos.
