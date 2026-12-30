# Diseño

**Idea:** un mural de formas planas. Las piezas encajan sin huecos, de borde a borde, y cada una lleva un dibujo relacionado con lo que dice.

- **Tarea:** pieza de color entera, con un círculo que la marca como hecha sin abrirla.
- **Nota:** papel con una franja de color arriba, y se lee el texto.
- **Dibujos:** iconos de la galería teñidos con los colores de la pieza; si no corresponde ninguno, siglas o inicial. Ver [galeria.md](galeria.md).
- **Tamaños:** reducida (tira), normal y ampliada (todo el ancho, texto entero).
- **Medidas (desde el 30/12/2026):** la altura mínima de cada fila se calcula en `mural` (`app.js`): 160 px, 204 con foto, 46 reducida y 300 ampliada, más una variación de hasta 33. Los títulos van de 19 a 37 px según su longitud (`tam`). El dibujo ocupa lo que deja el texto: para cambiar su tamaño hay que cambiar la altura. Las zonas de toque de marcar y reducir no bajan de 44 px de ancho.
- **Color:** diez combinaciones. Dos piezas seguidas no repiten (`reparte`).
- **Foto:** sustituye al dibujo.
- **Cabecera:** paisaje cuyo cielo cambia con la hora (alba, día, ocaso y noche) y cuyo sol o luna se desplaza.
- **Letra:** Sofia Sans Extra Condensed para títulos y Sofia Sans para leer. Licencia OFL, en `letras/`.
- **Movimiento:** al anotar, la pieza sube y asoma el dibujo; al terminar, la marca la cubre y se pliega. Se anula con la opción de reducir movimiento.
- **Icono:** el mural en pequeño, con una marca.

Norma común: sin fichas redondeadas, sin fondo liso y con respuesta al tacto. Ventanas y formularios usan fondo liso a propósito: ahí se lee y se escribe.
