---
fecha: 2026-12-02
titulo: "IoT"
resumen: "Red de objetos físicos con sensores, procesamiento y software que envían y reciben datos por una red."
categoria: concepto
tags: []
alias: ["Internet of Things"]
relacionados: [api, microservicio, websockets, ciberseguridad]
fuentes: ["https://en.wikipedia.org/wiki/Internet_of_things"]
autoenlace: true
terminoEn: "Internet of Things"
---

## Definición

IoT (*Internet of Things*, «internet de las cosas») designa objetos físicos que incorporan sensores, capacidad de procesamiento y software para conectarse a una red e intercambiar datos. La conexión no exige Internet público: basta una red privada o un *gateway* que traduzca protocolos. Un termómetro que envía lecturas y una nevera que registra su temperatura entran en esta categoría.

## Por qué importa

El valor no está en el dispositivo aislado, sino en el flujo: medir, enviar, interpretar y actuar. Permite mantenimiento preventivo, hogares automatizados y fábricas que ajustan su producción. También cambia el diseño: hay que considerar consumo energético, conectividad intermitente, actualizaciones remotas y permisos sobre los datos.

## Ejemplo

Un sensor publica una lectura en una API y el servidor decide si dispara una alerta:

```js
// sensor.js (Node.js)
const lectura = { dispositivo: "sensor-01", temperatura: 21.4 };

await fetch("https://ejemplo.local/api/lecturas", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(lectura),
});
```

La API puede notificar cambios a otros consumidores mediante WebSockets.

## Se confunde con

- **Sistemas embebidos**: son sistemas de computación dedicados dentro de un dispositivo; IoT añade la conexión y el intercambio de datos. Todo IoT usa componentes embebidos, pero no todo sistema embebido es IoT.
- **IIoT** (*Industrial Internet of Things*): es el uso de IoT en entornos industriales, con requisitos más estrictos de fiabilidad y seguridad.
- **WebSockets**: es una forma de transportar datos, no el concepto IoT. Un dispositivo puede usar MQTT, HTTP, WebSockets u otros protocolos.
