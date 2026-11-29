---
titulo: "Códigos HTTP"
resumen: "Números de tres cifras que indican el resultado de una petición: 1xx informativo, 2xx éxito, 3xx redirección, 4xx error del cliente y 5xx error del servidor."
categoria: datos-api
tags: ["nivel-0","backend"]
alias: ["códigos de estado HTTP"]
relacionados: [metodos-http, cabeceras-http, cors, api, query]
fuentes:
  - "https://developer.mozilla.org/es/docs/Web/HTTP/Status"
  - "https://www.rfc-editor.org/rfc/rfc9110.html#section-15"
  - "https://www.rfc-editor.org/rfc/rfc6585.html#section-4"
  - "https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml"
autoenlace: true
---

## Definición

Los códigos HTTP son números de tres cifras que indican el resultado de una petición. La primera cifra da la familia: 1xx informativo, 2xx éxito, 3xx redirección, 4xx error del cliente, 5xx error del servidor.

## Por qué importa

La familia orienta antes de leer el cuerpo: 4xx invita a revisar la petición; 5xx, a mirar el servidor.

## Los códigos más habituales

| Código | Lectura rápida |
|---|---|
| `200 OK` | Correcto |
| `201 Created` | Recurso creado |
| `204 No Content` | Correcto, sin cuerpo |
| `301` / `302` | Cambio permanente / temporal |
| `304 Not Modified` | Sin cambios, usa caché |
| `400 Bad Request` | Sintaxis inválida |
| `401 Unauthorized` | Credenciales ausentes |
| `403 Forbidden` | Sin permisos |
| `404 Not Found` | Recurso no encontrado |
| `405 Method Not Allowed` | Método no admitido |
| `409 Conflict` | Conflicto de estado |
| `422 Unprocessable Content` | Datos no válidos |
| `429 Too Many Requests` | Límite de peticiones |
| `500 Internal Server Error` | Error del servidor |
| `502 Bad Gateway` | Respuesta inválida del origen |
| `503 Service Unavailable` | No disponible ahora |

El registro es extensible: un código desconocido se interpreta por su familia. Las palabras de motivo son recomendaciones.

## Ejemplo

```http
HTTP/1.1 422 Unprocessable Content

{"error":"email no válido"}
```

Sintaxis correcta, datos no válidos.

## Se confunde con

Con los Métodos HTTP: el método dice qué se hace; el código, qué pasó. 401 exige credenciales; 403 deniega el permiso. 404 habla del recurso; 405, del método. Una respuesta 500 significa que hubo respuesta; sin respuesta hay un fallo de transporte, no un código HTTP.
