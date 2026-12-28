# Aprendizajes

| Fecha | Qué pasaba | Causa | Solución |
|---|---|---|---|
| 27/12/2026 | La prueba se quedaba parada esperando al service worker | No se instala si falta uno solo de los archivos de `FIJOS` | Generar los iconos antes; al añadir archivos, comprobar la lista |
| 27/12/2026 | Una lista pegada salía desordenada | El identificador tomaba la hora en cada vuelta | Una sola hora por tanda y un contador descendente en el identificador |
| 27/12/2026 | Borde en zigzag en los cuatro lados | Con degradados hacen falta dos elementos | Máscara de rombos repetidos más un centro liso (`--zig`) |
| 27/12/2026 | El teclado puede tapar «Guardar» en Android | Por defecto no encoge la página | `interactive-widget=resizes-content` y botones fijos abajo. Sin comprobar en un móvil |
| 28/12/2026 | Al limpiar lo guardado se habría borrado un mensaje que solo era un enlace | El nombre era solo el encabezado y el enlace estaba en su campo | Se limpia el texto junto con el enlace y nunca se borra una anotación |
| 28/12/2026 | Se guardaban la fecha, la hora y el nombre de WhatsApp | El patrón exigía el año, y al copiar varios mensajes puede venir sin él: «[27/12, 10:15] Nombre: …». Confirmado en las 19 anotaciones guardadas | Año opcional, orden libre, a. m./p. m. con espacios especiales y Telegram |
| 28/12/2026 | Tras abrir el enlace personal, seguía «La hoja todavía no está conectada» | Con la página ya abierta, un cambio tras # no recarga: solo lanza `hashchange`, y el enlace se leía únicamente al cargar | Escuchar `hashchange` y `storage`, y volver a leer lo guardado al abrir Opciones o volver a la aplicación. El mismo patrón está en las demás aplicaciones |
