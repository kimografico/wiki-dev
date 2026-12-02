---
fecha: 2026-12-02
titulo: "Broker"
resumen: "Intermediario que recibe mensajes publicados y los enruta a los suscriptores interesados, normalmente por tema, en un sistema de mensajería."
categoria: datos-api
tags: ["backend"]
alias: ["Message broker", "corredor de mensajes"]
relacionados: [mqtt, iot, api, microservicio]
fuentes:
  - "https://mqtt.org/faq/"
  - "https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html"
  - "https://www.rabbitmq.com/tutorials/amqp-concepts"
autoenlace: true
terminoEn: "Message broker"
---

## Definición

Un *broker* (corredor de mensajes) es un intermediario que recibe mensajes de quienes los publican y los enruta a los suscriptores interesados, normalmente por tema. No conoce a los suscriptores de antemano ni interpreta el contenido: el payload es opaco. En **MQTT** la especificación lo llama *Server*: acepta conexiones y publicaciones y reenvía cada mensaje según el filtro de tema.

## Por qué importa

Permite que emisor y receptor no se conozcan. Un sensor publica en un tema y el broker decide quién recibe una copia: un panel, una base de datos y una alerta pueden suscribirse sin que el sensor cambie. El broker centraliza permisos, mensajes retenidos y sesiones persistentes. Su caída corta la mensajería, por eso se despliega con alta disponibilidad. Conviene comprobar qué niveles de entrega soporta cada producto.

## Ejemplo

Con un broker local Mosquitto, un suscriptor y un publicador en dos terminales:

```bash
mosquitto_sub -h localhost -t 'planta/#'
mosquitto_pub -h localhost -t 'planta/bomba-3/vibracion' -m '2.8'
```

El comodín `#` captura todo lo que empiece por `planta/`. La publicación llega al suscriptor sin que el publicador sepa que existe.

## Se confunde con

- **Cola**: guarda mensajes para que normalmente un solo consumidor los procese. El broker enruta publicaciones a varios suscriptores, aunque los brokers de AMQP pueden contener colas.
- **Proxy**: reenvía peticiones a un servidor de destino; el broker reparte mensajes por tema.
- **Gateway**: concentra el acceso y traduce protocolos; el broker solo decide a qué suscriptores entregar cada mensaje.
