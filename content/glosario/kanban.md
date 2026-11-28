---
titulo: "Kanban"
resumen: "Estrategia para optimizar el flujo de valor: visualizar el trabajo, controlar lo que está en curso y mejorar con métricas de flujo."
categoria: concepto
tags: []
alias: []
relacionados: [metodologias-agiles, scrum, scrumban, kanban-scrum-y-scrumban, backlog]
fuentes: [https://kanbanguides.org/es-es/the-kanban-guide/2025.5/]
autoenlace: true
---

## Definición

Kanban es una estrategia para optimizar el flujo de valor. La Guía Kanban oficial (v2025.5) la resume en tres prácticas: visualizar el flujo de trabajo, gestionar los elementos que hay en él y mejorar el flujo. No es un tablero de notas: exige una Definición del Flujo de Trabajo con unidades, estados, inicio y fin, control del trabajo en curso (WIP), políticas explícitas y una Expectativa de Nivel de Servicio (ENS) calculada del tiempo de ciclo histórico.

## Por qué importa

Hace visible el coste de empezar cosas. Con WIP limitado aparece capacidad solo al terminar trabajo: la siguiente tarjeta se elige cuando hay hueco (extracción). La guía obliga a medir cuatro métricas —iniciados pero no finalizados, rendimiento, antigüedad y tiempo de ciclo— y a comparar la antigüedad con la ENS. Una tarjeta parada varios días deja de pasar desapercibida.

## Ejemplo

```text
Definición del flujo: To Do → En curso → Revisión → Hecho
WIP: 2 tarjetas en «En curso», 1 en «Revisión»
ENS: el 85 % termina en ≤ 8 días desde que se inicia
```

La guía no da cifras: las decide el equipo.

## Se confunde con

Con poner post-its en columnas: sin control de WIP, políticas ni ENS, el tablero es solo una lista visual. Con Scrum: el Sprint dura un tiempo fijo y tiene eventos; la Guía Kanban no prescribe roles ni reuniones periódicas y no exige flujo continuo como resultado. Con Scrumban: conserva iteraciones con *time-box* y añade extracción; la comparativa Kanban frente a Scrum y Scrumban delimita los tres.
