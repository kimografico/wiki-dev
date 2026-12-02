---
fecha: 2026-12-02
titulo: "Balanceador de carga"
resumen: "Componente que reparte peticiones entre varias réplicas sanas para escalar sin cortar el servicio."
categoria: despliegue
tags: ["backend"]
alias: ["load balancer", "balanceador"]
relacionados: [gateway, proxy, servidor, microservicio]
fuentes:
  - "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/"
  - "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
  - "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview"
autoenlace: true
terminoEn: "load balancer"
---

## Definición

Un balanceador de carga reparte el tráfico entrante entre varios destinos —instancias, contenedores o direcciones— y comprueba cuáles están sanos. Solo envía peticiones a los destinos disponibles. Puede trabajar en capa 4, con flujos TCP o UDP, o en capa 7, donde puede leer HTTP y decidir por ruta o cabeceras.

## Por qué importa

Permite reiniciar una réplica sin tirar el servicio y añadir capacidad cuando crece la demanda. También explica fallos habituales: un *health check* mal configurado produce respuestas 502 o 503, y una sesión guardada en memoria se pierde cuando la siguiente petición llega a otra réplica. Por eso el código conviene que sea sin estado o que comparta el estado fuera del proceso.

## Ejemplo

Reparto HTTP con NGINX:

```nginx
upstream api {
  least_conn;
  server app1:8080;
  server app2:8080;
  server app3:8080 backup;
}

server {
  location / {
    proxy_pass http://api;
  }
}
```

`least_conn` elige la réplica con menos conexiones activas; `app3` solo recibe tráfico si fallan las dos principales.

## Se confunde con

- **Proxy inverso**: intermediario que reenvía peticiones; balancear es uno de sus usos, no su definición.
- **Gateway**: punto de entrada con autenticación, enrutado y límites de uso. Puede incluir balanceo, pero no lo garantiza.
- **DNS**: decide al resolver el nombre, con cache por TTL; no elige réplica en cada petición salvo que el proveedor añada monitorización y conmutación.
