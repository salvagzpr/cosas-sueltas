# Conectar la hoja

Estado el 28/12/2026: **conectada**. Salvador autorizó el permiso, limitado a esta hoja. Hay una sola implementación: para cambiar el script, publicar una versión nueva sobre ella. Comprobado en Chrome con datos de prueba, ya borrados: una cosa con foto sube, vuelve de la hoja idéntica y se borra. Salvador indica que también lo ha abierto en el móvil; no comprobado por Claude.

28/12/2026: publicada la versión 3 del script (columnas «Tipo», «Fecha y hora», «Orden» y «Tamaño») sobre la misma implementación. El enlace personal no cambia. Las columnas se crean solas la primera vez que se abre la aplicación.

Lo que sigue sirve para repetir la instalación. Solo Salvador puede dar la autorización del paso 4 y abrir el enlace personal. Cuenta: la personal.

1. Crear una hoja de cálculo nueva, «Cosas sueltas», y abrir Extensiones > Apps Script.
2. Sustituir el contenido de `Código.gs` por el de [script/Codigo.gs](../script/Codigo.gs).
3. Configuración del proyecto > marcar «Mostrar el archivo de manifiesto appsscript.json» y sustituir su contenido por el de [script/appsscript.json](../script/appsscript.json). Guardar.
4. Abrir la hoja «Cosas sueltas» > Extensiones > Apps Script. En el editor, elegir la función `preparar`, pulsar Ejecutar y autorizar. Solo debe pedir acceso a la hoja en la que está instalado. Se crean las pestañas «Cosas» y «Fotos».
5. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier usuario. Copiar la dirección, que termina en `/exec`. Es la única vez que se crea una implementación.
6. Configuración del proyecto > Propiedades de la secuencia de comandos > añadir `URL` con esa dirección.
7. Ejecutar `verEnlace` y copiar el enlace personal del registro de ejecución.
8. En la aplicación, tijeras > pegarlo en «Enlace personal» > Conectar. En otro dispositivo basta con abrir ese enlace una vez.

El enlace personal y la dirección no se escriben en este repositorio.

Comprobación: anotar algo con foto y ver la fila en «Cosas» y los trozos en «Fotos».
