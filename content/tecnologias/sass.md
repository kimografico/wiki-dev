---
fecha: 2026-12-02
titulo: "Sass"
resumen: "Preprocesador de CSS que añade variables, anidamiento, mixins y módulos; SCSS es su sintaxis más usada."
categoria: estilos
tags: ["frontend"]
alias: ["SCSS"]
relacionados: [css, preprocesador, tailwindcss, bootstrap]
fuentes:
  - "https://sass-lang.com/documentation/"
  - "https://sass-lang.com/documentation/syntax/"
autoenlace: true
alternativas: [css, tailwindcss]
web: "https://sass-lang.com"
---

## Qué es

Sass (*Syntactically Awesome Style Sheets*) es un preprocesador de CSS: se escribe en un archivo con más expresividad y se compila a CSS plano antes de llegar al navegador. Tiene dos sintaxis. **SCSS** usa llaves y punto y coma, igual que CSS, y se guarda en `.scss`; la sintaxis indentada, en `.sass`, prescinde de llaves y usa la sangría. SCSS no es un lenguaje aparte de Sass: es su forma más extendida, y por eso los dos nombres se usan casi como sinónimos.

## Para qué sirve

Organiza hojas de estilo grandes sin repetir valores. Las variables guardan colores y espaciados, el anidamiento agrupa reglas relacionadas, los *mixins* encapsulan bloques reutilizables y `@use` reparte el código en módulos con dependencias explícitas. También permite generar variantes con bucles y funciones, algo que en CSS puro exige escribir cada regla. El resultado sigue siendo CSS estándar, así que el navegador no necesita saber que existió Sass.

## Cuándo usarla

Cuando el proyecto mantiene CSS propio y crece hasta necesitar tokens, componentes y convenciones compartidas. Encaja si el equipo ya conoce Sass o si una herramienta de build —Vite, webpack, Astro— lo compila sin fricción. Es una buena opción para bibliotecas de componentes que exportan estilos personalizables.

## Cuándo no

Si el proyecto usa utilidades de **Tailwind CSS**, añadir Sass suele duplicar capas: los tokens ya viven en la configuración y las clases se componen en el marcado. Si el CSS es pequeño, el anidamiento nativo y las variables de CSS cubren la necesidad sin una dependencia más. Y si el equipo no domina el preprocesador, el anidamiento profundo produce selectores difíciles de sobrescribir.

## Ejemplo

```scss
$radio: 0.5rem;

@mixin boton($fondo) {
  padding: 0.5rem 1rem;
  border-radius: $radio;
  background: $fondo;

  &:hover {
    filter: brightness(1.1);
  }
}

.accion {
  @include boton(#245);
}
```

La compilación sustituye `$radio` por su valor y expande el *mixin* dentro de `.accion`; el CSS final contiene las declaraciones, no las variables ni el `@include`.

## Alternativas

| Opción | Qué aporta | Cuándo conviene |
| ------ | ---------- | --------------- |
| CSS plano | Variables, anidamiento y funciones nativas | Proyectos pequeños o equipos que evitan dependencias |
| Tailwind CSS | Utilidades y tokens en el marcado | Sistemas de diseño basados en clases atómicas |

Sass y Tailwind no son excluyentes: un proyecto puede usar Tailwind y reservar SCSS para estilos globales que no encajan en utilidades, siempre que el equipo acuerde dónde va cada cosa.
