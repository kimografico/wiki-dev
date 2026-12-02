---
fecha: 2026-12-02
titulo: "IIoT"
resumen: "Uso de IoT en entornos industriales para conectar máquinas, sensores y sistemas con requisitos altos de fiabilidad y seguridad."
categoria: concepto
tags: []
alias: ["Industrial Internet of Things", "Internet industrial de las cosas"]
relacionados: [iot, mqtt, gateway, ciberseguridad]
fuentes: ["https://en.wikipedia.org/wiki/Internet_of_things"]
autoenlace: true
terminoEn: "Industrial Internet of Things"
---

## Definición

IIoT (*Industrial Internet of Things*, internet industrial de las cosas) es la aplicación de IoT en fábricas, energía, transporte y otros entornos industriales. Conecta sensores, máquinas y sistemas de control para supervisar procesos, detectar fallos y optimizar operaciones. A diferencia de un IoT doméstico, suele exigir alta disponibilidad, tiempos de respuesta predecibles y cumplimiento estricto de normas de seguridad.

## Por qué importa

En industria, un fallo puede parar una línea de producción o crear riesgos físicos. IIoT permite mantenimiento predictivo, trazabilidad de materiales y control de calidad en tiempo real. También obliga a integrar tecnologías distintas: redes privadas, protocolos industriales y sistemas heredados. Planificar bien evita riesgos y reduce costes.

## Ejemplo

Un sensor mide vibración en una bomba y envía la lectura a una API que registra alertas:

```js
const lectura = { equipo: "bomba-3", vibracion: 2.8 };

await fetch("https://planta.local/api/sensores", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(lectura),
});
```

Si la vibración supera un umbral, el sistema puede detener la bomba o avisar al personal.

## Se confunde con

- **IoT**: es el concepto general de objetos conectados; IIoT es un subconjunto para entornos industriales.
- **Sistemas embebidos**: viven dentro del equipo industrial; IIoT añade conectividad y análisis.
- **Automatización industrial tradicional**: usa señales y control local; IIoT integra datos en redes y sistemas de gestión, sin reemplazar necesariamente el control en tiempo real.
