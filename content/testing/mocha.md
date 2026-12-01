---
titulo: "Mocha"
resumen: "Framework de pruebas para Node.js y navegador centrado en la estructura describe/it y los hooks; las aserciones se añaden aparte."
categoria: herramienta
tags: ["tests", "terminal"]
alias: []
relacionados: [jest, vitest, jasmine, estrategia-de-testing, cobertura, chai]
fuentes: [https://mochajs.org/, https://mochajs.org/getting-started/, https://mochajs.org/interfaces/bdd/, https://github.com/mochajs/mocha/blob/main/README.md]
autoenlace: true
alternativas: [jest, vitest, jasmine]
web: https://mochajs.org
npm: mocha
---

## Qué es

Mocha es un framework de pruebas para Node.js y para el navegador. Aporta lo que rodea a un caso de prueba: la estructura para agruparlos, los ganchos que se ejecutan antes y después, el ejecutor que los corre y los informes que resumen el resultado. Lo que no aporta es la biblioteca de aserciones: la guía oficial empieza con `node:assert` y, quien quiere otra cosa, añade Chai u otra librería.

El proyecto se presenta como un framework clásico, mantenido por voluntarios, independiente de cualquier otro. Su sintaxis más reconocible es la interfaz BDD, que es la que viene por defecto: `describe`, `it`, `before`, `after`, `beforeEach` y `afterEach`. También ofrece interfaces TDD, QUnit, Require y Exports, y la posibilidad de cargar una propia.

## Para qué sirve

Para describir el comportamiento esperado en lenguaje de especificación y comprobar hechos con aserciones explícitas. Al no imponer la biblioteca de aserciones ni el doble de prueba, un proyecto puede mantener la que ya usa. Es habitual en código de Node.js que se ejecuta sin navegador y en bibliotecas que quieren una suite mínima, sin transformación de módulos ni entorno DOM simulado.

## Tipos de prueba

- **Unitarias**: funciones y módulos aislados, con aserciones de `node:assert` o de la biblioteca elegida.
- **De integración**: varias piezas reales que colaboran, por ejemplo un repositorio contra una base de datos temporal.
- **Asíncronas**: un caso devuelve una promesa o recibe `done`; el ejecutor espera y falla si se agota el tiempo límite.
- **De navegador**: la propia suite se carga en una página, y ahí Mocha actúa como ejecutor dentro del navegador.

## Ejemplo

```js
import assert from "node:assert/strict";

describe("total de factura", () => {
  let lineas;

  beforeEach(() => {
    lineas = [{ precio: 10, cantidad: 2 }, { precio: 5, cantidad: 1 }];
  });

  it("suma precio por cantidad", () => {
    assert.equal(total(lineas), 25);
  });

  it("rechaza cantidades negativas", async () => {
    await assert.rejects(() => total([{ precio: 1, cantidad: -1 }]));
  });
});
```

`describe` agrupa, `it` define el caso y los ganchos preparan el estado. Sin `assert`, un `it` vacío se considera superado: el framework comprueba que no lanza, no que el resultado sea el esperado.

## Alternativas

| Herramienta | Cuándo conviene | Diferencia principal |
| --- | --- | --- |
| Mocha | Proyecto Node.js que quiere elegir sus aserciones y sus dobles | Solo estructura y ejecución |
| Jest | Suite que prefiere todo integrado: aserciones, mocks y cobertura | Más piezas en un paquete y transformación propia |
| Vitest | Proyecto con Vite que busca arranque rápido y API compatible con Jest | Integrado con el ecosistema de Vite |
| Jasmine | Suite pequeña con aserciones y espías propios | API mínima, sin dependencias externas |

La comparativa Mocha frente a Jest y Vitest recoge estos criterios con ejemplos de aserciones y dobles de prueba.

## Matices

`describe` e `it` no son funciones del lenguaje: las inyecta la interfaz de Mocha, así que en un archivo sin esa interfaz no existen. La cobertura tampoco viene incluida; se obtiene con una herramienta aparte que instrumenta el código antes de ejecutarlo. Y una suite de Mocha sin aserciones puede quedar en verde sin haber comprobado nada, que es la forma más silenciosa de tener cero pruebas.
