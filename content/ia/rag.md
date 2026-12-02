---
fecha: 2026-12-02
titulo: "RAG"
resumen: "Técnica que recupera fragmentos de una base de conocimiento y los entrega al LLM como contexto antes de generar una respuesta."
categoria: concepto
tags: ["backend"]
alias: ["Retrieval-Augmented Generation", "generación aumentada por recuperación"]
relacionados: [base-de-conocimiento, llm, agente, prompt]
fuentes:
  - "https://cloud.google.com/use-cases/retrieval-augmented-generation"
  - "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"
autoenlace: true
alternativas: [llm]
---

## Qué es

RAG (*retrieval-augmented generation*, generación aumentada por recuperación) combina un sistema de recuperación de información con un LLM. En lugar de responder solo desde lo aprendido durante el entrenamiento, el sistema busca en documentos, selecciona fragmentos pertinentes y los incluye en el contexto enviado al modelo. Google Cloud describe el resultado como *grounded generation*: generación apoyada en fuentes concretas.

El flujo tiene dos fases. Primero se prepara la base de conocimiento: se dividen los documentos en fragmentos, se indexan y, cuando se usa búsqueda vectorial, se calculan incrustaciones (*embeddings*). Después, para cada pregunta, se recuperan los fragmentos, se monta el prompt y el LLM redacta la respuesta apoyándose en ese material.

## Para qué sirve

Sirve para responder sobre datos que cambian, documentos privados o detalles que el modelo no vio al entrenarse. Corregir un documento corrige la respuesta sin reentrenar el modelo. Además, cada afirmación puede llevar asociada su fuente, lo que facilita la verificación. Por eso RAG es habitual en asistentes internos, soporte al cliente y buscadores de documentación.

## Ejemplo

La pieza clave es cómo se entrega el contexto al modelo:

```ts
type Fragmento = { titulo: string; texto: string };

function construirPrompt(pregunta: string, fragmentos: Fragmento[]): string {
  const contexto = fragmentos
    .map((fragmento) => `[${fragmento.titulo}] ${fragmento.texto}`)
    .join("\n");

  return `Responde solo con el contexto siguiente. Cita el título de cada fragmento que uses.\n\n${contexto}\n\nPregunta: ${pregunta}`;
}
```

Ese prompt es la entrada del LLM; la recuperación previa decide qué fragmentos llegan.

## Limitaciones

La calidad depende de la recuperación: si el fragmento equivocado entra en el contexto, la respuesta será convincente y errónea. Microsoft Learn señala desafíos como la comprensión de la consulta, el acceso a varias fuentes, el límite de tokens, el tiempo de respuesta y la gobernanza de permisos. Fragmentar mal rompe el contexto; indexar sin filtrar puede exponer datos restringidos. RAG reduce la dependencia de la memoria del modelo, pero no elimina la necesidad de verificar.

## Alternativas

| Opción | Qué aporta | Cuándo conviene |
| ------ | ---------- | --------------- |
| RAG | Evidencia recuperada y citable en el prompt | Documentos que cambian o son privados |
| LLM | Generación a partir del entrenamiento | Tareas abiertas sin una fuente exacta |

RAG no sustituye al LLM: lo complementa con texto seleccionado en el momento de responder.
