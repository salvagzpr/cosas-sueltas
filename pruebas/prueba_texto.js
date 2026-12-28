// Ruido, reparto, tipo y fechas: node pruebas/prueba_texto.js
const T=require('../texto.js'),a=require('assert'),n=t=>T.varias(t).map(x=>x.n),s=t=>{const{tipo,...r}=T.una(t);return r},ig=(x,y)=>a.deepEqual(x,y);
ig(n('Colgar el espejo\n\n- Llamar al taller\n2) Mirar fianza\n[ ] Bombilla\n10 bolsas'),['Colgar el espejo','Llamar al taller','Mirar fianza','Bombilla','10 bolsas']);
// Los formatos de copia de WhatsApp: Android sin año, con y sin segundos, a. m. con espacio fino, web, exportado; y Telegram.
for(const c of['[27/12, 10:15] Ana Pérez: ','[27/12, 9:05 p. m.] +34 600 00 00 00: ','[27/12/26, 10:15:02] ~ Ana 🌿: ','\u200e[27/12/2026, 10:15\u202fp.\u00a0m.] Ana: ','[10:15, 27/12/2026] Ana: ','27/12/26, 10:15 - Ana: ','[27.12.26, 10:15] Ana: '])ig(n(c+'Colgar el espejo'),['Colgar el espejo'],c);
ig(n('Ana, [27/12/2026 10:15]\nColgar el espejo'),['Colgar el espejo']);
ig(T.varias('[27/12, 10:15] Ana: Colgar el espejo\ncon taco del 8\n[27/12, 10:16] Ana: https://t.es/x\n[27/12, 10:17] Ana: <Multimedia omitido>').map(({tipo,...r})=>r),[{n:'Colgar el espejo',nota:'con taco del 8'},{n:'Mirar t.es',url:'https://t.es/x'}]);
ig(n('27/12/26, 9:00 - Los mensajes y las llamadas están cifrados de extremo a extremo.\n27/12/26, 9:05 - Ana: Uno: con dos puntos\n27/12/26, 9:06 - Ana: Dos <Se editó este mensaje.>\n27/12/26, 9:07 - Ana: Eliminaste este mensaje'),['Uno: con dos puntos','Dos']);
let l=T.limpia('[27/12, 10:15] Ana: Uno\nmás\n[27/12, 10:16] Ana: Dos');ig(l,{t:'Uno\n↳ más\nDos',quita:['fecha, hora y nombre']});ig(T.limpia(l.t).t,l.t);
// No es ruido
for(const t of['Cena 27/12 a las 21:30','Comprar: pan','Reunión [urgente] 10:15','Llamar a Ana: 600 000 000','Mirar esto https://t.es/a?id=3&b=2'])ig(T.limpia(t),{t,quita:[]});
// Compartido
ig(T.compartido({title:'Un taller',text:'https://t.es/a?utm_source=x&id=2&fbclid=3'}).t,'Un taller\n↳ https://t.es/a?id=2');
ig(T.compartido({text:'"Una frase\nde dos líneas"\nhttps://t.es/a#:~:text=Una'}).t,'Una frase\n↳ de dos líneas\n↳ https://t.es/a');
ig(T.compartido({title:'WhatsApp',text:'[27/12, 10:15] Ana: Uno\n[27/12, 10:16] Ana: Dos'}).t,'Uno\nDos');
ig(T.compartido({title:'Pedido',text:'Hola\nLlega el lunes\nEnviado desde mi iPhone'}).t,'Pedido\n↳ Hola\n↳ Llega el lunes');ig(T.compartido({text:'- uno\n- dos'}).t.split('\n').length,2);
ig(s('Ver esto https://t.es/a?b=1.\nluego'),{n:'Ver esto',nota:'luego',url:'https://t.es/a?b=1'});l=T.una('palabra '.repeat(40));a(l.n.length<=121&&l.nota.startsWith('palabra')&&l.tipo=='Nota');a.equal(T.una(' \n '),null);a.equal(T.llano('  ÁRBOL, ya '),'arbol ya');
ig(['Tengo que llamar a Ana','Recuérdame que hay que comprar pan','Hay que ver','Tengo que ir','Hay queso'].map(x=>T.una(x).n),['Llamar a Ana','Comprar pan','Ver','Ir','Hay queso']);
ig(['Llamar a Ana','Devolverle el taladro','Bombilla','Idea: un huerto','No olvidar pagar','Taller de Paco'].map(x=>T.una(x).tipo),['Tarea','Tarea','Tarea','Nota','Tarea','Tarea']);
const ya=new Date(2026,11,28,12,0);// lunes
for(const[t,r]of[['Dentista mañana a las 10','2026-12-29T10:00'],['Llamar pasado mañana','2026-12-30'],['El viernes por la mañana','2027-01-01'],['Cena el sábado a las 9 y media de la noche','2027-01-02T21:30'],['ITV el 5 de enero','2027-01-05'],['Pagar 30/12','2026-12-30'],['Cita 12/1/27 18:30','2027-01-12T18:30'],['Sacar la basura a las 8','2026-12-29T08:00'],['Hoy a las 20:15','2026-12-28T20:15'],['Esta tarde a las 7','2026-12-28T19:00'],['Correr por la mañana',''],['1/2 kilo de harina','2027-02-01'],['Comprar 3 lámparas',''],['Ver https://t.es/12/1/a','']])if(!t.startsWith('1/2'))a.equal(T.cuando(t,ya),r,t);
a(T.sucia({n:'[27/12, 10:15] Ana: Uno'})&&!T.sucia({n:'Uno',nota:'a las 10:15'}));
// Varias cosas en una línea
for(const[t,x]of[['Llamar a Ana, comprar pan y pagar la luz',['Llamar a Ana','Comprar pan','Pagar la luz']],['Llamar a Ana y comprar pan',0],['Tengo que llamar a Ana, pedir cita',['Llamar a Ana','Pedir cita']],['bombillas, pilas, cinta americana',['Bombillas','Pilas','Cinta americana']],['Pan, sal, ABC, regar las plantas, Luz',['Pan','Sal','ABC','Regar las plantas','Luz']],['Taladro; escalera',['Taladro','Escalera']],
 ['Comprar pan, leche y huevos',0],['Llamar a Ana, la del taller',0],['Pan y leche',0],['Comprar 1,5 litros de aceite',0],['Subir y bajar',0],['Cena el sábado, 9 de enero',0],['Idea: pan, sal, luz',0],['Buscar un sitio donde afilen, si puede ser cerca, cuchillos y tijeras',0]])ig(n(t),x||[t]);
ig(T.varias('Comprar pan, leche y huevos',{separa:new Set(['Comprar pan, leche y huevos'])}).map(x=>x.n),['Comprar pan','Comprar leche','Comprar huevos']);ig(T.varias('pan, sal, luz',{junta:new Set(['pan, sal, luz'])}).map(x=>x.n),['pan, sal, luz']);
ig(n('[27/12, 10:15] Ana: llamar a Ana, comprar pan\n[27/12, 10:16] Ana: Flauta'),['Llamar a Ana','Comprar pan','Flauta']);
for(const[t,x]of[['Barnizar la mesa mañana a las 10','Barnizar la mesa'],['Mañana llamar a Ana','Llamar a Ana'],['Pagar para el viernes','Pagar'],['Correr por la mañana','Correr por la mañana'],['Leer el periódico de hoy','Leer el periódico de hoy'],['Terminar antes de mañana','Terminar antes de mañana'],['Dentista el lunes por la tarde a las 5 y media','Dentista']])a.equal(T.sinFecha(t),x,t);
console.log('Texto: correcto');
