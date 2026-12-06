---
titulo: "Pandoc"
resumen: "Conversor universal de documentos en línea de comandos que transforma entre formatos de marcado mediante un AST común."
categoria: herramienta
tags: ["terminal"]
alias: []
relacionados: ["markdown", "latex", "terminal", "cli"]
fuentes: ["https://pandoc.org/", "https://pandoc.org/getting-started.html", "https://pandoc.org/faqs.html"]
autoenlace: true
alternativas: []
web: "https://pandoc.org/"
---

## Qué es

Pandoc es un conversor universal de documentos. Existe como biblioteca y como herramienta de CLI: lee un formato de entrada, lo convierte a una representación interna común y lo escribe en el formato de salida. No tiene interfaz gráfica; se usa desde la Terminal.

Soporta muchos formatos de marcado y documentos: Markdown, HTML, LaTeX, DOCX, ODT, EPUB, RTF, presentaciones y cuadernos, entre otros. La conversión depende de lo que cada formato pueda representar, así que pasar de un formato muy rico a otro más simple puede perder detalles.

## Para qué sirve

Sirve para mover contenido entre ecosistemas sin reescribirlo a mano. Un caso habitual es escribir en Markdown y generar una versión en HTML, un documento DOCX para revisión o un PDF para entregar. También se usa en flujos de documentación técnica, escritura académica con citas y bibliografía, y conversiones por lotes en scripts.

Además de convertir, permite aplicar plantillas y filtros para ajustar la salida. Eso lo hace útil como pieza de un flujo automatizado, no como editor final.

## Cuándo usarla

- Cuando necesitas convertir el mismo contenido a varios formatos (por ejemplo Markdown a HTML y DOCX).
- Cuando quieres automatizar conversiones repetibles en una CLI o en un pipeline.
- Cuando el contenido fuente está en texto o marcado y te importa la portabilidad.

## Cuándo no

- Cuando buscas un editor visual de documentos: Pandoc no edita, solo convierte.
- Cuando quieres generar un sitio web completo con rutas y navegación; para eso hace falta un generador de sitios.
- Cuando la fuente es un PDF: Pandoc puede producir PDF como salida, pero no puede leer un PDF para convertirlo a otro formato. La generación de PDF además depende de un motor PDF externo instalado (por ejemplo, LaTeX).

## Ejemplo

```bash
# Markdown -> HTML completo
pandoc apuntes.md -s -o apuntes.html

# Markdown -> Word
pandoc apuntes.md -s -o apuntes.docx

# Markdown -> PDF (requiere motor externo)
pandoc apuntes.md --pdf-engine=xelatex -s -o apuntes.pdf
```

La opción `-s` genera un documento autónomo (con cabecera y pie). Sin ella, la salida HTML puede ser solo un fragmento. El formato de salida se deduce por la extensión de `-o`, lo que mantiene el comando corto y explícito.
