---
titulo: "shadcn/ui"
resumen: "CLI que copia componentes React al proyecto en lugar de instalarlos como dependencia; se apoya en Tailwind CSS y, según la variante, en Radix UI."
categoria: herramienta
tags: [frontend, accesibilidad]
alias: [shadcn]
relacionados: [cli, react, tailwindcss, css, accesibilidad-web]
fuentes: [https://ui.shadcn.com/docs, https://ui.shadcn.com/docs/cli, https://ui.shadcn.com/docs/installation, https://www.radix-ui.com/primitives/docs/overview/introduction]
autoenlace: true
alternativas: []
web: https://ui.shadcn.com
npm: shadcn
---

## Qué es

shadcn/ui se define en su documentación como una plataforma de distribución de código, no como una librería de componentes: «no es una librería de componentes, es cómo construir tu librería de componentes». El paquete `shadcn` aporta la CLI; los componentes se copian al repositorio del proyecto y pasan a ser código propio.

## Para qué sirve

El comando `init` prepara el proyecto y `add` copia un componente junto con sus dependencias. Después se importa desde la ruta local que indique la configuración, por ejemplo `@/components/ui/button`. Como el código está en el repositorio, se puede editar, quitar lo que no se usa y adaptar los estilos sin esperar a una nueva versión del paquete.

## Cuándo usarlo

Cuando se quiere partir de componentes accesibles y bien estructurados sin quedar atado a la API de una librería externa. Encaja en proyectos React que ya usan Tailwind CSS, porque los estilos de los componentes se escriben con utilidades de Tailwind.

## Cuándo no

Si lo que se busca es instalar una dependencia e importar componentes sin copiar código, este modelo no encaja: conviene una librería tradicional. Tampoco aporta nada sin un proyecto React y una configuración de estilos previa.

## Ejemplo

```bash
npx shadcn@latest init
npx shadcn@latest add button
```

```tsx
import { Button } from "@/components/ui/button";
```

## Matices

No se importa desde `shadcn`: ese paquete es la CLI. Las variantes `base` y `radix` son dos categorías de componentes dentro de la misma documentación, no paquetes npm distintos; eso no impide que la variante `radix` instale dependencias `@radix-ui/*` en el proyecto. La documentación actual corresponde a Tailwind v4; la documentación heredada para Tailwind v3 está en `v3.shadcn.com`.
