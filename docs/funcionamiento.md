# Funcionamiento

## Archivos
| Archivo | Función |
|---|---|
| `index.html`, `estilo.css` | Estructura y aspecto |
| `texto.js` | Convierte lo escrito, pegado o compartido en cosas |
| `galeria.js` | Iconos y palabras; se genera desde `galeria/` |
| `dibujos.js` | Qué dibujo toca y sus colores |
| `traspaso.js` | Paso a las hojas de otras aplicaciones |
| `datos.js` | Guardado en el dispositivo, cola y envío a la hoja |
| `app.js` | Pantallas |
| `sw.js`, `manifest.json` | Instalación, uso sin cobertura y recepción de lo compartido |
| `script/` | Código de la hoja (Apps Script) |

## Anotar
- Una línea, una cosa; lo que continúa la anterior empieza por ↳. Ruido, separación, tipo y fechas: [texto.md](texto.md).
- La primera dirección web pasa a «Enlace». Avisa de lo que ya existe con el mismo nombre, sin impedirlo.
- Lo escrito a medias se conserva si se cierra la ventana, mientras no se cierre la aplicación.
- La foto se reduce a 1.100 píxeles como máximo y pierde sus datos de ubicación. Una foto por cosa.

## Cada cosa
- Los campos se guardan solos. Tipos: Tarea y Nota; lo anterior al 28/12/2026 no lo lleva y se deduce al mostrarlo. Estados: Por hacer, Hecha (en una nota, «Archivar») y En otro sitio; además, Oculta ([ocultas.md](ocultas.md)). Hecha y En otro sitio están en Archivo y se pueden devolver.
- Orden: primero lo que tiene fecha; después, lo último anotado. Se cambia a mano: [organizar.md](organizar.md).
- «Enviar a alguien» abre el menú de compartir del dispositivo con el texto; no envía nada por sí solo.
- Las personas se agrupan sin distinguir mayúsculas ni tildes.

## Datos
- Navegador: `cs-cosas`, `cs-cola`, `cs-cola-fotos` y `cs-enlace` en localStorage; fotos en IndexedDB (`cosas-sueltas`, almacén `fotos`).
- Hoja: pestaña «Cosas», una fila por cosa, y «Fotos», con cada foto en trozos de 45.000 caracteres. Las columnas de «Cosas» se pueden mover, no renombrar. «Tipo», «Fecha y hora», «Orden» y «Tamaño» se añaden solas si faltan (`NUEVAS`, en el script). «Tela» guarda ahora el dibujo elegido a mano, `dib:clave`.
- También en localStorage: `cs-traspasos` (cola) y `cs-telefonos`.
- Todo cambio entra en la cola y sale cuando la hoja lo confirma. Las fotos van antes que las cosas.
- Si dos dispositivos cambian lo mismo, queda el cambio posterior («Último cambio»). Un borrado se aplica siempre.
- Al cambiar o borrar, el script quita la foto que ya no se usa. Si se deshace, la aplicación la vuelve a enviar.
- Si se conecta una hoja distinta, se envía todo de nuevo.
- «Guardar una copia» descarga un `.json` con cosas y fotos. Al recuperarlo se añade lo que falta y no se pisa nada.

## Seguridad
- El script solo alcanza su propia hoja (`spreadsheets.currentonly`). Por eso las fotos van en la hoja y no en Drive.
- Con el enlace personal se lee y se cambia todo. Para anularlo: borrar la propiedad CLAVE, ejecutar `preparar` y después `verEnlace`.
- Sin clave, el script no devuelve ningún dato.
