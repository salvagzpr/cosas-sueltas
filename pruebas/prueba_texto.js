// Reparto de lo pegado o compartido en cosas: node pruebas/prueba_texto.js
const T=require('../texto.js'),a=require('assert'),n=t=>T.varias(t).map(x=>x.n);
a.deepEqual(n('Colgar el espejo\n\n- Llamar al taller\n2) Mirar fianza\n[ ] Bombilla\n10 bolsas'),['Colgar el espejo','Llamar al taller','Mirar fianza','Bombilla','10 bolsas']);
a.deepEqual(T.varias('[27/12/26, 10:15:02] Ana Pérez: Colgar el espejo\ncon taco del 8\n[27/12/26, 10:16] Ana Pérez: https://t.es/x\n[10:17, 27/12/2026] Ana: <Multimedia omitido>'),[{n:'Colgar el espejo',nota:'con taco del 8'},{n:'Mirar t.es',url:'https://t.es/x'}]);
a.deepEqual(n('27/12/26, 9:05 - Ana: Uno: con dos puntos\n27/12/26, 9:06 - Ana: Dos\n27/12/26, 9:07 - Ana: Eliminaste este mensaje'),['Uno: con dos puntos','Dos']);
a.deepEqual(n('[27/12/26, 10:16] Ana: <Multimedia omitido>\n[27/12/26, 10:16] Ana: Tres'),['Tres']);
a.deepEqual(T.una('Ver esto https://t.es/a?b=1.\nluego'),{n:'Ver esto',nota:'luego',url:'https://t.es/a?b=1'});
const l=T.una('palabra '.repeat(40));a(l.n.length<=121&&l.nota.startsWith('palabra'));a.equal(T.una(' \n '),null);a.equal(T.llano('  ÁRBOL, ya '),'arbol ya');
console.log('Texto: correcto');
