# Pruebas

## Antes de publicar
1. `node pruebas/prueba_texto.js`: ruido, separación, tipo y fechas.
2. `node pruebas/prueba_script.js`: script con una hoja simulada.
3. `node pruebas/prueba_dibujos.js`: qué icono recibe cada texto.
4. `python3 pruebas/prueba.py carpeta_capturas [oscuro]`: página completa con hoja simulada y service worker real. Necesita Playwright y Chrome; vuelve a generar los iconos.
5. Mirar las capturas, en claro y en oscuro.

## Comprobado
| Fecha | Qué | Dónde | Resultado |
|---|---|---|---|
| 27/12/2026 | Las tres pruebas, en claro y oscuro | Chrome en el servidor de trabajo, 390 × 844 y 1280 × 860 | Correcto |
| 27/12/2026 | Lo publicado coincide con el repositorio y la página carga | Chrome de Salvador, en GitHub Pages | Correcto; vacía, sin anotar nada |

| 28/12/2026 | Las tres pruebas con el diseño nuevo, en claro y oscuro | Chrome en el servidor de trabajo | Correcto, con hojas simuladas |
| 28/12/2026 | Página en línea y script reales: una nota con tipo y fecha sube y vuelve igual; pasa a la hoja de Wishlist y se deshace | Chrome de Salvador | Correcto; datos de prueba borrados |
| 30/12/2026 | Las cuatro pruebas con el mural compacto, en claro y oscuro. Con los mismos datos, la página pasa de unos 2.350 a 1.700 px de alto (varía: el reparto depende de identificadores aleatorios) | Chrome en el servidor de trabajo, 390 × 844 | Correcto, con hojas simuladas |
| 02/01/2027 | Las cuatro pruebas con notas ocultas: gesto con ratón y táctil simulado, guardado literal, que no salgan en otras vistas, volver a mostrar | Chrome en el servidor de trabajo | Correcto, con hojas simuladas |
| 02/01/2027 | Las cuatro pruebas con «Un lugar o una ruta»: ámbito propuesto por el título, campos que se escriben y deshacer, en claro y oscuro | Chrome en el servidor de trabajo | Correcto, con hojas simuladas |
| 02/01/2027 | La nota que Salvador pasó desde el móvil con la versión anterior | Hoja real de Por descubrir, desde su Chrome | Había llegado, pero sin ámbito: contaba como sitio de comer. Corregida a mano como ruta a pie |

La prueba de arrastre puede fallar a veces con «AssertionError: 0»: según el reparto, la pieza de destino queda bajo la barra de organizar. Ya pasaba antes del mural compacto. Repetirla.

## Sin comprobar
- En el móvil: elegir contacto, abrir WhatsApp y Google Calendar, y el formato exacto de lo que copia su WhatsApp.
- Un traspaso real a Garaje y Mis aplicaciones (Wishlist y Por descubrir, comprobados).
- En el móvil: instalación, cámara, «Compartir» desde WhatsApp y formato exacto de los mensajes copiados.
