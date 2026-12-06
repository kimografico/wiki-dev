---
titulo: "Durable Objects"
resumen: "Primitiva de Cloudflare que combina cómputo y almacenamiento por instancia única, para coordinar estado en el perímetro."
categoria: despliegue
tags: ["backend"]
alias: ["Durable Object", "Cloudflare Durable Objects"]
relacionados: ["cloudflare-worker", "cloudflare", "websockets", "servidor"]
fuentes: ["https://developers.cloudflare.com/durable-objects/", "https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/", "https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/", "https://developers.cloudflare.com/workers/platform/storage-options/"]
autoenlace: true
alternativas: []
web: "https://developers.cloudflare.com/durable-objects/"
---

## Qué es

Durable Objects es una primitiva de Cloudflare que combina cómputo con almacenamiento persistente. Cada objeto tiene un identificador global único y, en cada momento, una sola instancia activa atiende las peticiones de ese identificador. Se define como una clase dentro de un Worker de Cloudflare y se expone mediante un enlace de entorno (binding) del propio Worker.

«Durable» no significa que el proceso esté siempre encendido. La instancia arranca cuando se necesita y se apaga o hiberna al quedar inactiva; el estado en memoria se pierde en ese reinicio. Lo que perdura es el almacenamiento adjunto al objeto, transaccional y fuertemente consistente. No es una base de datos de propósito general compartida ni un motor SQL: es estado por objeto, pensado para coordinación.

## Para qué sirve

Sirve para coordinar estado cuando varias peticiones o clientes deben ponerse de acuerdo. Un caso típico es una sala de chat con WebSockets: todas las conexiones de la misma sala se enrutan al mismo objeto, que mantiene la lista de participantes y retransmite mensajes. También encaja en reservas, contadores consistentes, limitación de ritmo por usuario o trabajo programado por entidad.

El patrón habitual separa dos piezas: un Cloudflare Worker de entrada, sin estado, que valida y enruta, y la clase del Durable Object, que guarda y serializa el estado. La comunicación se hace por RPC o por `fetch`.

## Cuándo usarla

- Cuando necesitas consistencia fuerte por entidad (una sala, un documento, un tenant) y no solo lecturas repartidas.
- Cuando varios clientes deben compartir estado en tiempo real, por ejemplo con WebSockets.
- Cuando conviene colocar el estado cerca del usuario, en la misma plataforma que Cloudflare.

## Cuándo no

- Para peticiones sin estado (APIs, proxies o transformaciones): basta un Cloudflare Worker normal.
- Para configuración global leída muchas veces con consistencia eventual encaja mejor KV; para consultas relacionales en SQL, D1; para archivos grandes u objetos binarios, R2. Durable Objects encaja cuando la clave es coordinar estado por entidad con consistencia fuerte.
- Como un único objeto global para todo el tráfico: se vuelve un cuello de botella. El modelo sano es un objeto por unidad de coordinación.

## Ejemplo

```js
import { DurableObject } from "cloudflare:workers";

export class Contador extends DurableObject {
  async incrementar() {
    const valor = (await this.ctx.storage.get("total")) ?? 0;
    await this.ctx.storage.put("total", valor + 1);
    return valor + 1;
  }
}

export default {
  async fetch(request, env) {
    const id = env.CONTADOR.idFromName("votos");
    return Response.json(await env.CONTADOR.get(id).incrementar());
  },
};
```

El mismo nombre produce el mismo identificador y, por tanto, la misma instancia: las actualizaciones se serializan en lugar de pisarse entre réplicas.
