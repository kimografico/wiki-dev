---
titulo: "Backlog"
resumen: "Artefacto de Scrum que hace transparente el trabajo pendiente: existe como Product Backlog y como Sprint Backlog."
categoria: concepto
tags: [backend]
alias: []
relacionados: [metodologias-agiles, feature, historia-de-usuario, issue, feature-historia-e-issue, metodologias-de-desarrollo]
fuentes: [https://scrumguides.org/scrum-guide.html, https://kanbanguides.org/english/, https://learn.microsoft.com/en-us/azure/devops/boards/backlogs/backlogs-overview?view=azure-devops, https://www.atlassian.com/agile/scrum/backlogs]
autoenlace: true
---

## Definición

En Scrum, un backlog hace visible el trabajo pendiente. Hay dos. El Product Backlog es la lista emergente y ordenada de lo necesario para mejorar el producto: única fuente de trabajo del equipo. El Product Owner responde de ordenarlo y refinarlo de forma continua, aunque delega; los Developers dimensionan. El Sprint Backlog es el plan de un sprint: objetivo del sprint (*Sprint Goal*), elementos seleccionados y cómo entregar el incremento. Es de los Developers y se ajusta durante el sprint sin cambiar el objetivo.

## Por qué importa

Separa «qué podría hacerse» de «qué hacemos ahora». El Product Backlog crece al aparecer valor; el Sprint Backlog cambia al aprender trabajando. Así una petición nueva no se cuela en el sprint sin negociar el alcance.

## Ejemplo

```text
Product Backlog (ordenado, emerge)
  1. Guardar dirección · 2. Pagar con tarjeta · 3. Ver historial

Sprint Backlog (de los Developers)
  Objetivo del sprint: pagar con tarjeta guardada
  2 → implementar → probar → entregar
```

Los elementos 1 y 3 siguen disponibles.

## Se confunde con

Con un tablero Kanban: muestra estados de flujo, límite de trabajo en curso (WIP) y políticas; si ves columnas, mides flujo, no priorizas valor. Con Issue: una lista de tickets solo es Product Backlog si es la fuente única de trabajo y está ordenada, aunque Jira y Azure Boards llamen así a sus vistas. Con Feature e Historia de usuario: son unidades del backlog; la comparativa Feature, historia e issue las contrasta.
