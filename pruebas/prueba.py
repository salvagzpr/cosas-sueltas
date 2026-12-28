# Prueba de la página con una hoja simulada: python3 pruebas/prueba.py carpeta_capturas [oscuro]
import base64,http.server,io,json,sys,threading,functools,urllib.parse as U
from pathlib import Path
from playwright.sync_api import sync_playwright
cap=Path(sys.argv[1]);cap.mkdir(exist_ok=True,parents=True);tema='dark' if 'oscuro' in sys.argv else 'light';raiz=Path(__file__).parent.parent
O='https://salvagzpr.github.io/cosas-sueltas/';G='https://script.google.com/macros/s/PRUEBA_1/exec';G2='https://script.google.com/macros/s/PRUEBA_2/exec';K='a'*40
HOJAS={G:({},{}),G2:({},{})};SIN=[0];err=[];pet=[]
TIPO={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.woff2':'font/woff2'}
def red(r):
    q=r.request;u=q.url.split('?')[0].split('#')[0]
    if u.startswith(O):
        a=raiz/(u[len(O):] or 'index.html');return r.fulfill(body=a.read_bytes(),content_type=TIPO[a.suffix]) if a.exists() else r.fulfill(status=404)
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
    # Fotos de prueba dibujadas aquí mismo
    def foto(n,ancho,alto,fondo):
        h=b.new_page(viewport={'width':ancho,'height':alto});h.set_content(f'<body style="margin:0;height:100vh;background:{fondo}">');h.screenshot(path=cap/n,type='jpeg');h.close();return str(cap/n)
    f1=foto('f1.jpg',1600,2100,'radial-gradient(circle at 60% 35%,#fff 0 12%,#e8a33a 13% 30%,#7b4a2a 31% 33%,#33566b 34%)');f2=foto('f2.jpg',2000,1200,'linear-gradient(160deg,#9fd0e8 45%,#3f7a48 46% 70%,#2b5232 71%)')
    s=lambda n,todo=False:(w(700),g.screenshot(path=cap/f'{n}.png',full_page=todo));ck=lambda t:g.get_by_role('button',name=t,exact=True).first.click()
    todas=lambda:g.evaluate('DATOS.todas()');por=lambda n:[x for x in todas() if x['n']==n][0];nav=lambda v:(g.locator(f'nav [data-v={v}]').click(),w(300))
    def sube(boton,f):
        with g.expect_file_chooser() as x:ck(boton)
        x.value.set_files(f)
    g.goto(O);w();s('01-vacia')
    # Anotar una, con foto y persona
    g.locator('#mas').click();assert g.evaluate("document.activeElement.id")=='t';g.fill('#t','Barnizar la mesa');sube('Galería',f1);g.wait_for_selector('#fv img');g.fill('#qn','Luis');s('02-anotar');g.locator('#ok').click();w();d=por('Barnizar la mesa');assert d['foto'] and d['quien']=='Luis';g.wait_for_selector('.ret img[src]')
    # Varias de golpe; lo escrito se conserva si se sale con Atrás
    g.locator('#mas').click();g.fill('#t','\n'.join(LISTA));assert g.locator('#ok').inner_text()=='Guardar 10 cosas';g.go_back();w();g.locator('#mas').click();assert g.input_value('#t').startswith('Colgar');s('03-varias');g.locator('#ok').click();w(900);assert len(todas())==11;assert g.locator('#v .ret strong').first.inner_text()==LISTA[0]
    g.locator('#mas').click();g.fill('#t','flauta');assert 'Ya tiene una cosa' in g.locator('#pre').inner_text();g.fill('#t','Uno\nDos');ck('Es una sola cosa');w();assert por('Uno')['nota']=='Dos';ck('Deshacer');w();assert len(todas())==11
    # Ficha: se guarda sola
    g.get_by_role('button',name='Flauta').first.click();g.fill('#no','Está en casa de <b>Ana</b>');g.fill('#cq','luis');g.fill('#cu','www.t.es/flauta');g.go_back();w();d=por('Flauta');assert (d['nota'],d['quien'],d['url'])==('Está en casa de <b>Ana</b>','luis','https://www.t.es/flauta')
    g.get_by_role('button',name=LISTA[1]).first.click();sube('Foto de la galería',f2);g.wait_for_selector('.cab img[src]');s('04-ficha-foto');ck('Cerrar');w();g.get_by_role('button',name=LISTA[4]).click();ck('Cambiar la tela');assert por(LISTA[4])['tela'];g.fill('#cq','Ana');s('05-ficha');ck('Cerrar');w();s('06-mesa',True);s('06b-mesa')
    # Personas: «Luis» y «luis» son la misma
    assert g.locator('#gente button').count()==2;g.locator('#gente button').first.click();assert g.locator('.ret').count()==2;g.locator('#gente button').first.click()
    g.fill('#q','electric');assert 'No hay nada' in g.locator('#v').inner_text();g.fill('#q','ESPEJO');assert g.locator('.ret').count()==1;g.fill('#q','')
    # Hecha, deshacer, colcha
    for n in LISTA[5:8]:
        g.get_by_role('button',name=n).click();ck('Hecha');w(550);
        if n==LISTA[5]:g.screenshot(path=cap/'07-cosiendo.png')
        w(900);assert por(n)['est']=='Hecha'
    ck('Deshacer');w();assert por(LISTA[7])['est']=='Por hacer';g.get_by_role('button',name=LISTA[1]).first.click();ck('Hecha');w(1500);nav('hechas');assert g.locator('.par').count()==3;s('08-colcha');g.locator('.par').last.click();assert 'Hecha el' in g.locator('.fe').inner_text();ck('Volver a ponerla por hacer');w();nav('hacer')
    # Tiene otro sitio
    g.get_by_role('button',name=LISTA[8]).click();ck('Tiene otro sitio');s('09-sitio');ck('Una hoja de Google');w();g.get_by_role('button',name=LISTA[9]).click();ck('Tiene otro sitio');g.fill('#so','Garaje <x>');ck('Pasarla');w();nav('otro');s('10-otro');assert g.locator('.caja').count()==2;g.locator('.cp').first.click();w(200);assert g.evaluate('navigator.clipboard.readText()') in LISTA
    # Borrar y deshacer con foto
    nav('hacer');g.get_by_role('button',name='Barnizar la mesa').click();ck('Borrar');w();assert len(todas())==10;ck('Deshacer');w();assert por('Barnizar la mesa')['foto']
    for v in['hacer','hechas','otro']:nav(v);assert g.evaluate('document.documentElement.scrollWidth')<=390,v
    nav('hacer')
    # Sin hoja no se ha enviado nada. Al recargar sigue todo. Al conectar, sube todo, también las fotos.
    assert not pet;g.reload();w();assert len(todas())==11 and g.locator('.solo').is_visible();n=len(todas())
    ck('Opciones');s('11-opciones');g.fill('#ep','hola');ck('Conectar');assert 'no es válido' in g.locator('#msg').inner_text();g.fill('#ep',O+'#enlace='+U.quote(G+'|'+K,safe=''));ck('Conectar');w(1500);C,F=HOJAS[G];assert len(C)==n and len(F)==2 and {x['foto'] for x in C.values() if x.get('foto')}==set(F),(len(C),len(F));assert g.evaluate('DATOS.pendientes()')==0 and not g.locator('.solo').count()
    # Otro dispositivo, con el enlace: recibe cosas y fotos, y el enlace desaparece de la barra
    h=nuevo();h.goto(O+'#enlace='+U.quote(G+'|'+K,safe=''));h.wait_for_selector('.ret img[src]',timeout=8000);assert '#' not in h.url and len(h.evaluate('DATOS.todas()'))==n
    # Con la aplicación ya abierta, el enlace también conecta (solo cambia lo que va tras #); otra ventana abierta se entera; uno incompleto avisa.
    x=nuevo();x.goto(O);y=x.context.new_page();y.goto(O);y.wait_for_timeout(500);x.locator('[data-op],#op').first.click();assert 'todavía no está conectada' in x.inner_text('dialog');bueno=O+'#enlace='+U.quote(G+'|'+K,safe='')
    x.evaluate('u=>{location.href=u}',bueno[:-30]);x.wait_for_timeout(500);assert 'incompleto' in x.locator('#msg').inner_text() and '#' not in x.url and not x.evaluate('DATOS.hay()')
    x.evaluate('u=>{location.href=u}',bueno);x.wait_for_selector('.ret img[src]',timeout=8000);assert '#' not in x.url and len(x.evaluate('DATOS.todas()'))==n and not x.locator('dialog').is_visible()
    y.wait_for_selector('.ret img[src]',timeout=8000);x.locator('[data-op],#op').first.click();assert 'Conectada a su hoja' in x.inner_text('dialog');x.context.close()
    # Sin cobertura: queda aquí y sale al volver
    SIN[0]=1;g.locator('#mas').click();g.fill('#t','Sin cobertura');g.locator('#ok').click();w(1200);assert g.locator('#aviso').is_visible();SIN[0]=0;g.evaluate('DATOS.envia()');w(700);assert any(x['n']=='Sin cobertura' for x in C.values()) and g.locator('#aviso').is_hidden()
    # Otra hoja: sube también lo que ya se había enviado a la primera
    g.evaluate('u=>DATOS.conecta(u)&&DATOS.trae()',O+'#enlace='+U.quote(G2+'|'+K,safe=''));w(1200);assert len(HOJAS[G2][0])==n+1 and len(HOJAS[G2][1])==2
    # Copia de seguridad en un dispositivo vacío
    c=g.evaluate('DATOS.copia()');z=nuevo();z.goto(O);assert z.evaluate('c=>DATOS.recupera(c)',c)==n+1 and z.evaluate('c=>DATOS.recupera(c)',c)==0;z.reload();z.wait_for_selector('.ret img[src]')
    # Clave que deja de valer
    K='b'*40;g.evaluate('DATOS.trae()');w();assert 'ha dejado de valer' in g.locator('#aviso').inner_text()
    g.set_viewport_size({'width':1280,'height':860});w();s('12-escritorio')
    # Compartir desde el móvil y uso sin cobertura, con el service worker de verdad
    class S(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*a):pass
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=str(raiz)));threading.Thread(target=sv.serve_forever,daemon=True).start();L=f'http://127.0.0.1:{sv.server_port}/'
    cx=b.new_context(viewport={'width':390,'height':844},locale='es-ES',color_scheme=tema);m=cx.new_page();m.on('pageerror',lambda x:err.append(str(x)));m.goto(L);m.evaluate('navigator.serviceWorker.ready');m.wait_for_function('navigator.serviceWorker.controller')
    m.evaluate("""async f=>{const o=document.createElement('form');o.method='POST';o.enctype='multipart/form-data';o.action='./?recibe=1';o.innerHTML='<textarea name=text></textarea><input type=file name=foto>';o.text.value='Mirar esto\\ny esto otro';const d=new DataTransfer;d.items.add(new File([Uint8Array.from(atob(f),c=>c.charCodeAt(0))],'a.jpg',{type:'image/jpeg'}));o.foto.files=d.files;document.body.append(o);o.submit()}""",base64.b64encode(Path(f2).read_bytes()).decode())
    m.wait_for_selector('#fv img');assert m.input_value('#t').split()==['Mirar','esto','y','esto','otro'];assert '?' not in m.url;m.locator('#ok').click();m.wait_for_timeout(600)
    sv.shutdown();sv.server_close();m.goto(L);m.wait_for_selector('.ret img[src]');assert m.locator('.ret').count()==2
    assert not err,err;print('Página: correcto')
