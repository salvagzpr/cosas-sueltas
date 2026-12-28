// Separa la tarea o la nota del ruido que traen los textos copiados o compartidos. También se prueba con Node: pruebas/prueba_texto.js
const TEXTO=(()=>{
const D='\\d{1,2}[/.-]\\d{1,2}(?:[/.-]\\d{2,4})?',T='\\d{1,2}[:.]\\d{2}(?::\\d{2})?(?: ?[ap]\\. ?m\\.?| ?[ap]m)?';
// Cabeceras: WhatsApp en Android «[27/12, 10:15] Nombre: …» (sin año), iPhone y web «[10:15, 27/12/2026] Nombre: …», chat exportado «27/12/26, 10:15 - Nombre: …» y Telegram «Nombre, [27/12/26 10:15]».
const CAB=new RegExp(`^\\s*(?:\\[(?:${D},? +${T}|${T},? +${D}|${T})\\] ?|${D},? +${T} +[-–] +)(.*)$`,'i'),EXP=new RegExp(`^\\s*${D},? +${T} +[-–] `,'i'),TG=new RegExp(`^[^\\n\\[]{1,60}, \\[${D},? +${T}\\]:?\\s*(.*)$`,'i'),NOMBRE=/^[^:\n]{1,60}: ?(?!\/\/)/;
const AVISO=/^(<[^>]*(omitid[oa]|omitted|adjunto|attached)[^>]*>|\S*\s?(imagen|foto|video|vídeo|audio|sticker|documento|gif|mensaje de voz) omitid[oa]|(se )?elimin(ó|aste) este mensaje\.?|los mensajes y las llamadas están cifrados.*|reenviado( muchas veces)?|mensaje reenviado)$/i;
const FIRMA=/^(enviado desde (mi |el |outlook|gmail|yahoo|correo|proton).*|sent from (my|outlook|mail).*|(obtener|descargar?|get) outlook (para|for) .*|(compartido|enviado|shared|sent) (desde|con|mediante|a través de|via|from|with) .{2,40}|leer más|ver más|ver traducción|(echa un vistazo|mira) (a )?(esto|este (vídeo|video|producto|artículo|enlace))( en .{2,30})?[:.!…]*|(check out|look at) this.{0,40}|\d{1,2}:\d{2}( ?[ap]\.? ?m\.?)?[ ✓✔]*|-{2,})$/i;
const U=/https?:\/\/[^\s<>"«»]+/gi,SEG=/^(utm_\w+|fbclid|gclid|gbraid|wbraid|msclkid|igshid?|igsh|mibextid|mc_[ce]id|si|feature|ref_|ref_src|_branch\w*|share_id|srsltid|xmt)$/i;
const url1=t=>{const fin=(t.match(/[.,;:)\]]+$/)||[''])[0],u=fin?t.slice(0,-fin.length):t;try{const x=new URL(u),n=[...x.searchParams.keys()].filter(k=>SEG.test(k)),txt=/:~:text=/.test(x.hash);if(!n.length&&!txt)return t;n.forEach(k=>x.searchParams.delete(k));if(txt)x.hash=x.hash.replace(/:~:text=.*$/,'');return x.href.replace(/#$/,'')+fin}catch{return t}};
const VINETA=/^\s*(?:[-*•·–—▪◦☐□✅✔]+|\[[ xX]?\]|\d{1,2}[.)])\s+(?:\[[ xX]?\]\s+)?/,limpiaL=t=>t.replace(VINETA,'').replace(/\s+/g,' ').trim(),SIGUE=/^\s*↳\s*/;
const mayus=t=>t.replace(/^([¿¡"«]*)(\p{Ll})/u,(m,a,b)=>a+b.toUpperCase());
/** Quita el ruido. Devuelve el texto con una cosa por línea (lo que continúa la anterior, con ↳) y lo que se ha quitado. «suelto»: compartido desde otra aplicación, en principio una sola cosa. */
function limpia(t,suelto){const q=new Set;
  t=String(t??'').replace(/[\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/[\u00a0\u202f\u2009]/g,' ').replace(/\r\n?/g,'\n').replace(/ ?<(se editó este mensaje|this message was edited)\.?>/gi,()=>{q.add('avisos');return''});
  t=t.replace(U,u=>{const l=url1(u);if(l!=u)q.add('rastreo de los enlaces');return l});
  const l=t.split('\n'),wa=l.some(x=>CAB.test(x)||TG.test(x));let g=[];
  if(wa){for(const x of l){const m=x.match(CAB),k=!m&&x.match(TG);if(m){q.add('fecha, hora y nombre');const c=m[1];if(EXP.test(x)&&!NOMBRE.test(c))g.push([]);else g.push([c.replace(NOMBRE,'')])}else if(k){q.add('fecha, hora y nombre');g.push([k[1]])}else if(g.length)g.at(-1).push(x);else g.push([x])}}
  else{const sin=l.filter(x=>x.trim()),lista=sin.filter(x=>VINETA.test(x)).length>1;if(suelto&&!lista)g=[sin];else for(const x of l)if(SIGUE.test(x)&&g.length)g.at(-1).push(x);else g.push([x])}
  g=g.map(b=>b.map(x=>x.replace(SIGUE,'').trim()).filter(x=>{if(!x)return false;if(AVISO.test(x)||FIRMA.test(x)){q.add('avisos y firmas');return false}return true})).filter(b=>b.length);
  // Al compartir una selección, Chrome la manda entre comillas y con la dirección debajo.
  if(suelto)for(const b of g)if(b.length>1&&/^https?:/.test(b.at(-1))&&/^["“].*/.test(b[0])&&/["”]$/.test(b.at(-2))){b[0]=b[0].slice(1);b[b.length-2]=b.at(-2).slice(0,-1)}
  return{t:g.map(b=>b.join('\n↳ ')).join('\n'),quita:[...q]}}
/** Lo que llega con «Compartir»: el título solo se usa si aporta algo. */
function compartido({title='',text='',url=''}){text=text.trim();title=/^(chat de )?whatsapp|^(texto|imagen|enlace) compartid/i.test(title.trim())?'':title.trim();const u=url&&!text.includes(url)?url:'',wa=text.split('\n').some(x=>CAB.test(x)),ya=title&&llano(text).includes(llano(title));return limpia([wa||ya?'':title,text,u].filter(Boolean).join('\n'),true)}
// «Tengo que llamar a Ana» → «Llamar a Ana»
const INF='(?=\\p{L}*(?:[aei]r|ír)(?:me|te|se|nos|l[aeo]s?)*(?![\\p{L}]))',ENTRA=new RegExp(`^(?:(?:recu[eé]rdame|acu[eé]rdate|acordarme|recordar|recordarme|no olvidar|que no se me olvide)(?: de)?(?: que)?(?: (?:tengo|hay) que)?|(?:tengo|tenemos|hay|habría|tendría) que|debo|to ?do:?|tarea:|pendiente:) ${INF}`,'iu');
/** Una cosa: primera línea, el nombre; el resto, notas; la primera dirección web, el enlace. */
const una=t=>{const l=String(t).split(/\r?\n/).map(x=>x.replace(SIGUE,'').trim()).filter(Boolean);if(!l.length)return null;let url='';const m=l.join('\n').match(U);if(m)url=m[0].replace(/[.,;:)\]]+$/,'');
  let r=l.map(x=>limpiaL(url?x.replace(url,' ').replace(/\s+[.,;:)]+(?=\s|$)/g,''):x)).filter(Boolean),n=r.shift()||'',nota=r.join('\n');
  if(!n)n='Mirar '+url.replace(/^https?:\/\/(www\.)?([^/?#]+).*/i,'$2');
  const tipo=tipoDe(n,nota);n=n.replace(/^nota: /i,'');const c=n.replace(ENTRA,'');if(c!=n)n=mayus(c);
  if(n.length>140){const c=n.lastIndexOf(' ',120),k=c>40?c:120;nota=n+(nota?'\n'+nota:'');n=n.slice(0,k)+'…'}
  return{n,...(nota&&{nota}),...(url&&{url}),tipo}};
const llano=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
// Tarea o nota: propuesta que siempre se puede cambiar. En la duda, tarea.
const NOVERBO=/^(lugar|bar|mar|mujer|taller|ayer|par|azar|hogar|pilar|collar|alquiler|calamar|altar|celular|militar|popular|similar|familiar|solar|radar|alfiler|placer|pajar|manjar|ajuar|telar|elixir|porvenir|souvenir|poder|deber|ser|haber)$/;
const verbo=n=>{if(ENTRA.test(n))return true;const p=llano(n).replace(/^(no|y) /,'').split(' ')[0];return/(ar|er|ir)(me|te|se|nos|l[aeo]s?){0,2}$/.test(p)&&(p.length>2||p=='ir')&&!NOVERBO.test(p)},APUNTE=/^(notas?|ideas?|frases?|datos?|citas? de|curiosidad(es)?|refran|chiste)\b/;
const tipoDe=(n,nota='')=>APUNTE.test(llano(n))?'Nota':verbo(n)?'Tarea':n.length>90||String(nota).length>120?'Nota':'Tarea';
/** Varias cosas en una línea, separadas por comas, punto y coma o «y». «seguro»: se separan solas; si no, solo se ofrece.
 *  Seguro: van con comas y todas empiezan por un verbo, hay punto y coma, o son tres o más nombres cortos. «Comprar pan, leche y huevos» se ofrece, y al separar repite el verbo. */
function trozos(t){t=limpiaL(t);if(/https?:|[()«»"“”]/.test(t)||APUNTE.test(llano(t)))return null;const pc=/;\s/.test(t),corta=x=>x.split(/\s*;\s+|\s*,\s+/).map(y=>y.trim()).filter(Boolean);let l=corta(t);
  l=l.flatMap(x=>{const p=x.split(/\s+y\s+/);if(p.length<2)return[x];const o=[p[0]];for(const y of p.slice(1))verbo(y)&&verbo(o[0])&&y.includes(' ')&&o.at(-1).includes(' ')?o.push(y):o[o.length-1]+=' y '+y;return o});
  l=l.map(x=>x.replace(/^y\s+/i,''));const verbos=l.length>1&&l.every(verbo);
  if(!verbos&&l.length>1){const u=l.at(-1).match(/^(.+?)\s+[ye]\s+(.+)$/);if(u&&!pc)l.splice(-1,1,u[1],u[2])}
  if(l.length<2||l.some(x=>!/\p{L}/u.test(x)))return null;const pal=x=>x.split(/\s+/).length,cortos=l.every(x=>pal(x)<=3&&!cuando(x)),seguro=(verbos&&/,\s/.test(t))||pc||(l.length>2&&cortos&&(!l.some(verbo)||(l.length>3&&!verbo(l[0]))));
  if(!seguro){const v=verbo(l[0])&&!l.slice(1).some(verbo)&&l[0].replace(ENTRA,'').match(/^(\S+)\s+\S/);if(v)l=l.map((x,i)=>i?v[1]+' '+x:x);else if(!cortos&&l.some(x=>pal(x)>8))return null}
  return{l:l.map(mayus),seguro}}
/** Reparte el texto. «junta» y «separa»: líneas en las que la persona ha corregido la propuesta. */
const partes=(t,{junta,separa,crudo}={})=>{const g=[];for(const x of(crudo?String(t):limpia(t).t).split('\n'))if(SIGUE.test(x)&&g.length)g[g.length-1]+='\n'+x;else g.push(x);
  return g.map(x=>{const k=x.trim(),z=k&&!k.includes('\n')?trozos(k):null,si=!!z&&(z.seguro?!junta?.has(k):!!separa?.has(k));return{k,n:z?z.l.length:0,si,l:(si?z.l:[x]).map(una).filter(Boolean)}}).filter(x=>x.l.length)};
const varias=(t,o)=>partes(t,o).flatMap(x=>x.l);
// ---------- fechas escritas: «mañana a las 10», «el viernes por la tarde», «5 de enero», «12/1 18:30» ----------
const DIAS=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'],MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],d2=n=>String(n).padStart(2,'0'),isoD=d=>`${d.getFullYear()}-${d2(d.getMonth()+1)}-${d2(d.getDate())}`;
function cuando(t,ya=new Date){const x=String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(U,' '),h0=new Date(ya.getFullYear(),ya.getMonth(),ya.getDate()),mas=n=>new Date(h0.getFullYear(),h0.getMonth(),h0.getDate()+n);let d,m,h='';
  const fecha=(a,b,c)=>{const y=c?+c<100?2000+ +c:+c:h0.getFullYear(),f=new Date(y,b,a);if(f.getDate()!=a||f.getMonth()!=b)return;if(!c&&f<h0)f.setFullYear(y+1);return f};
  if(m=x.match(/\b(\d{1,2}) de ([a-z]+)(?: (?:de|del) (\d{4}))?/)){const k=MESES.indexOf(m[2].replace('setiembre','septiembre'));if(k>=0)d=fecha(+m[1],k,m[3])}
  if(!d&&(m=x.match(/(?:^|\s)(\d{1,2})\/(\d{1,2})(?:\/(\d{2}|\d{4}))?(?=$|[\s,.;)])/)))d=fecha(+m[1],m[2]-1,m[3]);
  if(!d&&/\bpasado manana\b/.test(x))d=mas(2);if(!d&&/\bhoy\b|\besta (tarde|noche|manana)\b/.test(x))d=mas(0);if(!d&&/(^|[^a-z])manana\b/.test(x.replace(/\b(por|de|a|esta|cada) la manana\b|\besta manana\b/g,' ')))d=mas(1);
  if(!d&&(m=x.match(/\b(?:el|este|proximo) (?:proximo )?(domingo|lunes|martes|miercoles|jueves|viernes|sabado)\b/)))d=mas((DIAS.indexOf(m[1])-h0.getDay()+7)%7||7);
  if(m=x.match(/\ba las? (\d{1,2})(?:[:.](\d{2})| y (media|cuarto)| menos (cuarto))?(?: ?h)?( de la (?:tarde|noche)| ?p\.? ?m)?/)){let a=+m[1],b=m[2]?+m[2]:m[3]=='media'?30:m[3]=='cuarto'?15:0;if(m[4]){a--;b=45}if(a<12&&(m[5]||/(por la|esta) (tarde|noche)/.test(x)))a+=12;if(a<24&&b<60)h=d2(a)+':'+d2(b)}
  else if(m=x.match(/(?:^|\s)([01]?\d|2[0-3]):([0-5]\d)(?=$|[\s,.;h)])/))h=d2(m[1])+':'+m[2];
  if(!d&&!h)return'';if(!d){const [a,b]=h.split(':');d=mas(a*60+ +b<=ya.getHours()*60+ya.getMinutes()?1:0)}return isoD(d)+(h?'T'+h:'')}
// Con la fecha ya guardada, «mañana a las 10» sobra en el nombre y mañana sería falso. Solo se quita al principio o al final.
const REL='(?:para )?(?:hoy|pasado mañana|mañana|(?:el |este )(?:próximo )?(?:lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado|domingo)|esta (?:tarde|noche|mañana))(?: por la (?:mañana|tarde|noche))?(?:,? a las? \\d{1,2}(?:[:.]\\d{2}| y media| y cuarto| menos cuarto)?(?: ?h)?(?: de la (?:mañana|tarde|noche))?)?',FINAL=new RegExp(`(?<!(?:^|\\s)(?:la|de|del|desde|hasta|antes|cada))[\\s,]+${REL}\\.?$`,'i'),INICIO=new RegExp(`^${REL}[,:]?\\s+(?=\\p{L})`,'iu');
const sinFecha=n=>{const x=n.replace(FINAL,'').replace(INICIO,'').trim();return x.length>2&&!/\s(a|de|el|la|para|por|y|con|en)$/i.test(x)?mayus(x):n};
const sucia=d=>[d.n,...String(d.nota||'').split('\n')].some(x=>CAB.test(x)||TG.test(x));
return{una,varias,partes,sinFecha,limpia,compartido,llano,tipoDe,cuando,sucia,isoD}})();
if(typeof module!='undefined')module.exports=TEXTO;
