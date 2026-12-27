# Pruebas

## Antes de publicar
1. `node pruebas/prueba_texto.js`: reparto de listas y mensajes de WhatsApp.
2. `node pruebas/prueba_script.js`: script con una hoja simulada.
3. `python3 pruebas/prueba.py carpeta_capturas [oscuro]`: página completa con hoja simulada y service worker real. Necesita Playwright y Chrome; vuelve a generar los iconos.
4. Mirar las capturas, en claro y en oscuro.

## Comprobado
| Fecha | Qué | Dónde | Resultado |
|---|---|---|---|
| 27/12/2026 | Las tres pruebas, en claro y oscuro | Chrome en el servidor de trabajo, 390 × 844 y 1280 × 860 | Correcto |

## Sin comprobar
- La hoja y el script reales.
- En el móvil: instalación, cámara, «Compartir» desde WhatsApp y formato exacto de los mensajes copiados.
