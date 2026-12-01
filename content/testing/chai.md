---
titulo: "Chai"
resumen: "Biblioteca de aserciones para JavaScript con estilos expect, should y assert; no ejecuta pruebas ni decide el framework."
categoria: herramienta
tags: ["tests"]
alias: []
relacionados: [mocha, jest, vitest, estrategia-de-testing]
fuentes: [https://chaijs.com/, https://chaijs.com/guide/, https://registry.npmjs.org/chai/latest, https://github.com/chaijs/chai/releases/tag/v5.0.0, https://mochajs.org/]
autoenlace: true
alternativas: [jest, vitest]
web: https://chaijs.com
npm: chai
---

## Qué es

Chai es una biblioteca de aserciones para JavaScript y TypeScript que funciona en Node.js y en el navegador, sin depender de un ejecutor de pruebas. Ofrece tres estilos para escribir comprobaciones: `expect`, `should` y `assert`. Lo que aporta son las funciones que deciden si una condición se cumple; no decide qué tests se ejecutan, cómo se agrupan ni cómo se muestran los resultados.

Se suele ver junto a Mocha porque este framework permite elegir la biblioteca de aserciones, pero es agnóstica del framework: la documentación muestra también cómo registrarla globalmente con `mocha spec.js --require chai/register-expect.js`.

## Para qué sirve

Para leer las comprobaciones como frases: `expect(total).to.equal(15)` en lugar de construir condiciones a mano. En una suite con Mocha, el framework aporta `describe` e `it` y Chai aporta `expect`, de modo que cada pieza hace una cosa. Cuando un proyecto quiere mantener el estilo de aserciones al cambiar de ejecutor, esa separación es una ventaja.

## Tipos de prueba

- **Unitarias**: comprobaciones de valores y formas con `expect` o `assert`, sobre la salida de una función aislada.
- **De integración**: aserciones sobre el resultado de varios módulos trabajando juntos; Chai solo comprueba el valor final.
- **Asíncronas**: la espera de la promesa la gestiona el ejecutor de pruebas; Chai comprueba el resultado cuando ya está disponible.
- **De navegador o extremo a extremo**: Chai comprueba el resultado final en el entorno que otra herramienta prepara; ni el navegador ni la ejecución los aporta la biblioteca de aserciones.

## Ejemplo

```js
import { expect } from "chai";

describe("total de la cesta", () => {
  it("suma los importes", () => {
    expect(total([10, 5])).to.equal(15);
    expect(total([])).to.be.a("number");
  });
});
```

`describe` e `it` vienen de Mocha; `expect` viene de Chai. Si se registró el estilo global con `--require`, no hace falta el import, aunque el import explícito deja más claro de dónde sale cada función.

## Alternativas

Dentro de un mismo proyecto, la alternativa no siempre es otra biblioteca de aserciones, sino un framework que ya trae las suyas: Jest incluye `expect` y Vitest ofrece una API compatible. La elección cambia cuántas piezas se instalan y cuánto cuesta mantenerlas, no solo la sintaxis de las comprobaciones. La comparativa Vitest frente a Jest recoge el criterio cuando el proyecto ya tiene uno de esos runners.

## Matices

Desde la versión 5, Chai pasó a distribuirse como módulo ESM: las versiones actuales declaran `"type": "module"` y `require("chai")` falla, según el avance de esa release. En un proyecto CommonJS conviene revisar la versión antes de migrar o ajustar la forma de importar. Tampoco conviene confundir los papeles: Chai comprueba resultados, pero no sustituye al ejecutor ni a las utilidades de dobles de prueba que cada framework ofrece.
