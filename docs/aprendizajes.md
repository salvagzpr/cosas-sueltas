# Aprendizajes

| Fecha | Qué pasaba | Causa | Solución |
|---|---|---|---|
| 27/12/2026 | La prueba se quedaba parada esperando al service worker | No se instala si falta uno solo de los archivos de `FIJOS` | Generar los iconos antes; al añadir archivos, comprobar la lista |
| 27/12/2026 | Una lista pegada salía desordenada | El identificador tomaba la hora en cada vuelta | Una sola hora por tanda y un contador descendente en el identificador |
| 27/12/2026 | Borde en zigzag en los cuatro lados | Con degradados hacen falta dos elementos | Máscara de rombos repetidos más un centro liso (`--zig`) |
| 27/12/2026 | El teclado puede tapar «Guardar» en Android | Por defecto no encoge la página | `interactive-widget=resizes-content` y botones fijos abajo. Sin comprobar en un móvil |
