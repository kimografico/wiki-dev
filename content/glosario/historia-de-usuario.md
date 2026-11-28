---
titulo: "Historia de usuario"
resumen: "Descripción breve de un resultado deseado desde la perspectiva del usuario, normalmente con criterios de aceptación."
categoria: concepto
tags: [backend]
alias: ["User story"]
relacionados: [feature, caso-de-uso, issue, bdd, cucumber-gherkin, metodologias-agiles]
fuentes: [https://www.atlassian.com/agile/project-management/user-stories, https://scrumguides.org/scrum-guide.html]
autoenlace: true
---

## Definición

Una historia de usuario describe un resultado deseado desde el punto de vista de quien lo usa. El formato popularizado por Atlassian es «Como *[ usuario ]*, quiero *[ objetivo ]* para que *[ motivo ]*», y suele acompañarse de criterios de aceptación que dicen cuándo se da por terminada.

Es una convención divulgativa y de herramienta, no un artefacto definido por la Guía Scrum: esa guía habla de elementos del Product Backlog y permite descomponer el trabajo en unidades más pequeñas, pero no usa el término «historia de usuario».

## Por qué importa

Mantiene la conversación en el valor y no en la solución. Al escribir el motivo, el equipo puede discutir alternativas antes de comprometerse con una interfaz. Los criterios de aceptación convierten esa intención en algo comprobable, y BDD puede expresarlos como escenarios compartidos.

## Ejemplo

```text
Como cliente registrado, quiero guardar mi dirección
para no repetirla en cada pedido.

Criterios de aceptación:
- Se pueden guardar varias direcciones.
- La principal aparece preseleccionada al finalizar la compra.
```

## Se confunde con

Con Caso de uso: aquello es un concepto UML de acciones y resultados observables; aquí solo se describe el valor y se deja la secuencia para los criterios o los escenarios. Con Feature: la feature agrupa varias historias; la historia es una entrega concreta. Con Issue: en Jira, un *work item* puede representar una historia, un defecto o una tarea; en Azure Boards, `Issue` se reserva para bloqueos o impedimentos. La historia no es sinónimo de bug ni de tarea técnica.
