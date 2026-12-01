---
titulo: "Engram"
resumen: "Herramienta local de memoria para agentes de IA: un binario Go con SQLite y FTS5, accesible por CLI, HTTP, MCP y TUI."
categoria: herramienta
tags: ["backend", "terminal"]
alias: []
relacionados: [agente, mcp, base-de-conocimiento, skill, odd, prompt]
fuentes: [https://github.com/Gentleman-Programming/engram, https://en.wikipedia.org/wiki/Engram_(neuropsychology)]
autoenlace: true
alternativas: []
web: https://github.com/Gentleman-Programming/engram
---

## Qué es

Engram es una herramienta de memoria persistente para agentes de IA del proyecto Gentleman Programming. Se distribuye como un único binario en Go con SQLite y búsqueda de texto completo FTS5; la base vive por defecto en `~/.engram/engram.db` y puede moverse con `ENGRAM_DATA_DIR`. No necesita Node.js, Python ni Docker. El nombre viene de la neurociencia: un engrama es la huella física de un recuerdo, término acuñado por Richard Semon en 1904.

Tiene cuatro superficies: CLI, API HTTP local, servidor MCP por stdio y una interfaz de terminal (`engram tui`). La SQLite local es la autoridad: Git Sync exporta fragmentos comprimidos portables y Engram Cloud ofrece replicación opcional por proyecto.

## Para qué sirve

Para que un agente recupere en una sesión nueva las decisiones y el contexto que aprendió en otra, sin repetir instrucciones ni llenar la ventana de contexto. La convención de uso pide orientarse antes de escribir, buscar antes de repetir, recuperar la información de forma progresiva, guardar lo significativo con `mem_save`, usar una `topic_key` estable, dejar `mem_session_summary` al cerrar y recuperarse tras una compactación.

## Cuándo usarla

Cuando el trabajo con agentes se reparte entre sesiones y conviene conservar decisiones técnicas, patrones del proyecto y errores ya resueltos. Encaja con flujos que usan MCP: `engram setup <agente>` escribe la configuración para el cliente correspondiente y el README lista los agentes admitidos, entre ellos Claude Code, OpenCode, Cursor y Windsurf. Para el modo stdio no hace falta mantener un servidor arrancado.

## Cuándo no

Cuando el proyecto es corto, un único chat resuelve el trabajo o la documentación ya vive en un repositorio y basta con leerla. Tampoco aporta nada si el equipo no revisa lo que se guarda: una memoria mal mantenida se convierte en ruido que el agente repite. No es la memoria del modelo, sino un almacén externo que hay que consultar, y no sustituye a la revisión humana ni a un sistema de permisos.

## Ejemplo

```bash
brew install gentleman-programming/tap/engram
engram setup <agente>
engram tui
```

Se instala con Homebrew o con los binarios de GitHub Releases; no se instala con npm. En flujos como ODD, el topic `odd/<feature>/tasks` sirve de espejo del documento de tareas vigente; como las escrituras no son atómicas, conviene releer ambas copias antes de continuar.

## Matices

La búsqueda documentada es de texto completo (FTS5): no des por hecho que haya embeddings o búsqueda vectorial sin verificarlo. El número de herramientas MCP y de agentes compatibles crece con cada versión, así que conviene consultar el README vigente. El código está bajo licencia MIT y el proyecto declara la marca Engram del autor.
