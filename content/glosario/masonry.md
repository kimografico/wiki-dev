---
titulo: "Masonry"
resumen: "Patrón de layout de columnas de altura variable en el que cada elemento cae en el hueco con más espacio; distinto del bento grid."
categoria: estilos
tags: ["frontend"]
alias: ["masonry layout", "grid lanes layout"]
relacionados: [bento-grid, css, layout, responsive-web]
fuentes: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes, https://drafts.csswg.org/css-grid-3/, https://masonry.desandro.com/]
autoenlace: true
---

## Definición

Masonry es un patrón de composición en columnas de altura variable: cada pieza va al hueco donde mejor cabe y las filas no quedan alineadas. MDN lo llama *grid lanes layout* —`display: grid-lanes`— en CSS Grid Level 3: un eje conserva la rejilla y el otro elige el carril con más espacio para cada elemento.

## Por qué importa

Una galería con alturas distintas deja huecos grandes si se fuerza una retícula de filas alineadas; el apilamiento los aprovecha sin recortar las piezas. El coste está en el orden: el borrador advierte de que mezclar colocación automática con posiciones explícitas puede separar el orden visual del de lectura. No es solo estética.

## Ejemplo

```css
.galeria {
  display: grid-lanes;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 0.75rem;
}
```

`display: grid-lanes` es experimental, con disponibilidad limitada y fuera de Baseline: conviene comprobar el navegador objetivo y prever una alternativa.

## Se confunde con

- **Bento grid**: alinea filas y columnas y reparte tamaños para crear jerarquía, no para llenar huecos. La comparativa Masonry frente a Bento grid recoge los criterios.
- **Multicol**: llena una columna antes de pasar a la siguiente; aquí cada pieza elige un carril cercano al inicio.
- **Masonry.js**: `masonry-layout` es un paquete JavaScript que calcula las posiciones en el navegador; es una librería, no una propiedad CSS.
