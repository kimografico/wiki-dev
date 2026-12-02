---
fecha: 2026-12-02
titulo: "Embeddings"
resumen: "Representación de texto u otros datos como vectores de números, donde la cercanía entre vectores refleja similitud de significado."
categoria: concepto
tags: ["backend"]
alias: ["Incrustaciones"]
relacionados: [rag, llm, base-de-conocimiento, machine-learning]
fuentes:
  - "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview"
  - "https://en.wikipedia.org/wiki/Word_embedding"
autoenlace: true
terminoEn: "Embeddings"
---

## Definición

Un *embedding* (en español, «incrustación») es la representación de un dato —normalmente texto— como un vector de números. Un modelo entrenado sitúa cada frase o documento en un espacio de muchas dimensiones; la posición no se interpreta a mano, pero la distancia entre vectores mide similitud de significado. «Gato» y «felino» quedan cerca; «gato» y «factura», lejos.

## Por qué importa

Permite buscar por sentido y no solo por coincidencia exacta de palabras. Si el usuario escribe «cómo cancelo mi suscripción», una búsqueda vectorial puede encontrar un texto titulado «dar de baja el plan», aunque no comparta términos. Es la pieza que hace posible la recuperación semántica en **RAG**, además de servir para agrupar documentos, detectar duplicados o recomendar contenido parecido.

## Ejemplo

La comparación típica es la similitud del coseno, que mide el ángulo entre vectores.

```js
function coseno(a, b) {
  const producto = a.reduce((suma, valor, i) => suma + valor * b[i], 0);
  const normaA = Math.hypot(...a);
  const normaB = Math.hypot(...b);
  return producto / (normaA * normaB);
}

const gato = [0.82, 0.11, -0.34];
const felino = [0.79, 0.14, -0.31];
const coche = [-0.22, 0.67, 0.45];

console.log(coseno(gato, felino)); // ~1.00
console.log(coseno(gato, coche)); // ~-0.35
```

## Se confunde con

- **Búsqueda por palabra clave**: compara texto literal; los embeddings comparan significado, así que aciertan con sinónimos y fallan con matices.
- **LLM**: el modelo generativo escribe respuestas; un modelo de embeddings solo devuelve vectores.
- **Token**: es una unidad de texto; el embedding es el vector que representa un fragmento completo.
