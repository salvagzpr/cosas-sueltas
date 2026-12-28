# Texto: qué se guarda y qué es ruido

Todo está en `texto.js` y se prueba con `node pruebas/prueba_texto.js`.

## Ruido (`limpia`)
- Encabezados de WhatsApp (Android, iPhone, web y chat exportado) y de Telegram: fecha, hora y nombre, con año o sin él.
- Avisos: archivo omitido, mensaje eliminado, editado o reenviado.
- Líneas enteras de firma o de reclamo: «Enviado desde mi iPhone», «Compartido con…», «Echa un vistazo a esto».
- Rastreo en enlaces: `utm_*`, `fbclid`, `igsh`, `si` y similares.
- Al pegar o compartir se dice qué se ha quitado, con «Ver el original».
- Lo ya guardado con encabezado: el mural ofrece quitarlo, con «Deshacer». No se cambia sin pedirlo. Las listas claras se separan a la vez.
- Si aparece un formato nuevo: añadirlo a `CAB` con su prueba.

## Compartido (`compartido`)
Es una sola cosa, salvo que sean mensajes de WhatsApp o una lista con viñetas. El título solo se usa si aporta algo.

## Varias cosas en una línea (`trozos`)
- Se separan solas: con comas y todas empezando por un verbo; con punto y coma; o tres o más nombres cortos.
- Se ofrece «Separar en N»: «Comprar pan, leche y huevos» (repite el verbo) o «Llamar a Ana y comprar pan».
- En lo ya guardado, el botón «Separar en N» está en la ficha.
- Siempre se puede corregir con «Juntarlas» o «Separar».

## Tipo y fecha
- **Tipo** (`tipoDe`): tarea si empieza por un verbo; nota si es larga o empieza por «Idea», «Nota», «Frase»… En la duda, tarea.
- **Fecha** (`cuando`): «mañana a las 10», «el viernes», «5 de enero», «12/1 18:30». Al guardarla, `sinFecha` quita del nombre las relativas («mañana»), que al día siguiente serían falsas.
