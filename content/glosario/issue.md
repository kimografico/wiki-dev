---
titulo: "Issue"
resumen: "Unidad de trabajo registrada en un gestor de incidencias, normalmente una tarea, un bug o una petición de funcionalidad."
categoria: herramienta
tags: ["terminal"]
alias: ["ticket"]
relacionados: [pull-request, todo, feature-flag, repositorio-git, feature, historia-de-usuario]
fuentes: [https://support.atlassian.com/jira-software-cloud/docs/what-is-a-work-item/, https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow?view=azure-boards, https://scrumguides.org/scrum-guide.html]
autoenlace: true
---
## Definición

Una issue es una unidad de trabajo registrada en un gestor de incidencias, como GitHub Issues o Jira. Puede describir una tarea, un defecto o una petición de funcionalidad, y suele incluir título, descripción, etiquetas, responsable, estado y criterios de aceptación. No contiene la solución en forma de código: guarda el contexto y la intención para que otra persona pueda retomar el trabajo más tarde.

## Por qué importa

Es el puente entre una necesidad y los commits que la resuelven. Un caso concreto: una issue describe cómo reproducir un fallo, se vincula al Pull request que lo corrige y se cierra automáticamente al fusionarse. Meses después se puede reconstruir por qué se tomó una decisión leyendo esa conversación, algo que el historial de Git solo muestra como diferencias sin motivación.

## Ejemplo

```md
**Título:** Buscar por etiqueta
**Criterios:** admite varias etiquetas; sin resultados muestra un mensaje.
**Estado:** abierta → cerrada por PR #42
```

Los criterios sirven para saber cuándo dar el trabajo por terminado.

## Se confunde con

Con Pull request: la issue registra trabajo pendiente o realizado; el PR propone código para revisar y una issue puede necesitar varios PR. Con TODO: es un comentario en el código, sin estado ni seguimiento compartido. Con Feature flag: la issue documenta la intención; el flag activa o esconde la funcionalidad ya implementada.

Con Feature y con Historia de usuario: esas dos nombran **tamaño** y valor, mientras que issue nombra un **tipo de unidad de trabajo**. En Jira, *issue* es un término genérico: un work item puede ser una historia, un defecto o una tarea. En Azure Boards, en cambio, `Issue` se reserva para bloqueos o impedimentos y `Bug` para defectos. Por eso una historia puede ser un work item en una herramienta y no llamarse issue en otra.

La Guía Scrum no usa ninguno de estos tres términos como artefacto: habla de elementos del Product Backlog. Si trabajas con Kanban, la jerarquía importa menos que el flujo: visualizarlo, limitar el trabajo en curso y mejorarlo.
