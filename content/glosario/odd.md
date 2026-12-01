---
titulo: "ODD"
resumen: "Flujo de trabajo para agentes de código: siete pasos, un documento por funcionalidad y tareas registradas antes de escribir."
categoria: concepto
tags: ["backend", "tests"]
alias: ["Organic Driven Development"]
relacionados: [agente, sdd, tdd, engram, metodologias-de-desarrollo, skill]
fuentes: [https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/usage.md, https://github.com/Gentleman-Programming/gentle-ai, https://cursosdesarrolloweb.com/articulos/organic-driven-development-odd/]
autoenlace: true
---

## Definición

ODD (*Organic Driven Development*) es el flujo de trabajo por defecto de Gentle AI: una guía para que un agente de código organice cada petición, no una metodología de equipo ni una ceremonia nueva. La documentación describe siete pasos: Authorize, Explore, Resolve uncertainty, Classify, Track before the first write, Implement task by task y Close. No añade CLI propia, motor de estado ni planificación obligatoria: es una guía compartida para el agente.

## Por qué importa

Porque decide cuándo hace falta dejar una huella durable. El tamaño del trabajo no se decide contando ficheros, comandos o tests: se considera pequeño lo que se podría reanudar con la petición original más `git diff`. Solo se marca como grande lo que no pasa esa prueba. Así un cambio trivial no genera documentación y uno arriesgado deja rastro.

## Ejemplo

```text
odd/tasks/nueva-regla-de-pago.md
## Specs  -> S1 cita literal del usuario
## Tasks  -> T1 · S1 · ruta · commit
## Log    -> L1 = petición original
```

Un documento por funcionalidad, con esas tres secciones en orden fijo. Si Engram está disponible, el topic `odd/<feature>/tasks` replica el documento vigente; las escrituras no son atómicas y hay que releer ambas copias.

## Se confunde con

Con una filosofía organicista o con una oposición a cascada y Scrum: la expansión *Organic Driven Development* se usa para nombrarlo, pero la documentación oficial no desarrolla esa metáfora ni presenta ODD como alternativa a esos marcos. Tampoco con SDD: Gentle AI retiró su flujo SDD anterior en v4.0.0 y ODD ocupa su lugar. El test-first es la regla por defecto cuando hay un test determinista y un resultado esperado claro; si no aplica, se explica la excepción.
