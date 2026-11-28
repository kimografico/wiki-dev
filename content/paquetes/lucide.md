---
titulo: "Lucide"
resumen: "Conjunto de iconos SVG open source; en React se usa el paquete lucide-react, que expone cada icono como componente."
categoria: rendimiento-ux
tags: [frontend]
alias: [lucide-react]
relacionados: [react, tree-shaking, accesibilidad-web, css]
fuentes: [https://lucide.dev/guide/, https://lucide.dev/guide/react/getting-started, https://github.com/lucide-icons/lucide]
autoenlace: true
alternativas: []
web: https://lucide.dev
npm: lucide-react
---

## Qué es

Lucide es una colección de iconos vectoriales en formato SVG, descrita en su documentación como un fork de Feather Icons. No es una librería de botones, tarjetas ni layouts: solo dibuja símbolos. El proyecto publica dos paquetes con nombres parecidos y esa es la primera confusión: `lucide` sirve para web y JavaScript plano, mientras que `lucide-react` es el adaptador que expone cada icono como componente de React.

## Para qué sirve

Sustituye los iconos dibujados a mano o los sprites por componentes con un nombre descriptivo: `Camera`, `Trash2`, `Menu`. Cada componente acepta props como `size`, `color` y `strokeWidth`, de modo que el grosor y el tamaño se ajustan con el mismo sistema en toda la interfaz. Como los SVG se importan de uno en uno, el empaquetador puede aplicar tree shaking y descartar los iconos que no se usan.

## Cuándo usarlo

Cuando una interfaz necesita un vocabulario visual coherente y quiere evitar copiar SVG de aquí y allá. Encaja especialmente bien en proyectos React donde ya se trabaja con componentes y se valora que el icono herede el color del tema.

## Cuándo no

El propio proyecto declara que no acepta logos de marcas: para identidad corporativa hay que usar el SVG oficial. Tampoco sustituye a una ilustración hecha a medida ni a una librería de componentes: un icono es una imagen, no un control interactivo.

## Ejemplo

```jsx
import { Camera } from "lucide-react";

function Boton() {
  return <Camera size={40} color="red" strokeWidth={2} />;
}
```

## Matices

Instalar `lucide` en un proyecto React no da componentes: el import correcto es `lucide-react`. Los SVG generados son marcado, así que siguen aplicando las normas de accesibilidad: un botón icono necesita un nombre accesible en el elemento que lo contiene.
