---
fecha: 2026-12-02
titulo: "MQTT"
resumen: "Protocolo ligero de publicación y suscripción, con un broker central, pensado para dispositivos con poca potencia y redes inestables."
categoria: datos-api
tags: ["backend"]
alias: ["Message Queuing Telemetry Transport"]
relacionados: [iot, iiot, websockets, api]
fuentes:
  - "https://mqtt.org/"
  - "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"
autoenlace: true
terminoEn: "Message Queuing Telemetry Transport"
---

## Definición

MQTT (*Message Queuing Telemetry Transport*) es un protocolo de mensajería basado en publicación y suscripción. Los clientes no se hablan entre sí: publican mensajes en un *broker* central (el servidor que recibe y reparte), etiquetados con un tema (*topic*), y el broker los entrega a quienes se han suscrito a ese tema o a un patrón que lo cubre. Funciona sobre TCP/IP y también puede viajar sobre WebSockets.

## Por qué importa

Está pensado para dispositivos con poco ancho de banda, batería limitada o conexiones inestables. Sus mensajes tienen cabeceras mínimas y admite tres niveles de calidad de servicio (QoS 0, 1 y 2), mensajes retenidos y un «último testamento» que el broker publica si un cliente desaparece. Por eso se usa en **IoT** e **IIoT**: un sensor publica y varios consumidores —panel, base de datos, alerta— se suscriben sin conocerlo.

## Ejemplo

```js
import mqtt from "mqtt";

const cliente = mqtt.connect("mqtt://broker.ejemplo.local:1883");

cliente.on("connect", () => {
  cliente.subscribe("planta/bomba-3/vibracion");
});

cliente.on("message", (tema, carga) => {
  const lectura = JSON.parse(carga.toString());
  console.log(tema, lectura.valor);
});
```

Publicar es la operación simétrica: `cliente.publish(tema, JSON.stringify({ valor: 2.8 }), { qos: 1 })`. El tema es una ruta jerárquica separada por barras, no una URL.

## Se confunde con

- **HTTP**: MQTT no es petición y respuesta: el cliente publica en un tema y el broker reparte.
- **WebSockets**: el socket mantiene un canal abierto entre dos extremos; MQTT añade un broker, temas y niveles de entrega.
- **AMQP**: protocolo más pesado, orientado a colas empresariales; MQTT prioriza la ligereza.
