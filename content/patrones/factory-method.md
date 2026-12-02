---
fecha: 2026-12-02
titulo: "Factory Method"
resumen: "Patrón creacional que delega en las subclases la decisión de qué tipo concreto devuelve un método de creación."
categoria: concepto
tags: []
alias: ["Método fábrica", "Virtual Constructor"]
relacionados: [abstract-factory, patron-builder, interfaz]
fuentes: ["https://refactoring.guru/design-patterns/factory-method"]
autoenlace: true
familia: creacional
---

## Problema

Una clase necesita crear objetos, pero no debe conocer todas las variantes. Si el código decide con `if` o `switch` qué clase instanciar, añadir una variante obliga a volver a editar ese punto. El conocimiento de los tipos concretos se reparte por la aplicación y cada cambio se propaga.

## Solución

Factory Method mueve la decisión a las subclases. La clase base declara un método de creación que devuelve un tipo abstracto; cada subclase lo implementa y elige el producto concreto. Quien pide el objeto conoce solo la interfaz, así que puede trabajar con variantes nuevas sin cambiar su código.

## Estructura

```ts
interface Transporte {
  entregar(): string;
}

abstract class Logistica {
  abstract crearTransporte(): Transporte;

  enviar(): string {
    const transporte = this.crearTransporte();
    return transporte.entregar();
  }
}

class LogisticaTerrestre extends Logistica {
  crearTransporte(): Transporte {
    return new Camion();
  }
}
```

`crearTransporte()` es el método fábrica: la lógica común queda en `enviar()` y la variación se aísla en la subclase.

## Ejemplo

```ts
class Camion implements Transporte {
  entregar(): string {
    return "Entrega por carretera";
  }
}

class Barco implements Transporte {
  entregar(): string {
    return "Entrega por mar";
  }
}

class LogisticaMaritima extends Logistica {
  crearTransporte(): Transporte {
    return new Barco();
  }
}

function enviarCon(logistica: Logistica): string {
  return logistica.enviar();
}

console.log(enviarCon(new LogisticaTerrestre())); // Entrega por carretera
console.log(enviarCon(new LogisticaMaritima()));  // Entrega por mar
```

Añadir una variante nueva consiste en crear su transporte y su logística, sin tocar `enviarCon`.

## Cuándo usarlo

Cuando el código necesita un objeto de una familia extensible y quiere que las subclases decidan la variante. Es preferible a una cadena de condicionales que crece con cada tipo. No aporta mucho si solo existe una implementación y no se prevén variantes: añade clases sin resolver una complejidad real.

## Se confunde con

| Patrón | Decide | Cuándo elegirlo |
| ------ | ------ | --------------- |
| Factory Method | Qué producto concreto devuelve un método | Una sola clase de producto con varias variantes |
| Abstract Factory | Una familia completa de productos relacionados | Variantes que deben usarse juntas |
| Patrón builder | Cómo se construye paso a paso un objeto complejo | Muchos campos opcionales o configuraciones |
