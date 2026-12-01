---
titulo: "Feature"
resumen: "Funcionalidad significativa que aporta valor al usuario y que normalmente se divide en varias historias de usuario."
categoria: concepto
tags: [backend]
alias: ["Funcionalidad"]
relacionados: [historia-de-usuario, caso-de-uso, issue, metodologias-agiles, fdd]
fuentes: [https://learn.microsoft.com/en-us/azure/devops/boards/backlogs/define-features-epics?view=azure-boards, https://www.atlassian.com/agile/project-management/epics-stories-themes, https://scrumguides.org/scrum-guide.html]
autoenlace: true
---

## Definición

Una feature es una funcionalidad o característica significativa que aporta valor al usuario. En la jerarquía de Azure Boards, una épica se divide en features y cada feature se divide normalmente en varias historias de usuario. Es una convención de herramientas de planificación: la Guía Scrum no define el término como artefacto propio.

El tamaño es relativo. Lo que en un proyecto pequeño es una feature, en otro puede ser una épica; lo importante es que represente un valor reconocible y que pueda descomponerse en historias entregables.

## Por qué importa

Sirve de nivel intermedio entre la visión amplia y las tareas concretas. Sin él, un backlog grande mezcla palabras como «pagos» con frases como «guardar tarjeta», y resulta imposible decidir qué se terminó. Con él se puede decir que una feature está lista cuando sus historias cumplen los criterios acordados.

## Ejemplo

```text
Épica: Pagos
  Feature: Pago con tarjeta
    Historia: Guardar una tarjeta para futuros pedidos
    Historia: Pagar con una tarjeta guardada
```

La feature nombra la capacidad que gana el usuario; las historias describen entregas concretas.

## Se confunde con

Con Épica: es un nivel superior; Atlassian describe una épica como un cuerpo grande de trabajo que puede agrupar varias historias y abarcar varios sprints, y señala que no toda historia necesita pertenecer a una épica. Con Historia de usuario: es el nivel inferior; la historia es una descripción breve de un resultado deseado. Con Caso de uso: la feature es una unidad de planificación, no una especificación UML de comportamiento. En el proceso Scrum de Azure Boards, la feature sigue siendo el nivel superior y el nivel de la historia se llama Product Backlog Item. En FDD, la feature es la unidad central de planeación y construcción, se nombra como `<action> <result> <object>` y no debe superar dos semanas.
