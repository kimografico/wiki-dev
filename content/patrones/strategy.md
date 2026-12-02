---
fecha: 2026-12-02
titulo: "Strategy"
resumen: "Patrón de comportamiento que encapsula algoritmos intercambiables detrás de una interfaz común."
categoria: concepto
tags: []
alias: ["patrón estrategia"]
relacionados: [factory-method, decorator, observer]
fuentes: ["https://refactoring.guru/design-patterns/strategy"]
autoenlace: true
familia: comportamiento
---

## Problema

Un método ofrece varias formas de hacer la misma tarea y resuelve cuál usar con condicionales. Cada algoritmo nuevo añade una rama, el método crece y la lógica de negocio queda mezclada con detalles de implementación. Cambiar una regla obliga a tocar el código central.

## Solución

Strategy extrae cada algoritmo a una clase que cumple la misma interfaz. El contexto recibe una estrategia y delega en ella el trabajo; cambiar de comportamiento significa pasar otra implementación. Las estrategias son intercambiables porque comparten un contrato, no porque hereden de una clase base concreta.

## Estructura

```ts
interface EstrategiaEnvio {
  calcular(total: number): number;
}

class EnvioEstandar implements EstrategiaEnvio {
  calcular(total: number): number {
    return total;
  }
}

class EnvioExpress implements EstrategiaEnvio {
  calcular(total: number): number {
    return total + 5;
  }
}
```

La interfaz define la operación; cada clase concreta aporta su regla.

## Ejemplo

```ts
function importeFinal(total: number, estrategia: EstrategiaEnvio): number {
  return estrategia.calcular(total);
}

console.log(importeFinal(40, new EnvioEstandar())); // 40
console.log(importeFinal(40, new EnvioExpress()));  // 45
```

La función que calcula el importe no contiene condicionales: la decisión se tomó al elegir la estrategia.

## Cuándo usarlo

Cuando hay varias reglas para la misma operación y conviene cambiarlas en tiempo de ejecución o probarlas por separado: cómputo de precios, ordenación, validación o generación de rutas. Es útil también para sustituir una cadena de `if` por implementaciones independientes. Si solo existe una regla estable, la interfaz añade ruido.

## Se confunde con

| Patrón | Qué cambia | Criterio para elegirlo |
| ------ | ---------- | ---------------------- |
| Strategy | El algoritmo usado para una operación | Hay varias formas de hacer lo mismo |
| Factory Method | La clase de objeto que se crea | Hay varias variantes que instanciar |
| Decorator | Responsabilidades añadidas envolviendo el objeto | Hay que combinar comportamientos |
| Observer | Quién recibe un aviso cuando cambia el estado | Un sujeto debe notificar a varios interesados |
