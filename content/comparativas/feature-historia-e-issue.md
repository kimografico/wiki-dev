---
titulo: "Feature, historia e issue"
resumen: "Tres unidades de trabajo que se confunden: distinto tamaño, distinta procedencia y distinta representación en Kanban y Scrum."
categoria: concepto
tags: [backend]
alias: []
relacionados: [feature, historia-de-usuario, issue, caso-de-uso, metodologias-agiles, metodologias-de-desarrollo]
fuentes: [https://scrumguides.org/scrum-guide.html, https://kanbanguides.org/the-kanban-guide/, https://learn.microsoft.com/en-us/azure/devops/boards/backlogs/define-features-epics?view=azure-boards, https://www.atlassian.com/agile/project-management/epics-stories-themes]
autoenlace: true
entidades: [feature, historia-de-usuario, issue]
contexto: "En un tablero conviven etiquetas de tamaño y etiquetas de tipo de trabajo que no pertenecen al mismo eje."
---

## Contexto

En un tablero se mezclan tres palabras que parecen competir: feature, historia e issue. No compiten: unas describen **tamaño** y otras describen **tipo de trabajo**. Además, ninguna de las tres es un artefacto definido por la Guía Scrum, que solo habla de elementos del Product Backlog. Las definiciones que se usan a diario vienen de herramientas como Jira o Azure Boards.

La jerarquía habitual en Azure Boards, en su proceso Agile, se ve así:

```mermaid
graph TD
  E[Épica] --> F[Feature]
  F --> H[Historia de usuario]
  H --> T[Tarea]
```

En el proceso Scrum de Azure Boards, el nivel de la historia se llama Product Backlog Item. En Jira, una épica se divide en historias y estas en subtareas. No hay una jerarquía universal: depende del proceso elegido.

## Criterios

| Unidad | Qué representa | Eje | Procedencia |
|---|---|---|---|
| Feature | Funcionalidad significativa con valor para el usuario | Tamaño | Azure Boards; convención de herramienta |
| Historia de usuario | Resultado deseado desde el punto de vista del usuario | Tamaño | Práctica ágil divulgada por Atlassian |
| Issue | Unidad de trabajo registrada: tarea, defecto o bloqueo | Tipo | Jira la usa como término genérico; Azure Boards la reserva para impedimentos |

El caso de uso pertenece a otro eje: es una especificación UML de acciones y resultados observables, no un tamaño de backlog. Atlassian señala además que no toda historia necesita pertenecer a una épica, así que la jerarquía es una ayuda, no una obligación.

## Cuándo elegir cada una

Usa **feature** cuando el trabajo es demasiado grande para una entrega pero demasiado concreto para una épica: «pago con tarjeta» es un buen ejemplo. Úsala como contenedor de varias historias y para informar del avance a quien no necesita el detalle.

Usa **historia de usuario** para describir una entrega con valor reconocible y criterios de aceptación. Es la unidad útil para acordar con producto y para derivar escenarios de prueba.

Usa **issue** para registrar trabajo con identidad y seguimiento: un defecto, una tarea o un bloqueo. Si tu herramienta distingue tipos, un bloqueo no debe disfrazarse de historia.

En **Scrum**, todas acaban siendo elementos del backlog que el equipo refina y decide si puede abordar en un sprint. En **Kanban**, lo importante no es el nivel sino el flujo: el Kanban Guide define tres prácticas —visualizar el flujo, gestionar activamente los ítems y mejorar el flujo— y exige una definición de flujo con estados, control de WIP y una expectativa de nivel de servicio. Las columnas son una implementación concreta, no una regla del método.

## Ejemplos

```text
Tablero Kanban (Azure Boards):
  To Do → In Progress → Review → Done   (con límite de WIP)
  Tarjetas: historia de usuario "Guardar dirección", issue "Bloqueo: pasarela caída"

Backlog Scrum:
  Product Backlog → refinamiento → Sprint Backlog → tareas del sprint
```

Una misma historia puede estar en una columna del tablero y, al planificar, convertirse en varias tareas dentro de un sprint. El cambio de nivel no cambia el valor que describe.
