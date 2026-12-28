// Instalación, uso sin cobertura y recepción de lo compartido. Primero la red; si falla, la copia guardada.
// V debe ser igual al ?v= de index.html: así, sin cobertura, no se mezclan versiones.
const V=5,C='cs-'+V,FIJOS=['./','index.html','manifest.json','icono.svg','icono-192.png','letras/titulo.woff2','letras/texto.woff2',...['estilo.css','texto.js','galeria.js','dibujos.js','datos.js','traspaso.js','app.js'].map(f=>f+'?v='+V)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FIJOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('cs-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Lo compartido llega por POST: se queda en el dispositivo y la página lo recoge. No pasa por ningún servidor.
const recibe=async r=>{try{const d=await r.formData(),c=await caches.open('compartido'),f=d.get('foto'),t={};for(const k of['title','text','url'])t[k]=String(d.get(k)||'');await c.put('texto',new Response(JSON.stringify(t)));if(f&&f.size&&/^image\//.test(f.type))await c.put('foto',new Response(f));else await c.delete('foto')}catch{}return Response.redirect('./?compartido=1',303)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!=location.origin)return;if(e.request.method=='POST'&&u.searchParams.has('recibe'))return e.respondWith(recibe(e.request));if(e.request.method!='GET')return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&e.request.mode!='navigate'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request).then(r=>r||(e.request.mode=='navigate'?c.match('index.html'):Response.error())))))});
