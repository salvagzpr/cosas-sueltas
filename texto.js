// Convierte lo escrito, pegado o compartido en cosas sueltas. También se prueba con Node: pruebas/prueba_texto.js
const TEXTO=(()=>{
// Mensajes copiados de WhatsApp «[27/12/26, 10:15] Nombre: …» y conversación exportada «27/12/26, 10:15 - Nombre: …».
const H='\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4},?\\s+\\d{1,2}:\\d{2}(?::\\d{2})?(?:\\s*[ap]\\.?\\s?m\\.?)?',WA=new RegExp(`^[\\u200e\\u200f]*(?:\\[(?:${H}|\\d{1,2}:\\d{2},?\\s+\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4})\\]\\s*|${H}\\s+-\\s+)(.*)$`,'i');
const SOBRA=/^[\u200e\u200f]*(<.*(omitido|omitted).*>|.*\b(imagen|video|vídeo|audio|sticker|documento|gif) omitid[oa]|(se )?elimin(ó|aste) este mensaje\.?|los mensajes y las llamadas están cifrados.*)$/i;
const U=/https?:\/\/[^\s<>"]+/i,limpia=t=>t.replace(/^\s*(?:[-*•·–—▪◦☐□✅✔]+|\[[ xX]?\]|\d{1,2}[.)])\s+(?:\[[ xX]?\]\s+)?/,'').replace(/\s+/g,' ').trim();
// Una cosa: primera línea, el nombre; el resto, notas; la primera dirección web, el enlace.
const una=t=>{const l=String(t).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!l.length)return null;let url='';const m=l.join('\n').match(U);if(m)url=m[0].replace(/[.,;:)\]]+$/,'');
  let r=l.map(x=>limpia(url?x.replace(url,' ').replace(/\s+[.,;:)]+(?=\s|$)/g,''):x)).filter(Boolean),n=r.shift()||'',nota=r.join('\n');
  if(!n)n='Mirar '+url.replace(/^https?:\/\/(www\.)?([^/?#]+).*/i,'$2');
  if(n.length>140){const c=n.lastIndexOf(' ',120),k=c>40?c:120;nota=n+(nota?'\n'+nota:'');n=n.slice(0,k)+'…'}
  return{n,...(nota&&{nota}),...(url&&{url})}};
const varias=t=>{const l=String(t).split(/\r?\n/);if(l.some(x=>WA.test(x))){const g=[];for(const x of l){const m=x.match(WA);if(m)g.push(m[1].replace(/^[^:\n]{1,40}:\s+(?!\/\/)/,''));else if(g.length)g[g.length-1]+='\n'+x}return g.filter(x=>!SOBRA.test(x.trim())).map(una).filter(Boolean)}
  return l.filter(x=>!SOBRA.test(x.trim())||!x.trim()).map(una).filter(Boolean)};
const llano=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
return{una,varias,llano}})();
if(typeof module!='undefined')module.exports=TEXTO;
