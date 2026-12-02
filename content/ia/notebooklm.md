---
fecha: 2026-12-02
titulo: "NotebookLM"
resumen: "Cuaderno de IA de Google que responde y genera materiales a partir de documentos aportados por el usuario, con citas."
categoria: herramienta
tags: []
alias: ["Gemini Notebook"]
relacionados: [llm, base-de-conocimiento, prompt, agente]
fuentes:
  - "https://blog.google/technology/ai/notebooklm-google-ai/"
  - "https://notebooklm.google.com/"
autoenlace: true
web: "https://notebooklm.google.com/"
---

## Qué es

NotebookLM es una herramienta de Google presentada en 2023 como un cuaderno experimental de IA que resume información, explica ideas complejas y sugiere conexiones a partir de los documentos que aporta el usuario. La propia Google la describía como un cuaderno *AI-first* fundamentado en tus documentos, con respuestas y citas enlazadas a las fuentes cargadas.

La página actual del producto la presenta como Gemini Notebook y la define como compañero de investigación y pensamiento apoyado en la información que el usuario considera fiable. Entre las salidas visibles están presentaciones de diapositivas, mapas mentales y resúmenes en audio o vídeo. El nombre comercial ha evolucionado; las fuentes oficiales recogen ambos momentos.

## Para qué sirve

Permite trabajar con un conjunto cerrado de fuentes en lugar de conversar con un modelo genérico. Se puede cargar un manual, unas actas o unos apuntes y pedir un resumen, una explicación de un punto concreto o una lluvia de ideas. Las citas ayudan a volver al pasaje original y a comprobar la afirmación. Es útil para estudiar, preparar una reunión o detectar contradicciones entre documentos propios.

## Ejemplo

Con dos documentos cargados, `manual-de-api.md` e `incidentes-2026.md`, se puede pedir:

```text
Resume las causas repetidas en los incidentes y cita el archivo y la sección de cada causa.
```

La salida esperada es un resumen con referencias a `incidentes-2026.md`, no una lista de causas inventadas. El valor está en poder contrastar cada línea con el documento de origen.

## Limitaciones

Trabajar con fuentes propias reduce el riesgo de inventar datos, pero no lo elimina: un resumen puede omitir matices o mezclar dos pasajes. Conviene revisar las citas antes de dar por buena una conclusión. Tampoco conviene subir documentos confidenciales sin revisar la política de privacidad de la herramienta. NotebookLM es un producto; RAG es una técnica de arquitectura que puede estar detrás de experiencias parecidas, pero la documentación oficial no detalla aquí su implementación interna.
