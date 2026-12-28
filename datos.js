// Datos: primero en este dispositivo, después en la hoja privada (si hay enlace personal).
// Textos en localStorage; fotos en IndexedDB. Todo cambio entra en una cola que solo se vacía cuando la hoja lo confirma:
// lo anotado antes de conectar la hoja está en la cola y sube al conectarla.
const DATOS=(()=>{
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const lee=t=>{const m=String(t).match(/#enlace=(.+)$/);if(!m)return;let a;try{a=decodeURIComponent(m[1].trim()).split('|')}catch{return}
  if(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(a[0])&&/^\w{20,}$/.test(a[1]||''))return{u:a[0],k:a[1]}};
let D=G('cs-cosas',{}),cola=G('cs-cola',{}),colaF=G('cs-cola-fotos',[]),E=G('cs-enlace'),temp,enviando=false,cambios=0,avisa=()=>{};
const guarda=()=>P('cs-cola',cola)&&P('cs-cosas',D)&&P('cs-cola-fotos',colaF);
// ---------- fotos ----------
let bd;const abreBD=()=>bd??=new Promise((si,no)=>{const r=indexedDB.open('cosas-sueltas',1);r.onupgradeneeded=()=>r.result.createObjectStore('fotos');r.onsuccess=()=>si(r.result);r.onerror=()=>{bd=null;no(r.error)}});
const idb=async(modo,f)=>{const b=await abreBD();return new Promise((si,no)=>{const t=b.transaction('fotos',modo),r=f(t.objectStore('fotos'));t.oncomplete=()=>si(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const FOTO=/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/,TROZO=45000;
const fLee=id=>idb('readonly',s=>s.get(id)),fPon=(id,v)=>idb('readwrite',s=>s.put(v,id));
let pedidas=new Map,tf;
async function traeFotos(){const l=[...pedidas.keys()].slice(0,5);if(!l.length||!E)return;const q=l.map(i=>[i,pedidas.get(i)]);l.forEach(i=>pedidas.delete(i));
  let r={};try{r=await pide('fotos',{ids:l})}catch{}
  for(const[i,si]of q){const v=FOTO.test(r[i]||'')?r[i]:null;if(v)await fPon(i,v).catch(()=>{});si(v)}if(pedidas.size)traeFotos()}
const foto=async id=>{const v=await fLee(id).catch(()=>null);if(v||!E||!navigator.onLine)return v||null;return new Promise(si=>{const a=pedidas.get(id);pedidas.set(id,a?x=>{a(x);si(x)}:si);clearTimeout(tf);tf=setTimeout(traeFotos,60)})};
// ---------- envío ----------
const pide=async(op,x)=>{if(!E)throw Error('sin enlace');const r=await fetch(E.u,{method:'POST',body:JSON.stringify({k:E.k,op,...x})}).then(r=>r.json());if(!r.ok)throw Error(r.error);return r.r};
const luego=t=>{clearTimeout(temp);temp=setTimeout(envia,t)},pend=()=>Object.keys(cola).length+colaF.length;
const estado=e=>avisa(!e?'':e.message=='clave'?'clave':pend()?'Sin conexión con la hoja. Lo nuevo está guardado aquí y se enviará solo.':'Sin conexión con la hoja. Se ve lo último guardado aquí.');
async function manda(){
  while(colaF.length){const id=colaF[0],v=await fLee(id);if(v)await pide('foto',{id,p:v.match(new RegExp(`.{1,${TROZO}}`,'g'))});colaF=colaF.filter(x=>x!=id);guarda()}
  for(let l;(l=Object.keys(cola).slice(0,40)).length;){const c=l.map(id=>({id,d:cola[id]})),antes=c.map(x=>JSON.stringify(x.d));await pide('lote',{c});l.forEach((id,i)=>{if(JSON.stringify(cola[id])==antes[i])delete cola[id]});guarda()}}
async function envia(){clearTimeout(temp);if(enviando||!E)return;enviando=true;let err;try{await manda()}catch(e){err=e;if(e.message!='clave')temp=setTimeout(envia,30000)}enviando=false;if(!err&&pend())luego(50);estado(err)}
const recibe=r=>{D=Object.fromEntries(r.map(x=>[x.id,x]));for(const[i,d]of Object.entries(cola))if(d)D[i]=d;else delete D[i];P('cs-cosas',D)};
const pon=d=>{cambios++;d={...d,id:String(d.id),mod:new Date().toISOString()};for(const k in d)if(d[k]==='')delete d[k];D[d.id]=d;cola[d.id]=d;
  const ok=guarda();luego(700);return ok};
return{hay:()=>!!E,
  // Otra ventana de la aplicación puede haber conectado la hoja: se vuelve a leer lo guardado. Dice si acaba de conectarse.
  relee(){if(E)return false;E=G('cs-enlace');return!!E},todas:()=>Object.values(D),una:id=>D[id],pon,pendientes:pend,foto,al(f){avisa=f},
  quita(id){cambios++;delete D[id];cola[id]=null;guarda();luego(700)},
  async ponFoto(v,id){id??='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);await fPon(id,v);return id},
  // La foto entra en la cola al quedar unida a una cosa, no antes: así no suben fotos descartadas.
  subeFoto(id){if(id&&!colaF.includes(id)){colaF.push(id);guarda();luego(700)}},
  envia,enlace:()=>E?location.origin+location.pathname+'#enlace='+encodeURIComponent(E.u+'|'+E.k):'',
  conecta(t){const n=lee(t);if(!n)return false;
    // Hoja distinta de la anterior: se vuelve a poner todo en cola para que no falte nada en la nueva.
    if(E&&E.u!=n.u){for(const d of Object.values(D)){cola[d.id]=d;if(d.foto&&!colaF.includes(d.foto))colaF.push(d.foto)}guarda()}
    P('cs-enlace',E=n);return true},
  async trae(){if(!E)return;try{let r,n,i=0;do{n=cambios;r=await pide('todo')}while(n!=cambios&&++i<4);if(n==cambios)recibe(r.cosas||[]);await envia()}catch(e){estado(e)}},
  // Fotos que ya no usa ninguna cosa. Solo al arrancar: durante el uso pueden hacer falta para deshacer.
  async limpia(guardadas=[]){const usa=new Set([...Object.values(D).map(d=>d.foto),...colaF,...guardadas]);if(!Object.keys(D).length)return;for(const k of await idb('readonly',s=>s.getAllKeys()))if(!usa.has(k))await idb('readwrite',s=>s.delete(k))},
  async copia(){const fotos={};for(const d of Object.values(D))if(d.foto){const v=await foto(d.foto);if(v)fotos[d.foto]=v}return{aplicacion:'cosas-sueltas',fecha:new Date().toISOString(),cosas:Object.values(D),fotos}},
  // Recuperar una copia añade lo que falta y no pisa lo que ya está.
  async recupera(c){if(c?.aplicacion!='cosas-sueltas'||!Array.isArray(c.cosas))throw Error('Ese archivo no es una copia de Notas y tareas.');let n=0;
    for(const d of c.cosas){if(!d||!/^[\w-]{1,60}$/.test(d.id)||!d.n||D[d.id])continue;const x={};for(const k of['id','n','quien','nota','url','est','sitio','foto','tela','alta','fin','tipo','cuando','orden','tam'])if(d[k])x[k]=String(d[k]);
      const v=c.fotos?.[x.foto];if(x.foto&&/^[\w-]{1,60}$/.test(x.foto)&&FOTO.test(v||'')){await fPon(x.foto,v);this.subeFoto(x.foto)}else delete x.foto;pon(x);n++}return n}}
})();
addEventListener('online',()=>DATOS.envia());
