---
titulo: "Bento grid"
resumen: "Composición de tarjetas de tamaños distintos dentro de una misma retícula; un patrón visual, no una propiedad de CSS."
categoria: estilos
tags: ["frontend"]
alias: ["bento box", "bento"]
relacionados: [layout, css, responsive-web, dashboard, masonry]
fuentes: [https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout, https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes]
autoenlace: true
---

## Definición

Un bento grid es una composición de celdas rectangulares de tamaños distintos, encajadas sin huecos dentro de una misma retícula, como las cajas de una fiambrera japonesa (*bento*). Todas las celdas comparten los mismos espacios de separación; lo que cambia es cuántas columnas y filas ocupa cada una. La retícula aporta el orden y la variación de tamaños aporta la jerarquía.

## Por qué importa

Porque permite jerarquizar contenido heterogéneo sin apilar secciones una debajo de otra. La tarjeta que ocupa el doble destaca sobre sus vecinas y el ojo recorre la página por bloques en lugar de bajar en línea recta. Se ve en portadas de producto, resúmenes anuales y paneles de indicadores. Además, no exige nada nuevo: se implementa con Grid, así que el mismo marcado se adapta a móvil cambiando el número de columnas.

## Ejemplo

```css
.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.bento .destacada {
  grid-column: span 2;
  grid-row: span 2;
}
```

En pantallas estrechas, `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` reduce el número de columnas y las celdas se recolocan sin tocar el HTML. Si el orden de lectura importa, conviene no depender solo de la posición visual: el marcado debe seguir un orden comprensible por teclado y por lector de pantalla.

## Se confunde con

- **Masonry**: en una composición masonry las celdas conservan su altura natural y se encajan en columnas, de modo que los bordes inferiores quedan irregulares. El bento grid alinea filas y columnas completas. La maquetación tipo masonry se ha explorado como `grid-lanes`, todavía experimental y con disponibilidad limitada. La comparativa Masonry frente a Bento grid recoge los criterios para elegir entre las dos composiciones.
- **Un dashboard**: el panel es una función —reunir indicadores de un sistema—; el bento es una forma de colocarlos. Un dashboard puede usar bento o no usarlo, y un bento puede mostrar productos en lugar de métricas.
- **Una librería**: no hace falta ningún paquete para tener un bento grid; es una decisión de composición sobre Grid.
