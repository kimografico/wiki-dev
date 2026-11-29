---
titulo: Anotar tareas con /todo
resumen: >-
  `/todo` añade tareas a `TO-DO.md` desde Telegram, sin pasar por la IA ni
  crear una entrada de la wiki.
apartado: todo
---

## Anotar tareas con `/todo`

El bot sirve para apuntar tareas en `TO-DO.md`, sin crear una entrada de la
wiki. Envía `/todo` seguido de lo que quieres recordar:

```text
/todo añadir una nueva sección
```

Eso añade `- añadir una nueva sección` al final de `TO-DO.md`. Puedes poner
varias tareas en un mismo mensaje, una por línea:

```text
/todo
tarea 1
tarea2
otra tarea
```

## El recorrido de una anotación con `/todo`

```mermaid
flowchart LR
  U["Envías /todo<br/>con una o más tareas"] --> W["El bot escribe cada línea<br/>en TO-DO.md"]
  W --> V{"¿Se guarda<br/>el cambio?"}
  V -->|" Sí "| OK["Recibes una confirmación<br/>en Telegram"]
  V -->|" No "| KO["Recibes un aviso<br/>en Telegram"]

  classDef telegram fill:#26A5E4,stroke:#0088cc,stroke-width:2px,color:#ffffff
  class U,OK,KO telegram

  linkStyle 2 stroke:#16a34a,stroke-width:2.5px,color:#16a34a
  linkStyle 3 stroke:#dc2626,stroke-width:2.5px,color:#dc2626
```

Cada línea se añade como un elemento distinto. En este comando no interviene la
IA: el bot escribe las líneas y confirma el resultado en el chat.
