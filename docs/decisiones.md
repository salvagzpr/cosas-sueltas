# Decisiones

Lo más reciente, arriba.

## 28/12/2026
- **Hoja conectada**, con el visto bueno de Salvador. El enlace personal lo abre él: contiene la clave y Claude no lo lee ni lo escribe.
- **El enlace se recoge también con la aplicación abierta** (`recogeEnlace`, en `app.js`). Salvador avisó de que seguía saliendo «no está conectada».

## 27/12/2026
- **Origen.** Salvador pide un sitio para las cosas por hacer que hoy apunta en una conversación de WhatsApp consigo mismo: visual, con foto, y con hueco para quién puede ayudar o a quién pedírselo.
- **Nombre provisional: «Cosas sueltas».** Pendiente de que Salvador lo confirme.
- **Mismo sistema que «Estaría bien»:** página en GitHub y hoja privada con Apps Script.
- **Funciona sin hoja desde el primer día.** Motivo: la hoja necesita que Salvador autorice permisos. La cola que ya servía para la falta de cobertura guarda lo anterior a la conexión.
- **Fotos en la propia hoja, en trozos.** Motivo: guardar en Drive obligaría a pedir permiso sobre Drive. Descartado: dirección web de la foto, porque aquí las hace él con el móvil.
- **Lo compartido llega por POST al service worker.** Motivo: así admite también fotos y el texto no queda en ninguna dirección. Descartado: GET, solo texto.
- **«Quién» es un solo campo** para quien ayuda y para a quién pedírselo; la información relacionada va en Notas. Motivo: anotar deprisa.
- **«Tiene otro sitio» solo aparta y copia el texto.** Descartado enviarlo a las otras aplicaciones: cada una tiene su hoja y su clave.
- **Los sitios propuestos son genéricos** (Libros, Compras y regalos…). Motivo: los nombres de las aplicaciones están cambiando. Los que se escriban quedan propuestos.
- **Sin fechas ni prioridades.** Motivo: es para lo que no está organizado. Los recordatorios van al calendario.
