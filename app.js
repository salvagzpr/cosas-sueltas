const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],H=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hoy=()=>{const d=new Date;return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)},dia=t=>t?new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}):'';
// Los identificadores ordenan: lo último anotado, primero; y una lista pegada, en su orden.
const nuevoId=(t,i)=>'c'+t.toString(36)+(46655-i).toString(36)+Math.random().toString(36).slice(2,7),QUIETO=matchMedia('(prefers-reduced-motion:reduce)'),espera=t=>new Promise(s=>setTimeout(s,t));
const EST={hacer:'Por hacer',hechas:'Hecha',otro:'En otro sitio'},SITIOS=['Libros','Películas','Compras y regalos','Restaurantes y recetas','Una hoja de Google','Calendario'];
let vista='hacer',persona='',abierta='',nuevas=new Set;
const de=v=>DATOS.todas().filter(d=>(d.est||'Por hacer')==EST[v]).sort((a,b)=>v=='hacer'?(b.alta||'').localeCompare(a.alta||'')||b.id.localeCompare(a.id):(b.fin||'').localeCompare(a.fin||''));
const guarda=d=>{if(!DATOS.pon(d))dice('Este navegador no deja guardar más. Haga una copia desde Opciones.')};

// ---------- mensajes y ventana ----------
let tm;const dice=(t,deshaz,txt='Deshacer')=>{const m=$('#msg');m.innerHTML=`<span>${H(t)}</span>`+(deshaz?`<button>${H(txt)}</button>`:'');if(deshaz)$('button',m).onclick=()=>{m.hidePopover();deshaz()};if(m.matches(':popover-open'))m.hidePopover();m.showPopover();clearTimeout(tm);tm=setTimeout(()=>m.matches(':popover-open')&&m.hidePopover(),deshaz?8000:4500)};
const dlg=$('#dlg');let alCerrar;
const abre=(h,clase='',al)=>{alCerrar?.();alCerrar=al;dlg.className=clase;$('#dc').innerHTML=h;$('#dc').scrollTop=0;if(!dlg.open){dlg.showModal();history.pushState({d:1},'')}};
const cierra=()=>dlg.open&&(history.state?.d?history.back():fuera());
const fuera=()=>{if(!dlg.open)return;const f=alCerrar;alCerrar=null;f?.();dlg.close();abierta='';pinta()};
addEventListener('popstate',fuera);dlg.addEventListener('cancel',e=>{e.preventDefault();cierra()});dlg.addEventListener('click',e=>{if(e.target==dlg||e.target.closest('[data-x]'))cierra()});

// ---------- fotos ----------
let alElegir;for(const i of['cam','gal'])$('#'+i).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)try{alElegir?.(await reduce(f))}catch{dice('No se ha podido leer esa foto. Pruebe con otra.')}};
const elige=(i,f)=>{alElegir=f;$('#'+i).click()};
// Reduce la foto hasta que quepa holgada en la hoja. Al volver a dibujarla se pierden los datos de ubicación que llevara.
async function reduce(f){const b=await createImageBitmap(f,{imageOrientation:'from-image'});for(const[l,c]of[[1100,.76],[1000,.66],[850,.6],[700,.5]]){const e=Math.min(1,l/Math.max(b.width,b.height)),k=document.createElement('canvas');k.width=Math.max(1,b.width*e);k.height=Math.max(1,b.height*e);const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,k.width,k.height);x.drawImage(b,0,0,k.width,k.height);const v=k.toDataURL('image/jpeg',c);if(v.length<220000||l==700)return v}}
const vista1=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){vista1.unobserve(e.target);cargaFoto(e.target)}}),{rootMargin:'500px'});
const cargaFoto=async i=>{const v=await DATOS.foto(i.dataset.f);if(v)i.src=v;else i.closest('.ret,.par,.cab')?.classList.add('sinf')};
const fotos=e=>$$('img[data-f]',e).forEach(i=>vista1.observe(i));

// ---------- retales ----------
const alfiler=n=>`<svg class="alf" viewBox="0 0 30 34" aria-hidden="true"><path d="M8 32L19 11"/><circle cx="20" cy="9" r="7" fill="${TELAS.C[n%10][0]}"/><circle cx="17.500" cy="6.500" r="2"/></svg>`;
const tam=t=>{const n=t.length,l=Math.max(...t.split(/\s+/).map(x=>x.length));return n<=14&&l<=8?'t1':n<=32&&l<=11?'t2':n<=64?'t3':'t4'};
const FORMAS=['zig','rec','bol','zig','fle'];
const retal=(d,ancho,alto,i)=>{const n=TELAS.h(d.id),f=d.foto;return`<button class="ret ${f?'con':FORMAS[(n>>>5)%5]} ${nuevas.has(d.id)?'nue':''}" data-id="${H(d.id)}" style="${TELAS.estilo(d)};flex:${ancho} 1 0;height:${alto}px;--g:${((n>>>12)%50-25)/10}deg;--y:${(n>>>18)%17-8}px;z-index:${1+(n>>>9)%3}">
<span class="som"><span class="te">${f?`<img data-f="${H(f)}" alt="">`:`<strong class="${tam(d.n)}" lang="es">${H(d.n)}</strong>`}</span></span>${f?`<strong class="cin" lang="es">${H(d.n)}</strong>`:''}${d.quien?`<em class="eti">${H(d.quien)}</em>`:''}${alfiler(n>>>20)}<svg class="cos" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M7 7H93V93H7Z" pathLength="100"/></svg></button>`};
// Reparte los retales en filas de ancho y alto desiguales, sin alterar el orden.
const mesa=l=>{const W=$('#v').clientWidth||360,k=Math.max(2,Math.round(W/205)),o=[];let i=0;while(i<l.length){const f=[];let s=0;while(i<l.length&&s<k){const d=l[i],n=TELAS.h(d.id),largo=!d.foto&&(d.n.length>58||d.n.split(/\s+/).some(x=>x.length>13)),p=largo||(d.foto&&(n>>>7)%5==0)?2:1;if(f.length&&s+p>k)break;f.push([d,p*(.86+(n%30)/100),n]);s+=p;i++}
  const alto=(f.some(x=>x[0].foto)?232:158)+(f[0][2]>>>4)%46-(k==2&&f.length==1&&!f[0][0].foto?26:0);o.push(`<div class="fila">${f.map(([d,a,n],j)=>retal(d,a,alto-(n>>>14)%22,j)).join('')}${i>=l.length&&s<k&&l.length>1?`<i style="flex:${k-s} 1 0"></i>`:''}</div>`)}return o.join('')};
const colcha=l=>`<div class="colcha">${l.map(d=>`<button class="par" data-id="${H(d.id)}" style="${TELAS.estilo(d)}">${d.foto?`<img data-f="${H(d.foto)}" alt="">`:''}<strong lang="es">${H(d.n)}</strong></button>`).join('')}</div>`;
const sitios=l=>{const g=new Map;for(const d of l){const s=d.sitio||'Sin indicar';g.set(s,[...(g.get(s)||[]),d])}return[...g].map(([s,l])=>`<section class="caja"><h2>${H(s)}</h2><ul>${l.map(d=>`<li style="${TELAS.estilo(d)}"><button data-id="${H(d.id)}">${H(d.n)}</button><button class="cp" data-copia="${H(d.id)}">Copiar</button></li>`).join('')}</ul></section>`).join('')};
const vacio={hacer:['Aquí no hay nada suelto','Toque el botón para anotar algo, o pegue de golpe la lista que tenga en WhatsApp.'],hechas:['La colcha está por empezar','Cada cosa que termine se cose aquí como un retal más.'],otro:['Nada apartado','Cuando algo de la mesa ya tenga su aplicación o su hoja, márquelo como «Tiene otro sitio» y pasará aquí.']};
function pinta(){
  document.body.dataset.v=vista;const n={};for(const v in EST){const l=de(v);n[v]=l.length;const b=$(`nav [data-v=${v}]`);$('b',b).textContent=l.length;b.setAttribute('aria-current',v==vista?'page':'false')}
  const todo=DATOS.todas(),q=TEXTO.llano($('#q').value);$('#busca').hidden=todo.length<9&&!q;let l=de(vista);
  const g=new Map;if(vista=='hacer')for(const d of l)if(d.quien){const k=TEXTO.llano(d.quien);g.set(k,[d.quien,(g.get(k)?.[1]||0)+1])}if(!g.has(persona))persona='';
  $('#gente').innerHTML=g.size&&!q?[...g].sort((a,b)=>b[1][1]-a[1][1]).map(([k,[t,c]])=>`<button data-p="${H(k)}" aria-pressed="${k==persona}">${H(t)}${c>1?` <b>${c}</b>`:''}</button>`).join(''):'';
  if(persona)l=l.filter(d=>TEXTO.llano(d.quien)==persona);
  const v=$('#v');if(q){l=todo.filter(d=>TEXTO.llano([d.n,d.nota,d.quien,d.sitio].join(' ')).includes(q)).sort((a,b)=>(b.alta||'').localeCompare(a.alta||''));v.innerHTML=l.length?mesa(l):`<div class="vac"><p>No hay nada con «${H($('#q').value)}».</p></div>`}
  else v.innerHTML=!l.length?`<div class="vac"><h2>${vacio[vista][0]}</h2><p>${vacio[vista][1]}</p></div>`:vista=='hacer'?mesa(l):vista=='hechas'?colcha(l):sitios(l);
  if(!DATOS.hay()&&vista=='hacer'&&todo.length)v.insertAdjacentHTML('beforeend','<p class="solo">Por ahora todo se guarda solo en este dispositivo. <button data-op>Conectar la hoja</button></p>');
  fotos(v);nuevas.clear()}

// ---------- anotar ----------
let sinGuardar={t:'',f:''};
function anota(){let f=sinGuardar.f;
  abre(`<form id="fa"><h2>¿Qué hay que hacer?</h2><textarea id="t" rows="3" lang="es" placeholder="Una cosa, o varias: una por línea" aria-label="Qué hay que hacer">${H(sinGuardar.t)}</textarea>
<div id="pre"></div><div class="fil"><button type="button" class="bot" id="bc">Cámara</button><button type="button" class="bot" id="bg">Galería</button></div><div id="fv"></div>
<label id="lq">Quién me puede ayudar, o a quién pedírselo<input id="qn" list="gl" autocomplete="off" placeholder="Opcional"></label><datalist id="gl">${gente()}</datalist>
<div class="fil fin"><button type="button" class="tx" data-x>Cerrar</button><button type="button" class="bot" id="una" hidden>Es una sola cosa</button><button class="bot pri" id="ok">Guardar</button></div></form>`,'anota',()=>{const t=$('#t');if(t)sinGuardar={t:t.value,f}});
  const t=$('#t'),mira=()=>{const l=TEXTO.varias(t.value),v=l.length>1,ya=new Set(DATOS.todas().map(d=>TEXTO.llano(d.n)));$('#una').hidden=!v;$('#ok').textContent=v?`Guardar ${l.length} cosas`:'Guardar';
    $('#pre').innerHTML=v?`<ol>${l.map(d=>`<li>${H(d.n)}${ya.has(TEXTO.llano(d.n))?' <em>ya la tiene</em>':''}</li>`).join('')}</ol>`:l[0]&&ya.has(TEXTO.llano(l[0].n))?'<p>Ya tiene una cosa con ese nombre.</p>':'';$('#fv').classList.toggle('varias',v);t.style.height='auto';t.style.height=Math.min(t.scrollHeight+4,innerHeight*.34)+'px'},
  verF=()=>{$('#fv').innerHTML=f?`<img src="${f}" alt="Foto elegida"><button type="button" class="tx">Quitar la foto</button>`:'';if(f)$('#fv button').onclick=()=>{f='';verF()}};
  t.oninput=mira;mira();verF();t.focus();$('#bc').onclick=()=>elige('cam',x=>{f=x;verF()});$('#bg').onclick=()=>elige('gal',x=>{f=x;verF()});
  const pon=async sola=>{let l=sola?[TEXTO.una(t.value)].filter(Boolean):TEXTO.varias(t.value);if(!l.length&&f)l=[{n:'Foto del '+new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long'})}];if(!l.length){dice('Escriba algo o ponga una foto.');t.focus();return}
    const q=$('#qn').value.trim();let id='';if(f)try{id=await DATOS.ponFoto(f)}catch{dice('No se ha podido guardar la foto en este dispositivo. No se ha anotado nada.');return}
    const a=hoy(),ms=Date.now();const v=de('hacer')[0];l.forEach((d,i)=>{const id0=nuevoId(ms,i),c={id:id0,tela:TELAS.tras(v,id0,l.length-1-i),...d,quien:q,est:'Por hacer',alta:a,...(!i&&id&&{foto:id})};guarda(c);nuevas.add(c.id)});if(id)DATOS.subeFoto(id);
    alCerrar=()=>{sinGuardar={t:'',f:''}};vista='hacer';persona='';$('#q').value='';const ids=[...nuevas];cierra();dice(l.length>1?`${l.length} cosas guardadas`:'Guardada',()=>{ids.forEach(DATOS.quita);pinta()});scrollTo({top:0});navigator.storage?.persist?.()};
  $('#fa').onsubmit=e=>{e.preventDefault();pon()};$('#una').onclick=()=>pon(true)}
const gente=()=>[...new Set(DATOS.todas().map(d=>d.quien).filter(Boolean))].map(x=>`<option value="${H(x)}">`).join('');

// ---------- una cosa ----------
function abreCosa(id){const d=DATOS.una(id);if(!d)return;abierta=id;const e=d.est||'Por hacer',enl=/^https?:\/\//i.test(d.url||'');
  let t;const campos={cn:'n',cq:'quien',no:'nota',cu:'url'},echa=()=>{clearTimeout(t);t=0;const a=DATOS.una(id);if(!a||!$('#cn'))return;const x={...a};for(const k in campos)x[campos[k]]=$('#'+k).value.trim();x.n=x.n.replace(/\s+/g,' ')||a.n;if(x.url&&!/^[a-z]+:/i.test(x.url)&&/^\S+\.\S+$/.test(x.url))x.url='https://'+x.url;if(Object.values(campos).some(k=>(x[k]||'')!=(a[k]||'')))guarda(x)};
  abre(`<div class="cab" style="${TELAS.estilo(d)}">${d.foto?`<img data-f="${H(d.foto)}" alt="">`:''}<textarea id="cn" rows="1" lang="es" aria-label="Qué hay que hacer">${H(d.n)}</textarea></div>
<div class="cue"><label>Quién me puede ayudar, o a quién pedírselo<input id="cq" list="gl" autocomplete="off" value="${H(d.quien)}"></label><datalist id="gl">${gente()}</datalist>
<label>Notas<textarea id="no" rows="3" lang="es">${H(d.nota)}</textarea></label><label>Enlace<input id="cu" inputmode="url" autocomplete="off" value="${H(d.url)}"></label>
<div class="fil">${e=='Por hacer'?'<button class="bot pri" id="he">Hecha</button><button class="bot" id="os">Tiene otro sitio</button>':'<button class="bot pri" id="vu">Volver a ponerla por hacer</button>'}</div><div id="ds"></div>
<div class="fil men"><button class="tx" id="pe">Enviar a alguien</button>${enl?`<a class="tx" href="${H(d.url)}" target="_blank" rel="noopener noreferrer">Abrir el enlace</a>`:''}<button class="tx" id="fc">Hacer una foto</button><button class="tx" id="fg">Foto de la galería</button>${d.foto?'<button class="tx" id="fq">Quitar la foto</button>':'<button class="tx" id="te">Cambiar la tela</button>'}<button class="tx" id="bo">Borrar</button></div>
<p class="fe">Anotada el ${dia(d.alta)}${e=='Hecha'?`. Hecha el ${dia(d.fin)}`:e=='En otro sitio'?`. Está en: ${H(d.sitio||'sin indicar')}`:''}</p><div class="fil fin"><button class="bot" data-x>Cerrar</button></div></div>`,'cosa',echa);
  fotos(dlg);const cn=$('#cn'),alto=()=>{cn.style.height='auto';cn.style.height=cn.scrollHeight+'px'};alto();for(const k in campos)$('#'+k).oninput=()=>{if(k=='cn')alto();clearTimeout(t);t=setTimeout(echa,500)};
  const cambia=x=>{echa();guarda({...DATOS.una(id),...x})},repinta=x=>{cambia(x);alCerrar=null;abreCosa(id)},sale=(x,msg)=>{echa();const antes=DATOS.una(id);cambia(x);alCerrar=null;cierra();dice(msg,()=>{guarda(antes);pinta()})};
  const foto=async v=>{try{const f=await DATOS.ponFoto(v);repinta({foto:f});DATOS.subeFoto(f)}catch{dice('No se ha podido guardar la foto en este dispositivo.')}};
  if($('#he'))$('#he').onclick=()=>{echa();alCerrar=null;cierra();hecha(id)};
  if($('#vu'))$('#vu').onclick=()=>sale({est:'Por hacer',fin:'',sitio:''},'Vuelve a estar por hacer');
  if($('#os'))$('#os').onclick=()=>{const s=[...new Set([...DATOS.todas().map(x=>x.sitio).filter(Boolean),...SITIOS])].slice(0,10);$('#ds').innerHTML=`<fieldset><legend>¿Dónde va a estar?</legend><div class="fil">${s.map(x=>`<button class="eti2">${H(x)}</button>`).join('')}</div><div class="fil"><input id="so" aria-label="Otro sitio" placeholder="Otro sitio"><button class="bot" id="sk">Pasarla</button></div></fieldset>`;
    const va=x=>{const c=DATOS.una(id);sale({est:'En otro sitio',sitio:x,fin:hoy()},x?`Apartada: está en «${x}»`:'Apartada')};$$('#ds .eti2').forEach(b=>b.onclick=()=>va(b.textContent));$('#sk').onclick=()=>va($('#so').value.trim());$('#ds').scrollIntoView({block:'nearest',behavior:QUIETO.matches?'auto':'smooth'})};
  $('#pe').onclick=()=>{echa();manda(DATOS.una(id))};$('#fc').onclick=()=>elige('cam',foto);$('#fg').onclick=()=>elige('gal',foto);
  if($('#fq'))$('#fq').onclick=()=>{echa();const f=DATOS.una(id).foto;repinta({foto:''});dice('Foto quitada',()=>{const a=DATOS.una(id);if(!a)return;guarda({...a,foto:f});DATOS.subeFoto(f);abierta==id?(alCerrar?.(),alCerrar=null,abreCosa(id)):pinta()})};
  if($('#te'))$('#te').onclick=()=>{cambia({tela:TELAS.otra(DATOS.una(id))});$('.cab').style.cssText=TELAS.estilo(DATOS.una(id)).replaceAll('&quot;','"')};
  $('#bo').onclick=()=>{echa();const a=DATOS.una(id);DATOS.quita(id);alCerrar=null;cierra();dice('Borrada',()=>{guarda(a);if(a.foto)DATOS.subeFoto(a.foto);pinta()})}}
// Se cose el borde del retal y pasa a la colcha.
async function hecha(id){const antes=DATOS.una(id);if(!antes)return;await espera(60);const b=$(`.ret[data-id="${CSS.escape(id)}"]`);if(b&&!QUIETO.matches){b.scrollIntoView({block:'nearest'});b.classList.add('cose');await espera(950)}
  guarda({...DATOS.una(id)||antes,est:'Hecha',fin:hoy()});pinta();const n=$('nav [data-v=hechas]');n.classList.remove('late');void n.offsetWidth;n.classList.add('late');dice('Hecha y cosida a la colcha',()=>{guarda({...DATOS.una(id),est:'Por hacer',fin:''});pinta()})}
const copiaT=async t=>{try{await navigator.clipboard.writeText(t);dice('Texto copiado')}catch{dice('El navegador no ha dejado copiar.')}};
const llanoT=d=>[d.n,d.nota,d.url].filter(Boolean).join('\n');
async function manda(d){const t=llanoT(d);if(!navigator.share)return copiaT(t);try{await navigator.share({text:t})}catch(e){if(e.name!='AbortError')copiaT(t)}}

// ---------- opciones ----------
function opciones(){DATOS.relee();const con=DATOS.hay(),p=DATOS.pendientes();
  const pega=`<label>Enlace personal<input id="ep" autocomplete="off" placeholder="https://…#enlace=…"></label><button class="bot" id="ec">Conectar</button>`;
  abre(`<h2>Opciones</h2><p>${con?p?`Conectada a su hoja. ${p==1?'Queda un cambio':`Quedan ${p} cambios`} por enviar.`:'Conectada a su hoja. Todo está enviado.':'La hoja todavía no está conectada: todo se guarda solo en este dispositivo. Al conectarla, lo que ya tenga aquí sube entero.'}</p>${con?'':pega}
<h3>Copia de seguridad</h3><p>Un archivo con todas las cosas y sus fotos. Al recuperarla se añade lo que falte, sin tocar lo demás.</p><div class="fil"><button class="bot" id="cg">Guardar una copia</button><button class="bot" id="cr">Recuperar una copia</button></div>
<h3>Traer lo que tiene en WhatsApp</h3><p>En la conversación con usted mismo, mantenga pulsado un mensaje, elija los demás y toque copiar. Después pegue aquí: cada mensaje será una cosa. También puede usar «Compartir» y elegir esta aplicación, si la tiene instalada.</p><button class="bot" id="wa">Pegar una lista</button>
${con?`<details><summary>Conectar otro dispositivo</summary><p>Quien tenga este enlace puede ver y cambiar sus cosas.</p><button class="bot" id="ce">Copiar el enlace personal</button>${pega}</details>`:''}<div class="fil fin"><button class="bot" data-x>Cerrar</button></div>`,'opc');
  $('#ec').onclick=async()=>{if(!DATOS.conecta($('#ep').value))return dice('Ese enlace no es válido. Cópielo entero, desde https://.');dice('Conectando…');cierra();await DATOS.trae();pinta();if($('#aviso').hidden)dice('Hoja conectada')};
  if($('#ce'))$('#ce').onclick=()=>copiaT(DATOS.enlace());$('#wa').onclick=anota;
  $('#cg').onclick=async()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(await DATOS.copia())],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=`cosas-sueltas-${hoy().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),60000)};
  $('#cr').onclick=()=>$('#cop').click()}
$('#cop').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)try{const n=await DATOS.recupera(JSON.parse(await f.text()));cierra();pinta();dice(n==1?'Recuperada una cosa':`Recuperadas ${n} cosas`)}catch(x){dice(x instanceof SyntaxError?'Ese archivo no es una copia de Cosas sueltas.':x.message)}};

// ---------- arranque ----------
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.copia)return copiaT(llanoT(DATOS.una(b.dataset.copia)));if(b.dataset.id&&b.closest('main'))return abreCosa(b.dataset.id);if(b.dataset.v){vista=b.dataset.v;persona='';$('#q').value='';pinta();scrollTo({top:0});return}
  if('p'in b.dataset){persona=persona==b.dataset.p?'':b.dataset.p;pinta();return}if('op'in b.dataset||b.id=='op')return opciones();if(b.id=='mas')anota()});
$('#q').oninput=pinta;$('.su').onclick=()=>{const c=$('#cae');c.classList.remove('tira');void c.offsetWidth;c.classList.add('tira')};
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;if(!dlg.open)pinta()}});
DATOS.al(t=>{const a=$('#aviso');a.hidden=!t;a.innerHTML=t=='clave'?'El enlace personal ha dejado de valer. Lo nuevo sigue guardado aquí. <button data-op>Poner el nuevo</button>':H(t)});
// El enlace personal puede llegar al cargar la página o con la aplicación ya abierta: en ese caso solo cambia lo que va tras #, sin recarga.
function recogeEnlace(){if(!location.hash.startsWith('#enlace='))return false;const ok=DATOS.conecta(location.hash);history.replaceState(history.state,'',location.pathname+location.search);if(!ok)dice('Ese enlace personal no es válido o está incompleto. Cópielo entero.');return ok}
const conectada=async()=>{if(dlg.open&&$('#ec'))cierra();await DATOS.trae();if(!dlg.open)pinta();if($('#aviso').hidden)dice('Hoja conectada')};
addEventListener('hashchange',()=>{if(recogeEnlace())conectada()});addEventListener('storage',e=>{if(e.key=='cs-enlace'&&DATOS.relee())conectada()});
const refresca=async()=>{DATOS.relee();await DATOS.trae();if(!dlg.open)pinta()};document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresca()});
(async()=>{const nueva=recogeEnlace();pinta();const p=new URLSearchParams(location.search);if(p.size)history.replaceState(null,'','./');
  if(p.has('compartido'))try{const c=await caches.open('compartido'),r=await c.match('texto');if(r){const j=await r.json(),i=await c.match('foto');await c.delete('texto');await c.delete('foto');const u=j.url&&!(j.text||'').includes(j.url)?j.url:'';sinGuardar={t:[j.text||j.title,u].filter(Boolean).join('\n'),f:i?await reduce(await i.blob()).catch(()=>''):''};anota()}}catch{dice('No se ha podido recibir lo compartido. Pruebe a copiarlo y pegarlo.')}
  else if(p.has('anota'))anota();
  await DATOS.limpia().catch(()=>{});await refresca();if(nueva&&$('#aviso').hidden)dice('Hoja conectada')})();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
