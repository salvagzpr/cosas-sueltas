# Pasar a otra aplicación

| Opción | Destino |
|---|---|
| Algo que quiero, Un regalo | Wishlist: «Deseos» y «Regalos» |
| Un lugar o una ruta, Una receta | Por descubrir: «Sitios» y «Recetas» |
| Algo del coche o la moto | Garaje: «Avisos», pieza «otros» |
| Idea para una aplicación | Mis aplicaciones: nota en GitHub |
| Un libro, Una película | Sin hoja: abre la búsqueda en Goodreads o Letterboxd |

- **Cómo:** las aplicaciones comparten dominio y, por tanto, almacén del navegador. `traspaso.js` lee el enlace que la otra guardó (`eb-enlace`, `syr-enlace`, `garaje-enlace`, `mia-enlace`) y envía la fila a su script. No lo muestra, copia ni registra.
- **Requisito:** haber conectado esa aplicación en el mismo navegador del mismo dispositivo. Si no, la opción sale apagada.
- **Sin cobertura:** queda en `cs-traspasos` y se envía sola. El identificador es fijo, así que no se duplica.
- **Deshacer** borra la fila de destino. No vale para Mis aplicaciones: la nota ya está en GitHub.
- **La foto no pasa.** La anotación queda en Archivo, con su foto.
- **Fuera:** Idiomas y Periódico son widgets de Claude, en otro dominio, y no comparten almacén.

## Lugares y rutas (02/01/2027)
- «Por descubrir» es la antigua «Comida» o «Sitios y recetas». Conserva la dirección, las pestañas y `syr-enlace`; en `DEST`, la clave sigue siendo `sitio` por lo que pudiera quedar en la cola.
- Al elegir «Un lugar o una ruta» se pregunta cuál de sus ámbitos es y se propone uno por las palabras del título. Se escriben «Ámbito» (`gr`) y «Tipo» (`cat`). Motivo: **sin ámbito, aquella aplicación lo toma por un sitio de comer**.
- `LUGAR`, en `traspaso.js`, repite las claves de `GRUPOS` (`js/lugares.js` de aquella). Si allí cambian, cambiarlas aquí.
- Una ruta llega sin trazado ni posición: se coloca en «Por descubrir».
