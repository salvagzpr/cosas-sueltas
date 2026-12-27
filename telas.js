// Telas: cada cosa recibe un retal según su identificador, o el que se elija a mano (columna «Tela», «color.dibujo»).
// Todos los dibujos son propios y se generan aquí: no se carga ninguna imagen.
const TELAS=(()=>{
// fondo, dibujo de la tela, letra. El dibujo queda cerca del fondo para que el texto se lea encima.
const C=[['#f0b323','#e39d12','#3a1626'],['#8c1d40','#a02c50','#ffe3d3'],['#0d5c63','#176d75','#e9f7d9'],['#f08a9b','#e97689','#4a0f2a'],['#2c3e86','#3a4e9c','#ffe9a8'],
['#e4572e','#d64a22','#24091a'],['#b9a5e2','#a890d8','#2b1550'],['#35713f','#42824c','#fff1c9'],['#a9d3e0','#93c4d5','#142b57'],['#4a2a5c','#5b386f','#ffd9e4']];
const M=[
 b=>[24,24,`<path d="M0 0h12v24H0z" fill="${b}" fill-opacity=".6"/><path d="M0 0h24v12H0z" fill="${b}" fill-opacity=".6"/>`],                    // vichy
 b=>[26,26,`<g fill="${b}"><circle cx="6.5" cy="6.5" r="4.5"/><circle cx="19.5" cy="19.5" r="4.5"/></g>`],                                            // topos
 b=>[12,12,`<path d="M0 0h5v12H0z" fill="${b}"/>`],                                                                                                      // mil rayas
 b=>[32,12,`<path d="M-2 14L16-4L34 14M-2 26L16 8L34 26M-2 2L16-16L34 2" fill="none" stroke="${b}" stroke-width="4"/>`],                                 // espiga
 b=>[24,24,`<path d="M0 0h12v12H0zM12 0h6l-6 6zM24 0v6l-6 6h-6zM0 12h6l-6 6zM0 24l12-12v6l-6 6z" fill="${b}"/>`],                                         // pata de gallo
 b=>[44,44,`<g fill="${b}"><path d="M0 0h14v44H0z" opacity=".55"/><path d="M0 0h44v14H0z" opacity=".55"/><path d="M27 0h3v44h-3zM0 27h44v3H0z"/></g>`],// escocés
 b=>[36,36,`<g fill="${b}"><g id="f"><circle cx="9" cy="4.5" r="3.3"/><circle cx="13.3" cy="7.6" r="3.3"/><circle cx="11.6" cy="12.6" r="3.3"/><circle cx="6.4" cy="12.6" r="3.3"/><circle cx="4.7" cy="7.6" r="3.3"/></g><use href="#f" x="18" y="18"/></g>`]]; // flores
const h=t=>{let n=2166136261;for(const c of String(t))n=Math.imul(n^c.charCodeAt(0),16777619);n^=n>>>15;n=Math.imul(n,2246822507);return(n^n>>>13)>>>0};
const de=d=>{const m=/^(\d+)\.(\d+)$/.exec(d.tela||''),n=h(d.id);return m?[m[1]%C.length,m[2]%M.length]:[n%C.length,(n>>>8)%M.length]};
const css=([c,m])=>{const[a,b,t]=C[c],[w,k,s]=M[m](b);return`--a:${a};--b:${b};--t:${t};--tela:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${k}'>${s.replaceAll('"',"'")}</svg>`).replaceAll("'",'%27')}")`};
// Tela para una cosa nueva: el color siguiente al de su vecina, para que no salgan dos iguales juntas.
const tras=(d,id,i)=>((d?de(d)[0]:0)+3*(i+1))%C.length+"."+h(id)%M.length;
return{h,de,tras,estilo:d=>css(de(d)).replaceAll('"','&quot;'),otra:d=>{const[c,m]=de(d);return(c+3)%C.length+'.'+(m+1)%M.length},C}
})();
