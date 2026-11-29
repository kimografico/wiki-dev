---
titulo: Cómo se procesa un alta
resumen: >-
  Telegram recibe la petición; un Worker la autoriza y GitHub Actions se encarga
  de generar, comprobar y subir la nueva entrada.
apartado: tecnico
---

## Componentes

- **Telegram** entrega cada mensaje del bot `@KimoWiki_Bot` al webhook del
  proyecto.
- **Cloudflare Worker** atiende solo `POST /webhook`. Comprueba el secreto que
  Telegram añade a la petición, descarta los mensajes de otras cuentas, resuelve
  `/start` y elige el workflow: `add-concept.yml` para `/add` o texto libre y
  `add-todo.yml` para `/todo`, con el texto y el chat de notificación. No llama
  al modelo: solo despacha el trabajo.
- **GitHub Actions** ejecuta `add-concept.yml`. Hace el checkout con el PAT,
  instala las dependencias y ejecuta `scripts/add-concept.ts`.
- **El script** construye el contexto con las plantillas, los enums y los slugs
  que ya existen en el repositorio, pide la entrada a Gemini, la escribe y la
  valida antes de darla por buena. Si algo falla, reintenta con el modelo
  alterno.
- **El workflow** aplica Prettier y ejecuta las comprobaciones del proyecto. Solo
  si todas pasan hace commit y push.
- **El workflow de TODO** —`add-todo.yml`— es el camino paralelo sin IA: ejecuta
  `scripts/add-todo.ts`, que añade una línea `- <tarea>` por cada línea no vacía
  del mensaje a `TO-DO.md`, y hace commit y push con el PAT.
- **El repositorio** recibe un único archivo nuevo en `content/`. El push activa
  por separado `ci.yml` y `deploy.yml`, que publican el sitio en GitHub Pages.

## Flujo completo

El Worker responde a Telegram en cuanto GitHub acepta el inicio del workflow; la
confirmación final la envía el propio workflow cuando termina. El diagrama separa
las tres fases y muestra qué credencial interviene en cada salto.

```mermaid
flowchart TD
  U["Usuario autorizado<br/>/add concepto"] --> TG["Telegram<br/>@KimoWiki_Bot"]

  subgraph Worker["Cloudflare Worker"]
    TG --> VAL{"POST<br/>/webhook +<br/>Validaciones"}
    VAL --> DISP["workflow_dispatch<br/>(prompt + chat_id)"]
  end

  DISP --> OK204["204 Aceptado"]
  DISP --> DISPERR["Aviso: no se pudo lanzar<br/>el workflow"]

  OK204 --> ACK["Acuse inicial<br/>en Telegram"]
  ACK --> CO["Checkout + npm ci<br/>y prompt con contexto"]

  subgraph Actions["GitHub Actions"]
    CO --> GEN["Gemini genera JSON<br/>{coleccion, slug, contenido}"]
    GEN --> CHK{"¿JSON, validación<br/>y checks pasan?"}
    CHK --> PUSH["Commit y push a main"]
    CHK --> LEFT{"¿Quedan intentos?"}
    LEFT -->|"SI"| RETRY["Espera 30 s, cambia modelo<br/>y reintenta con el error"]
    RETRY --> GEN
    LEFT -->|"NO"| FAIL["Registrar error"]
  end

  FAIL --> NFAIL["Notificación de fallo<br/>en Telegram"]
  PUSH --> NOK["Notificación de éxito<br/>en Telegram"]
  NOK --> CI["ci.yml y deploy.yml"]
  CI --> PAGES["Publicación en GitHub Pages"]

  classDef telegram fill:#26A5E4,stroke:#0088cc,stroke-width:2px,color:#ffffff
  classDef okbox fill:#16a34a,stroke:#15803d,stroke-width:2px,color:#ffffff
  classDef errbox fill:#dc2626,stroke:#b91c1c,stroke-width:2px,color:#ffffff
  classDef darkblue fill:#1e3a8a,stroke:#172554,stroke-width:2px,color:#ffffff

  class TG,ACK,NOK telegram
  class OK204 okbox
  class DISPERR,NFAIL errbox
  class GEN darkblue

  linkStyle 3 stroke:#16a34a,stroke-width:2.5px,color:#16a34a
  linkStyle 4 stroke:#dc2626,stroke-width:2.5px,color:#dc2626
  linkStyle 9 stroke:#16a34a,stroke-width:2.5px,color:#16a34a
  linkStyle 10 stroke:#dc2626,stroke-width:2.5px,color:#dc2626
  linkStyle 13 stroke:#dc2626,stroke-width:2.5px,color:#dc2626
  linkStyle 14 stroke:#dc2626,stroke-width:2.5px,color:#dc2626
```

La notificación de éxito sale al hacer el push, no cuando termina el despliegue;
por eso el enlace puede tardar un momento en abrir la entrada publicada.

## Qué responde el webhook

| Situación | Respuesta del Worker |
| --- | --- |
| Petición que no es `POST /webhook` | `404 No encontrado` |
| Falta el encabezado secreto o no coincide | `401 No autorizado` |
| El cuerpo no es JSON | `400 Petición inválida` |
| Mensaje sin texto o de otra cuenta | `200` sin respuesta: se ignora |
| `/start` | Instrucciones de uso |
| `/add` sin concepto, o texto vacío | Aviso de que falta el concepto |
| `/todo` sin texto | Aviso de que falta la tarea |
| GitHub rechaza el `workflow_dispatch` | Aviso para revisar los logs de Actions |
| GitHub acepta el workflow | Acuse inicial; el workflow sigue por su cuenta |

El prefijo `/add` es opcional y también se acepta como `/add@nombre_del_bot`.
Todo lo demás se toma como el concepto solicitado, salvo `/todo`, que tiene su
propio workflow. A los mensajes de cuentas no autorizadas se les contesta `200`
sin enviar nada, para no revelar que el bot existe.

## Comando `/todo`

`/todo` no pasa por Gemini. El Worker envía el texto restante al input `todo` de
`add-todo.yml`, un workflow independiente de `add-concept.yml`: no instala
dependencias ni valida contenido. El script `scripts/add-todo.ts` divide el texto
por saltos de línea, ignora las líneas vacías y escribe una entrada `- <tarea>`
por línea al final de `TO-DO.md`. El texto viaja en la variable de entorno
`TODO`, sin interpolarlo en el shell, y el workflow hace commit y push con el
mismo PAT. La notificación de éxito o fallo sigue el mismo patrón que en el alta
de conceptos.

## Generación y validación

El script construye un *system prompt* con las plantillas de
`specs/plantillas`, los enums de `src/lib/content/esquemas.ts` (colecciones,
categorías, etiquetas y secciones obligatorias) y los slugs que ya existen en
`content/`. El esquema no va escrito a mano en el prompt: se lee del checkout
para que no se desincronice.

Después pide a Gemini una respuesta JSON con `{ coleccion, slug, contenido }`.
El modelo decide la colección, la categoría y las etiquetas; el usuario solo
describe el concepto. La llamada usa `GEMINI_API_KEY` (el secreto `LLM_API_KEY`
se expone con ese nombre en el paso) y fuerza una respuesta JSON.

Antes de aceptar la propuesta, el script comprueba que la colección exista, que
el slug sea kebab-case de hasta 64 caracteres y que el archivo no exista; luego
escribe el `.md` con la fecha de alta (`fecha: YYYY-MM-DD`) inyectada por el
script, no por el modelo, y ejecuta el validador de contenido del repositorio.
Si la propuesta no pasa estos controles, descarta el archivo cuando llegó a
escribirlo, espera 30 segundos y reintenta con el otro modelo
(`gemini-3.8-flash` y `gemini-3.6-flash` alternados), pasando el error anterior
como contexto. Hay cuatro intentos como máximo. Si se agotan, deja el último
error en `ERROR_FILE`, el job termina con error y no hay commit.

## Comprobaciones y publicación

Cuando el script termina, el workflow pasa Prettier al archivo generado y
ejecuta `check`, `lint`, `format:check`, `validate` y `build`. Un fallo en
cualquiera de estos pasos detiene el job sin hacer push.

Si todo pasa, el workflow hace commit con el autor `wiki-dev-kimo-ia-bot` y sube
el cambio a `main` con el PAT. Ese push activa por separado `ci.yml` y
`deploy.yml`; el alta no espera a que termine el despliegue para notificar.

La notificación de éxito incluye `coleccion/slug`, la categoría, el enlace a la
entrada y el aviso de que la publicación se completa en breve. La de fallo
incluye el último error disponible (si `add-concept.ts`
llegó a escribir `ERROR_FILE`), el enlace a la ejecución y si el cambio llegó a
subirse a `main`. Si no se subió, recuerda que no se ha publicado ningún cambio
y pide resolver el error e intentarlo de nuevo. Ambas se omiten si no hay
`chat_id` o `TELEGRAM_BOT_TOKEN`.

## Autorización y credenciales

La autorización tiene tres capas: el Worker solo atiende `POST /webhook`, exige
el encabezado `X-Telegram-Bot-Api-Secret-Token` con el valor de
`TELEGRAM_SECRET` (comparado en tiempo constante) y procesa únicamente los
mensajes cuyo `from.id` coincide con `TELEGRAM_ALLOWED_USER_ID`.

| Secreto o configuración | Dónde vive | Uso |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Worker y GitHub Secrets | Enviar mensajes con la Bot API (`sendMessage`), desde el Worker y desde las notificaciones del workflow |
| `TELEGRAM_SECRET` | Worker | Validar el encabezado secreto que Telegram añade al webhook |
| `TELEGRAM_ALLOWED_USER_ID` | Config del Worker (no secreta) | Único `from.id` autorizado |
| `GITHUB_REPO` | Config del Worker (no secreta) | Repositorio `owner/repo` al que se lanza el workflow |
| `GITHUB_TOKEN` | Worker | Autenticar el `workflow_dispatch` en la API de GitHub; es el mismo PAT que `ADD_CONCEPT_TOKEN` |
| `ADD_CONCEPT_TOKEN` | GitHub Secrets | Hacer el checkout y el push a `main` |
| `LLM_API_KEY` | GitHub Secrets | Llamar a Gemini; el paso lo expone como `GEMINI_API_KEY` |

El PAT se guarda con dos nombres porque lo usan dos sistemas distintos:
`ADD_CONCEPT_TOKEN` en GitHub Actions y `GITHUB_TOKEN` en el Worker. Ese
`GITHUB_TOKEN` del Worker no es el token automático de Actions: los push hechos
con el token automático no disparan otros workflows, así que `ci.yml` y
`deploy.yml` no se ejecutarían. La clave de Gemini nunca llega al Worker ni al
repositorio: solo existe en GitHub Secrets y se usa durante el paso de
generación.
