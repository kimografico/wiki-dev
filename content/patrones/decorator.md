---
fecha: 2026-12-02
titulo: "Decorator"
resumen: "Patrón estructural que añade comportamientos a un objeto envolviéndolo con objetos que comparten su interfaz."
categoria: concepto
tags: []
alias: ["decorador"]
relacionados: [facade, adapter, composite, strategy]
fuentes: ["https://refactoring.guru/design-patterns/decorator"]
autoenlace: true
familia: estructural
---

## Problema

Una clase de notificaciones sirve para enviar correos, pero se necesitan también SMS y avisos push. Crear una subclase para cada combinación produce una jerarquía imposible de mantener: con tres canales hay muchas variantes. Además, esas combinaciones se deciden en tiempo de ejecución, no al escribir el código.

## Solución

Decorator propone envolver el objeto original con otro objeto que implementa la misma interfaz. El envoltorio delega en el objeto contenido y añade su comportamiento antes o después. Como todos comparten la interfaz, se pueden encadenar varios decoradores y combinar funciones sin crear subclases.

## Estructura

```ts
interface Notificador {
  enviar(mensaje: string): void;
}

class NotificadorCorreo implements Notificador {
  enviar(mensaje: string): void {
    console.log(`correo: ${mensaje}`);
  }
}

class NotificadorSMS implements Notificador {
  constructor(private readonly base: Notificador) {}

  enviar(mensaje: string): void {
    this.base.enviar(mensaje);
    console.log(`sms: ${mensaje}`);
  }
}
```

`NotificadorSMS` es un decorador: conserva el comportamiento previo y añade otro.

## Ejemplo

```ts
const notificador = new NotificadorSMS(new NotificadorCorreo());
notificador.enviar("despliegue terminado");
// correo: despliegue terminado
// sms: despliegue terminado
```

Cada envoltorio respeta el contrato de `Notificador`, así que el llamador no necesita saber cuántos hay.

## Cuándo usarlo

Cuando hay que sumar responsabilidades a un objeto sin modificar su clase y las combinaciones son variables. Aparece en manejo de peticiones HTTP, serialización, registro de llamadas y canales de notificación. Conviene vigilar el orden de apilamiento: dos decoradores que cambian el mismo dato pueden producir resultados distintos según cómo se enrollen.

## Se confunde con

| Patrón | Objetivo | Diferencia clave |
| ------ | -------- | ---------------- |
| Decorator | Añadir comportamiento envolviendo | Mantiene la interfaz y se puede encadenar |
| Facade | Simplificar el uso de un subsistema | Crea una interfaz nueva y más pequeña |
| Adapter | Hacer compatible una interfaz ajena | Traduce en lugar de añadir funciones |
| Strategy | Sustituir un algoritmo | Elige una implementación, no una pila de envoltorios |
