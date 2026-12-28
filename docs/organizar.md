# Organizar el mural

## Uso
- «Organizar», junto al buscador, o mantener pulsada una pieza (medio segundo). Se toca una pieza para elegirla y se usan los botones de abajo, o se arrastra.
- La flecha de la esquina reduce la pieza y, si está reducida o ampliada, la devuelve a su tamaño normal. No hace falta entrar en «Organizar».
- Se sale con «Listo» o con Atrás.
- Con un filtro (Tareas, Notas o una persona), subir y bajar se refieren a lo que se ve. Al buscar no se organiza.
- Opciones > «Volver al orden automático» quita orden y tamaños. Se puede deshacer.

## Cómo está hecho
- `altura(d)`: número por el que se ordena, de mayor a menor. Es «Orden» si existe; si no, se calcula: lo que tiene fecha va por encima y, después, por momento de anotación. Así lo nuevo entra arriba sin tocar lo demás.
- `coloca(id, ref, debajo)`: da a la pieza un número entre los de sus vecinas. Solo cambia esa fila de la hoja, salvo que no quepa un número: entonces reparte también las más próximas.
- «Tamaño»: vacío, `mini` o `grande`. Una fila del mural solo mezcla piezas del mismo tamaño.
- El `flex` de las piezas se multiplica por diez: con una suma menor que 1, la fila no llega al borde.
- Solo la pieza elegida tiene `touch-action:none`: el resto deja desplazar la página.
