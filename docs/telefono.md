# Calendario, WhatsApp y alarmas

- **Calendario:** enlace de Google Calendar con título, fecha, notas y zona horaria. Lo guarda Salvador con un toque. Con hora, una hora de duración; sin ella, todo el día.
- **WhatsApp:** `wa.me` con el mensaje escrito. Con teléfono abre esa conversación; sin él, WhatsApp pide elegir. El envío lo hace Salvador. Sin prefijo se entiende España (34).
- **Elegir contacto:** función de Chrome para Android; el botón solo sale donde existe. Se recibe solo el contacto elegido.

## Alarma del móvil: no es posible desde la página
Chrome solo abre actividades de Android marcadas como `BROWSABLE` ([documentación](https://developer.chrome.com/docs/android/intents)) y, según un foro, la del reloj de Android no lo está. No comprobado en el móvil de Salvador.

Opción propuesta, sin empezar: una aplicación mínima de Android que reciba la hora y el texto desde la página y ponga la alarma. Se compilaría gratis en GitHub Actions y habría que instalarla a mano. Mientras tanto, el aviso lo da el calendario.
