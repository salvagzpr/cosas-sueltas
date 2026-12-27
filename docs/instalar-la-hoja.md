# Conectar la hoja

Estado el 27/12/2026: **a medias**. Hechos los pasos 1 a 3: la hoja «Cosas sueltas» está en el Google Drive personal, con el código y el manifiesto guardados, sin ejecutar ni implementar. Faltan del 4 al 8. Mientras tanto, la aplicación funciona y guarda en el dispositivo. Al conectar la hoja, sube todo lo anotado.

Solo Salvador puede hacer los pasos 4 y 5, porque Google pide autorizar permisos. Cuenta: la personal.

1. Crear una hoja de cálculo nueva, «Cosas sueltas», y abrir Extensiones > Apps Script.
2. Sustituir el contenido de `Código.gs` por el de [script/Codigo.gs](../script/Codigo.gs).
3. Configuración del proyecto > marcar «Mostrar el archivo de manifiesto appsscript.json» y sustituir su contenido por el de [script/appsscript.json](../script/appsscript.json). Guardar.
4. Abrir la hoja «Cosas sueltas» > Extensiones > Apps Script. En el editor, elegir la función `preparar`, pulsar Ejecutar y autorizar. Solo debe pedir acceso a la hoja en la que está instalado. Se crean las pestañas «Cosas» y «Fotos».
5. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier usuario. Copiar la dirección, que termina en `/exec`. Es la única vez que se crea una implementación.
6. Configuración del proyecto > Propiedades de la secuencia de comandos > añadir `URL` con esa dirección.
7. Ejecutar `verEnlace` y copiar el enlace personal del registro de ejecución.
8. En la aplicación, tijeras > pegarlo en «Enlace personal» > Conectar. En otro dispositivo basta con abrir ese enlace una vez.

El enlace personal y la dirección no se escriben en este repositorio.

Comprobación: anotar algo con foto y ver la fila en «Cosas» y los trozos en «Fotos». Después, cambiar aquí el estado.
