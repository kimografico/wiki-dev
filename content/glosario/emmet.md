---
titulo: "Emmet"
resumen: "Complemento de editor que expande abreviaturas con forma de selector CSS en HTML o JSX completo; antes se llamaba Zen Coding."
categoria: herramienta
tags: ["frontend"]
alias: ["Zen Coding"]
relacionados: [html-semantico, preprocesador, devtools, jsx]
fuentes: [https://docs.emmet.io/, https://code.visualstudio.com/docs/languages/emmet, "https://en.wikipedia.org/wiki/Emmet_(software)"]
autoenlace: true
---

## Definición

Emmet es un conjunto de complementos de editor que escribe marcado a partir de abreviaturas. Se teclea una expresión con forma de selector CSS —etiquetas, clases, identificadores, anidamiento, multiplicadores— y una orden del editor la convierte en HTML o XML completo. Antes se llamó Zen Coding; el nombre actual es el mismo proyecto. Visual Studio Code lo trae integrado, sin extensión, para HTML, JSX, XML, CSS y varios lenguajes de plantilla.

## Por qué importa

Porque escribir a mano etiquetas de cierre repetidas es lento y propenso a errores. Con una abreviatura se genera una lista entera de elementos coherente: mismas clases, numeración consecutiva y cierres correctos. No cambia lo que el navegador recibe —el resultado es HTML normal— sino el tiempo que se tarda en producirlo. Para un junior la ventaja doble es que obliga a pensar la estructura antes de escribirla y que la abreviatura usa la misma lógica de anidamiento que el marcado final.

## Ejemplo

```
ul#nav>li.item$*4>a{Enlace $}
```

Al expandirla se obtiene:

```html
<ul id="nav">
  <li class="item1"><a href="">Enlace 1</a></li>
  <li class="item2"><a href="">Enlace 2</a></li>
  <li class="item3"><a href="">Enlace 3</a></li>
  <li class="item4"><a href="">Enlace 4</a></li>
</ul>
```

`>` anida, `*` repite, `$` numera y `{}` inserta texto. La expansión se dispara con la acción *Expand Abbreviation*, asociada a Tab en la configuración habitual. En una entrada de contenido conviene revisar el resultado: generar veinte elementos no significa que todos deban quedarse.

## Se confunde con

- **Un snippet**: un snippet es texto fijo que se inserta tal cual. Emmet analiza la abreviatura en el momento y admite multiplicadores, numeración y anidamiento, así que la salida depende de lo que se escribió.
- **Un preprocesador**: el preprocesador transforma código de un lenguaje a otro como parte de la compilación; Emmet solo escribe lo que la persona habría escrito, dentro del editor. No participa en el build.
- **Una plantilla de proyecto**: un andamio como los que genera un CLI crea archivos completos; Emmet produce un fragmento dentro de un archivo abierto.
