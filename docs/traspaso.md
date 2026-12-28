# Pasar a otra aplicación

| Opción | Destino |
|---|---|
| Algo que quiero, Un regalo | Wishlist: «Deseos» y «Regalos» |
| Un sitio para comer, Una receta | Sitios y recetas: «Sitios» y «Recetas» |
| Algo del coche o la moto | Garaje: «Avisos», pieza «otros» |
| Idea para una aplicación | Mis aplicaciones: nota en GitHub |
| Un libro, Una película | Sin hoja: abre la búsqueda en Goodreads o Letterboxd |

- **Cómo:** las aplicaciones comparten dominio y, por tanto, almacén del navegador. `traspaso.js` lee el enlace que la otra guardó (`eb-enlace`, `syr-enlace`, `garaje-enlace`, `mia-enlace`) y envía la fila a su script. No lo muestra, copia ni registra.
- **Requisito:** haber conectado esa aplicación en el mismo navegador del mismo dispositivo. Si no, la opción sale apagada.
- **Sin cobertura:** queda en `cs-traspasos` y se envía sola. El identificador es fijo, así que no se duplica.
- **Deshacer** borra la fila de destino. No vale para Mis aplicaciones: la nota ya está en GitHub.
- **La foto no pasa.** La anotación queda en Archivo, con su foto.
- **Fuera:** Idiomas y Periódico son widgets de Claude, en otro dominio, y no comparten almacén.
