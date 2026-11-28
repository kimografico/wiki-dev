---
titulo: "HookForm Resolvers"
resumen: "Puente entre React Hook Form y librerías de validación por esquema como Zod, Yup o Valibot, mediante la opción resolver."
categoria: datos-api
tags: [frontend]
alias: []
relacionados: [react-hook-form, zod, schema-first]
fuentes: [https://react-hook-form.com/docs/useform, https://github.com/react-hook-form/resolvers]
autoenlace: true
alternativas: []
web: https://github.com/react-hook-form/resolvers
npm: "@hookform/resolvers"
---

## Qué es

`@hookform/resolvers` conecta React Hook Form con librerías externas de validación. El README oficial lista Yup, Zod, Joi, Vest, Ajv, Valibot, ArkType y Standard Schema, entre otras. Cada resolver se importa desde su propia subruta, por ejemplo `@hookform/resolvers/zod`.

## Para qué sirve

Se pasa como opción `resolver` a `useForm`. El esquema elegido decide qué es válido y React Hook Form se limita a recoger y enviar valores. En la mayoría de resolvers los tipos se infieren desde el esquema, así que no hace falta declarar dos veces la forma de los datos.

## Cuándo usarlo

Cuando la validación ya existe como esquema —por ejemplo un esquema de Zod compartido con el backend— o cuando las reglas crecen lo bastante como para separarlas del componente.

## Cuándo no

Para una regla puntual, la opción `validate` del propio `register` basta; el README recuerda que se puede escribir la validación sin librería externa. Instalar este paquete sin la librería de esquema no funciona: el resolver necesita ese validador y la importación falla.

## Ejemplo

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1),
  age: z.number().min(10),
});

useForm({ resolver: zodResolver(schema) });
```

## Matices

Los resolvers se importan desde su subruta, no desde la raíz del paquete. Con esquemas que usan `.default()` o `.transform()`, entrada y salida pueden diferir; el README recomienda omitir el generic de `useForm` o declarar los tres tipos.

El propio paquete ofrece `standardSchemaResolver` para esquemas que siguen la interfaz Standard Schema, de modo que no toda integración exige un resolver específico.
