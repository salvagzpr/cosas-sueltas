// Dibujos de las piezas. Cada cosa sin foto recibe el icono de la galería (galeria.js) que mejor corresponde a sus palabras; si no hay ninguno, sus siglas o su inicial.
// Se puede elegir otro a mano: columna «Tela» de la hoja (nombre heredado), «dib:clave». Los dibujos propios de aquí quedan para elegirlos a mano y para otras pantallas.
const DIBUJOS=(()=>{
// Colores: fondo, principal, segundo, letra.
const K={azul:['#2433d1','#ffd12e','#ff8fc0','#fff'],naranja:['#ff6b1a','#1c1147','#ffe08a','#1a0d33'],verde:['#0a5a49','#ffb3d1','#ffd12e','#fff'],rosa:['#ff9cc8','#c9123f','#2433d1','#2a0a2e'],sol:['#ffcb1f','#e2261f','#1b1a4b','#1b1a4b'],rojo:['#d81f33','#ffd9c2','#1b1a4b','#fff'],cielo:['#8ed4ff','#1f2fc4','#ff6b1a','#0c1a4a'],lila:['#b8a0ff','#1c1147','#ffe25a','#1c1147'],noche:['#17173a','#ff6b1a','#8ed4ff','#fff'],menta:['#7fe0b0','#0a4a52','#ff5a4f','#06332f']};
const p=(d,c='a')=>`<path class="${c}" d="${d}"/>`,o=(x,y,r,c='a')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`,l=(d,c='a',w=7)=>`<path class="l${c}" stroke-width="${w}" d="${d}"/>`;
// clave: [nombre, color, dibujo de 100 × 100 (a principal, b segundo, f fondo)]
const T={
llamada:['Llamada','cielo',p('M14 22L34 12l14 24-12 10c5 12 12 19 23 24l11-12 22 15-9 20C40 98 6 56 14 22z')+l('M58 14a30 30 0 0 1 29 30M58 30a14 14 0 0 1 14 14','b')],
mensaje:['Mensaje','rosa',p('M6 22h88v58H6z')+p('M6 22h88L50 58z','b')+l('M6 80l30-30M94 80L64 50','f',3)],
regalo:['Regalo','rojo',p('M12 40h76v50H12z')+p('M6 26h88v18H6z')+p('M42 26h16v64H42z','b')+p('M50 26C26 26 22 4 36 6c8 1 12 12 14 20 2-8 6-19 14-20 14-2 10 20-14 20z','b')],
luz:['Luz','noche',o(50,42,30,'a')+p('M36 64h28v10H36z')+p('M36 77h28v7H36zM42 87h16v7H42z','b')+l('M40 44l10 10 10-10M50 54v18','f',4)],
arreglo:['Arreglo','sol',p('M8 82L48 42l12 12-40 40c-8 6-18-4-12-12z')+p('M92 24L76 40 62 38l-2-14L76 8C56 0 40 18 46 36l18 18c18 6 36-10 28-30z','b')],
coche:['Coche y moto','rojo',p('M4 54l14-6 12-22h38l16 22 12 5v25H4z')+p('M35 33h13v15H27zM54 33h11l10 15H54z','b')+o(26,78,12,'b')+o(76,78,12,'b')+o(26,78,5,'f')+o(76,78,5,'f')],
viaje:['Viaje','cielo',p('M92 10c6 6 0 16-8 24l8 46-9 8-18-38-18 17 2 16-8 7-9-20-20-9 7-8 16 2 17-18L12 19l8-9 46 8c8-8 18-14 26-8z')+l('M8 92h26M16 82h10','b',5)],
monte:['Aire libre','verde',p('M2 90L36 26l20 36 12-18 30 46z')+p('M36 26l12 22-8-3-6 8-8-8z','b')+o(76,20,11,'b')],
casa:['Casa','naranja',p('M50 8L94 46v46H6V46z')+p('M40 60h22v32H40z','b')+p('M18 50h14v14H18zM70 50h14v14H70z','b')+p('M72 10h12v20L72 20z')],
limpieza:['Limpieza','menta',p('M60 4l10 4-20 48-10-4z','b')+p('M22 50l42 18-8 28H8z')+l('M22 94l8-26M38 95l7-20','f',4)+o(82,58,8,'b')+o(90,38,5,'b')],
ropa:['Ropa','lila',p('M34 10l-30 18 10 24 12-6v46h48V46l12 6 10-24-30-18c-6 12-26 12-32 0z')+p('M34 60h32v8H34zM34 74h32v8H34z','b')],
compra:['Compra','sol',p('M12 34h76l-8 58H20z')+l('M32 46V26a18 18 0 0 1 36 0v20','b',7)],
dinero:['Dinero','verde',o(56,46,38,'b')+o(44,56,38,'a')+l('M60 40a19 19 0 1 0 0 32M18 51h30M18 61h28','f',7)],
papeles:['Papeles','azul',p('M18 6h46l20 20v68H18z','a')+p('M64 6v20h20z','b')+l('M30 40h40M30 54h40M30 68h24','f',6)],
salud:['Salud','rosa',p('M36 8h28v28h28v28H64v28H36V64H8V36h28z')+l('M14 50h22l7-14 12 28 8-14h23','f',5)],
comida:['Comida','naranja',o(54,54,38,'a')+o(54,54,25,'f')+o(54,54,17,'b')+l('M8 10v24M2 10v16c0 12 12 12 12 0V10M8 36v56','b',4)],
planta:['Plantas','menta',p('M28 66h44l-7 28H35z','b')+p('M50 66C46 40 24 36 10 38c2 20 18 30 40 28z')+p('M50 60C50 30 68 12 90 10c4 28-12 48-40 50z')+l('M50 70V50','a',5)],
animal:['Animales','lila',p('M18 14l20 16h24l20-16v44c0 44-64 44-64 0z')+o(37,50,5,'b')+o(63,50,5,'b')+p('M44 62h12l-6 8z','b')+l('M50 70v6','b',3)],
libro:['Libro','azul',p('M50 24C36 12 18 12 4 16v64c14-4 32-4 46 8z')+p('M50 24c14-12 32-12 46-8v64c-14-4-32-4-46 8z','b')+l('M14 32c10-2 18 0 26 5M14 48c10-2 18 0 26 5','f',4)],
musica:['Música','noche',p('M34 18L86 8v14L34 32z')+l('M37 24v52M83 14v50','a',6)+p('M37 76a15 11 0 1 1-30 0 15 11 0 0 1 30 0zM83 64a15 11 0 1 1-30 0 15 11 0 0 1 30 0z','b')],
cine:['Cine','rojo',p('M6 40h88v52H6z')+p('M4 26L88 6l4 16L8 42z','b')+l('M24 21l8 16M46 16l8 16M68 11l8 16','f',7)+p('M42 52l22 14-22 14z','f')],
pantalla:['Ordenador','menta',p('M8 12h84v58H8z')+p('M16 20h68v42H16z','b')+p('M38 70h24l6 22H32z')+l('M28 34l10 8-10 8M46 50h16','a',5)],
foto:['Fotos','sol',p('M6 28h22l8-14h28l8 14h22v58H6z')+o(50,56,23,'b')+o(50,56,12,'f')+p('M78 36h8v7h-8z','f')],
idea:['Idea','lila',p('M50 2l11 27 28-10-10 28 19 11-26 8 5 30-27-15-27 15 5-30-26-8 19-11-10-28 28 10z','b')+o(50,52,17,'a')],
gente:['Gente','rosa',o(32,30,18,'a')+p('M2 92c0-52 60-52 60 0z')+o(68,36,16,'b')+p('M42 92c0-46 54-46 54 0z','b')],
estudio:['Estudio','azul',p('M50 16L98 38 50 60 2 38z')+p('M22 52l28 13 28-13v22c-14 14-42 14-56 0z','b')+l('M90 42v34','a',5)],
deporte:['Deporte','verde',o(50,50,42,'a')+l('M50 8c-18 24-18 60 0 84M8 50c24-18 60-18 84 0M20 20c16 6 24 18 24 34','f',5)],
fecha:['Fecha','naranja',p('M10 18h80v74H10z')+p('M10 18h80v20H10z','b')+l('M30 8v18M70 8v18','a',7)+p('M24 50h14v12H24zM44 50h14v12H44zM64 50h14v12H64zM24 70h14v12H24z','f')+p('M44 70h14v12H44z','b')]};
// Sin palabra conocida: composiciones que no representan nada.
const X=[['azul',o(70,30,30,'a')+p('M0 100V50a50 50 0 0 1 50 50z','b')+p('M50 100h50V50z','a')],['sol',p('M0 0h50v50H0z','b')+p('M50 50h50v50a50 50 0 0 1-50-50z')+p('M100 0v50a50 50 0 0 1-50-50z','b')+o(25,75,17)],['menta',l('M-5 70c20-50 40 30 60-20s40 20 55-20','a',14)+l('M-5 98c20-50 40 30 60-20s40 20 55-20','b',14)+o(24,22,14,'b')],['rosa',p('M0 100L34 0l33 100zM60 0h40v40z')+p('M100 100V46a27 27 0 0 0 0 54z','b')+o(78,72,16,'b')],['noche',o(50,50,46,'a')+o(50,50,33,'f')+o(50,50,21,'b')+p('M50 50h50v50H50z','f')+p('M60 60h30v30H60z')],['naranja',p('M0 34h100v14H0zM0 62h100v14H0z')+p('M22 10h18v80H22zM64 10h18v80H64z','b')],['cielo',p('M50 0a50 50 0 0 1 0 100z')+p('M50 14a36 36 0 0 0 0 72z','b')],['lila',p('M10 10h34v34H10zM56 56h34v34H56z')+o(73,27,17,'b')+o(27,73,17,'b')]];
const h=t=>{let n=2166136261;for(const c of String(t))n=Math.imul(n^c.charCodeAt(0),16777619);n^=n>>>13;n=Math.imul(n,1540483477);return(n^n>>>15)>>>0};
const G=typeof GALERIA!='undefined'?GALERIA:require('./galeria.js'),GK=new Map(G.map(x=>['g-'+x[0],x]));
// Palabra normal, 3; expresión de varias palabras, 4; palabra débil (~), 1. «*», cualquier terminación; sin ella se admite el plural.
const PAL=G.flatMap(x=>x[3].split(',').map(w=>{const d=w[0]=='~';w=w.replace('~','');return{k:'g-'+x[0],p:(d?1:3)+(w.includes(' ')?1:0),l:w.length,r:new RegExp('(?:^| )'+w.split(' ').map(y=>y.endsWith('*')?y.slice(0,-1)+'[a-z0-9]*':/z$/.test(y)?y.slice(0,-1)+'(?:z|ces)':y+'(?:e?s)?').join(' ')+'(?= |$)')}}));
/** Claves que corresponden a un texto, de mejor a peor: primero el peso; después, lo que aparece antes; después, la palabra más larga. */
const busca=(n,nota='')=>{const v=new Map,ve=(t,f)=>{if(t)for(const x of PAL){const m=t.match(x.r);if(!m)continue;const c=[x.p*f,m.index,x.l],a=v.get(x.k);if(!a||c[0]>a[0]||(c[0]==a[0]&&(c[1]<a[1]||(c[1]==a[1]&&c[2]>a[2]))))v.set(x.k,c)}};ve(TEXTO.llano(n),1);ve(TEXTO.llano(nota).slice(0,300),.3);return[...v].sort(([,a],[,b])=>b[0]-a[0]||a[1]-b[1]||b[2]-a[2]).map(x=>x[0])};
// Siglas («AEGP») o inicial de la primera palabra con contenido, sobre una forma plana.
const VACIAS=/^(el|la|los|las|un|una|unos|unas|de|del|al?|en|con|por|para|y|o|que|mi|su|lo|se|no|mas|otr[oa]s?|nuev[oa]s?)$/;
const siglas=n=>{const w=String(n).split(/[^\p{L}\p{N}]+/u).filter(Boolean),s=w.length>1&&w.every(x=>x==x.toUpperCase())?'':w.find(x=>/^\p{Lu}{2,5}$/u.test(x)),u=w.find(x=>!VACIAS.test(TEXTO.llano(x)))||w[0]||'·';return s||(w.length==1&&/^\p{Lu}{2,5}$/u.test(w[0])?w[0]:u[0].toUpperCase())};
const FORMA=['<circle class="b" cx="56" cy="50" r="46"/>','<path class="b" d="M8 96V50a46 46 0 0 1 92 0v46z"/>','<path class="b" d="M54 2l46 48-46 48L8 50z"/>','<path class="b" d="M8 4h92v46a46 46 0 0 1-92 0z"/>'];
const memo=new Map,otros=new Map,N=Object.keys(K);
/** Clave del dibujo: la elegida a mano, la del icono que mejor corresponde o «m» y siglas. */
const existe=k=>GK.has(k)||T[k]||X[k];
const clave=d=>{const m=/^dib:([\w-]+)$/.exec(d.tela||'');if(m&&existe(m[1]))return m[1];const c=d.n+'|'+(d.nota||'');if(memo.has(c))return memo.get(c);const v=busca(d.n,d.nota)[0]||'m-'+siglas(d.n);memo.set(c,v);return v};
const base=k=>GK.has(k)?GK.get(k)[2]:T[k]?T[k][1]:X[k]?X[k][0]:N[h(k)%N.length];
const svg=k=>{if(GK.has(k))return`<svg class="dib gal" viewBox="16 16 224 224" aria-hidden="true">${GK.get(k)[4]}</svg>`;if(k.startsWith('m-')){const s=k.slice(2).replace(/[^\p{L}\p{N}·]/gu,'');return`<svg class="dib mono" viewBox="0 0 108 100" aria-hidden="true">${FORMA[h(k)%4]}<text class="f" x="54" y="${s.length>1?66:82}" text-anchor="middle" font-size="${[0,92,74,58,46,38][s.length]||38}">${s}</text></svg>`}return`<svg class="dib" viewBox="0 0 100 100" aria-hidden="true">${T[k]?T[k][2]:X[k][1]}</svg>`};
const vars=(k,otro)=>{const c=K[otro||base(k)];return`--f:${c[0]};--a:${c[1]};--b:${c[2]};--t:${c[3]}`};
return{h,clave,svg,vars,de:d=>svg(clave(d)),estilo:d=>vars(clave(d),otros.get(d.id)),
  /** Si dos piezas vecinas salen del mismo color, la segunda toma otro. Recibe las piezas en su orden. */
  reparte(l){let a='',b='';for(const d of l){const c=base(clave(d));let i=N.indexOf(c),x=c;while(x==a||x==b)x=N[(i+=3)%N.length];x==c?otros.delete(d.id):otros.set(d.id,x);b=a;a=x}},busca,lista:[...GK.keys(),...Object.keys(T),...X.keys()].map(String),
  nombre:k=>GK.get(k)?.[1]||(T[k]?T[k][0]:X[k]?'Composición '+(+k+1):'Inicial '+k.slice(2)),
  /** Para el buscador: por nombre o por el principio de cualquiera de sus palabras. */
  filtra(q){q=TEXTO.llano(q);if(!q)return this.lista;const a=busca(q),b=this.lista.filter(k=>TEXTO.llano(this.nombre(k)+' '+(GK.get(k)?.[3]||'').replace(/[*~]/g,'')).replace(/^/,' ').includes(' '+q));return[...new Set([...a,...b])]}}})();
if(typeof module!='undefined')module.exports=DIBUJOS;
