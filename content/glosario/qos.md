---
fecha: 2026-12-02
titulo: "QoS"
resumen: "Nivel de garantía de entrega de un mensaje entre emisor y receptor en MQTT; tres grados con costes distintos."
categoria: datos-api
tags: ["backend"]
alias: ["Quality of Service", "calidad de servicio"]
relacionados: [mqtt, broker, iot, api]
fuentes:
  - "https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html"
  - "https://www.hivemq.com/blog/mqtt-essentials-part-6-mqtt-quality-of-service-levels/"
autoenlace: true
terminoEn: "Quality of Service"
---

## Definición

QoS (*Quality of Service*, calidad de servicio) es el nivel de garantía de entrega de un mensaje entre un emisor y un receptor. MQTT define tres: **0**, *at most once*, llega una vez o no llega; **1**, *at least once*, llega seguro pero puede duplicarse; y **2**, *exactly once*, llega una sola vez mediante un intercambio de cuatro pasos. La garantía es por tramo: el nivel efectivo hacia el suscriptor es el menor entre publicación y suscripción (*downgrade*); no garantiza orden de procesamiento en la aplicación.

## Por qué importa

La elección afecta a coste y corrección. Para telemetría, QoS 0 basta; para una orden, QoS 1 exige identificador y deduplicación; para facturación, QoS 2 evita cargos duplicados. Más nivel implica más ida y vuelta, estado y latencia. Los mensajes QoS 1 y 2 solo se encolan para clientes desconectados si hay sesión persistente.

## Ejemplo

```js
cliente.publish(
  "planta/bomba-3/parada",
  JSON.stringify({ id: 42, accion: "parar" }),
  { qos: 1 },
);
```

Si se pierde la confirmación, el mensaje puede publicarse dos veces. El campo `id` permite que el receptor descarte el duplicado antes de actuar.

## Se confunde con

- **SLA**: acuerdo entre proveedor y cliente sobre disponibilidad o tiempos; QoS es una garantía concreta del protocolo por mensaje.
- **Prioridad**: decide qué mensaje se atiende antes; no dice si se entregará o se duplicará.
- **Exactly once de QoS 2**: cubre el flujo MQTT entre dos extremos, no evita que una aplicación reprocese un trabajo tras un fallo propio.
