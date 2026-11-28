---
titulo: "Sonner"
resumen: "Notificaciones toast para React: se monta un Toaster una vez y se muestran avisos efímeros con toast()."
categoria: rendimiento-ux
tags: [frontend]
alias: [Sooner]
relacionados: [react]
fuentes: [https://sonner.emilkowal.ski/getting-started, https://sonner.emilkowal.ski/toast, https://github.com/emilkowalski/sonner]
autoenlace: true
alternativas: []
web: https://sonner.emilkowal.ski
npm: sonner
---

## Qué es

Sonner es un componente de notificaciones toast para React, descrito en su sitio como «an opinionated toast component». Se monta un `<Toaster />` en la aplicación y se llama a `toast()` desde cualquier parte para mostrar un mensaje efímero. El nombre del paquete es `sonner`, con doble `n`.

## Para qué sirve

Confirmar acciones sin interrumpir el flujo: un guardado correcto, una copia al portapapeles, un error de red. La API documenta funciones como `toast.success`, `toast.error`, `toast.promise` y `toast.custom`, además de avisos con una acción y del modo headless, de modo que el mensaje puede llevar un botón o asociarse a una promesa. Con `toast.promise` se muestra el estado de carga y el resultado de una operación asíncrona sin mantener un estado propio en el componente. Los avisos se apilan en el `<Toaster />`, donde se ajustan posición y duración; `toast.custom` permite dibujar contenido propio cuando las variantes no bastan.

## Cuándo usarlo

Cuando el mensaje es transitorio y no exige una decisión: el usuario sigue trabajando y el aviso desaparece solo.

## Cuándo no

Si el mensaje debe permanecer visible o requiere confirmación —un error de pago, una advertencia de pérdida de datos—, conviene un estado visible en la propia interfaz. Los toasts son transitorios por diseño y tienen una duración configurable.

## Ejemplo

```jsx
import { Toaster, toast } from "sonner";

function App() {
  return (
    <div>
      <Toaster />
      <button onClick={() => toast("Guardado")}>Guardar</button>
    </div>
  );
}
```

## Matices

Llamar a `toast()` sin montar `<Toaster />` no muestra nada: ese componente es el que renderiza la cola de avisos. «Sooner» es una forma incorrecta de escribirlo; se conserva como alias para reconocer la confusión, pero el paquete es `sonner` y su documentación usa `toast()` como ejemplo mínimo.
