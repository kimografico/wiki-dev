---
titulo: "dnd-kit"
resumen: "Kit de utilidades para interfaces de arrastrar y soltar, con sensores, colisiones y soporte de accesibilidad por capas."
categoria: rendimiento-ux
tags: ["frontend", "accesibilidad"]
alias: ["DnD Kit", "dnd kit"]
relacionados: ["react", "accesibilidad-web", "dom", "javascript"]
fuentes: ["https://docs.dndkit.com/", "https://docs.dndkit.com/react/quickstart", "https://github.com/clauderic/dnd-kit"]
autoenlace: true
alternativas: []
web: "https://dndkit.com"
npm: "@dnd-kit/react"
---

## Qué es

dnd-kit es un kit de herramientas para construir interacciones de arrastrar y soltar en interfaces web. Su diseño es por capas y agnóstico al framework: un núcleo abstracto, una implementación para el DOM y adaptadores finos para React, Vue, Svelte o Solid. Los conceptos base son elementos arrastrables, zonas de destino, un gestor que orquesta la operación y, para listas, utilidades de ordenación.

La versión actual para React se instala como `@dnd-kit/react`. Los paquetes `@dnd-kit/core`, `@dnd-kit/sortable` y `@dnd-kit/utilities` corresponden a la generación anterior de la API; conviene no mezclarlos sin revisar la guía de migración.

## Para qué sirve

Permite reordenar listas, mover tarjetas entre columnas o construir tableros donde el usuario arrastra elementos con ratón, puntero táctil o teclado. Aporta sensores de entrada, detección de colisiones, modificadores y soporte de accesibilidad: manejo por teclado, atributos ARIA y avisos para lectores de pantalla.

La librería calcula la interacción, pero no impone un diseño visual: el estado resultante (qué elemento quedó en qué posición) lo aplica tu código sobre tus componentes.

## Cuándo usarlo

- Cuando necesitas reordenar o mover elementos entre contenedores con una interacción consistente en escritorio y móvil.
- Cuando la accesibilidad importa: el arrastre debe poder hacerse también con teclado.
- Cuando hace falta control sobre colisiones, overlays o listas con tamaños variables.

## Cuándo no

- Para un caso simple como soltar un archivo sobre una zona o mover un bloque suelto: la API nativa del navegador (`draggable`, eventos de arrastre) suele bastar.
- Cuando no hay interacción de arrastre real y solo se quiere animar o mostrar un estado visual.
- Si el proyecto no puede asumir una dependencia extra para un comportamiento que el DOM ya resuelve.

## Ejemplo

```jsx
import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react";

function Pieza() {
  const { ref } = useDraggable({ id: "pieza" });
  return <button ref={ref}>Arrástrame</button>;
}

function Zona() {
  const { ref, isDropTarget } = useDroppable({ id: "zona" });
  return <div ref={ref}>{isDropTarget ? "Suelta aquí" : "Destino"}</div>;
}

export function App() {
  return (
    <DragDropProvider onDragEnd={(e) => !e.canceled && console.log(e.operation.target?.id)}>
      <Pieza />
      <Zona />
    </DragDropProvider>
  );
}
```

El ejemplo muestra el modelo mínimo: un origen, un destino y un evento de fin. La API nativa de arrastrar y soltar del navegador cubre casos básicos, pero delega en ti la geometría, la reordenación y la accesibilidad; dnd-kit empaqueta esas piezas para interacciones más complejas.
