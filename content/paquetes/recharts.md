---
titulo: "Recharts"
resumen: "Gráficas declarativas para React construidas con componentes y D3, que renderiza en SVG sin exponer el DOM directamente."
categoria: rendimiento-ux
tags: [frontend]
alias: []
relacionados: [react, d3, css, dashboard]
fuentes: [https://recharts.github.io/en-US/, https://github.com/recharts/recharts, https://recharts.github.io/en-US/guide/getting-started/]
autoenlace: true
alternativas: []
web: https://recharts.github.io
npm: recharts
---

## Qué es

Recharts es una librería de gráficas para React construida sobre React y D3. Su documento de inicio la define como una librería composable basada en componentes: en lugar de recibir un objeto de configuración enorme, se anidan piezas como `LineChart`, `XAxis`, `Tooltip` o `Line`. El resultado se dibuja en SVG, dentro del árbol de React.

## Para qué sirve

Permite describir un gráfico con la misma mentalidad con la que se describe una interfaz: el tipo de gráfico es el contenedor, los ejes y la rejilla son hijos, y cada serie indica con `dataKey` qué campo de los datos pinta. La leyenda y el tooltip se activan al añadir sus componentes. D3 hace los cálculos de escalas, pero no hay que manipular el DOM a mano.

## Cuándo usarlo

Dashboards y paneles donde los datos ya están en forma de array de objetos y se quiere una gráfica legible con poco código. Es una opción natural cuando el proyecto ya usa React y se prefiere declarar la visualización en JSX antes que inicializar un canvas imperativo.

## Cuándo no

Para visualizaciones con control muy fino del render o que necesitan canvas y WebGL, una librería de bajo nivel encaja mejor. Tampoco resuelve por sí sola la obtención ni el cacheo de datos: eso corresponde a la capa de datos de la aplicación.

## Ejemplo

```jsx
import { LineChart, Line, XAxis, Tooltip, CartesianGrid } from "recharts";

const data = [{ name: "Lun", uv: 4 }, { name: "Mar", uv: 7 }];

<LineChart width={400} height={200} data={data}>
  <XAxis dataKey="name" />
  <Tooltip />
  <CartesianGrid stroke="#eee" />
  <Line type="monotone" dataKey="uv" stroke="#ff7300" />
</LineChart>;
```

## Matices

No es un envoltorio de Chart.js: la documentación la describe como librería React y D3. El README muestra el gráfico con `width` y `height`, mientras que la guía actual usa estilos y contenedores adaptables; conviene seguir la documentación de la versión instalada. La documentación también pide instalar `react-is` y mantenerlo alineado con la versión de React.
