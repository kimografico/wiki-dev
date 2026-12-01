---
titulo: "Toast"
resumen: "Aviso breve y no crítico que aparece sobre la interfaz y desaparece solo; no interrumpe ni pide confirmación."
categoria: rendimiento-ux
tags: ["frontend", "accesibilidad"]
alias: ["notificación toast"]
relacionados: [sonner, ux-ui, accesibilidad-web, aria]
fuentes: [https://open-ui.org/components/toast.research/, https://developer.android.com/guide/topics/ui/notifiers/toasts, https://www.w3.org/WAI/ARIA/apg/patterns/alert/]
autoenlace: true
---

## Definición

Un toast es un mensaje breve y no crítico que aparece flotando sobre la interfaz, normalmente en una esquina, y desaparece solo al cabo de unos segundos. Confirma algo que ya ocurrió —«Guardado», «Copiado»— sin pedir nada a cambio: no se cierra con una decisión, no bloquea la pantalla y no mueve el foco. Es un aviso, no una conversación.

## Por qué importa

Porque permite informar sin interrumpir. Un diálogo modal para decir «guardado» obliga a cerrar algo que la persona no había abierto. El toast deja seguir trabajando y, si se implementa bien, anuncia el cambio a quien usa lector de pantalla mediante una región viva. El coste aparece cuando se abusa: mensajes que se solapan, que desaparecen antes de poder leerse o que esconden un error que exigía acción.

## Ejemplo

```html
<div id="avisos" role="status" aria-live="polite"></div>

<script>
  const avisos = document.getElementById("avisos");
  function avisar(texto) {
    avisos.textContent = texto; // el lector de pantalla lo anuncia
    setTimeout(() => (avisos.textContent = ""), 6000);
  }
  avisar("Cambios guardados");
</script>
```

`role="status"` anuncia el cambio sin robar el foco. Para un error importante se usa `role="alert"`, que se anuncia de inmediato, o directamente un aviso persistente en la página. El tiempo mínimo debe permitir leer el mensaje; WAI-ARIA advierte de que un anuncio que desaparece demasiado rápido no se llega a percibir.

## Se confunde con

- **Snackbar**: en la terminología de Android, el snackbar ocupa una franja y admite una acción —«Deshacer»—. Un toast no ofrece acción ni espera respuesta.
- **Alert nativo**: `alert()` detiene la página y exige pulsar aceptar. El toast no interrumpe.
- **Banner o aviso en línea**: el banner forma parte del flujo de la página y permanece; el toast flota y caduca. Si el mensaje debe seguir visible, no es un toast: es un estado en la interfaz.
- **Notificación del sistema**: la notificación sale del navegador o del sistema operativo y vive fuera de la pestaña; el toast se dibuja dentro de la página.
