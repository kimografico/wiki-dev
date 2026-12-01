---
titulo: "Mocha frente a Jest y Vitest"
resumen: "Mocha es un ejecutor que admite cualquier biblioteca de aserciones; Jest y Vitest incluyen aserciones, mocks y cobertura en un paquete."
categoria: herramienta
tags: ["tests"]
alias: ["Mocha, Jest y Vitest"]
relacionados: [mocha, chai, jest, vitest]
fuentes: [https://mochajs.org/, https://chaijs.com/, https://jestjs.io/docs/getting-started, https://jestjs.io/docs/configuration, https://vitest.dev/guide/]
autoenlace: true
entidades: [mocha, jest, vitest]
contexto: "Un proyecto JavaScript debe elegir entre un runner mínimo al que añadir aserciones y un framework que ya trae aserciones, mocks y cobertura."
---

## Contexto

Las tres herramientas ejecutan pruebas, pero no parten del mismo sitio. Mocha es un runner: aporta `describe`, `it` y los hooks, y deja que el proyecto elija la biblioteca de aserciones —Chai es la opción clásica—. Jest y Vitest son frameworks más completos: incluyen aserciones propias, dobles de prueba y cobertura sin instalar piezas separadas.

Por eso la comparación no es solo de sintaxis. Cambia el número de dependencias, la configuración de TypeScript y el origen de las utilidades de mocks. Vitest, además, se apoya en la configuración de Vite, mientras que Jest documenta su propia transformación.

## Criterios

| Criterio | Mocha | Jest | Vitest |
| --- | --- | --- | --- |
| Aserciones | Las elige el proyecto, habitualmente Chai | `expect` incluido | API compatible con Jest, sobre Chai |
| Dobles de prueba | Los aporta otra biblioteca | Incluidos | Incluidos, con `vi` |
| Cobertura | Se añade por separado | `collectCoverage`, `coverageProvider`, umbrales | Proveedores `v8` e `istanbul` |
| Entorno DOM | Se configura aparte | `testEnvironment` | `happy-dom`, `jsdom` y modo navegador |
| Configuración | Minimalista, centrada en el runner | Configuración propia; TS vía Babel o `ts-jest` | Reutiliza la configuración de Vite |

La comparativa Vitest frente a Jest desarrolla con más detalle el último criterio, incluidos los cambios de mocks y hooks al migrar y la decisión sobre variables globales.

## Cuándo elegir cada una

**Mocha** encaja cuando se quiere un ejecutor pequeño y se valora decidir por separado la biblioteca de aserciones. Es útil también en proyectos que ya tienen un estilo de aserciones propio y no quieren atarlo al runner. El coste es ensamblar las piezas: aserciones, dobles y cobertura no vienen en el mismo paquete.

**Jest** encaja en proyectos que prefieren una instalación única con aserciones, mocks y cobertura, sin depender de Vite. Su documentación describe la transformación con Babel, que no comprueba tipos, y alternativas como `ts-jest` o ejecutar `tsc` por separado.

**Vitest** encaja cuando el proyecto ya usa Vite: comparte configuración y ofrece una API parecida a Jest. Conviene revisar los requisitos de versión antes de adoptarlo y consultar la comparativa existente si se viene de Jest.

## Ejemplos

```js
import { expect } from "chai";
import sinon from "sinon";

describe("servicio de pedidos", () => {
  it("guarda el total", () => {
    const guardar = sinon.spy();
    guardar(15);
    expect(guardar.calledOnceWith(15)).to.equal(true);
  });
});
```

Aquí Mocha aporta `describe` e `it`, Chai aporta `expect` y Sinon aporta el espía. Con Jest o Vitest, las tres piezas se sustituyen por las utilidades incluidas en el framework.

## Matices

La velocidad no se decide por el nombre del paquete: sin una medición en el proyecto concreto, no hay una regla general que afirme que uno sea siempre más rápido que otro. Tampoco conviene decir que migrar de Jest a Vitest es cambiar imports: hay diferencias de mocks, hooks y configuración. Y Chai no ejecuta pruebas: necesita un runner, sea Mocha u otro.
