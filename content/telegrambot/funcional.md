---
titulo: TelegramBot
resumen: >-
  El bot permite proponer una nueva entrada a la wiki desde un chat, sin tener
  que editar archivos ni conocer cómo está construido el sitio.
apartado: funcional
---

## Qué puedes pedirle

Puedes enviar el concepto que quieres incorporar y añadir detalles sobre lo que
te gustaría ver en la explicación. Estas son las dos acciones que admite el bot:

```text
/add closure con ejemplos en JavaScript y Python
/todo añadir una nueva sección
```

Sustituye el texto que sigue al comando por lo que quieras pedir. El bot se
ocupa de preparar una propuesta con la estructura de la wiki. No es un
asistente de preguntas y respuestas: con `/add` crea entradas nuevas y con
`/todo` apunta tareas en `TO-DO.md`.

## Iniciar el bot

Envía `/start` al bot para recibir las instrucciones. Después ya puedes escribir
uno de los dos comandos anteriores.

## Quién puede usarlo

Por seguridad, el bot solo procesa mensajes de la cuenta autorizada para este
proyecto. Los mensajes de otras cuentas se ignoran.
