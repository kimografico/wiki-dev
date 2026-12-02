---
fecha: 2026-12-02
titulo: "Singleton"
resumen: "Patrón creacional que garantiza una única instancia de una clase y ofrece un punto de acceso global a ella."
categoria: concepto
tags: []
alias: []
relacionados: [abstract-factory, factory-method, patron-builder, repository]
fuentes: ["https://refactoring.guru/design-patterns/singleton"]
autoenlace: true
familia: creacional
---

## Problema

Hace falta un único objeto compartido para acceder a un recurso (una conexión, una configuración o un registro central). Si cada parte del código crea el suyo, aparecen inconsistencias y se dificulta el control del ciclo de vida. Aunque parezca una solución sencilla, la cuestión es garantizar esa unicidad y un acceso conocido desde distintos puntos del programa.

## Solución

Singleton restringe la creación de instancias a una sola. La clase expone un método o propiedad estática que devuelve siempre la misma instancia. Si la instancia aún no existe, se crea en el primer acceso; si ya existe, se reutiliza. El patrón concentra la lógica de acceso en un lugar y evita que otras partes instancien la clase directamente.

## Estructura

```mermaid
classDiagram
  class Singleton {
    -instancia: Singleton
    +obtenerInstancia() Singleton
    -constructor()
  }
```

Quien usa el patrón pide la instancia a través de `obtenerInstancia()` y no invoca el constructor. El diagrama refleja esa restricción.

## Ejemplo

```ts
class Registro {
  private static instancia: Registro | null = null;
  private mensajes: string[] = [];

  private constructor() {}

  static obtenerInstancia(): Registro {
    if (!Registro.instancia) {
      Registro.instancia = new Registro();
    }
    return Registro.instancia;
  }

  escribir(mensaje: string): void {
    this.mensajes.push(mensaje);
  }

  listar(): string[] {
    return [...this.mensajes];
  }
}

const a = Registro.obtenerInstancia();
const b = Registro.obtenerInstancia();
a.escribir("hola");
console.log(b.listar()); // ["hola"]
```

En entornos con hilos o pruebas, la implementación básica puede necesitar ajustes para evitar carreras o estados compartidos no deseados.

## Cuándo usarlo

Cuando una única instancia coordina un recurso compartido y se necesita un acceso global controlado (registro de logs, configuración de la aplicación). No conviene usarlo como sustituto de inyección de dependencias ni como contenedor de estado mutable sin control: dificulta las pruebas y puede ocultar dependencias. Si basta una función con estado cerrado en un módulo, a veces basta eso.

## Se confunde con

| Patrón | Qué controla | Criterio para elegirlo |
| ------ | ------------ | ---------------------- |
| Singleton | Cuántas instancias existen de una clase | Una sola instancia compartida con acceso global |
| Factory Method | Qué tipo concreto se crea | Variantes de un producto sin acoplar al creador |
| Patrón builder | Cómo se arma un objeto complejo | Muchos campos y validación en la construcción |

En una aplicación distribuida, «única instancia» significa única dentro de un proceso. Cada Worker o sistema independiente tendrá la suya: Singleton no coordina réplicas entre máquinas.