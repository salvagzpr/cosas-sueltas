# Notas ocultas

## Qué hace
- Estado «Oculta» en la columna «Estado» de la hoja. `oculta` y `ala` (todo menos lo oculto), en `app.js`.
- Se abren tirando hacia abajo desde la parte superior: 170 px (`TOPE`). El cielo se estira y anochece al pasar el tope. Con ratón, solo desde la cabecera.
- No salen en mural, archivo, buscador, contadores, personas ni aviso de repetidas. En su pantalla se ve solo el título.
- Se sale con Atrás, con la barra inferior o al volver tras más de un minuto fuera. Una ausencia breve (copiar algo, elegir foto) no las cierra.
- Al ocultar se quitan fecha, orden y tamaño.
- Lo escrito allí se guarda literal: primera línea, título; el resto, nota. Sin separar, limpiar ni buscar fechas: en una clave, cualquier cambio la estropea.

## Qué no protege
- No hay cifrado ni contraseña. Están en claro en la hoja, en el navegador y en la copia `.json`. Las lee quien tenga el enlace personal, la cuenta de Google o el móvil desbloqueado y conozca el gesto.
- Para contraseñas y números de identificación, lo recomendado es un gestor de contraseñas.

## Motivos
- Se desactiva «tirar para recargar» (`overscroll-behavior-y`): es el mismo gesto. La aplicación ya trae los cambios al volver a ella.
- El gesto no se anuncia en pantalla: solo al ocultar una nota y en NOVEDADES.
- Una versión anterior a la 7 enseña lo oculto en Archivo: abrir la aplicación dos veces para que se actualice.
