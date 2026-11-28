---
titulo: "React Hook Form"
resumen: "Formularios para React basados en campos no controlados, registro por referencia y errores en formState, con resolver opcional."
categoria: estado
tags: [frontend]
alias: []
relacionados: [react, hookform-resolvers, zod, hook]
fuentes: [https://react-hook-form.com/get-started, https://react-hook-form.com/docs/useform]
autoenlace: true
alternativas: []
web: https://react-hook-form.com
npm: react-hook-form
---

## Qué es

React Hook Form es una librería de formularios para React Hooks. Su documento de inicio la describe como una librería rápida, flexible y extensible. La idea central es registrar campos con `register` y dejar que el elemento HTML nativo conserve su valor: el componente no se vuelve a ejecutar en cada pulsación.

## Para qué sirve

`useForm` devuelve `register`, `handleSubmit` y `formState`. Los errores están en `formState.errors`, no directamente en el objeto devuelto por `useForm`. `handleSubmit` separa la validación del envío y entrega los valores ya recogidos: la función que se le pasa se ejecuta solo cuando la validación ha terminado correctamente. `defaultValues` fija el estado inicial para que los campos no aparezcan indefinidos antes de escribir. Para componentes controlados de terceros que no aceptan `register`, la librería ofrece `Controller`.

## Cuándo usarlo

Formularios con varios campos, validación o envío asíncrono: inicio de sesión, alta de datos, filtros complejos. El ahorro de ejecuciones del componente se nota cuando el formulario crece.

## Cuándo no

Un campo único con estado local de React suele bastar. Tampoco aporta nada por sí sola si buscas validación por esquema: en ese caso necesitarás un resolver, como HookForm Resolvers.

## Ejemplo

```tsx
import { useForm } from "react-hook-form";

const { register, handleSubmit, formState: { errors } } = useForm();

// <form onSubmit={handleSubmit((data) => console.log(data))}>
//   <input {...register("email")} />
//   {errors.email && <span>Email obligatorio</span>}
// </form>
```

## Matices

Los inputs no están controlados por React por defecto: la librería lee el valor del DOM mediante referencias, y `Controller` es la excepción pensada para componentes controlados. La validación por esquema tampoco viene activada: `resolver` es una opción de `useForm`, no un comportamiento automático.
