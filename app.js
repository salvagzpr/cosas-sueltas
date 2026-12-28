const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],H=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hoy=()=>{const d=new Date;return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)},dia=t=>t?new Date(t).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}):'';
// Los identificadores ordenan: lo último anotado, primero; y una lista pegada, en su orden.
const nuevoId=(t,i)=>'c'+t.toString(36)+(46655-i).toString(36)+Math.random().toString(36).slice(2,7),QUIETO=matchMedia('(prefers-reduced-motion:reduce)'),espera=t=>new Promise(s=>setTimeout(s,t));
let vista='todo',persona='',abierta='',nuevas=new Set;
const viva=d=>(d.est||'Por hacer')=='Por hacer',tipo=d=>d.tipo||TEXTO.tipoDe(d.n,d.nota),esNota=d=>tipo(d)=='Nota';
// Primero lo que tiene fecha, por orden; después, lo último anotado.
const vivas=()=>DATOS.todas().filter(viva).sort((a,b)=>(a.cuando||'9').localeCompare(b.cuando||'9')||(b.alta||'').localeCompare(a.alta||'')||b.id.localeCompare(a.id));
const de=v=>v=='archivo'?DATOS.todas().filter(d=>!viva(d)).sort((a,b)=>(b.fin||'').localeCompare(a.fin||'')):vivas().filter(d=>v=='todo'||esNota(d)==(v=='notas'));
const guarda=d=>{if(!DATOS.pon(d))dice('Este navegador no deja guardar más. Haga una copia desde Opciones.')};
const dias=c=>Math.round((new Date(c.slice(0,10)+'T12:00')-new Date(TEXTO.isoD(new Date)+'T12:00'))/864e5);
const cuandoT=c=>{const n=dias(c),h=c.slice(11,16),f=new Date(c.slice(0,10)+'T12:00');return(n==0?'Hoy':n==1?'Mañana':n==-1?'Ayer':n>1&&n<7?f.toLocaleDateString('es-ES',{weekday:'long'}):f.toLocaleDateString('es-ES',{day:'numeric',month:'short',...(Math.abs(n)>300&&{year:'numeric'})}))+(h?' '+h:'')};
const pasada=c=>c.length>10?new Date(c)<new Date:dias(c)<0;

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
const cargaFoto=async i=>{const v=await DATOS.foto(i.dataset.f);if(v)i.src=v;else i.closest('.pz,.par,.cab')?.classList.add('sinf')};
const fotos=e=>$$('img[data-f]',e).forEach(i=>vista1.observe(i));

// ---------- mural ----------
const TIC='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21l8 8 15-18"/></svg>';
const tam=t=>{const n=t.length,l=Math.max(...t.split(/\s+/).map(x=>x.length));return n<=16&&l<=9?'t1':n<=34&&l<=12?'t2':n<=70?'t3':'t4'};
const pieza=(d,ancho,alto)=>{const n=DIBUJOS.h(d.id),nota=esNota(d);return`<article class="pz ${nota?'nota':'tarea'} ${d.foto?'con':''} ${nuevas.has(d.id)?'nue':''}" data-pz="${H(d.id)}" style="${DIBUJOS.estilo(d)};flex:${ancho} 1 0;min-height:${alto}px;--e:${1+(n%5)/12};--x:${(n>>>4)%3*9-6}%">
<button class="ab" data-id="${H(d.id)}"><span class="fig">${d.foto?`<img data-f="${H(d.foto)}" alt="">`:DIBUJOS.de(d)}</span><span class="tx1">${d.cuando?`<em class="cu ${pasada(d.cuando)?'ya':''}">${H(cuandoT(d.cuando))}</em>`:''}<strong class="${tam(d.n)}" lang="es">${H(d.n)}</strong>${nota&&d.nota?`<span class="cu2" lang="es">${H(d.nota)}</span>`:''}${d.quien?`<em class="qu">${H(d.quien)}</em>`:''}</span></button>${nota?'':`<button class="tic" data-tic="${H(d.id)}" aria-label="Marcar como hecha: ${H(d.n)}">${TIC}</button>`}</article>`};
// Reparte las piezas en filas desiguales y sin huecos, sin alterar el orden.
const mural=l=>{DIBUJOS.reparte(l);const W=$('#v').clientWidth||360,k=Math.max(2,Math.round(W/215)),o=[];let i=0;while(i<l.length){const f=[];let s=0;while(i<l.length&&s<k){const d=l[i],n=DIBUJOS.h(d.id),largo=d.n.length>62||(esNota(d)&&(d.nota||'').length>110)||d.n.split(/\s+/).some(x=>x.length>16),p=largo||n%9==0?2:1;if(f.length&&s+p>k)break;f.push([d,p*(.84+(n>>>8)%34/100)]);s+=p;i++}
  const n=DIBUJOS.h(f[0][0].id),alto=(f.some(x=>x[0].foto)?258:206)+(n>>>5)%44-(f.length==1&&!f[0][0].foto?30:0);o.push(`<div class="fila">${f.map(([d,a])=>pieza(d,a,alto)).join('')}</div>`)}return`<div class="mural">${o.join('')}</div>`};
const archivo=l=>{const h=l.filter(d=>d.est!='En otro sitio'),g=new Map;for(const d of l)if(d.est=='En otro sitio'){const s=d.sitio||'Otro sitio';g.set(s,[...(g.get(s)||[]),d])}
  return(h.length?`<h2>Hechas y archivadas</h2><div class="hechas">${h.map(d=>`<button class="par" data-id="${H(d.id)}" style="${DIBUJOS.estilo(d)}">${d.foto?`<img data-f="${H(d.foto)}" alt="">`:DIBUJOS.de(d)}<strong lang="es">${H(d.n)}</strong><i>${TIC}</i></button>`).join('')}</div>`:'')
  +(g.size?'<h2>En otra aplicación</h2>':'')+[...g].map(([s,l])=>`<section class="otra"><h3>${H(s)}</h3>${l.map(d=>`<button data-id="${H(d.id)}" style="${DIBUJOS.estilo(d)}">${DIBUJOS.de(d)}<span>${H(d.n)}</span></button>`).join('')}</section>`).join('')};
const vacio={todo:['El mural está en blanco','Toque + para anotar algo o para pegar de golpe la lista que tenga en WhatsApp.'],tareas:['Ninguna tarea pendiente','Lo que haya que hacer aparece aquí, con un círculo para marcarlo.'],notas:['Ninguna nota','Aquí va lo que quiere recordar, pero no hay que hacer.'],archivo:['El archivo está vacío','Aquí llega lo hecho y lo que pase a otra aplicación.']};
function pinta(){
  document.body.dataset.v=vista;for(const v in vacio){const b=$(`nav [data-v=${v}]`);$('b',b).textContent=de(v).length;b.setAttribute('aria-current',v==vista?'page':'false')}
  const todo=DATOS.todas(),q=TEXTO.llano($('#q').value);$('#busca').hidden=todo.length<7&&!q;let l=de(vista);
  const g=new Map;if(vista!='archivo')for(const d of l)if(d.quien){const k=TEXTO.llano(d.quien);g.set(k,[d.quien,(g.get(k)?.[1]||0)+1])}if(!g.has(persona))persona='';
  $('#gente').innerHTML=g.size&&!q?[...g].sort((a,b)=>b[1][1]-a[1][1]).map(([k,[t,c]])=>`<button data-p="${H(k)}" aria-pressed="${k==persona}">${H(t)}${c>1?` <b>${c}</b>`:''}</button>`).join(''):'';
  if(persona)l=l.filter(d=>TEXTO.llano(d.quien)==persona);
  const v=$('#v');if(q){l=todo.filter(d=>TEXTO.llano([d.n,d.nota,d.quien,d.sitio].join(' ')).includes(q)).sort((a,b)=>viva(b)-viva(a)||(b.alta||'').localeCompare(a.alta||''));const a=l.filter(viva),b=l.filter(d=>!viva(d));v.innerHTML=l.length?(a.length?mural(a):'')+(b.length?archivo(b):''):`<div class="vac"><p>No hay nada con «${H($('#q').value)}».</p></div>`}
  else v.innerHTML=!l.length?`<div class="vac"><div class="mues" aria-hidden="true">${['idea','llamada','luz','planta','coche','musica'].map(k=>`<i style="${DIBUJOS.vars(k)}">${DIBUJOS.svg(k)}</i>`).join('')}</div><h2>${vacio[vista][0]}</h2><p>${vacio[vista][1]}</p></div>`:vista=='archivo'?archivo(l):mural(l);
  const s=vista!='archivo'&&!q?todo.filter(d=>viva(d)&&TEXTO.sucia(d)):[];if(s.length)v.insertAdjacentHTML('afterbegin',`<p class="solo">${s.length==1?'Hay una anotación':`Hay ${s.length} anotaciones`} con la fecha, la hora y el nombre de WhatsApp. <button data-limpia>Quitarlos</button></p>`);
  if(!DATOS.hay()&&vista!='archivo'&&todo.length)v.insertAdjacentHTML('beforeend','<p class="solo">Por ahora todo se guarda solo en este dispositivo. <button data-op>Conectar la hoja</button></p>');
  fotos(v);nuevas.clear();cielo()}
// La cabecera cambia con la hora: posición y color del sol o de la luna.
function cielo(){const d=new Date,h=d.getHours()+d.getMinutes()/60,m=h<6.5||h>=21?'noche':h<9.5?'alba':h<18?'dia':'ocaso',dn=h>=6.5&&h<21,t=dn?(h-6.5)/14.5:((h+3)%24)/9.5;$('#cab').dataset.h=m;const a=$('#astro');a.setAttribute('cx',150+t*230);a.setAttribute('cy',92-Math.sin(Math.PI*t)*52);
  const l=vivas().filter(x=>x.cuando&&dias(x.cuando)<=0).length;$('#hoy').textContent=d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+(l?` · ${l==1?'una cosa':l+' cosas'} para hoy`:'')}
// Quita el encabezado de WhatsApp de lo que se guardó con él.
function limpiaGuardadas(){const l=DATOS.todas().filter(d=>viva(d)&&TEXTO.sucia(d)),mas=[];
  // El enlace va con el texto: hay mensajes que solo eran un enlace y sin él quedarían vacíos. Nunca se borra nada.
  for(const d of l){const t=TEXTO.limpia([d.n,d.nota,d.url].filter(Boolean).join('\n')).t,p=TEXTO.partes(t),s=p.length==1&&p[0].si?p[0].l:null,x=s?s[0]:TEXTO.una(t);if(!x)continue;reparte(d,s||[x],mas)}
  pinta();dice((l.length==1?'Una anotación limpia':`${l.length} anotaciones limpias`)+(mas.length?`; ${mas.length} más al separar`:''),()=>{mas.forEach(DATOS.quita);l.forEach(guarda);pinta()})}
/** La primera parte se queda en la anotación, con su foto; las demás son nuevas, a continuación. */
function reparte(d,l,mas=[]){const x=l[0],ms=Date.now();guarda({...d,n:x.n,nota:x.nota||'',url:x.url||d.url||''});l.slice(1).forEach((y,i)=>{const c={id:nuevoId(ms,mas.length+i+1),...y,quien:d.quien||'',est:'Por hacer',alta:d.alta||hoy(),...(d.cuando&&{cuando:d.cuando})};guarda(c);mas.push(c.id)});return mas}

// ---------- anotar ----------
let sinGuardar={t:'',f:'',q:[],o:''};
const campoF=(c,id)=>`<div class="fh"><label>Día<input type="date" id="${id}d" value="${H((c||'').slice(0,10))}"></label><label>Hora<input type="time" id="${id}h" value="${H((c||'').slice(11,16))}"></label></div>`,leeF=id=>{const d=$('#'+id+'d').value,h=$('#'+id+'h').value;return d?d+(h?'T'+h:''):h?TEXTO.cuando(h):''};
const segT=(t,n)=>`<div class="seg" role="group" aria-label="Tipo">${['Tarea','Nota'].map(x=>`<button type="button" data-t="${x}" aria-pressed="${x==t}">${x}</button>`).join('')}</div>`;
function anota(){let f=sinGuardar.f,elegido='',quita=sinGuardar.q,orig=sinGuardar.o,tocaF=false;
  abre(`<form id="fa"><h2>Anotar</h2><textarea id="t" rows="3" lang="es" placeholder="Una cosa, o varias: una por línea" aria-label="Qué quiere anotar">${H(sinGuardar.t)}</textarea><p id="rui" hidden></p>
<div id="pre"></div><div id="sola">${segT('Tarea')}<div id="ff" hidden>${campoF('','f')}</div></div><div id="fv"></div>
<div class="acc"><button type="button" id="bf">${IC.cal}Fecha</button><button type="button" id="bc">${IC.cam}Cámara</button><button type="button" id="bg">${IC.gal}Galería</button></div>
<label id="lq">Quién me puede ayudar, o a quién pedírselo<input id="qn" list="gl" autocomplete="off" placeholder="Opcional"></label><datalist id="gl">${gente()}</datalist>
<div class="fin"><button type="button" class="bot" data-x>Cerrar</button><button type="button" class="bot" id="una" hidden>Es una sola</button><button class="bot pri" id="ok">Guardar</button></div></form>`,'anota',()=>{const t=$('#t');if(t)sinGuardar={t:t.value,f,q:quita,o:orig}});
  const t=$('#t'),ruido=()=>{const r=$('#rui');r.hidden=!quita.length;r.innerHTML=quita.length?`Quitado: ${H(quita.join(', '))}. <button type="button">Ver el original</button>`:'';if(quita.length)$('button',r).onclick=()=>{t.value=orig;quita=[];crudo=true;mira();ruido()}};let crudo=false;
  const aj={junta:new Set,separa:new Set},grupos=()=>TEXTO.partes(t.value,{...aj,crudo}),separa=()=>grupos().flatMap(x=>x.l);
  const mira=()=>{const l=separa(),v=l.length>1,ya=new Set(DATOS.todas().map(d=>TEXTO.llano(d.n)));$('#una').hidden=!v||grupos().length<2;$('#sola').hidden=v;$('#bf').hidden=v;$('#ok').textContent=v?`Guardar ${l.length}`:'Guardar';const ti=elegido||l[0]?.tipo||'Tarea';$$('#sola [data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t==ti));
    if(!tocaF&&!v){const c=TEXTO.cuando(t.value);$('#fd').value=c.slice(0,10);$('#fh').value=c.slice(11,16);$('#ff').hidden=!c}
    const fila=d=>`<li>${v?`<b>${d.tipo}</b> `:''}${H(d.n)}${d.nota?` <small>${H(d.nota)}</small>`:''}${ya.has(TEXTO.llano(d.n))?' <em>ya la tiene</em>':''}</li>`,gs=grupos();
    // Lo que sale de una misma línea va junto, con el botón para corregirlo.
    $('#pre').innerHTML=(v?`<ol>${gs.map((g,i)=>g.l.map(fila).join('')+(g.n?`<li class="aj"><button type="button" data-g="${i}">${g.si?'Juntarlas: es una sola':`Separar en ${g.n}`}</button></li>`:'')).join('')}</ol>`:gs[0]?.n?`<p class="aj"><button type="button" data-g="0">Separar en ${gs[0].n}</button></p>`:'')+(!v&&l[0]&&ya.has(TEXTO.llano(l[0].n))?'<p>Ya tiene algo anotado con ese nombre.</p>':'');
    $$('#pre [data-g]').forEach(b=>b.onclick=()=>{const g=gs[b.dataset.g],[a,z]=g.si?[aj.junta,aj.separa]:[aj.separa,aj.junta];a.add(g.k);z.delete(g.k);mira()});$('#fv').classList.toggle('varias',v);t.style.height='auto';t.style.height=Math.min(t.scrollHeight+4,innerHeight*.34)+'px'},
  verF=()=>{$('#fv').innerHTML=f?`<img src="${f}" alt="Foto elegida"><button type="button" class="tx">Quitar la foto</button>`:'';if(f)$('#fv button').onclick=()=>{f='';verF()}};
  // Al pegar, el ruido se quita en el momento y se dice qué se ha quitado.
  t.onpaste=e=>{const c=e.clipboardData?.getData('text/plain');if(!c)return;const r=TEXTO.limpia(c);if(!r.quita.length)return;e.preventDefault();orig=t.value.slice(0,t.selectionStart)+c+t.value.slice(t.selectionEnd);quita=r.quita;crudo=false;t.setRangeText(r.t,t.selectionStart,t.selectionEnd,'end');mira();ruido()};
  t.oninput=mira;for(const i of['fd','fh'])$('#'+i).oninput=()=>tocaF=true;$$('#sola [data-t]').forEach(b=>b.onclick=()=>{elegido=b.dataset.t;mira()});mira();ruido();verF();t.focus();$('#bf').onclick=()=>{const x=$('#ff');x.hidden=!x.hidden;tocaF=true;if(x.hidden)$('#fd').value=$('#fh').value='';else $('#fd').focus()};$('#bc').onclick=()=>elige('cam',x=>{f=x;verF()});$('#bg').onclick=()=>elige('gal',x=>{f=x;verF()});
  const pon=async sola=>{let l=sola?[TEXTO.una(t.value)].filter(Boolean):separa();if(!l.length&&f)l=[{n:'Foto del '+new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long'}),tipo:'Nota'}];if(!l.length){dice('Escriba algo o ponga una foto.');t.focus();return}
    const una=l.length==1,c1=una&&!sola?leeF('f'):'',q=$('#qn').value.trim();let id='';if(f)try{id=await DATOS.ponFoto(f)}catch{dice('No se ha podido guardar la foto en este dispositivo. No se ha anotado nada.');return}
    const a=hoy(),ms=Date.now();l.forEach((d,i)=>{const cu=una?c1:TEXTO.cuando(d.n),c={id:nuevoId(ms,i),...d,...(cu&&{n:TEXTO.sinFecha(d.n)}),...(una&&elegido&&{tipo:elegido}),quien:q,est:'Por hacer',alta:a,...(cu&&{cuando:cu}),...(!i&&id&&{foto:id})};guarda(c);nuevas.add(c.id)});if(id)DATOS.subeFoto(id);
    alCerrar=()=>{sinGuardar={t:'',f:'',q:[],o:''}};if(vista!='todo')vista='todo';persona='';$('#q').value='';const ids=[...nuevas];cierra();dice(l.length>1?`${l.length} guardadas`:'Guardada',()=>{ids.forEach(DATOS.quita);pinta()});navigator.storage?.persist?.();$(`[data-pz="${ids[0]}"]`)?.scrollIntoView({block:'center'})};
  $('#fa').onsubmit=e=>{e.preventDefault();pon()};$('#una').onclick=()=>pon(true)}
const gente=()=>[...new Set(DATOS.todas().map(d=>d.quien).filter(Boolean))].map(x=>`<option value="${H(x)}">`).join('');
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,IC={cal:ic('M3 5h18v16H3zM3 10h18M8 2v5M16 2v5M12 13v5M9.500 15.500h5'),wa:ic('M3 21l1.600-5A9 9 0 1 1 8 19.400zM8.500 8.500c0 4 3 7 7 7l1-2-2.500-1.500-1 1c-1.500-.5-2.500-1.500-3-3l1-1L9.500 6.500z'),pasa:ic('M3 4h8v16H3zM14 12h7M18 8.500l3.500 3.500-3.500 3.500'),env:ic('M12 3v12M8 7l4-4 4 4M5 12v9h14v-9'),cam:ic('M3 7h4l2-3h6l2 3h4v13H3zM12 9.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'),gal:ic('M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 4M15.500 7.500v1.500'),dib:ic('M4 4h7v7H4zM17 4a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM7.500 13L12 20H3zM14 14h7v6h-7z')};

// ---------- calendario y WhatsApp ----------
/** Evento de Google Calendar ya relleno. Lo guarda el usuario: la aplicación no tiene permiso sobre el calendario. */
const agenda=(d,c)=>{const s=c.slice(0,10).replace(/-/g,''),p=n=>String(n).padStart(2,'0');let f;if(c.length>10){const x=new Date(c),y=new Date(+x+36e5),k=z=>`${z.getFullYear()}${p(z.getMonth()+1)}${p(z.getDate())}T${p(z.getHours())}${p(z.getMinutes())}00`;f=k(x)+'/'+k(y)}else{const y=new Date(c+'T12:00');y.setDate(y.getDate()+1);f=s+'/'+TEXTO.isoD(y).replace(/-/g,'')}
  return'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:d.n,dates:f,details:[d.quien&&'Con: '+d.quien,d.nota,d.url].filter(Boolean).join('\n'),ctz:Intl.DateTimeFormat().resolvedOptions().timeZone})};
// Los teléfonos se recuerdan solo en este dispositivo: no van a la hoja ni a la copia.
const TEL={g(){try{return JSON.parse(localStorage.getItem('cs-telefonos'))||{}}catch{return{}}},de(q){return q&&this.g()[TEXTO.llano(q)]||''},pon(q,t){if(!q)return;const x=this.g();if(t)x[TEXTO.llano(q)]=t;else delete x[TEXTO.llano(q)];try{localStorage.setItem('cs-telefonos',JSON.stringify(x))}catch{}}};
// Sin prefijo se entiende España: nueve cifras que empiezan por 6, 7, 8 o 9.
const numero=t=>{let n=String(t||'').replace(/[^\d+]/g,'').replace(/^00/,'+');if(n[0]=='+')n=n.slice(1);else if(/^[6-9]\d{8}$/.test(n))n='34'+n;return/^[1-9]\d{7,14}$/.test(n)?n:''};
function panelCal(id,cambia){const d=DATOS.una(id),c=d.cuando||TEXTO.cuando([d.n,d.nota].join(' '))||'';$('#ds').innerHTML=`<fieldset><legend>Evento en el calendario</legend>${campoF(c,'e')}<div class="fin2"><a class="bot pri" id="ea" target="_blank" rel="noopener">Crear el evento</a>${d.cuando?'<button class="bot" id="eq">Quitar la fecha</button>':''}</div><p class="fe">Se abre Google Calendar con todo escrito; falta tocar «Guardar». Sin hora, el evento dura todo el día.</p></fieldset>`;
  const a=$('#ea'),pon=()=>{const c=leeF('e');if(c)a.href=agenda({...DATOS.una(id),n:$('#cn').value.trim()||d.n},c);else a.removeAttribute('href');return c};$('#ed').oninput=$('#eh').oninput=()=>{const c=pon();cambia({cuando:c})};pon();a.onclick=e=>{const c=pon();if(!c){e.preventDefault();dice('Elija el día.');return}cambia({cuando:c})};if($('#eq'))$('#eq').onclick=()=>{cambia({cuando:''});$('#ds').innerHTML='';dice('Fecha quitada')};ve()}
const ve=()=>$('#ds').scrollIntoView({block:'nearest',behavior:QUIETO.matches?'auto':'smooth'});
function panelWa(id,cambia){const d=DATOS.una(id),puede='contacts'in navigator&&'select'in navigator.contacts;$('#ds').innerHTML=`<fieldset><legend>Escribir por WhatsApp</legend><label>Mensaje<textarea id="wm" rows="2" lang="es">${H([d.n,d.url].filter(Boolean).join('\n'))}</textarea></label><label>Teléfono<input id="wt" type="tel" autocomplete="off" placeholder="Vacío: se elige en WhatsApp" value="${H(TEL.de($('#cq').value.trim()))}"></label><div class="fin2"><a class="bot pri" id="wa1" target="_blank" rel="noopener">Abrir WhatsApp</a>${puede?'<button class="bot" id="wc">Elegir contacto</button>':''}</div><p class="fe" id="wn"></p></fieldset>`;
  const pon=()=>{const t=$('#wt').value.trim(),n=numero(t);$('#wa1').href='https://wa.me/'+n+'?text='+encodeURIComponent($('#wm').value.trim());$('#wn').textContent=t&&!n?'Ese teléfono no está completo: WhatsApp le pedirá elegir a quién escribir.':n?'El teléfono se recuerda solo en este dispositivo.':'WhatsApp le pedirá elegir a quién escribir. El envío lo hace usted.';return n};
  $('#wm').oninput=$('#wt').oninput=pon;pon();$('#wa1').onclick=()=>{const q=$('#cq').value.trim();if(pon()||!$('#wt').value.trim())TEL.pon(q,$('#wt').value.trim())};
  if(puede)$('#wc').onclick=async()=>{try{const[c]=await navigator.contacts.select(['name','tel']);if(!c)return;if(!c.tel?.length)return dice('Ese contacto no tiene teléfono.');$('#wt').value=c.tel[0];if(!$('#cq').value.trim()&&c.name?.[0])cambia({quien:$('#cq').value=c.name[0]});pon()}catch{dice('No se han podido abrir los contactos.')}};ve()}

// ---------- pasar a otra aplicación ----------
function panelPasa(id,sale){const d=()=>DATOS.una(id),T=TRASPASO,bot=(k,x,no)=>`<button data-de="${k}" style="${DIBUJOS.vars(x.dib)}" ${no?'aria-disabled="true"':''}>${DIBUJOS.svg(x.dib)}<span>${x.q}<small>${no?`Abra antes ${x.ap} en este dispositivo`:x.ap}</small></span></button>`;
  $('#ds').innerHTML=`<fieldset><legend>¿Qué es?</legend><div class="dest">${Object.entries(T.DEST).map(([k,x])=>bot(k,x,!T.hay(k))).join('')}${Object.entries(T.FUERA).map(([k,x])=>bot(k,x)).join('')}</div><div id="do"></div><label>Está en otro sitio<input id="so" placeholder="Por ejemplo, una hoja"></label><div class="fin2"><button class="bot" id="sk">Solo apartarla</button></div></fieldset>`;
  const va=(k,o)=>{const x=T.DEST[k],a=d(),c=T.pasa(k,a,o);if(!c)return dice('Este navegador no deja guardar más. No se ha pasado.');sale({est:'En otro sitio',sitio:x.ap,fin:hoy()},`Pasada a ${x.ap}${a.foto?', sin la foto':''}`,x.sinVuelta?null:()=>T.deshace(c));T.envia()};
  $$('#ds [data-de]').forEach(b=>b.onclick=()=>{const k=b.dataset.de,F=T.FUERA[k];if(F){open(F.u(d()),'_blank','noopener');return sale({est:'En otro sitio',sitio:F.ap,fin:hoy()},`Apartada: búsquela en ${F.ap}`)}
    const x=T.DEST[k];if(!T.hay(k))return dice(`${x.ap} no está conectada en este dispositivo. Ábrala una vez con su enlace personal.`);const op=T.opciones(k),def=T.defecto(k,d());$$('#ds [data-de]').forEach(y=>y.classList.toggle('si',y==b));
    if(!op&&!x.pide)return va(k);if(op&&x.h){$('#do').innerHTML=`<div class="fin2">${op.map(([v,t])=>`<button class="bot ${v==def?'pri':''}" data-o="${H(v)}">${H(t)}</button>`).join('')}</div>`;$$('#do [data-o]').forEach(y=>y.onclick=()=>va(k,y.dataset.o))}
    else{$('#do').innerHTML=(op?`<label>Aplicación<select id="dv">${(op.some(o=>o[0]==def)?op:[[def,'Una nueva'],...op]).map(([v,t])=>`<option value="${H(v)}" ${v==def?'selected':''}>${H(t)}</option>`).join('')}</select></label>`:`<label>${x.pide}<input id="dv" list="gl" value="${H(def)}"></label>`)+`<div class="fin2"><button class="bot pri" id="dg">Pasarla</button></div>`;$('#dg').onclick=()=>{const v=$('#dv').value.trim();v?va(k,v):$('#dv').focus()}}$('#do').scrollIntoView({block:'nearest'})});
  $('#sk').onclick=()=>{const s=$('#so').value.trim();sale({est:'En otro sitio',sitio:s,fin:hoy()},s?`Apartada: está en «${s}»`:'Apartada')};ve()}

// ---------- una anotación ----------
function abreCosa(id){const d=DATOS.una(id);if(!d)return;abierta=id;const e=d.est||'Por hacer',ab=e=='Por hacer',enl=/^https?:\/\//i.test(d.url||''),nota=esNota(d),sep=TEXTO.partes(d.n).find(p=>p.n);
  let t;const campos={cn:'n',cq:'quien',no:'nota',cu:'url'},echa=()=>{clearTimeout(t);t=0;const a=DATOS.una(id);if(!a||!$('#cn'))return;const x={...a};for(const k in campos)x[campos[k]]=$('#'+k).value.trim();x.n=x.n.replace(/\s+/g,' ')||a.n;if(x.url&&!/^[a-z]+:/i.test(x.url)&&/^\S+\.\S+$/.test(x.url))x.url='https://'+x.url;if(Object.values(campos).some(k=>(x[k]||'')!=(a[k]||'')))guarda(x)};
  abre(`<div class="cab" style="${DIBUJOS.estilo(d)}">${d.foto?`<img data-f="${H(d.foto)}" alt="">`:DIBUJOS.de(d)}<textarea id="cn" rows="1" lang="es" aria-label="Título">${H(d.n)}</textarea></div>
<div class="cue">${ab?`${segT(tipo(d))}<button class="bot pri gr" id="he">${TIC}${nota?'Archivar':'Hecha'}</button><div class="acc"><button id="ca">${IC.cal}${d.cuando?H(cuandoT(d.cuando)):'Calendario'}</button><button id="wa0">${IC.wa}WhatsApp</button><button id="pe">${IC.env}Enviar</button><button id="os">${IC.pasa}Pasar</button></div>${sep?`<button class="tx" id="se">Separar en ${sep.n}</button>`:''}`:'<button class="bot pri gr" id="vu">Volver a ponerla en el mural</button>'}<div id="ds"></div>
<label>Notas<textarea id="no" rows="3" lang="es">${H(d.nota)}</textarea></label><label>Quién me puede ayudar, o a quién pedírselo<input id="cq" list="gl" autocomplete="off" value="${H(d.quien)}"></label><datalist id="gl">${gente()}</datalist>
<label>Enlace<input id="cu" inputmode="url" autocomplete="off" value="${H(d.url)}"></label>${enl?`<a class="tx" href="${H(d.url)}" target="_blank" rel="noopener noreferrer">Abrir el enlace</a>`:''}
<div class="acc"><button id="fc">${IC.cam}Cámara</button><button id="fg">${IC.gal}Galería</button>${d.foto?`<button id="fq">${IC.dib}Quitar foto</button>`:`<button id="te">${IC.dib}Dibujo</button>`}</div><div id="dd"></div>
<p class="fe">Anotada el ${dia(d.alta)}${e=='Hecha'?`. Hecha el ${dia(d.fin)}`:e=='En otro sitio'?`. Está en: ${H(d.sitio||'sin indicar')}`:''}</p><div class="fin"><button class="bot" id="bo">Borrar</button><button class="bot" data-x>Cerrar</button></div></div>`,'cosa',echa);
  fotos(dlg);const cn=$('#cn'),alto=()=>{cn.style.height='auto';cn.style.height=cn.scrollHeight+'px'};alto();document.fonts?.ready.then(()=>$('#cn')==cn&&alto());for(const k in campos)$('#'+k).oninput=()=>{if(k=='cn')alto();clearTimeout(t);t=setTimeout(echa,500)};
  const cambia=x=>{echa();guarda({...DATOS.una(id),...x})},repinta=x=>{cambia(x);alCerrar=null;abreCosa(id)},sale=(x,msg,des)=>{echa();const antes=DATOS.una(id);cambia(x);alCerrar=null;cierra();dice(msg,des===null?null:()=>{des?.();guarda(antes);pinta()})};
  const foto=async v=>{try{const f=await DATOS.ponFoto(v);repinta({foto:f});DATOS.subeFoto(f)}catch{dice('No se ha podido guardar la foto en este dispositivo.')}},panel=(b,f)=>{const s=$('#ds'),ya=s.dataset.p==b.id&&s.innerHTML;s.innerHTML='';s.dataset.p=b.id;$$('.acc .si').forEach(x=>x.classList.remove('si'));if(!ya){b.classList.add('si');f()}};
  if(ab){$('#he').onclick=()=>{echa();alCerrar=null;cierra();hecha(id)};$$('.seg [data-t]').forEach(b=>b.onclick=()=>repinta({tipo:b.dataset.t}));$('#ca').onclick=e=>panel(e.currentTarget,()=>panelCal(id,cambia));$('#wa0').onclick=e=>panel(e.currentTarget,()=>panelWa(id,cambia));$('#os').onclick=e=>panel(e.currentTarget,()=>{echa();panelPasa(id,sale)});$('#pe').onclick=()=>{echa();manda(DATOS.una(id))}}
  if($('#se'))$('#se').onclick=()=>{echa();const a=DATOS.una(id),p=TEXTO.partes(a.n,{separa:new Set([a.n])})[0];if(!p?.si)return dice('Ya no hay varias cosas en esa línea.');const mas=reparte(a,[{...p.l[0],nota:a.nota},...p.l.slice(1)]);alCerrar=null;cierra();dice(`Separada en ${p.n}`,()=>{mas.forEach(DATOS.quita);guarda(a);pinta()})};
  if(!ab)$('#vu').onclick=()=>sale({est:'Por hacer',fin:'',sitio:''},'Vuelve a estar en el mural');
  $('#fc').onclick=()=>elige('cam',foto);$('#fg').onclick=()=>elige('gal',foto);
  if($('#fq'))$('#fq').onclick=()=>{echa();const f=DATOS.una(id).foto;repinta({foto:''});dice('Foto quitada',()=>{const a=DATOS.una(id);if(!a)return;guarda({...a,foto:f});DATOS.subeFoto(f);abierta==id?(alCerrar?.(),alCerrar=null,abreCosa(id)):pinta()})};
  if($('#te'))$('#te').onclick=()=>{const x=$('#dd');if(x.innerHTML){x.innerHTML='';return}x.innerHTML=`<div class="dibs">${DIBUJOS.lista.map(k=>`<button data-k="${k}" style="${DIBUJOS.vars(k)}" aria-label="${DIBUJOS.nombre(k)}">${DIBUJOS.svg(k)}</button>`).join('')}</div>`;$$('[data-k]',x).forEach(b=>b.onclick=()=>repinta({tela:'dib:'+b.dataset.k}));x.scrollIntoView({block:'nearest'})};
  $('#bo').onclick=()=>{echa();const a=DATOS.una(id);DATOS.quita(id);alCerrar=null;cierra();dice('Borrada',()=>{guarda(a);if(a.foto)DATOS.subeFoto(a.foto);pinta()})}}
// La marca cruza la pieza y esta se pliega.
async function hecha(id){const antes=DATOS.una(id);if(!antes)return;await espera(30);const b=$(`[data-pz="${CSS.escape(id)}"]`);if(b&&!QUIETO.matches){b.insertAdjacentHTML('beforeend',`<span class="gran">${TIC}</span>`);b.classList.add('va');await espera(720)}
  const n=esNota(antes);guarda({...DATOS.una(id)||antes,est:'Hecha',fin:hoy()});pinta();const x=$('nav [data-v=archivo]');x.classList.remove('late');void x.offsetWidth;x.classList.add('late');dice(n?'Archivada':'Hecha',()=>{guarda({...DATOS.una(id)||antes,est:'Por hacer',fin:''});pinta()})}
const copiaT=async t=>{try{await navigator.clipboard.writeText(t);dice('Texto copiado')}catch{dice('El navegador no ha dejado copiar.')}};
const llanoT=d=>[d.n,d.nota,d.url].filter(Boolean).join('\n');
async function manda(d){const t=llanoT(d);if(!navigator.share)return copiaT(t);try{await navigator.share({text:t})}catch(e){if(e.name!='AbortError')copiaT(t)}}

// ---------- opciones ----------
function opciones(){DATOS.relee();const con=DATOS.hay(),p=DATOS.pendientes();
  const pega=`<label>Enlace personal<input id="ep" autocomplete="off" placeholder="https://…#enlace=…"></label><button class="bot" id="ec">Conectar</button>`;
  abre(`<h2>Opciones</h2><p>${con?p?`Conectada a su hoja. ${p==1?'Queda un cambio':`Quedan ${p} cambios`} por enviar.`:'Conectada a su hoja. Todo está enviado.':'La hoja todavía no está conectada: todo se guarda solo en este dispositivo. Al conectarla, lo que ya tenga aquí sube entero.'}</p>${con?'':pega}
<h3>Copia de seguridad</h3><p>Un archivo con todo lo anotado y sus fotos. Al recuperarla se añade lo que falte, sin tocar lo demás.</p><div class="fin2"><button class="bot" id="cg">Guardar una copia</button><button class="bot" id="cr">Recuperar una copia</button></div>
<h3>Traer lo que tiene en WhatsApp</h3><p>En la conversación con usted mismo, mantenga pulsado un mensaje, elija los demás y toque copiar. Después pegue aquí: cada mensaje será una anotación, sin la fecha, la hora ni el nombre. También puede usar «Compartir» y elegir esta aplicación, si la tiene instalada.</p><button class="bot" id="wa">Pegar una lista</button>
${con?`<details><summary>Conectar otro dispositivo</summary><p>Quien tenga este enlace puede ver y cambiar lo que tenga aquí.</p><button class="bot" id="ce">Copiar el enlace personal</button>${pega}</details>`:''}<div class="fin"><button class="bot" data-x>Cerrar</button></div>`,'opc');
  $('#ec').onclick=async()=>{if(!DATOS.conecta($('#ep').value))return dice('Ese enlace no es válido. Cópielo entero, desde https://.');dice('Conectando…');cierra();await DATOS.trae();pinta();if($('#aviso').hidden)dice('Hoja conectada')};
  if($('#ce'))$('#ce').onclick=()=>copiaT(DATOS.enlace());$('#wa').onclick=anota;
  $('#cg').onclick=async()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(await DATOS.copia())],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=`notas-y-tareas-${hoy().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),60000)};
  $('#cr').onclick=()=>$('#cop').click()}
$('#cop').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)try{const n=await DATOS.recupera(JSON.parse(await f.text()));cierra();pinta();dice(n==1?'Recuperada una anotación':`Recuperadas ${n} anotaciones`)}catch(x){dice(x instanceof SyntaxError?'Ese archivo no es una copia de Notas y tareas.':x.message)}};

// ---------- arranque ----------
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tic)return hecha(b.dataset.tic);if('limpia'in b.dataset)return limpiaGuardadas();if(b.dataset.id&&b.closest('main'))return abreCosa(b.dataset.id);if(b.dataset.v){vista=b.dataset.v;persona='';$('#q').value='';pinta();scrollTo({top:0});return}
  if('p'in b.dataset){persona=persona==b.dataset.p?'':b.dataset.p;pinta();return}if('op'in b.dataset||b.id=='op')return opciones();if(b.id=='mas')anota()});
$('#q').oninput=pinta;setInterval(cielo,3e5);
TRASPASO.al(l=>{if(l.length)dice('Pendiente de pasar. '+l.join('. ')+'.')});
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;if(!dlg.open)pinta()}});
DATOS.al(t=>{const a=$('#aviso');a.hidden=!t;a.innerHTML=t=='clave'?'El enlace personal ha dejado de valer. Lo nuevo sigue guardado aquí. <button data-op>Poner el nuevo</button>':H(t)});
// El enlace personal puede llegar al cargar la página o con la aplicación ya abierta: en ese caso solo cambia lo que va tras #, sin recarga.
function recogeEnlace(){if(!location.hash.startsWith('#enlace='))return false;const ok=DATOS.conecta(location.hash);history.replaceState(history.state,'',location.pathname+location.search);if(!ok)dice('Ese enlace personal no es válido o está incompleto. Cópielo entero.');return ok}
const conectada=async()=>{if(dlg.open&&$('#ec'))cierra();await DATOS.trae();if(!dlg.open)pinta();if($('#aviso').hidden)dice('Hoja conectada')};
addEventListener('hashchange',()=>{if(recogeEnlace())conectada()});addEventListener('storage',e=>{if(e.key=='cs-enlace'&&DATOS.relee())conectada()});
const refresca=async()=>{DATOS.relee();await DATOS.trae();if(TRASPASO.pendientes())TRASPASO.envia();if(!dlg.open)pinta()};document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresca()});
(async()=>{const nueva=recogeEnlace();pinta();const p=new URLSearchParams(location.search);if(p.size)history.replaceState(null,'','./');
  if(p.has('compartido'))try{const c=await caches.open('compartido'),r=await c.match('texto');if(r){const j=await r.json(),i=await c.match('foto');await c.delete('texto');await c.delete('foto');const l=TEXTO.compartido(j);sinGuardar={t:l.t,q:l.quita,o:[j.title,j.text,j.url].filter(Boolean).join('\n'),f:i?await reduce(await i.blob()).catch(()=>''):''};anota()}}catch{dice('No se ha podido recibir lo compartido. Pruebe a copiarlo y pegarlo.')}
  else if(p.has('anota'))anota();
  await DATOS.limpia().catch(()=>{});await refresca();TRASPASO.envia();if(nueva&&$('#aviso').hidden)dice('Hoja conectada')})();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
