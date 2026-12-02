---
fecha: 2026-12-02
titulo: "Abstract Factory"
resumen: "Patrón creacional que produce familias de objetos relacionados sin exponer las clases concretas que los implementan."
categoria: concepto
tags: []
alias: ["Fábrica abstracta"]
relacionados: [factory-method, patron-builder, interfaz]
fuentes: ["https://refactoring.guru/design-patterns/abstract-factory"]
autoenlace: true
familia: creacional
---

## Problema

Una interfaz tiene varias familias de productos: por ejemplo, botones y ventanas en estilo claro y oscuro. Si el cliente instancia cada producto por separado, puede mezclar estilos sin querer. Cada cambio en una familia obliga además a revisar todos los lugares donde se crean sus objetos.

## Solución

Abstract Factory agrupa los métodos de creación en una interfaz de fábrica. Cada fábrica concreta produce una familia coherente: la fábrica clara devuelve botón claro y ventana clara; la oscura, botón oscuro y ventana oscura. El cliente recibe una fábrica y usa sus interfaces, sin conocer las clases concretas ni combinar variantes incompatibles.

## Estructura

```ts
interface Boton { pintar(): string; }
interface Ventana { pintar(): string; }

interface FabricaUI {
  crearBoton(): Boton;
  crearVentana(): Ventana;
}
```

La interfaz `FabricaUI` declara la familia; las implementaciones deciden qué objetos construyen.

## Ejemplo

```ts
class BotonClaro implements Boton {
  pintar(): string { return "botón claro"; }
}

class VentanaClara implements Ventana {
  pintar(): string { return "ventana clara"; }
}

class FabricaClara implements FabricaUI {
  crearBoton(): Boton { return new BotonClaro(); }
  crearVentana(): Ventana { return new VentanaClara(); }
}

function renderizar(fabrica: FabricaUI): string {
  return `${fabrica.crearVentana().pintar()} con ${fabrica.crearBoton().pintar()}`;
}

console.log(renderizar(new FabricaClara()));
// ventana clara con botón claro
```

Cambiar de tema significa pasar otra fábrica; `renderizar` no se modifica.

## Cuándo usarlo

Cuando varios objetos deben pertenecer a la misma variante y el cliente no debe elegirlos uno por uno. Es habitual en temas visuales, adaptadores de bases de datos o suites de pruebas que crean objetos coherentes entre sí. No merece la pena para un producto aislado: para eso basta Factory Method.

## Se confunde con

| Patrón | Crea | Criterio para elegirlo |
| ------ | ---- | ---------------------- |
| Abstract Factory | Varios productos relacionados | La compatibilidad entre productos importa |
| Factory Method | Un producto mediante un método en subclases | Solo cambia el tipo devuelto |
| Patrón builder | Un objeto complejo en varios pasos | Importa la configuración, no la familia |
