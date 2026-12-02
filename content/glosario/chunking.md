---
fecha: 2026-12-02
titulo: "Chunking"
resumen: "División de documentos largos en fragmentos coherentes antes de indexarlos o enviarlos a un modelo, para no perder contexto ni gastar tokens."
categoria: concepto
tags: ["backend"]
alias: ["Fragmentación de documentos", "troceado"]
relacionados: [rag, embeddings, base-de-conocimiento, llm]
fuentes:
  - "https://cloud.google.com/use-cases/retrieval-augmented-generation"
  - "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"
autoenlace: true
terminoEn: "Chunking"
---

## Definición

*Chunking* es el paso de dividir un documento largo en fragmentos (*chunks*) más pequeños. Se aplica antes de indexar una base de conocimiento o de enviar material a un modelo, porque ni el índice ni la ventana de contexto admiten documentos enteros. Cada fragmento debe tener sentido por sí solo: un párrafo completo se recupera mejor que una frase cortada a mitad.

## Por qué importa

El tamaño y los puntos de corte condicionan la calidad de **RAG**. Fragmentos demasiado grandes diluyen la señal: el vector de **Embeddings** mezcla varios temas y la búsqueda trae ruido. Fragmentos demasiado pequeños pierden el contexto que da sentido a una frase. Una estrategia habitual combina cortes por estructura —títulos y párrafos— con un tamaño máximo y un solape (*overlap*) que repite el final del fragmento anterior para no romper la continuidad.

## Ejemplo

Una versión mínima por caracteres:

```ts
function trocear(texto: string, maximo = 500, solape = 80): string[] {
  const fragmentos: string[] = [];
  const paso = maximo - solape;

  for (let inicio = 0; inicio < texto.length; inicio += paso) {
    fragmentos.push(texto.slice(inicio, inicio + maximo));
    if (inicio + maximo >= texto.length) break;
  }

  return fragmentos;
}
```

En producción conviene cortar por frases o secciones y ajustar el tamaño al modelo y al presupuesto de tokens.

## Se confunde con

- **Tokenización**: divide el texto en unidades del modelo; el chunking decide qué bloques se indexan y se recuperan.
- **Resumen**: reduce y reescribe el contenido; el chunking lo conserva, solo cambia de escala.
- **Indexación**: es el paso siguiente. El chunking elige la unidad; la indexación la almacena para buscarla.
