---
fecha: 2026-12-02
titulo: "SaaS"
resumen: "Modelo en el que el proveedor aloja una aplicación y el cliente la usa por Internet, sin instalar ni mantener la infraestructura."
categoria: concepto
tags: ["backend"]
alias: ["Software as a Service", "software como servicio"]
relacionados: [api, autenticacion, despliegue, negocio]
fuentes:
  - "https://en.wikipedia.org/wiki/Software_as_a_service"
  - "https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-saas"
autoenlace: true
terminoEn: "Software as a Service"
---

## Definición

SaaS (*Software as a Service*, «software como servicio») es un modelo en el que el proveedor aloja y mantiene una aplicación, y los clientes la usan por Internet, normalmente desde el navegador. No se instala nada en local ni se administran servidores, bases de datos o actualizaciones: el cliente gestiona sus cuentas y sus datos, y paga una suscripción o un plan por uso.

## Por qué importa

Traslada la operación al proveedor. Las actualizaciones llegan a todos los usuarios a la vez, el acceso funciona desde cualquier dispositivo y el equipo no necesita mantener infraestructura. A cambio, aparecen dependencias que conviene revisar antes de contratar: disponibilidad acordada, exportación de los datos, cumplimiento normativo, permisos y coste a medida que crece el uso. El correo, la ofimática en la nube o un CRM (gestión de clientes) son ejemplos habituales.

## Ejemplo

El cliente consume la aplicación a través de su API; no hay instalación local que actualizar:

```js
const respuesta = await fetch("https://api.crm-ejemplo.com/v1/contactos", {
  headers: { Authorization: `Bearer ${token}` },
});

const contactos = await respuesta.json();
```

La autenticación y el límite de peticiones los impone el proveedor, no el equipo que integra.

## Se confunde con

- **On-premise**: el software se instala y se opera en las máquinas del cliente; en SaaS la infraestructura es del proveedor.
- **PaaS**: ofrece una plataforma para desplegar aplicaciones propias; SaaS entrega la aplicación ya terminada.
- **IaaS**: alquila máquinas, red y almacenamiento; SaaS alquila el producto completo, no sus piezas.
