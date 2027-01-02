# Prueba de la página con una hoja simulada: python3 pruebas/prueba.py carpeta_capturas [oscuro]
import base64,http.server,io,json,sys,threading,functools,urllib.parse as U
from pathlib import Path
from playwright.sync_api import sync_playwright
cap=Path(sys.argv[1]);cap.mkdir(exist_ok=True,parents=True);tema='dark' if 'oscuro' in sys.argv else 'light';raiz=Path(__file__).parent.parent
O='https://salvagzpr.github.io/cosas-sueltas/';G='https://script.google.com/macros/s/PRUEBA_1/exec';G2='https://script.google.com/macros/s/PRUEBA_2/exec';K='a'*40
HOJAS={G:({},{}),G2:({},{})};E='https://script.google.com/macros/s/OTRA_1/exec';OTRA=[];SIN=[0];err=[];pet=[]
TIPO={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.woff2':'font/woff2'}
def red(r):
    q=r.request;u=q.url.split('?')[0].split('#')[0]
    if u.startswith(O):
        a=raiz/(u[len(O):] or 'index.html');return r.fulfill(body=a.read_bytes(),content_type=TIPO[a.suffix]) if a.exists() else r.fulfill(status=404)
    if u==E and not SIN[0]:OTRA.append(json.loads(q.post_data));return r.fulfill(body='{"ok":true}',content_type='application/json',headers={'access-control-allow-origin':'*'})
    if u in HOJAS and not SIN[0]:
        d=json.loads(q.post_data);C,F=HOJAS[u];pet.append(d['op']);j=lambda o:r.fulfill(body=json.dumps(o),content_type='application/json',headers={'access-control-allow-origin':'*'})
        if d['k']!=K:return j({'ok':False,'error':'clave'})
        if d['op']=='todo':return j({'ok':True,'r':{'cosas':list(C.values())}})
        if d['op']=='foto':F[d['id']]=''.join(d['p']);assert all(len(t)<=45000 for t in d['p'])
        if d['op']=='fotos':return j({'ok':True,'r':{i:F[i] for i in d['ids'] if i in F}})
        if d['op']=='lote':
            for c in d['c']:
                if c['d']:C[c['id']]=c['d']
                else:C.pop(c['id'],None)
        return j({'ok':True})
    r.abort()
LISTA=['Colgar el espejo del pasillo','Cambiar la bombilla','Preguntar por la fianza del piso y ver si devuelven también el recibo de la luz de aquel mes','Flauta','Arreglar la mochila','Buscar un sitio donde afilen cuchillos','Devolver el taladro','Cinta americana','Impermeabilizar la tienda de campaña','Sello']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    # Primero los iconos: el service worker no se instala si falta alguno de sus archivos.
    i=b.new_page(viewport={'width':512,'height':512})
    for t in(512,192):i.set_viewport_size({'width':t,'height':t});i.set_content('<style>body{margin:0}svg{display:block;width:100vw}</style>'+(raiz/'icono.svg').read_text());i.screenshot(path=raiz/f'icono-{t}.png')
    def nuevo(w=390,h=844):
        c=b.new_context(viewport={'width':w,'height':h},locale='es-ES',color_scheme=tema,service_workers='block',permissions=['clipboard-read','clipboard-write'],has_touch=True);c.route('**/*',red);g=c.new_page();g.on('pageerror',lambda x:err.append(str(x)));return g
    g=nuevo();w=lambda t=450:g.wait_for_timeout(t)
    def foto(n,ancho,alto,fondo):
        h=b.new_page(viewport={'width':ancho,'height':alto});h.set_content(f'<body style="margin:0;height:100vh;background:{fondo}">');h.screenshot(path=cap/n,type='jpeg');h.close();return str(cap/n)
    f1=foto('f1.jpg',1600,2100,'radial-gradient(circle at 60% 35%,#fff 0 12%,#e8a33a 13% 30%,#7b4a2a 31% 33%,#33566b 34%)');f2=foto('f2.jpg',2000,1200,'linear-gradient(160deg,#9fd0e8 45%,#3f7a48 46% 70%,#2b5232 71%)')
    s=lambda n,todo=False:(w(700),g.screenshot(path=cap/f'{n}.png',full_page=todo));ck=lambda t,**k:g.get_by_role('button',name=t,exact=True).first.click(**k)
    todas=lambda:g.evaluate('DATOS.todas()');por=lambda n:[x for x in todas() if x['n']==n][0];nav=lambda v:(g.locator(f'nav [data-v={v}]').click(),w(300));abre=lambda n:(g.locator('.ab,.par,.otra button').filter(has_text=n).first.click(),w(300))
    msg=lambda:g.locator('#msg').inner_text()
    def sube(boton,f):
        with g.expect_file_chooser() as x:ck(boton)
        x.value.set_files(f)
    def pega(t):g.evaluate("t=>navigator.clipboard.writeText(t)",t);g.focus('#t');g.keyboard.press('Control+V')
    g.goto(O);w();s('01-vacia')
    # Anotar una, con foto y persona. La fecha escrita se propone sola.
    g.locator('#mas').click();assert g.evaluate("document.activeElement.id")=='t';g.fill('#t','Barnizar la mesa mañana a las 10');assert g.input_value('#fh')=='10:00';sube('Galería',f1);g.wait_for_selector('#fv img');g.fill('#qn','Luis');s('02-anotar');g.locator('#ok').click();w();d=por('Barnizar la mesa');assert d['foto'] and d['quien']=='Luis' and d['tipo']=='Tarea' and d['cuando'].endswith('T10:00');g.wait_for_selector('.pz img[src]')
    # Pegar de WhatsApp: fuera fecha, hora y nombre; se puede ver el original. Lo escrito se conserva al salir con Atrás.
    g.locator('#mas').click();pega('\n'.join(f'[27/12, 10:{10+i}] Ana Pérez: {x}' for i,x in enumerate(LISTA)));assert 'fecha, hora y nombre' in g.inner_text('#rui') and 'Pérez' not in g.input_value('#t');assert g.locator('#ok').inner_text()=='Guardar 10';ck('Ver el original');assert g.input_value('#t').startswith('[27/12') and g.locator('#rui').is_hidden();g.fill('#t','');pega('[27/12, 10:10] Ana: '+'\n[27/12, 10:10] Ana: '.join(LISTA));g.go_back();w();g.locator('#mas').click();assert g.input_value('#t').startswith('Colgar') and g.locator('#rui').is_visible();s('03-varias');g.locator('#ok').click();w(900);assert len(todas())==11 and not any('Ana' in x['n'] for x in todas());assert LISTA[0] in g.locator('.pz').nth(1).inner_text()
    g.locator('#mas').click();g.fill('#t','flauta');assert 'Ya tiene algo' in g.locator('#pre').inner_text();g.fill('#t','Uno\nDos');ck('Es una sola');w();assert por('Uno')['nota']=='Dos';ck('Deshacer');w();assert len(todas())==11
    # Varias cosas en una línea: se separan solas si está claro, se ofrecen si no, y siempre se puede corregir
    g.locator('#mas').click();g.fill('#t','Llamar a Ana, comprar pan y pagar la luz');assert g.inner_text('#ok')=='Guardar 3';s('03b-comas');ck('Juntarlas: es una sola');assert g.inner_text('#ok')=='Guardar';ck('Separar en 3');assert g.inner_text('#ok')=='Guardar 3';g.fill('#t','Comprar pan, leche y huevos');assert g.inner_text('#ok')=='Guardar';ck('Separar en 3');g.locator('#ok').click();w();assert por('Comprar huevos');ck('Deshacer');w();assert len(todas())==11
    # Una nota
    g.locator('#mas').click();g.fill('#t','Medidas del hueco de la estantería\n↳ 82 de ancho por 190 de alto. Dejar dos centímetros para el rodapié.');ck('Nota');g.locator('#ok').click();w();assert por('Medidas del hueco de la estantería')['tipo']=='Nota'
    # Ficha: se guarda sola
    abre('Flauta');g.fill('#no','Está en casa de <b>Ana</b>');g.fill('#cq','luis');g.fill('#cu','www.t.es/flauta');g.go_back();w();d=por('Flauta');assert (d['nota'],d['quien'],d['url'])==('Está en casa de <b>Ana</b>','luis','https://www.t.es/flauta')
    abre(LISTA[1]);sube('Galería',f2);g.wait_for_selector('.cab img[src]');s('04-ficha-foto');ck('Cerrar');w();abre(LISTA[4]);ck('Dibujo');s('05-dibujos');g.fill('#dq','gat');assert g.locator('[data-k]').first.get_attribute('data-k')=='g-cat';g.fill('#dq','aire libre');g.locator('[data-k=monte]').click();w();assert por(LISTA[4])['tela']=='dib:monte';ck('Cerrar');w();s('06-mural',True);s('06b-mural')
    # Calendario
    abre(LISTA[0]);s('07-ficha');ck('Calendario');g.fill('#ed','2027-01-05');g.fill('#eh','18:30');s('07b-calendario');u=U.parse_qs(U.urlparse(g.get_attribute('#ea','href')).query);assert u['dates']==['20270105T183000/20270105T193000'] and u['text']==[LISTA[0]] and u['ctz'],u;assert por(LISTA[0])['cuando']=='2027-01-05T18:30'
    g.fill('#eh','');assert 'dates=20270105%2F20270106' in g.get_attribute('#ea','href')
    # WhatsApp: con teléfono se abre esa conversación; sin él, se elige allí. El teléfono no sale del dispositivo.
    g.fill('#cq','Marta');ck('WhatsApp');h=g.get_attribute('#wa1','href');assert h.startswith('https://wa.me/?text=Colgar%20el');g.fill('#wt','600 11 22 33');assert g.get_attribute('#wa1','href').startswith('https://wa.me/34600112233?');g.fill('#wt','600');assert g.get_attribute('#wa1','href').startswith('https://wa.me/?');g.fill('#wt','+351 912 345 678');s('08-whatsapp');g.evaluate("document.querySelector('#wa1').addEventListener('click',e=>e.preventDefault())");g.locator('#wa1').click();ck('WhatsApp');ck('WhatsApp');assert g.input_value('#wt')=='+351 912 345 678' and 'wa.me/351912345678?' in g.get_attribute('#wa1','href');assert '912' not in json.dumps(todas());ck('Cerrar');w()
    # Personas: «Luis» y «luis» son la misma
    assert g.locator('#gente button').count()==2;g.locator('#gente button').first.click();assert g.locator('.pz').count()==2;g.locator('#gente button').first.click()
    g.fill('#q','electric');assert 'No hay nada' in g.locator('#v').inner_text();g.fill('#q','ESPEJO');assert g.locator('.pz').count()==1;g.fill('#q','')
    # Hecha desde el mural y desde la ficha; deshacer
    g.locator(f'[data-tic="{por(LISTA[5])["id"]}"]').click();g.wait_for_timeout(420);g.screenshot(path=cap/'09-hecha.png');w(900);assert por(LISTA[5])['est']=='Hecha';abre(LISTA[7]);ck('Hecha');w(1300);assert por(LISTA[7])['est']=='Hecha';ck('Deshacer');w();assert por(LISTA[7])['est']=='Por hacer';g.locator(f'[data-tic="{por(LISTA[1])["id"]}"]').click();w(1300);nav('archivo');assert g.locator('.par').count()==2;g.locator('.par').last.click();assert 'Hecha el' in g.locator('.fe').inner_text();ck('Volver a ponerla en el mural');w();nav('todo')
    # Pasar a otra aplicación. Sin conectar no deja; conectada, escribe en su hoja con sus campos; se deshace; sin cobertura espera.
    abre('Sello');ck('Pasar');g.locator('[data-de=deseo]').click(force=True);assert 'no está conectada' in msg() and por('Sello')['est']=='Por hacer';ck('Cerrar');w()
    g.evaluate("([u,k])=>{for(const x of['eb-enlace','syr-enlace','garaje-enlace','mia-enlace'])localStorage.setItem(x,JSON.stringify({u,k}));localStorage.setItem('mia-datos',JSON.stringify({apps:[{id:'garaje',n:'Garaje'}]}))}",[E,K])
    abre('Sello');ck('Pasar');g.locator('[data-de=deseo]').click();s('10-pasar');ck('¿Capricho?');w(700);o=OTRA[-1];d=o['c'][0]['d'];assert (o['h'],d['n'],d['niv'],d['est'],o['k'])==('deseos','Sello','Aleatorio','Pendiente',K) and d['id']==o['c'][0]['id'];assert por('Sello')['sitio']=='Wishlist';ck('Deshacer');w(700);assert OTRA[-1]['c']==[{'id':d['id'],'d':None}] and por('Sello')['est']=='Por hacer'
    abre('Flauta');ck('Pasar');g.locator('[data-de=regalo]').click();assert g.input_value('#dv')=='luis';ck('Pasarla');w(700);d=OTRA[-1]['c'][0]['d'];assert (d['per'],d['url'])==('luis','https://www.t.es/flauta')
    # Por descubrir: pregunta el ámbito, propone uno por el título y lo escribe; sin él, allí se tomaría por un sitio de comer
    prop=lambda n:g.evaluate("n=>TRASPASO.defecto('sitio',{n})",n)
    assert [prop(x) for x in('Caminito del Rey','Ruta en coche por la sierra','Bar Pepe','Cala de Roche','Sello')]==['ruta','ruta-coche','comer','playa','']
    for k,gr,cat in(('ruta','ruta','Ruta a pie'),('ruta-coche','ruta','Ruta en coche'),('comer','comer',None)):
        abre('Sello');ck('Pasar');assert 'comida' not in g.locator('#ds').inner_text().lower();g.locator('[data-de=sitio]').click();s('10b-lugar');g.locator(f'[data-o={k}]').click();w(700);o=OTRA[-1];d=o['c'][0]['d'];assert (o['h'],d['n'],d['gr'],d.get('cat'),d['est'])==('sitios','Sello',gr,cat,'Por visitar');assert por('Sello')['sitio']=='Por descubrir';ck('Deshacer');w(700);assert OTRA[-1]['c'][0]['d'] is None
    SIN[0]=1;n=len(OTRA);abre(LISTA[8]);ck('Pasar');g.locator('[data-de=garaje]').click();ck('Moto');w(700);assert len(OTRA)==n and g.evaluate('TRASPASO.pendientes()')==1;SIN[0]=0;g.evaluate('TRASPASO.envia()');w();assert OTRA[-1]['h']=='avisos' and OTRA[-1]['c'][0]['d']['v']=='moto' and g.evaluate('TRASPASO.pendientes()')==0
    abre('Medidas');ck('Pasar');g.locator('[data-de=app]').click();g.select_option('#dv','garaje');ck('Pasarla');w(700);assert (OTRA[-1]['op'],OTRA[-1]['app'])==('nota','garaje') and g.locator('#msg button').count()==0;abre('Sello');ck('Pasar');g.fill('#so','Hoja <x>');ck('Solo apartarla');w();nav('archivo');s('11-archivo',True);assert g.locator('.otra').count()==4
    nav('todo');abre('Barnizar');ck('Borrar');w();n=len(todas());ck('Deshacer');w();assert len(todas())==n+1 and por('Barnizar la mesa')['foto']
    # Lo que ya se guardó con el encabezado de WhatsApp se limpia de una vez, y se puede deshacer
    g.evaluate("DATOS.pon({id:'viejo',n:'[25/12, 9:01] Ana Pérez: Tengo que llamar al seguro',est:'Por hacer',alta:'2026-12-25T09:01'})");g.evaluate('pinta()');s('12-sucia');ck('Quitarlos');w();assert g.evaluate("DATOS.una('viejo').n")=='Llamar al seguro';ck('Deshacer');w();ck('Quitarlos');w()
    # Un mensaje que solo era un enlace no se pierde; una lista clara se separa; lo dudoso se separa desde su ficha
    g.evaluate("DATOS.pon({id:'v2',n:'[25/12, 9:01] Ana Pérez:',url:'https://t.es/x',est:'Por hacer'});DATOS.pon({id:'v3',n:'[25/12, 9:02] Ana Pérez: tuercas, arandelas, cola blanca',est:'Por hacer'});DATOS.pon({id:'v4',n:'Comprar brocas, tacos y lija',nota:'x',est:'Por hacer'});pinta()");n=len(todas());ck('Quitarlos');w();assert g.evaluate("DATOS.una('v2')")['n']=='Mirar t.es' and g.evaluate("DATOS.una('v2').url") and len(todas())==n+2 and por('Cola blanca');ck('Deshacer');w();assert len(todas())==n;ck('Quitarlos');w();abre('Comprar brocas, tacos');ck('Separar en 3');w();assert por('Comprar lija') and por('Comprar brocas')['nota']=='x';ck('Deshacer');w();assert len(todas())==n+2
    g.evaluate("for(const d of DATOS.todas())if(['v2','v3','v4'].includes(d.id)||['Arandelas','Cola blanca'].includes(d.n))DATOS.quita(d.id)");g.evaluate("DATOS.quita('viejo')");g.evaluate('pinta()')
    for v in['todo','tareas','notas','archivo']:nav(v);assert g.evaluate('document.documentElement.scrollWidth')<=390,v
    nav('todo')
    # Organizar: subir, bajar, primera, arrastrar, tamaños; pulsación larga; se sale con Atrás; las nuevas entran arriba
    orden=lambda:g.evaluate("[...document.querySelectorAll('#v .pz')].map(e=>e.dataset.pz)");ck('Organizar');w();a=orden();g.locator('.pz').nth(3).click();x=a[3];assert orden()==a and not g.locator('dialog').is_visible();ck('Subir');w();assert orden()==a[:2]+[x,a[2]]+a[4:];s('15-organizar');ck('Bajar');w();assert orden()==a;ck('Primera');w();assert orden()[0]==x and g.locator('[data-m=sub]').is_disabled();ck('Última');w();assert orden()[-1]==x
    ck('Primera');w();cambios=g.evaluate("DATOS.todas().filter(d=>d.orden).length");assert cambios<=4,cambios
    g.evaluate('scrollTo(0,0)');w();p=g.locator('.pz.sel').bounding_box();q2=g.locator('.pz').nth(2).bounding_box();g.mouse.move(p['x']+60,p['y']+40);g.mouse.down();g.mouse.move(p['x']+80,p['y']+90,steps=4);g.mouse.move(q2['x']+20,q2['y']+20,steps=8);g.wait_for_timeout(120);g.screenshot(path=cap/'16-arrastra.png');g.mouse.up();w();assert orden().index(x)==1,orden().index(x)
    ck('Reducir');w();assert g.evaluate('i=>DATOS.una(i).tam',x)=='mini' and g.locator(f'[data-pz="{x}"]').bounding_box()['height']<90;ck('Ampliar');ck('Ampliar');w();assert g.locator(f'[data-pz="{x}"]').bounding_box()['width']==390 and g.locator('[data-m=may]').is_disabled();g.go_back();w();assert g.locator('nav').is_visible() and g.locator('#barra').is_hidden()
    for i in(0,3,4):g.locator('.plg').nth(i).click();w(320)
    assert g.locator('.pz.mini').count()==3;g.evaluate('scrollTo(0,0)');s('17-tamanos',True);g.locator('.mini .plg').first.click();w();assert g.locator('.pz.mini').count()==2;p=g.locator('.pz').nth(1).bounding_box();g.mouse.move(p['x']+70,p['y']+30);g.mouse.down();g.wait_for_timeout(600);g.mouse.up();w();assert g.locator('#barra').is_visible() and not g.locator('dialog').is_visible();ck('Listo');w()
    g.locator('#mas').click();g.fill('#t','Recien llegada');g.locator('#ok').click();w();n1=por('Recien llegada')['id'];assert orden().index(n1)<=5;ck('Deshacer');w();ck('Opciones');ck('Volver al orden automático');w();assert not any(d.get('orden') or d.get('tam') for d in todas());ck('Deshacer');w();assert any(d.get('orden') for d in todas())
    # Notas ocultas: se abren tirando de la cabecera, no salen en ningún otro sitio y se guardan tal cual
    def tira(d):g.evaluate('scrollTo(0,0)');g.mouse.move(150,60);g.mouse.down();g.mouse.move(155,60+d/2,steps=4);g.mouse.move(155,60+d,steps=4);w(150);d>200 and g.screenshot(path=cap/'18-tira.png');g.mouse.up();w()
    en=lambda:g.evaluate("document.body.dataset.v");n=len(todas());cu=g.inner_text('nav');tira(100);assert en()=='todo';tira(230);assert en()=='ocultas' and 'Nada oculto' in g.inner_text('#v');s('19-ocultas-vacia')
    TX='Claves, mañana a las 10, pan y leche\nusuario:  =Ab-1  x\nhttps://t.es/?utm_source=z';g.locator('#mas').click();g.fill('#t',TX);assert g.locator('#una').is_hidden() and g.inner_text('#ok')=='Guardar';s('20-oculta-nueva');g.locator('#ok').click();w();o=[x for x in todas() if x.get('est')=='Oculta'];assert len(o)==1 and o[0]['n']+'\n'+o[0]['nota']==TX and not o[0].get('cuando') and not o[0].get('url'),o;assert en()=='ocultas' and g.locator('.pz').count()==1 and not g.locator('.tic').count() and 'usuario' not in g.inner_text('#v');s('21-ocultas');assert g.inner_text('nav')==cu
    abre('Claves');g.go_back();w();assert en()=='ocultas';nav('archivo');assert en()=='archivo' and 'Claves' not in g.inner_text('#v');nav('todo');assert 'Claves' not in g.inner_text('#v');g.fill('#q','claves');assert 'No hay nada' in g.inner_text('#v');g.fill('#q','')
    tira(230);g.go_back();w();assert en()=='todo';abre('Recibo' if any(x['n']=='Recibo' for x in todas()) else LISTA[0]);ck('Ocultar esta nota');w();assert por(LISTA[0])['est']=='Oculta' and LISTA[0] not in g.inner_text('#v');tira(230);assert g.locator('.pz').count()==2;abre(LISTA[0]);ck('Dejar de ocultarla');w();assert por(LISTA[0])['est']=='Por hacer' and g.locator('.pz').count()==1
    abre('Claves');ck('Borrar');w();nav('todo');assert len(todas())==n
    t=g.context.new_cdp_session(g);T=lambda k,y=0:t.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':200,'y':y}] if y else []})
    g.evaluate('scrollTo(0,0)');T('touchStart',250);[T('touchMove',250+i*20) for i in range(1,13)];T('touchEnd');w();assert en()=='ocultas';nav('todo');g.evaluate('scrollTo(0,400)');w();T('touchStart',250);[T('touchMove',250+i*20) for i in range(1,13)];T('touchEnd');w(900);assert en()=='todo';g.evaluate('scrollTo(0,0)');w()
    # Sin hoja no se ha enviado nada a la propia. Al recargar sigue todo. Al conectar, sube todo, también las fotos.
    assert not pet;n=len(todas());g.reload();w();assert len(todas())==n and g.locator('.solo').is_visible()
    ck('Opciones');s('13-opciones');g.fill('#ep','hola');ck('Conectar');assert 'no es válido' in msg();g.fill('#ep',O+'#enlace='+U.quote(G+'|'+K,safe=''));ck('Conectar');w(1500);C,F=HOJAS[G];assert len(C)==n and len(F)==2 and {x['foto'] for x in C.values() if x.get('foto')}==set(F),(len(C),len(F));assert g.evaluate('DATOS.pendientes()')==0 and not g.locator('.solo').count()
    h=nuevo();h.goto(O+'#enlace='+U.quote(G+'|'+K,safe=''));h.wait_for_selector('.pz img[src]',timeout=8000);assert '#' not in h.url and len(h.evaluate('DATOS.todas()'))==n
    x=nuevo();x.goto(O);y=x.context.new_page();y.goto(O);y.wait_for_timeout(500);x.locator('#op').click();assert 'todavía no está conectada' in x.inner_text('dialog');bueno=O+'#enlace='+U.quote(G+'|'+K,safe='')
    x.evaluate('u=>{location.href=u}',bueno[:-30]);x.wait_for_timeout(500);assert 'incompleto' in x.locator('#msg').inner_text() and '#' not in x.url and not x.evaluate('DATOS.hay()')
    x.evaluate('u=>{location.href=u}',bueno);x.wait_for_selector('.pz img[src]',timeout=8000);assert '#' not in x.url and len(x.evaluate('DATOS.todas()'))==n and not x.locator('dialog').is_visible()
    y.wait_for_selector('.pz img[src]',timeout=8000);x.locator('#op').click();assert 'Conectada a su hoja' in x.inner_text('dialog');x.context.close()
    # Sin cobertura: queda aquí y sale al volver
    SIN[0]=1;g.locator('#mas').click();g.fill('#t','Sin cobertura');g.locator('#ok').click();w(1200);assert g.locator('#aviso').is_visible();SIN[0]=0;g.evaluate('DATOS.envia()');w(700);assert any(x['n']=='Sin cobertura' for x in C.values()) and g.locator('#aviso').is_hidden()
    # Otra hoja: sube también lo que ya se había enviado a la primera
    g.evaluate('u=>DATOS.conecta(u)&&DATOS.trae()',O+'#enlace='+U.quote(G2+'|'+K,safe=''));w(1200);assert len(HOJAS[G2][0])==n+1 and len(HOJAS[G2][1])==2
    # Copia de seguridad en un dispositivo vacío
    c=g.evaluate('DATOS.copia()');z=nuevo();z.goto(O);assert z.evaluate('c=>DATOS.recupera(c)',c)==n+1 and z.evaluate('c=>DATOS.recupera(c)',c)==0;z.reload();z.wait_for_selector('.pz img[src]')
    # Clave que deja de valer
    K='b'*40;g.evaluate('DATOS.trae()');w();assert 'ha dejado de valer' in g.locator('#aviso').inner_text()
    g.set_viewport_size({'width':1280,'height':860});w();s('14-escritorio')
    # Compartir desde el móvil y uso sin cobertura, con el service worker de verdad
    class S(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*a):pass
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=str(raiz)));threading.Thread(target=sv.serve_forever,daemon=True).start();L=f'http://127.0.0.1:{sv.server_port}/'
    cx=b.new_context(viewport={'width':390,'height':844},locale='es-ES',color_scheme=tema);m=cx.new_page();m.on('pageerror',lambda x:err.append(str(x)));m.goto(L);m.evaluate('navigator.serviceWorker.ready');m.wait_for_function('navigator.serviceWorker.controller')
    m.evaluate("""async f=>{const o=document.createElement('form');o.method='POST';o.enctype='multipart/form-data';o.action='./?recibe=1';o.innerHTML='<textarea name=text></textarea><input type=file name=foto>';o.text.value='[27/12, 10:15] Ana: Mirar esto\\n[27/12, 10:16] Ana: Y esto otro';const d=new DataTransfer;d.items.add(new File([Uint8Array.from(atob(f),c=>c.charCodeAt(0))],'a.jpg',{type:'image/jpeg'}));o.foto.files=d.files;document.body.append(o);o.submit()}""",base64.b64encode(Path(f2).read_bytes()).decode())
    m.wait_for_selector('#fv img');assert m.input_value('#t')=='Mirar esto\nY esto otro' and m.locator('#rui').is_visible();assert '?' not in m.url;m.locator('#ok').click();m.wait_for_timeout(600)
    sv.shutdown();sv.server_close();m.goto(L);m.wait_for_selector('.pz img[src]');assert m.locator('.pz').count()==2
    assert not err,err;print('Página: correcto')
