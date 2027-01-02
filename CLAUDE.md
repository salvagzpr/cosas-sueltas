# Notas y tareas

> Normas comunes de los proyectos personales: leer antes el CLAUDE.md de salvagzpr/ops (privado). Si hay conflicto, prevalecen las de este archivo.

Antes «Cosas sueltas»: el repositorio, la dirección, la hoja y las claves `cs-*` conservan ese nombre. Mural de notas y tareas que no caben en otra aplicación ni en otra hoja. Sustituye a la conversación de WhatsApp de Salvador consigo mismo.

- Publicado en: https://salvagzpr.github.io/cosas-sueltas/
- Datos: primero en el dispositivo; después, en una hoja privada de la cuenta personal. Estado de la hoja: `docs/instalar-la-hoja.md`.
- Visibilidad: público, porque GitHub Pages lo necesita. Solo código.

## Normas propias
- Repositorio público: nunca subir la clave, el enlace personal, la dirección del script, copias `.json` ni cosas reales.
- Anotar debe seguir siendo lo más rápido: un toque, escribir y guardar. No añadir campos obligatorios.
- Todo debe funcionar sin hoja y sin cobertura. Lo anotado antes de conectar la hoja está en la cola (`cs-cola`, `cs-cola-fotos`) y sube al conectarla: no vaciar la cola sin confirmación de la hoja.
- Conservar los nombres de pestañas y columnas, las claves `cs-*` del navegador y la base `cosas-sueltas` de IndexedDB, o convertirlos.
- Sin foto se ve un icono relacionado con el texto. Los iconos van dentro del repositorio y con licencia libre: nunca se piden a internet.
- `galeria.js` se genera: cambiar `galeria/iconos.txt` y ejecutar `galeria/genera.py`.
- Lo que tenga otro sitio se pasa a su aplicación (`docs/traspaso.md`): esta no debe convertirse en gestor de proyectos.
- Si cambian los campos de Wishlist, Por descubrir (repositorio `sitios-y-recetas`), Garaje o Mis aplicaciones, revisar `DEST` y `LUGAR` en `traspaso.js`.
- La alarma del móvil está descartada por Salvador salvo con la función nativa.
- El diseño es un mural de formas planas (`docs/diseno.md`). El tema de costura está descartado por Salvador.
- El filtro de ruido nunca borra a escondidas: dice qué ha quitado y deja ver el original (`docs/texto.md`).
- Los teléfonos no van a la hoja, a la copia ni al repositorio.
- Si cambia `script/Codigo.gs`: publicar una versión nueva sobre la misma implementación. Una implementación nueva cambia la dirección y rompe el enlace. Primero el script y después la página.
- Al cambiar un `.js` o `estilo.css`, subir a la vez `?v=` de todos en `index.html` y `V` en `sw.js`: deben coincidir.
- Antes de publicar, pasar `docs/pruebas.md`. Con cada versión, entrada arriba en `NOVEDADES.md`.
- Al empezar, leer las [notas pendientes](https://github.com/salvagzpr/notas-aplicaciones/issues?q=is%3Aopen+author%3Asalvagzpr+cosas-sueltas) (repositorio privado) y cerrarlas al resolverlas.
- Tras cada cambio medianamente significativo, actualizar los `.md` afectados y subirlos en el mismo turno. Un tema por archivo, menos de 80 líneas a ser posible.

## Índice
- `docs/pendientes.md`: punto de retorno. Leerlo primero.
- `docs/instalar-la-hoja.md`: pasos para conectar la hoja.
- `docs/funcionamiento.md`: qué hace y cómo está hecho.
- `docs/texto.md`: qué es ruido, cómo se separan varias cosas, tipo y fechas.
- `docs/organizar.md`: orden manual y tamaño de las piezas.
- `docs/galeria.md`: iconos, palabras y cómo ampliarlos.
- `docs/traspaso.md`: pasar algo a la hoja de otra aplicación.
- `docs/telefono.md`: calendario, WhatsApp y alarmas.
- `docs/ocultas.md`: notas ocultas: gesto, qué las esconde y qué no protegen.
- `docs/diseno.md`: el mural: piezas, dibujos, letras y movimiento.
- `docs/decisiones.md`: decisiones y descartes, con su motivo.
- `docs/aprendizajes.md`: errores resueltos, límites y trucos.
- `docs/pruebas.md`: cómo probar antes de publicar.
