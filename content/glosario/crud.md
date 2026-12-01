---
titulo: "CRUD"
resumen: "Las cuatro operaciones básicas sobre datos guardados —crear, leer, actualizar y borrar— y por qué no equivalen a una API REST."
categoria: datos-api
tags: ["backend", "nivel-0"]
alias: ["Create Read Update Delete"]
relacionados: [rest, metodos-http, api, entidad]
fuentes: ["https://en.wikipedia.org/wiki/Create,_read,_update_and_delete", https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods]
autoenlace: true
---

## Definición

CRUD son las iniciales de *create*, *read*, *update* y *delete*: las cuatro operaciones mínimas sobre un almacén de datos, sea una tabla SQL, una colección de documentos o un archivo. El acrónimo nombra las operaciones, no una tecnología ni un estilo de arquitectura. En SQL se corresponden con `INSERT`, `SELECT`, `UPDATE` y `DELETE`; en una API HTTP, con convenciones sobre `POST`, `GET`, `PUT` o `PATCH`, y `DELETE`.

## Por qué importa

Porque da un vocabulario común para hablar de una funcionalidad sin enumerar cada pantalla. Decir «falta el CRUD de facturas» resume una tabla y varios endpoints. También sirve para auditar lo que no está: una pantalla que crea y lista pero no permite editar ni borrar deja el ciclo a medias, y eso suele descubrirse tarde. Evita además el error inverso: creer que con cuatro verbos ya hay un sistema diseñado. Las reglas de negocio, los permisos y las validaciones no salen del acrónimo.

## Ejemplo

```http
GET    /facturas       lista      (read)
GET    /facturas/42    detalle    (read)
POST   /facturas       crear      (create)
PATCH  /facturas/42    modificar  (update)
DELETE /facturas/42    borrar     (delete)
```

`PATCH` modifica campos concretos; `PUT` reemplaza la representación completa del recurso. La tabla refleja una convención extendida, no una obligación: el CRUD es el conjunto de operaciones, y cada API elige cómo exponerlas.

## Se confunde con

- **REST**: REST describe cómo se organizan recursos, direcciones y métodos. Hay API REST que no son un CRUD —un inicio de sesión, una búsqueda, un webhook— y CRUD expuesto sin ninguna disciplina REST.
- **La capa de persistencia**: el CRUD son las operaciones; la tabla, el ORM o el repositorio son el mecanismo que las ejecuta. Un repositorio puede ofrecer un CRUD y aun así esconder consultas mucho más complejas.
- **BREAD**: una variante que añade *browse*, el listado paginado, porque *read* suele referirse a un registro concreto y el listado merece nombre propio.
