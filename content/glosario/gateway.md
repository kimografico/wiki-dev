---
fecha: 2026-12-02
titulo: "Gateway"
resumen: "Punto de una red que conecta dos entornos y traduce entre ellos; también, el punto de entrada único a varios servicios."
categoria: datos-api
tags: ["backend"]
alias: ["Puerta de enlace"]
relacionados: [proxy, api, servidor, iot]
fuentes:
  - "https://developer.mozilla.org/en-US/docs/Glossary/Gateway"
  - "https://en.wikipedia.org/wiki/Gateway_(telecommunications)"
autoenlace: true
terminoEn: "Gateway"
---

## Definición

Un *gateway* (puerta de enlace) es el punto que conecta dos redes o sistemas y traduce entre ellos. Puede unir una red local con Internet, convertir un protocolo en otro —por ejemplo, lecturas **MQTT** a peticiones HTTP— o centralizar el acceso a varios servicios detrás de una sola dirección. Es la puerta por la que pasa el tráfico, no el destino final.

## Por qué importa

Resuelve incompatibilidades. En **IoT**, un gateway recoge datos de sensores que no usan el protocolo IP o no tienen salida a Internet y los publica en la nube. En una arquitectura de microservicios, un *API gateway* aplica autenticación, límites de uso, registro y enrutado en un único punto, de modo que cada servicio no repite esas tareas. El riesgo es convertirlo en cuello de botella o en un punto único de fallo: si cae, todo lo que está detrás queda inaccesible.

## Ejemplo

Un gateway HTTP que enruta cada prefijo a un servicio distinto:

```nginx
server {
  listen 80;

  location /pedidos/ {
    proxy_pass http://servicio-pedidos:3000/;
  }

  location /pagos/ {
    proxy_pass http://servicio-pagos:3000/;
  }
}
```

El cliente llama siempre al mismo host; el gateway decide qué servicio responde y puede añadir cabeceras antes de reenviar.

## Se confunde con

- **Router**: reenvía paquetes entre redes IP; el gateway además traduce protocolos o concentra el acceso a otro entorno.
- **Proxy**: intermediario que reenvía peticiones. Un gateway suele agrupar varias funciones —enrutado, autenticación, traducción— y puede estar delante de muchos destinos.
- **Balanceador de carga**: reparte peticiones entre réplicas. Puede formar parte del gateway, pero su función no es conectar redes ni traducir.
