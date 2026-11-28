---
titulo: "Happy DOM"
resumen: "Implementación de un navegador sin interfaz gráfica que aporta un DOM en Node; se usa como entorno de pruebas."
categoria: herramienta
tags: [tests]
alias: []
relacionados: [vitest, jest, dom, playwright]
fuentes: [https://github.com/capricorn86/happy-dom, https://github.com/capricorn86/happy-dom/wiki/Setup-as-Test-Environment, https://vitest.dev/config/environment.html]
autoenlace: true
alternativas: []
npm: "happy-dom"
web: https://github.com/capricorn86/happy-dom
---

## Qué es

Happy DOM es una implementación en JavaScript de un navegador sin interfaz gráfica. Expone las APIs del DOM —`document`, `querySelector`, `createElement`, eventos— dentro de Node, sin abrir una ventana ni arrancar un motor de navegador. Se publica como paquete npm y su código vive en el repositorio de `capricorn86/happy-dom`.

La confusión habitual es colocarlo al lado de Vitest o de Playwright como si hiciera lo mismo. No es un framework de pruebas ni un navegador real: es el **entorno** que proporciona un DOM a esas pruebas. Vitest lo ofrece como entorno integrado, y la documentación de Happy DOM describe su uso con Vitest, Jest, Bun y Testing Library.

## Para qué sirve

Sirve para ejecutar código que espera un DOM fuera del navegador. Una prueba de un componente necesita crear elementos, consultarlos y disparar eventos; con Happy DOM eso ocurre en el proceso de Node, sin servidor ni interfaz. Arranca más rápido que un navegador y basta cuando lo que se comprueba es lógica de DOM, no renderizado visual.

## Tipos de prueba

Encaja en pruebas unitarias y de componente: verificar que un manejador actualiza el texto, que una clase se añade al hacer clic o que un listado genera los nodos esperados. No cubre pruebas **E2E**: para comprobar navegación real, CSS aplicado o comportamiento entre navegadores se usa una herramienta como Playwright, que sí controla un navegador. El criterio es si la prueba necesita el motor del navegador o solo sus APIs.

## Matices

`Window` es el punto de entrada: de ella sale `document`. Vitest permite elegir el entorno por archivo con una directiva de comentario, de modo que un mismo proyecto combine pruebas con DOM simulado y pruebas en navegador real. La simulación no garantiza comportamiento idéntico al de un navegador concreto; antes de dar por buena una prueba visual conviene ejecutarla en el navegador.

## Ejemplo

```js
import { Window } from "happy-dom";

const window = new Window({ url: "https://example.com" });
const document = window.document;
document.body.innerHTML = "<button id='ok'>Aceptar</button>";

document.querySelector("#ok").textContent; // "Aceptar"
```

En una prueba con Vitest, la directiva `// @vitest-environment happy-dom` selecciona este entorno para ese archivo.
