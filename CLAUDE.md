# Cosas sueltas

> Normas comunes de los proyectos personales: leer antes el CLAUDE.md de salvagzpr/ops (privado). Si hay conflicto, prevalecen las de este archivo.

Lista muy visual de cosas por hacer que no caben en otra aplicación ni en otra hoja. Sustituye a la conversación de WhatsApp de Salvador consigo mismo.

- Publicado en: https://salvagzpr.github.io/cosas-sueltas/
- Datos: primero en el dispositivo; después, en una hoja privada de la cuenta personal. Estado de la hoja: `docs/instalar-la-hoja.md`.
- Visibilidad: público, porque GitHub Pages lo necesita. Solo código.

## Normas propias
- Repositorio público: nunca subir la clave, el enlace personal, la dirección del script, copias `.json` ni cosas reales.
- Anotar debe seguir siendo lo más rápido: un toque, escribir y guardar. No añadir campos obligatorios.
- Todo debe funcionar sin hoja y sin cobertura. Lo anotado antes de conectar la hoja está en la cola (`cs-cola`, `cs-cola-fotos`) y sube al conectarla: no vaciar la cola sin confirmación de la hoja.
- Conservar los nombres de pestañas y columnas, las claves `cs-*` del navegador y la base `cosas-sueltas` de IndexedDB, o convertirlos.
- Sin foto se ve una tela dibujada aquí. Nunca imágenes bajadas de internet.
- Lo que tenga otro sitio se aparta, no se duplica: esta aplicación no debe convertirse en gestor de proyectos.
- El diseño es un cajón de sastre: antes de añadir algo, decidir qué objeto de costura es (`docs/diseno.md`).
- Si cambia `script/Codigo.gs`: publicar una versión nueva sobre la misma implementación. Una implementación nueva cambia la dirección y rompe el enlace. Primero el script y después la página.
- Al cambiar un `.js` o `estilo.css`, subir a la vez `?v=` de todos en `index.html` y `V` en `sw.js`: deben coincidir.
- Antes de publicar, pasar `docs/pruebas.md`. Con cada versión, entrada arriba en `NOVEDADES.md`.
- Al empezar, leer las [notas pendientes](https://github.com/salvagzpr/notas-aplicaciones/issues?q=is%3Aopen+author%3Asalvagzpr+cosas-sueltas) (repositorio privado) y cerrarlas al resolverlas.
- Tras cada cambio medianamente significativo, actualizar los `.md` afectados y subirlos en el mismo turno. Un tema por archivo, menos de 80 líneas a ser posible.

## Índice
- `docs/pendientes.md`: punto de retorno. Leerlo primero.
- `docs/instalar-la-hoja.md`: pasos para conectar la hoja.
- `docs/funcionamiento.md`: qué hace y cómo está hecho.
- `docs/diseno.md`: el cajón de sastre: telas, formas, letras y movimiento.
- `docs/decisiones.md`: decisiones y descartes, con su motivo.
- `docs/aprendizajes.md`: errores resueltos, límites y trucos.
- `docs/pruebas.md`: cómo probar antes de publicar.
