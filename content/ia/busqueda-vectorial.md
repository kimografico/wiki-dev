---
fecha: 2026-12-02
titulo: "Búsqueda vectorial"
resumen: "Recuperación de información que compara el vector de la consulta con los vectores indexados para encontrar contenido semejante en significado."
categoria: concepto
tags: ["backend"]
alias: ["vector search", "búsqueda semántica"]
relacionados: [embeddings, rag, chunking, llm]
fuentes:
  - "https://learn.microsoft.com/en-us/azure/search/vector-search-overview"
  - "https://platform.openai.com/docs/guides/embeddings"
  - "https://www.anthropic.com/news/contextual-retrieval"
autoenlace: true
alternativas: []
---

## Qué es

La búsqueda vectorial —también llamada búsqueda semántica— es una forma de recuperar información que no compara palabras, sino vectores. Durante la indexación se divide el contenido en fragmentos, se convierte cada uno en un vector con un modelo de **Embeddings** y se guardan en un índice. En la consulta se vectoriza la pregunta con el mismo modelo y se devuelven los fragmentos cuyos vectores están más cerca. La cercanía se mide con una métrica de similitud, como el coseno, el producto escalar o la distancia euclídea.

El índice puede comparar contra todo (*k nearest neighbours* exacto) o usar un grafo aproximado como HNSW para ganar velocidad a cambio de perder algo de precisión.

## Para qué sirve

Encuentra material aunque no comparta términos con la consulta: «cambiar la contraseña» puede recuperar un texto sobre «restablecer credenciales». Es el componente de recuperación detrás de **RAG**, de los recomendadores y de los asistentes sobre documentos internos. También funciona con texto en otro idioma si el modelo de embeddings lo permite.

## Ejemplo

```ts
type Fragmento = { id: string; vector: number[] };

function buscar(vectorConsulta: number[], indice: Fragmento[], k = 3) {
  return indice
    .map((fragmento) => ({
      ...fragmento,
      similitud: coseno(vectorConsulta, fragmento.vector),
    }))
    .sort((a, b) => b.similitud - a.similitud)
    .slice(0, k);
}
```

La calidad depende de los fragmentos que haya producido el **Chunking** y de que la consulta use el mismo modelo que el índice.

## Limitaciones

La búsqueda vectorial no entiende el texto: mide distancias. Con identificadores exactos —`TS-999`— puede devolver documentos generales sobre códigos de error, así que muchos sistemas combinan recuperación semántica y léxica (búsqueda híbrida). Los índices aproximados cambian exactitud por latencia. Si el corpus cambia, hay que reindexarlo; si se mezclan modelos de embeddings, las distancias dejan de ser comparables. Los fragmentos recuperados ocupan espacio en la ventana de contexto del modelo.

## Frente a RAG y a la búsqueda por palabra clave

| Enfoque | Qué compara | Mejor para |
| ------- | ----------- | ---------- |
| Palabra clave | Términos literales | Códigos, nombres y jerga exacta |
| Búsqueda vectorial | Distancia entre vectores | Sinónimos, lenguaje natural y multilenguaje |
| RAG | Fragmentos recuperados añadidos al prompt | Respuestas generadas con evidencia externa |

La búsqueda vectorial es una pieza de RAG, no el patrón completo.
