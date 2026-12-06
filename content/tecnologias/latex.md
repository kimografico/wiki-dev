---
titulo: "LaTeX"
resumen: "Sistema de preparación de documentos que compone texto marcado en texto plano para producir tipografía de alta calidad."
categoria: herramienta
tags: ["terminal"]
alias: ["LaTeX2e"]
relacionados: ["markdown", "pandoc", "terminal", "cli"]
fuentes: ["https://www.latex-project.org/about/", "https://www.learnlatex.org/en/lesson-01", "https://www.learnlatex.org/en/lesson-02", "https://www.learnlatex.org/en/lesson-14", "https://texfaq.org/FAQ-latex"]
autoenlace: true
alternativas: ["markdown"]
web: "https://www.latex-project.org/"
---

## Qué es

LaTeX es un sistema de preparación de documentos para composición tipográfica de alta calidad. No es un programa con una página en blanco donde se ve el resultado final: se escribe un archivo de texto plano con marcas que describen la estructura del documento y luego un motor TeX lo compila para producir un archivo, normalmente PDF.

Se construye sobre TeX, el sistema tipográfico creado por Donald Knuth. LaTeX aporta una capa de macros y convenciones (clases de documento y paquetes) para que el autor describa el contenido y su significado lógico —secciones, fórmulas, citas— en lugar de ajustar manualmente la apariencia.

## Para qué sirve

Sirve para producir documentos donde importan la estructura y la tipografía: artículos técnicos, informes, libros, presentaciones y textos con matemáticas, referencias cruzadas o bibliografía. Una vez definido el contenido, cambiar la apariencia suele ser cuestión de ajustar la clase o los paquetes, no de reformatear página por página.

También encaja en flujos reproducibles: el fuente es texto plano, se puede versionar y compilar con herramientas de línea de comandos.

## Cuándo usarla

- Cuando el documento tiene fórmulas, citas, referencias cruzadas o una estructura larga que conviene mantener consistente.
- Cuando se necesita un resultado tipográfico estable y repetible, por ejemplo una plantilla académica o técnica.
- Cuando el contenido se beneficia de estar en texto plano y compilarse, igual que código.

## Cuándo no

- Cuando basta con texto ligero para la web o notas rápidas: Markdown suele ser más simple de escribir y leer.
- Cuando se necesita edición visual directa (arrastrar, colocar y ver el diseño final al momento), propia de un procesador WYSIWYG.
- Cuando el equipo no va a asumir la curva de aprendizaje ni el entorno de compilación (distribución TeX, paquetes, errores de compilación).

## Ejemplo

```latex
\documentclass{article}
\begin{document}
Hola, \LaTeX.

La energía y la masa se relacionan por $E = mc^2$.
\end{document}
```

El archivo `.tex` es la fuente; compilarlo con un motor como `pdflatex` o `xelatex` genera el PDF final. `pdflatex` y `xelatex` son motores que procesan LaTeX, no sinónimos de LaTeX: el lenguaje/marcado es LaTeX y el programa que lo tipografía es el motor.
