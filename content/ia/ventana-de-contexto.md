---
fecha: 2026-12-02
titulo: "Ventana de contexto"
resumen: "Cantidad máxima de tokens que un modelo de lenguaje puede considerar a la vez, incluyendo instrucciones, entrada, herramientas y respuesta."
categoria: concepto
tags: ["backend"]
alias: ["context window", "ventana de contexto del modelo"]
relacionados: [llm, prompt, rag, chunking]
fuentes:
  - "https://platform.claude.com/docs/en/build-with-claude/context-windows"
  - "https://developers.openai.com/api/docs/guides/conversation-state"
  - "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
  - "https://arxiv.org/abs/2307.03172"
autoenlace: true
---

## Qué es

La ventana de contexto es el límite de tokens que un LLM puede tener en cuenta en cada petición. No mide solo el mensaje del usuario: dentro de esa ventana entran las instrucciones del sistema, el historial de la conversación, los documentos recuperados, las definiciones y resultados de herramientas, y los tokens que el modelo genera como respuesta. Todo compite por el mismo espacio.

El tamaño se expresa en tokens de texto (la unidad que produce el tokenizador), no en palabras ni en caracteres, y depende de cada modelo; conviene consultar la documentación oficial antes de asumir una cifra. En modelos con razonamiento, los tokens de *thinking* cuentan como salida. El *prompt caching* abarata y acelera, pero no reduce el recuento de tokens.

## Para qué sirve

Define cuánto material puede usar el modelo para razonar una respuesta. Permite saber si caben en una sola llamada las instrucciones, el código a revisar o los fragmentos recuperados por RAG. También ayuda a estimar coste y latencia: más tokens enviados y generados suelen implicar más tiempo y mayor precio.

Cuando la información no cabe, hay que elegir: resumir, dividir el contenido con chunking, recuperar solo los fragmentos relevantes o iniciar una conversación nueva. La decisión afecta a la calidad: un dato importante fuera de la ventana es invisible para el modelo. RAG no amplía la ventana, sino que elige qué la ocupa; los fragmentos recuperados también consumen tokens.

## Ejemplo

Un presupuesto simple reparte la ventana entre piezas fijas y variables:

```ts
type Presupuesto = {
  sistema: number;
  historial: number;
  recuperado: number;
  respuesta: number;
};

function tokensDisponibles(limite: number, p: Presupuesto): number {
  return limite - p.sistema - p.historial - p.recuperado - p.respuesta;
}

const libres = tokensDisponibles(128000, { // límite ilustrativo; consulta el del modelo
  sistema: 1200,
  historial: 8000,
  recuperado: 6000,
  respuesta: 2000, // planificación del presupuesto, no una reserva garantizada
});

console.log(libres); // 110800 tokens libres tras descontar las partidas
```

El cálculo es orientativo: el recuento real depende del tokenizador del modelo.

## Limitaciones

- **No es memoria persistente**: por defecto, cada petición es independiente y no recuerda la anterior; el historial hay que reenviarlo o referenciarlo explícitamente. Lo que sale de la ventana deja de estar disponible salvo que se vuelva a enviar o se guarde fuera.
- **Más grande no significa mejor**: en contextos largos, el modelo puede perder precisión; la información relevante suele rendir mejor al principio o al final que en el medio.
- **La salida también cuenta**: la respuesta consume tokens del presupuesto. El máximo de salida es un techo de generación, no una reserva garantizada.
- **No equivale a conocimiento aprendido**: la ventana contiene información temporal de la llamada; los parámetros del modelo son otra cosa.