---
titulo: "Fuente de verdad"
resumen: "Lugar único del que sale un dato o una regla, para que nadie tenga que decidir cuál de dos copias es la buena."
categoria: concepto
tags: ["backend", "nivel-0"]
alias: ["single source of truth", "SSOT"]
relacionados: [documentacion, lockfile, schema-first, gestion-de-estado, deduplicacion]
fuentes: [https://en.wikipedia.org/wiki/Single_source_of_truth, https://www.salesforce.com/ap/blog/single-source-of-truth/]
autoenlace: true
---

## Definición

Una fuente de verdad es el lugar único del que procede un dato o una regla y al que hay que remitirse cuando aparece una discrepancia. No es un archivo concreto ni una base de datos concreta: es una decisión de diseño que dice dónde manda la información. Lo demás —copias, cachés, resúmenes, documentación— se deriva de ahí.

## Por qué importa

Porque sin ese acuerdo cada copia se convierte en una versión con vida propia. Un catálogo de etiquetas repetido en el esquema, en el formulario y en la guía acaba con tres listas distintas y nadie sabe cuál es la correcta. Con una fuente declarada, el cambio se hace una vez y las demás piezas o se regeneran o se leen de ella. En esta wiki el esquema de `src/lib/content/esquemas.ts` es la fuente de verdad de colecciones, categorías y etiquetas, y el `lockfile` lo es de las versiones exactas instaladas.

## Ejemplo

```ts
// fuente: una sola lista
export const ETIQUETAS = ["frontend", "backend", "tests"] as const;

// consumidores: derivan, no copian
type Etiqueta = (typeof ETIQUETAS)[number];
```

Si la lista se escribiera otra vez en el formulario de búsqueda, un alta nueva rompería una de las dos copias sin avisar.

## Se confunde con

- **Tener copias**: no rompe el principio que existan copias de solo lectura —una caché, una vista materializada, un índice de búsqueda—; el problema aparece cuando se pueden editar por separado sin reconciliación.
- **Una única base de datos**: centralizar tablas no basta. Sin propiedad, permisos y validación de esquema, el dato único sigue siendo ambiguo.
- **Documentación**: un README puede describir la regla, pero si el código dice otra cosa, la documentación es la copia desactualizada. Ser fuente de verdad exige que algo se ejecute o se valide.
