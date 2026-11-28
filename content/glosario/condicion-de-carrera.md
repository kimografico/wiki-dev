---
fecha: 2026-11-28
titulo: "Condición de carrera"
resumen: "Fallo de concurrencia donde el resultado de un programa depende del orden o sincronización impredecible en la ejecución de múltiples operaciones."
categoria: concepto
tags: [backend, frontend]
alias: [race condition]
relacionados: [concurrencia, asincronia, promesa, event-loop]
fuentes: ["https://en.wikipedia.org/wiki/Race_condition"]
autoenlace: true
terminoEn: "Race condition"
---

## Definición

Una **condición de carrera** (*race condition*) es una anomalía de software que ocurre cuando dos o más hilos, procesos o tareas asíncronas intentan acceder y modificar un recurso compartido al mismo tiempo, de forma que el estado final o el comportamiento del sistema depende del orden o la velocidad imprevisible en que se completan dichas operaciones.

En entornos de JavaScript (monohilo y basados en el `event-loop`), no se producen carreras entre hilos reales sobre memoria física sin *Web Workers*, pero surgen frecuentemente en flujos asíncronos concurrentes. Por ejemplo, al disparar dos peticiones de red consecutivas donde la respuesta más antigua llega después de la más reciente, sobrescribiendo erróneamente el estado con datos desactualizados.

## Por qué importa

Las condiciones de carrera son fallos críticos y difíciles de reproducir porque dependen de factores externos y variables como la latencia de red, la carga del procesador o la velocidad del disco. En pruebas locales suelen pasar desapercibidas, pero se manifiestan de forma intermitente en producción.

Sus consecuencias abarcan desde interfaces de usuario desincronizadas (mostrar los resultados de búsqueda de un término anterior) hasta corrupción severa de datos y vulnerabilidades de seguridad (*Time-of-Check to Time-of-Use* o TOCTOU), donde un atacante altera un valor entre el momento de validación de un permiso y la ejecución de la acción.

## Ejemplo

Un caso habitual en frontend ocurre al actualizar una vista con peticiones asíncronas sin cancelar la anterior:

```js
let idBusquedaActual = 0;

async function buscarUsuarios(query) {
  const idPeticion = ++idBusquedaActual;
  const resultados = await fetch(`/api/users?q=${query}`).then(r => r.json());

  // Se evita la condición de carrera validando si es la última petición emitida
  if (idPeticion !== idBusquedaActual) {
    return; // Descarta la respuesta porque llegó fuera de tiempo
  }

  renderizarResultados(resultados);
}
```

## Se confunde con

- **Interbloqueo (*deadlock*)**: en el interbloqueo, dos o más tareas quedan permanentemente bloqueadas esperando mutuamente por recursos retenidos; en la condición de carrera, las tareas sí terminan de ejecutarse, pero su orden impredecible corrompe el resultado.
- **Concurrencia**: la concurrencia es la capacidad de gestionar múltiples flujos de ejecución en paralelo o intercalados; la condición de carrera es un defecto de programación que aparece por no sincronizar correctamente dicha concurrencia.