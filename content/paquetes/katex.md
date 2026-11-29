---
titulo: KaTeX
resumen: Biblioteca JavaScript que convierte fórmulas LaTeX en HTML y MathML, en el navegador o en el servidor.
categoria: herramienta
tags: [frontend]
alias: []
relacionados: [mermaid, markdown, remark]
alternativas: []
web: https://katex.org
npm: katex
fuentes: [https://github.com/KaTeX/KaTeX/blob/main/README.md, https://katex.org/docs/api.html, https://katex.org/docs/options.html, https://mermaid.js.org/config/math.html, https://docs.mathjax.org/en/latest/output/index.html]
---

## Qué es

KaTeX es una biblioteca JavaScript que convierte fórmulas escritas en TeX o LaTeX en marcador visual dentro de una página web. Recibe una cadena como `E = mc^2` y produce una fórmula maquetada: en el navegador la inserta en un elemento del DOM; en el servidor la devuelve como HTML para publicarla ya generada. El README oficial describe un renderizado síncrono que no fuerza un reflujo de la página y un resultado idéntico en servidor y navegador.

Conviene separar tres piezas: LaTeX es el lenguaje en que se escribe la fórmula, KaTeX es quien la interpreta y la compone, y la hoja de estilos junto con las fuentes del paquete son las que le dan su aspecto. Sin esa hoja el HTML existe, pero la fórmula no se ve con la tipografía adecuada.

## Para qué sirve

Publicar fórmulas en documentación, apuntes o artículos sin convertir cada una en una imagen. En un sitio estático interesa generarlas durante el build: el lector recibe HTML y no necesita ejecutar la biblioteca para verlas. En una aplicación que muestra contenido introducido por usuarios, el renderizado en cliente permite actualizar una vista sin recargar la página.

KaTeX se ocupa solo de la fórmula. En un pipeline de Markdown, remark convierte el texto en un árbol y aplica transformaciones; KaTeX entra cuando ese fragmento matemático ya está distinguido. En los diagramas de Mermaid, las expresiones delimitadas con `$$` también se apoyan en él en determinadas configuraciones.

## Cuándo usarlo

- Cuando las fórmulas están en TeX o LaTeX y quieres el mismo resultado al generar el sitio y al mostrarlo en el navegador.
- Cuando la página ya carga una hoja de estilos y aceptas añadir las fuentes que distribuye el paquete.
- Cuando necesitas decidir qué ocurre con una fórmula inválida: la opción `throwOnError` elige entre lanzar un error o mostrar el código fuente en rojo.

## Cuándo no

- Si la entrada son expresiones en MathML o AsciiMath: KaTeX acepta principalmente TeX y cubre mucho, pero no todo, de LaTeX y de sus paquetes.
- Si no hay fórmulas en la página: añadir la biblioteca, el CSS y las fuentes no aporta nada.
- Si lo que quieres es procesar el documento entero: para eso está un procesador de Markdown como remark, no un renderizador de matemáticas.

## Matices

### KaTeX frente a MathJax

La comparación habitual dice que KaTeX genera HTML y MathJax genera SVG. Como regla general es falsa: la documentación de MathJax describe CommonHTML —HTML con CSS— como su modo principal y ofrece SVG y MathML como alternativas; KaTeX emite por defecto HTML para la vista y MathML para accesibilidad. El criterio útil es otro: qué sintaxis acepta cada uno como entrada y dónde quieres generar la salida. Ambos permiten renderizar en el servidor.

MathJax no tiene entrada en esta wiki: la comparación se queda en este apartado y no se registra como alternativa enlazada.

También se repite la idea de que KaTeX es «más rápido». El README describe el renderizado síncrono y sin reflujo, pero la documentación no ofrece una medición reproducible: conviene no repetir cifras procedentes de demos antiguas.

### El caso de Mermaid

Mermaid admite fórmulas entre `$$` en diagramas de flujo y de secuencia. Por defecto usa el MathML del navegador; el estilo CSS de KaTeX interviene en el modo de reserva `legacyMathML` y puede forzarse con `forceLegacyMathML`. En ese caso, la hoja de estilos la debe cargar la página anfitriona. Que `katex` figure como dependencia de Mermaid no implica que todo diagrama se pinte con su CSS.

## Ejemplo

```js
import katex from "katex";

const destino = document.querySelector("#formula");
katex.render(String.raw`\frac{a}{b} + \sqrt{c}`, destino, {
  throwOnError: false,
});
```

`String.raw` evita duplicar las barras invertidas en la cadena. Con `throwOnError: false`, una fórmula no soportada se muestra en rojo en lugar de lanzar `katex.ParseError`. Para generar la página en el servidor, `katex.renderToString(tex, opciones)` devuelve el mismo resultado como cadena HTML: entonces no hace falta cargar el JavaScript en el cliente, pero sí la hoja `katex.min.css` y las fuentes distribuidas con el paquete.
