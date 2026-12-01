---
titulo: "Anime.js"
resumen: "Librería de animación en JavaScript para propiedades CSS, SVG y objetos; desde la versión 4 se importa por módulos."
categoria: rendimiento-ux
tags: ["frontend", "rendimiento"]
alias: ["Anime JS"]
relacionados: [motion, css, dom, javascript]
fuentes: [https://animejs.com/documentation/getting-started/module-imports, https://animejs.com/documentation/animation, https://animejs.com/documentation/timeline, https://github.com/juliangarnier/anime/blob/main/README.md, https://registry.npmjs.org/animejs]
autoenlace: true
alternativas: [motion]
web: https://animejs.com
npm: animejs
---

## Qué es

Anime.js es una librería de animación escrita en JavaScript, con licencia MIT, que interpola valores en el tiempo: anima propiedades CSS, atributos y propiedades de SVG, atributos del DOM y objetos JavaScript corrientes. Su unidad básica es una animación, y su forma de encadenarlas es una línea de tiempo. No es un framework de interfaz ni un sustituto de CSS: es el motor que calcula los valores intermedios y los aplica a los objetivos que le indiques.

Desde la versión 4 el paquete es modular: se puede importar desde `animejs` o desde subrutas como `animejs/animation`, `animejs/timeline`, `animejs/timer` y `animejs/utils`. Esas subrutas no son paquetes distintos, son partes del mismo paquete que permiten cargar solo lo necesario.

## Para qué sirve

Para animar sin escribir a mano cada fotograma. Con `animate(objetivos, parámetros)` se declara el estado final y la librería interpola: desplazamientos, rotaciones, opacidad, colores o valores de un objeto cualquiera. Con `createTimeline()` se ordenan varias animaciones con desplazamientos y etiquetas; con `createDraggable()` se añade arrastre. La documentación incluye además una variante `waapi.animate` apoyada en la Web Animations API, que describe como más ligera y con menos funciones.

## Cuándo usarlo

Cuando la animación depende de lógica —una secuencia de entrada, un contador, un objeto cuyos valores se mueven— o cuando hay que animar algo que CSS no cubre con comodidad, como propiedades de SVG o datos de un gráfico. También cuando se quiere control fino: pausar, invertir, buscar un instante de la línea de tiempo.

## Cuándo no

Para una transición de color o un fundido simple, CSS basta y no añade peso. Tampoco es la elección si el equipo ya trabaja con Motion y necesita sus primitivas para componentes React, ni si la animación es decorativa y debe respetar `prefers-reduced-motion`: en ese caso, la decisión importante no es la librería sino reducir o desactivar el movimiento.

## Ejemplo

```js
import { animate, createTimeline } from "animejs";

animate(".caja", { x: 120, rotate: "1turn", duration: 800 });

const linea = createTimeline({ defaults: { duration: 400 } });
linea.add(".titulo", { opacity: [0, 1] }).add(".texto", { y: [20, 0] }, "-=200");
```

`animate` devuelve el objeto de la animación, de modo que se puede pausar o cancelar. En la línea de tiempo, el tercer argumento de `add` desplaza el inicio respecto al anterior: aquí la segunda animación empieza 200 ms antes de que termine la primera.

## Alternativas

| Opción | Criterio para elegirla |
| --- | --- |
| Anime.js | Animaciones guionizadas sobre selectores, SVG y objetos, sin atarse a un framework |
| Motion | Proyecto React o Vue donde la animación vive dentro del componente y hay gestos o cambios de layout |
| CSS y Web Animations API | Transiciones simples que el navegador puede resolver sin dependencia |

## Matices

La API cambió entre la versión 3 y la 4, y la mayoría de ejemplos que circulan son de la 3: allí se llamaba a `anime({ targets, translateX, duration })`, mientras que ahora se importa `animate` y se pasa `animate(objetivos, parámetros)` con nombres de propiedad distintos. Copiar un ejemplo antiguo sin revisar la versión produce animaciones que no arrancan. El nombre del paquete en el registro es `animejs`, y el sitio oficial usa el dominio `animejs.com`.
