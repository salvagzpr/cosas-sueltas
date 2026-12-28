// Prueba del script con una hoja simulada: node pruebas/prueba_script.js
const fs=require('fs'),assert=require('assert');
class Hoja{constructor(n){this.n=n;this.d=[];this.mr=1000}
 getLastRow(){for(let i=this.d.length;i--;)if((this.d[i]||[]).some(x=>x!==''&&x!==undefined))return i+1;return 0}getLastColumn(){return Math.max(0,...this.d.map(f=>(f||[]).length))}
 getMaxColumns(){return 26}insertColumnsAfter(){}getMaxRows(){return this.mr}insertRowsAfter(a,n){this.mr+=n}deleteRow(i){this.d.splice(i-1,1)}setFrozenRows(){}
 getRange(r,c,R=1,C=1){const s=this,o={getValue:()=>o.getValues()[0][0],getValues:()=>Array.from({length:R},(_,i)=>Array.from({length:C},(_,j)=>s.d[r-1+i]?.[c-1+j]??'')),getDisplayValues:()=>o.getValues().map(f=>f.map(String)),setValue:v=>o.setValues([[v]]),setValues:v=>{assert(v.length==R&&v.every(f=>f.length==C));v.forEach((f,i)=>f.forEach((x,j)=>(s.d[r-1+i]??=[])[c-1+j]=x));return o}};for(const k of['setNumberFormat','setFontWeight','setVerticalAlignment'])o[k]=()=>o;return o}}
const L={h:[],getSheetByName:n=>L.h.find(h=>h.n==n)||null,insertSheet(n){const h=new Hoja(n);L.h.push(h);return h}},P={};
global.SpreadsheetApp={getActive:()=>L,flush(){}};global.PropertiesService={getScriptProperties:()=>({getProperty:k=>P[k]||null,setProperty:(k,v)=>P[k]=v})};
global.Utilities={getUuid:()=>'12345678-1234-1234-1234-123456789012'};global.LockService={getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})};global.ContentService={MimeType:{JSON:1},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})};
const S=new Function(fs.readFileSync(__dirname+'/../script/Codigo.gs','utf8')+';return{preparar,doPost,doGet}')();S.preparar();S.preparar();assert.equal(L.h.length,2);
const pide=(op,x)=>S.doPost({postData:{contents:JSON.stringify({k:P.CLAVE,op,...x})}}),cosas=()=>pide('todo').r.cosas;
assert.equal(S.doPost({postData:{contents:'{"k":"no","op":"todo"}'}}).error,'clave');assert(!S.doPost({postData:{contents:'x'}}).ok);assert.deepEqual(S.doGet(),{ok:true});
const F='data:image/jpeg;base64,'+'A'.repeat(44977)+'+'+'B'.repeat(50000),p=F.match(/.{1,45000}/g);assert(p[1][0]=='+');
assert(pide('foto',{id:'f1',p}).ok);assert(pide('foto',{id:'f2',p:['data:image/png;base64,AA==']}).ok);assert.deepEqual(pide('fotos',{ids:['f1','f2','no']}).r,{f1:F,f2:'data:image/png;base64,AA=='});
assert(!pide('foto',{id:'f3',p:['data:text/html;base64,AA==']}).ok);assert(!pide('foto',{id:'f3',p:Array(13).fill('A')}).ok);
pide('lote',{c:[{id:'a',d:{id:'a',n:'=1+1',foto:'f1',mod:'2026-01-02'}},{id:'b',d:{id:'b',n:'Dos',foto:'f2',mod:'2026-01-02'}},{id:'mal id',d:{}}]});assert.deepEqual(cosas().map(x=>x.n),['=1+1','Dos']);
// Un cambio más antiguo no pisa el posterior. Los dos de un mismo lote se respetan en orden.
pide('lote',{c:[{id:'b',d:{id:'b',n:'Vieja',mod:'2026-01-01'}}]});assert.equal(cosas()[1].n,'Dos');assert(pide('fotos',{ids:['f2']}).r.f2);
// Al cambiar la foto o borrar la cosa, se van sus fotos; y solo las suyas.
pide('lote',{c:[{id:'b',d:{id:'b',n:'Dos',mod:'2026-01-03'}}]});assert.deepEqual(Object.keys(pide('fotos',{ids:['f1','f2']}).r),['f1']);
pide('lote',{c:[{id:'a',d:null}]});assert.deepEqual(cosas().map(x=>x.id),['b']);assert.deepEqual(pide('fotos',{ids:['f1']}).r,{});assert(!pide('raro').ok);
// Una hoja de la primera versión, sin las columnas nuevas: se añaden solas, al final, y no se pierde nada.
{const h=L.h[0],i=h.d[0].indexOf('Tipo');h.d=h.d.map(f=>f.slice(0,i));assert.equal(h.d[0].length,12);assert.equal(cosas()[0].n,'Dos');assert.deepEqual(h.d[0].slice(12),['Tipo','Fecha y hora','Orden','Tamaño']);
pide('lote',{c:[{id:'t',d:{id:'t',n:'Con fecha',tipo:'Tarea',cuando:'2027-01-05T10:00',orden:'-12.5',tam:'mini',mod:'2026-01-05'}}]});const t=cosas().find(x=>x.id=='t');assert.deepEqual([t.tipo,t.cuando,t.orden,t.tam],['Tarea','2027-01-05T10:00','-12.5','mini']);assert.equal(h.d[0].length,16)}
console.log('Script: correcto');
