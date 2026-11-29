# Manual de mantenimiento de la wiki

Normas vigentes para mantener la app y su contenido. `spec-construccion.md` es el
registro histórico de cómo se construyó: sirve para rastrear decisiones, **no para
decidir qué hacer ahora**.

## Fuentes de verdad

| Qué | Dónde |
|-----|-------|
| Normas de contenido y publicación | Este archivo |
| Esquemas, colecciones, categorías y etiquetas | `src/lib/content/esquemas.ts` |
| Esqueletos de entrada | `specs/plantillas/` |
| Arquitectura del código | `specs/design-pattern.md` |
| Flujo y reglas de agentes/skills | `specs/agentes-y-skills.md` |
| Decisiones de construcción ya cerradas | `specs/spec-construccion.md` |

Si una norma antigua contradice este manual, manda este manual.

## Comandos

| Comando | Para qué |
|---------|----------|
| `npm run dev` | Servidor local (puerto 3000) |
| `npm run build` | Build estático |
| `npm run check` | Tipos y esquemas |
| `npm run lint` · `npm run format:check` | ESLint · Prettier |
| `npm run validate` | Esquema, slugs, referencias, enlaces, secciones y avisos de extensión |
| `npm run contexto` | Digest para agentes: reglas, plantillas e índice de `content/`; filtra con `-- término` |
| `npm run test:coverage` | Vitest: ≥ 90 % obligatorio, objetivo 95 % |

Antes de dar por terminado cualquier cambio: `check`, `lint`, `format:check`,
`validate` y `test:coverage` en verde. No se commitea ni se pushea sin orden
expresa del autor; los hooks de Husky no se saltan.

## Cómo se publica contenido

- Vía principal: agente `wiki-curator` (investiga, redacta, enlaza y revisa). El
  bot de Telegram solo crea entradas nuevas y no amplía: úsalo para capturar
  conceptos sencillos.
- **Prefiere ampliar** una entrada existente antes que crear otra.
- Toda entrada nueva debe tener su slug en `SECUENCIAS` de
  `src/lib/content/secuencias.ts`, en la posición editorial de su colección. El
  bot de Telegram lo añade al final automáticamente; el curador lo da de alta con
  `npm run alta-slug -- <coleccion> <slug>` (orden alfabético) antes de `npm run validate`.
- La entrada es un artículo autónomo en español: nunca formato pregunta/respuesta
  ni alusión a la conversación que la originó.
- `## Relacionados` y `## Mencionado en` los genera el layout: no se escriben.

## Extensión de las entradas

| Tipo | Objetivo de palabras |
|------|----------------------|
| Glosario | 150–250 |
| Tecnologías, paquetes, comparativas, patrones, IA, testing | 250–600 |

- El mínimo es **150 palabras en glosario y 250 en el resto**. `npm run validate`
  avisa de las entradas que no lo alcanzan, pero todavía **no falla**: hay contenido
  heredado por debajo del umbral. Las entradas nuevas sí deben cumplirlo.
- 600 es un objetivo de referencia, **no un límite**: los temas con más información
  pueden superarlo sin pedir excepción.
- Se cuentan las palabras del cuerpo Markdown (sin frontmatter; el código cuenta).

## Secciones obligatorias

| Colección | Secciones `##` |
|-----------|----------------|
| `glosario` | Definición · Por qué importa · Ejemplo · Se confunde con |
| `tecnologias` | Qué es · Para qué sirve · Cuándo usarla · Cuándo no · Ejemplo |
| `paquetes` | Qué es · Para qué sirve · Cuándo usarlo · Cuándo no · Ejemplo |
| `comparativas` | Contexto · Criterios · Cuándo elegir cada una · Ejemplos |
| `patrones` | Problema · Solución · Estructura · Ejemplo · Cuándo usarlo |
| `ia` | Qué es · Para qué sirve · Ejemplo · Limitaciones |
| `testing` | Qué es · Para qué sirve · Tipos de prueba · Ejemplo |

Se permiten secciones adicionales cuando ayudan a resolver la duda. La lista la
define `SECCIONES_OBLIGATORIAS` en `esquemas.ts`; cambiarla es un cambio de esquema.

### `Alternativas` es condicional

- Escríbela **solo si hay una alternativa real** que ayude a decidir. Si no,
  **omite el encabezado**: no la rellenes con frases del tipo «No hay una
  alternativa directa dentro del catálogo».
- Si la alternativa tiene entrada en la wiki, declara su slug en `alternativas`
  del frontmatter y explica la comparación en prosa en el cuerpo.
- Si hay dos o más alternativas directas sin comparativa, propón crearla.

### Conceptos compuestos

- Si cada concepto tiene entidad propia o suscita dudas distintas → **entradas
  separadas**.
- Si siempre se presentan juntos y la duda es la relación entre ellos → **ficha
  paraguas** con un `##` por concepto.
- Ejemplo: `testing/cucumber-gherkin` debe distinguir Cucumber (el ejecutor) de
  Gherkin (el lenguaje en que se escriben los escenarios).

## Frontmatter y redacción

- Slug global en kebab-case, sin acentos, singular y canónico; las siglas van en
  `alias`. No se renombran slugs: rompen menciones y marcas de aprendidas.
- `resumen` ≤ 200 caracteres; `categoria` y `tags` se leen de `esquemas.ts`, no se
  inventan. Usa `autoenlace: false` solo en palabras comunes que no deben enlazarse
  solas.
- Declara `relacionados` con slugs existentes y registra en `fuentes` la documentación
  oficial citada, sobre todo para datos sensibles al tiempo. Las entradas `bbva`
  pueden declarar origen interno en lugar de fuentes públicas.
- Español claro y orientado a junior: define el término al primer uso, sin relleno,
  con ejemplos ejecutables y su lenguaje en el bloque de código. Usa tablas para
  comparar.

## Cambios en el proyecto

- Para tocar esquemas, categorías o etiquetas usa `evolucionar-esquema`; para crear
  o ampliar entradas, las skills de contenido; para cambios de esquema, migra las
  entradas existentes.
- El código sigue `design-pattern.md`: comentarios de equivalencia Astro ↔ React,
  capa de contenido aislada, islas declaradas, accesibilidad AA.
- Los tests se escriben o ajustan **al cierre y a petición del autor** (skill
  `escribir-tests`); no tras cada cambio.

### Dependencias

- `package.json` declara **rangos** `^X.0.0`, nunca versiones fijadas. En los
  paquetes `0.x` el minor hace de major y se escribe `^0.Y.0` (por ejemplo
  `^0.9.0`). Así `npm audit fix` o `npm update` pueden absorber parches y minors
  sin editar el manifiesto.
- El lockfile es la fuente de verdad de la resolución exacta: se commitea y CI
  instala con `npm ci`. No se regenera de pasada.
- Si una dependencia transitiva está vulnerable, **primero se sube el padre** a
  una versión cuyo propio rango ya incluya la corrección; si basta con un minor,
  se sube ese minor. Los `overrides` son el último recurso: solo se usan si
  ningún padre ofrece la salida, y con la justificación en el cambio. En cuanto
  los padres declaran rangos compatibles, se quitan los overrides, se regenera
  el lockfile y `package.json` vuelve a quedar sin ellos.
  - Ejemplo ya resuelto: `katex` se corrigió subiendo `mermaid` a 12.x y
    `minimatch` subiendo `eslint` y `typescript-eslint`. No hicieron falta
    overrides.
  - Al subir un padre revisa también a sus consumidores: `astro-mermaid` pasó de
    2.1.0 a 2.2.1 porque su rango de peers no aceptaba Mermaid 12.
- Mantén `engines.node` acorde con el mínimo que exige el framework: hoy es
  `>=22.23.4`, que pide Astro 7.4.7; revísalo cada vez que suba Astro.
- Tras cualquier cambio de dependencias, `npm audit` debe quedar sin
  vulnerabilidades (o con la excepción documentada) y deben estar en verde
  `check`, `lint`, `format:check`, `validate`, `test:coverage` y `build`.
