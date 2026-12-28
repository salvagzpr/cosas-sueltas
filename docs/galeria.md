# Galería de iconos

- **Origen:** Phosphor Icons, variante «duotone», licencia MIT (`galeria/LICENCIA.txt`). La capa clara toma el segundo color de la pieza y el trazo, el principal.
- **Vocabulario:** `galeria/iconos.txt`, una línea por icono: `icono | nombre | color | palabras`. Sin tildes. `*` admite cualquier terminación, `~` marca una palabra débil y el plural se añade solo.
- **Cómo se elige** (`busca`, en `dibujos.js`): expresión de varias palabras, 4 puntos; palabra, 3; débil, 1; en las notas, menos. A igualdad, la que aparece antes y, después, la más larga. «Llamar al fontanero» da fontanería, no teléfono.
- **Sin coincidencia:** las siglas del texto («AEGP») o la inicial de la primera palabra con contenido.
- **A mano:** «Dibujo» en la ficha, con buscador. Se guarda en la columna «Tela» como `dib:clave`; los de la galería empiezan por `g-`.

## Ampliarla
1. Añadir la palabra o el icono a `galeria/iconos.txt` (nombres en https://phosphoricons.com).
2. `npm i @phosphor-icons/core && python3 galeria/genera.py node_modules/@phosphor-icons/core`
3. Añadir un caso a `pruebas/prueba_dibujos.js` y pasar las pruebas. Subir `?v=` y `V`.

Cuidado con las palabras de doble sentido: «sobre», «bajo» o «marco» se quitaron porque aparecen en frases que no tienen que ver.
