// Pasa una cosa a la hoja de otra aplicación personal. Todas viven en salvagzpr.github.io, así que comparten el almacén del navegador:
// se usa el enlace que la otra aplicación ya guardó en este dispositivo. No se copia ni se muestra, y solo viaja a su propio script.
// Sin cobertura queda en cola. El identificador es fijo: un reenvío no duplica la fila.
const TRASPASO=(()=>{
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const dia=()=>TEXTO.isoD(new Date),junta=(...x)=>x.filter(Boolean).join('\n'),nota=d=>junta(d.nota,d.quien&&'Con: '+d.quien),web=u=>/^https?:\/\//i.test(u||'')?u:'';
// Ámbitos de «Por descubrir» (GRUPOS, en su js/lugares.js): [clave, botón, tipo que se escribe, palabras que lo proponen]. Lo que va tras el guion solo distingue botones.
const LUGAR=[['ruta','Ruta a pie','Ruta a pie',/\b(rutas?|senderos?|senderismo|caminito|caminata|via verde|vereda)\b(?! en (coche|moto))/],['ruta-coche','Ruta en coche','Ruta en coche',/\b(ruta en (coche|moto)|carretera)\b/],
['comer','Para comer','',/\b(restaurantes?|bar|taberna|bodega|meson|cafeteria|cerveceria|pizzeria|hamburgueseria|asador|heladeria|venta|tapas|comer|cenar)\b/],['campo','Naturaleza','Paraje natural',/\b(sierra|monte|pico|cascada|cueva|bosque|laguna|lago|embalse|rio|valle|desfiladero)\b/],['playa','Playa','Playa',/\b(playa|cala|piscina natural)\b/],['verde','Parque','Parque',/\b(parque|jardin|jardines)\b/],
['pueblo','Ciudad o pueblo','Ciudad',/\b(ciudad|pueblo|casco antiguo)\b/],['hotel','Hotel','Hotel',/\b(hotel|hostal|albergue|camping|casa rural|parador|alojamiento)\b/],['monum','Monumento','Monumento',/\b(castillo|alcazar|alcazaba|catedral|iglesia|ermita|monasterio|palacio|muralla|dolmen)\b/],['museo','Museo','Museo',/\b(museo|galeria|exposicion)\b/],['mirador','Mirador','Mirador',/\bmirador\b/],
['mercado','Mercadillo','Mercadillo',/\b(mercado|mercadillo|rastro|feria)\b/],['tienda','Tienda','Tienda',/\b(tienda|libreria)\b/],['ocio','Ocio','Ocio',/\b(teatro|cine|concierto|festival|zoo|acuario|balneario)\b/],['otro','Otro','']];
// ap: aplicación; en: dónde guardó su enlace; h: pestaña; op/pide: lo que hay que preguntar; f: ficha con los nombres de campo de su script.
const DEST={
deseo:{ap:'Wishlist',q:'Algo que quiero',dib:'compra',en:'eb-enlace',h:'deseos',op:[['Prioritario','Prioritario'],['No prioritario','Conveniente'],['Aleatorio','¿Capricho?']],def:'No prioritario',f:(d,o)=>({n:d.n,niv:o,est:'Pendiente',url:web(d.url),nota:nota(d),alta:dia()})},
regalo:{ap:'Wishlist',q:'Un regalo',dib:'regalo',en:'eb-enlace',h:'regalos',pide:'¿Para quién es?',def:d=>d.quien||'',f:(d,o)=>({per:o,n:d.n,est:'Idea',fecha:(d.cuando||'').slice(0,10),url:web(d.url),nota:d.nota,alta:dia()})},
sitio:{ap:'Por descubrir',q:'Un lugar o una ruta',dib:'g-map-trifold',en:'syr-enlace',h:'sitios',op:LUGAR.map(l=>[l[0],l[1]]),def:d=>{const t=TEXTO.llano(d.n);return(LUGAR.find(l=>l[3]?.test(t))||[''])[0]},f:(d,o)=>{const m=/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.\w+\/maps|maps\.google)/.test(d.url||''),l=LUGAR.find(l=>l[0]==o);return{n:d.n,gr:o.split('-')[0],cat:l[2],est:'Por visitar',nota:junta(nota(d),m?'':web(d.url)),maps:m?d.url:'',alta:dia()}}},
receta:{ap:'Por descubrir',q:'Una receta',dib:'planta',en:'syr-enlace',h:'recetas',f:d=>({n:d.n,url:web(d.url),nota:nota(d),alta:dia()})},
garaje:{ap:'Garaje',q:'Algo del coche o la moto',dib:'coche',en:'garaje-enlace',h:'avisos',op:[['coche','Coche'],['moto','Moto']],def:d=>/\bmoto\b|yamaha/i.test(d.n)?'moto':'coche',f:(d,o)=>({v:o,pz:'otros',q:d.n,f:(d.cuando||'').slice(0,10),nota:junta(nota(d),web(d.url)),alta:dia()})},
app:{ap:'Mis aplicaciones',q:'Idea para una aplicación',dib:'pantalla',en:'mia-enlace',op:()=>(G('mia-datos',{})?.apps||[]).map(a=>[a.id,a.n]),def:'nuevas-apps',sinVuelta:true}};
// Sin hoja propia: se abre su buscador y se da por pasada.
const FUERA={libro:{ap:'Goodreads',q:'Un libro',dib:'libro',u:d=>'https://www.goodreads.com/search?q='+encodeURIComponent(d.n)},peli:{ap:'Letterboxd',q:'Una película',dib:'cine',u:d=>'https://letterboxd.com/search/'+encodeURIComponent(d.n)+'/'}};
const enlace=k=>{const e=G(k);return e&&/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(e.u)&&/^\w{20,}$/.test(e.k||'')?e:null};
let cola=G('cs-traspasos',[]),enviando=null,temp,avisa=()=>{};
const suyo=t=>Object.assign(Error(t),{suyo:true}),pide=async(e,x)=>{const r=await fetch(e.u,{method:'POST',body:JSON.stringify({k:e.k,...x})}).then(r=>r.json());if(!r.ok)throw suyo(r.error)};
const manda=c=>{const D=DEST[c.dest],e=enlace(D.en);if(!e)throw suyo('clave');return c.dest=='app'?pide(e,{op:'nota',id:c.id,app:c.o,t:c.t}):pide(e,{op:'lote',h:D.h,c:[{id:c.id,d:c.d}]})};
function envia(){return enviando??=(async()=>{await null;clearTimeout(temp);const mal=[],fijo=e=>e.suyo&&e.message!='ocupado';
  for(let c;c=cola.find(x=>!mal.some(m=>m[0]==x));)try{await manda(c);cola=cola.filter(x=>x!=c);P('cs-traspasos',cola)}catch(e){mal.push([c,e]);if(!fijo(e))temp=setTimeout(envia,30000)}
  enviando=null;avisa([...new Set(mal.map(([c,e])=>`${DEST[c.dest].ap}: ${!fijo(e)?'sin conexión; se enviará solo':e.message=='clave'?'ábrala en este dispositivo y conéctela de nuevo':e.message}`))]);return!mal.length})()}
return{DEST,FUERA,envia,al(f){avisa=f},hay:k=>!!enlace(DEST[k].en),pendientes:()=>cola.length,
  opciones:k=>{const o=DEST[k].op;return typeof o=='function'?o():o},defecto:(k,d)=>{const x=DEST[k].def;return typeof x=='function'?x(d):x||''},
  /** Pone el traspaso en cola y lo devuelve, por si hay que deshacerlo. */
  pasa(k,d,o){const c={id:'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),dest:k,o};if(k=='app')c.t=junta(d.n,d.nota,d.url);else{c.d={id:c.id};for(const[a,v]of Object.entries(DEST[k].f(d,o)))if(v)c.d[a]=String(v)}
    const antes=cola;cola=[...cola,c];if(!P('cs-traspasos',cola)){cola=antes;return null}return c},
  deshace(c){cola=[...cola,{id:c.id,dest:c.dest,d:null}];P('cs-traspasos',cola);return envia()}}
})();
addEventListener('online',()=>TRASPASO.envia());
