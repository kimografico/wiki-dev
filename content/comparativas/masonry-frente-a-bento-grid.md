---
titulo: "Masonry frente a Bento grid"
resumen: "Dos formas de repartir tarjetas: el apilamiento aprovecha huecos de altura, el bento alinea una retícula jerárquica en dos ejes."
categoria: concepto
tags: ["frontend"]
alias: ["Bento grid frente a Masonry"]
relacionados: [masonry, bento-grid, css, layout, responsive-web]
fuentes: [https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes, https://drafts.csswg.org/css-grid-3/]
autoenlace: true
entidades: [masonry, bento-grid]
contexto: "Una galería de tarjetas con alturas distintas debe decidir si se apilan en columnas o se ordenan en celdas alineadas de tamaños diferentes."
---

## Contexto

Ambas producen una cuadrícula de tarjetas, pero resuelven problemas distintos. En el apilamiento de estilo Masonry cada pieza cae en el carril con más espacio y las filas no quedan alineadas; en el bento grid las celdas siguen una retícula de filas y columnas, y algunas ocupan varias celdas para destacar. La confusión aparece porque los ejemplos se parecen: ambos muestran tarjetas de tamaños desiguales.

La diferencia no es decorativa. En un caso se optimiza el aprovechamiento del espacio; en el otro se comunica jerarquía mediante tamaños. Elegir uno u otro cambia el orden de lectura y la estabilidad del diseño cuando cambia el contenido.

## Criterios

| Criterio | Masonry | Bento grid |
| --- | --- | --- |
| Eje vertical | Altura natural, apilamiento por hueco | Filas alineadas por altura de fila |
| Eje horizontal | Columnas estrictas | Columnas estrictas con celdas que abarcan varias |
| Orden de lectura | Puede desviarse del orden visual | Sigue la retícula, salvo celdas combinadas |
| Objetivo | Llenar huecos sin recortar contenido | Destacar unas piezas sobre otras |
| Estado en CSS | `display: grid-lanes`, experimental | `display: grid` con `grid-template-areas` o `span` |

MDN describe el apilamiento como *grid lanes layout*, dentro de CSS Grid Level 3: un eje conserva la rejilla y el otro elige el carril con más espacio para cada elemento. El bento, en cambio, no tiene una definición normativa propia: se construye con Grid de dos ejes.

## Cuándo elegir cada una

**Masonry** conviene cuando las alturas son imprevisibles y el contenido no tiene un orden crítico: galerías de imágenes, tableros de piezas independientes o listas de tarjetas de redes. Si el orden importa, hay que revisar el aviso del borrador: mezclar colocación automática con posiciones explícitas puede causar retrocesos y separar el orden visual del de lectura.

**Bento grid** conviene cuando se quiere dirigir la mirada: una pieza grande, varias medianas y otras pequeñas forman una composición jerárquica. Es la opción natural en paneles de producto y páginas de destino, donde el orden está decidido de antemano y el contenido cabe en celdas previstas.

## Ejemplos

```css
.galeria {
  display: grid-lanes;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 0.75rem;
}
```

```css
.panel {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-areas:
    "hero hero stats stats"
    "hero hero nota  nota";
  gap: 1rem;
}
```

El primero delega el apilamiento al navegador; el segundo lo declara todo. Por eso el primero depende de una propiedad experimental y el segundo funciona con Grid estable.

## Matices

`display: grid-lanes` aparece en MDN como experimental, con disponibilidad limitada y fuera de Baseline: en producción hay que prever alternativa. Las columnas CSS multicol no son un sustituto, porque llenan una columna antes de pasar a la siguiente. Tampoco debe confundirse con la librería JavaScript `masonry-layout`, que calcula las posiciones en el navegador.
