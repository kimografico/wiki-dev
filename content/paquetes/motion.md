---
titulo: "Motion"
resumen: "Librería de animación para JavaScript, React y Vue: en React se importa desde motion/react; antes se llamaba Framer Motion, que sigue publicado aparte."
categoria: rendimiento-ux
tags: [frontend]
alias: ["Framer Motion"]
relacionados: [react, css, dom, javascript]
fuentes: [https://motion.dev/docs/react-quick-start, https://github.com/motiondivision/motion, https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API]
autoenlace: true
alternativas: []
web: https://motion.dev
npm: motion
---

## Qué es

Motion es una librería de animación para JavaScript, React y Vue. El README oficial indica que Framer Motion pasó a llamarse Motion, y la guía de React recomienda importar desde `motion/react`. Conviene no confundir dos entradas del mismo paquete: `motion` anima elementos desde JavaScript con llamadas como `animate("#box", ...)`, mientras que `motion/react` proporciona componentes como `motion.div`.

## Para qué sirve

Anima propiedades declaradas en el componente —posición, opacidad, escala— y también gestos, cambios de layout y scroll. La documentación describe un motor híbrido: usa Web Animations API y ScrollTimeline en el navegador cuando puede, y recurre a JavaScript para funciones como los resortes o los keyframes interrumpibles.

## Cuándo usarlo

Cuando la animación forma parte de la interacción: una tarjeta que entra, un menú que sigue el scroll o un elemento que responde a arrastrar. En un proyecto React, la guía oficial señala `motion/react` como la vía recomendada.

## Cuándo no

Para un fundido o una transición de color simples, CSS o la Web Animations API nativa pueden bastar sin añadir una dependencia. Tampoco sustituye a una biblioteca de gráficas ni gestiona por sí sola el estado de la aplicación.

## Ejemplo

```jsx
import { motion } from "motion/react";

function Caja() {
  return <motion.div animate={{ x: 100 }} />;
}
```

## Matices

`framer-motion` sigue publicado como paquete independiente en el registro; el cambio es de nombre y de ruta de importación recomendada, no la desaparición de ese paquete. Tampoco son intercambiables `motion` y `motion/react`: el primero anima selectores desde JavaScript, el segundo se usa dentro de componentes React.
