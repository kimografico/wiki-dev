---
titulo: "Deduplicación"
resumen: "Quitar copias redundantes. En npm, reordenar node_modules para que varias dependencias compartan una sola copia; no cambia versiones."
categoria: concepto
tags: ["terminal"]
alias: ["dedupe", "deduplicar", "npm dedupe"]
relacionados: [npm, lockfile, dependencia, paquete]
fuentes: [https://docs.npmjs.com/cli/v11/commands/npm-dedupe, https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json]
autoenlace: true
---

## Definición

Deduplicar es quitar copias redundantes de un mismo dato o artefacto. En el ecosistema npm, `npm dedupe` recorre el árbol de `node_modules` y trata de simplificarlo moviendo dependencias hacia arriba para que varios paquetes compartan una sola instalación. No descarga módulos nuevos, actúa sobre todo el árbol y no toca los rangos que `package.json` declara para las dependencias directas.

## Por qué importa

Sin deduplicación, dos paquetes que piden la misma versión de una dependencia pueden acabar con dos copias idénticas en ramas distintas del árbol: más disco, más tiempo de instalación y, cuando el paquete guarda estado en el módulo, dos instancias que no comparten nada. Ejecutarlo tras mover dependencias o al revisar un árbol inflado reduce el ruido sin cambiar qué versiones se usan. Pero conviene saber qué no hace: para subir versiones se usa `npm update --save`, y para retirar lo que ya no está declarado, `npm prune`.

## Ejemplo

```bash
npm dedupe            # reestructura el árbol instalado
npm find-dupes        # equivale a npm dedupe --dry-run
npm dedupe --dry-run  # muestra lo que haría sin escribir
```

Tras la operación, el `package-lock.json` refleja el árbol resultante: ese archivo registra la resolución exacta y es lo que se versiona para que otra máquina instale lo mismo.

## Se confunde con

- **Actualizar**: deduplicar reordena copias ya instaladas; actualizar cambia los rangos de `package.json` y las versiones resueltas.
- **El lockfile**: el lockfile describe el árbol para poder reproducirlo; la deduplicación lo modifica al reestructurarlo. Quien confunde ambos cree que ha actualizado algo cuando solo ha cambiado la forma.
- **Deduplicación de datos**: aquí se habla de paquetes en disco; en una base de datos, deduplicar significa fusionar registros repetidos. Comparten la idea de «una sola copia», que es la que sostiene el principio de fuente de verdad.
