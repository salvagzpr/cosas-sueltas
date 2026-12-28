# Genera galeria.js a partir de iconos.txt y de Phosphor Icons (MIT): npm i @phosphor-icons/core && python3 galeria/genera.py node_modules/@phosphor-icons/core
import re,sys,json
from pathlib import Path
aqui=Path(__file__).parent;base=Path(sys.argv[1])/'assets/duotone';o=[];mal=[]
for l in (aqui/'iconos.txt').read_text().splitlines():
    if not l or l[0]=='#':continue
    ic,nom,col,pal=l.split('|');nombre={'hotel':'bed'}.get(ic,ic);f=base/f'{nombre}-duotone.svg'
    if not f.exists():mal.append(ic);continue
    b='';a=''
    for t in re.findall(r'<(?:path|circle|rect|polygon|ellipse|line)\b[^>]*/>',f.read_text()):
        if 'opacity="0.2"' in t:b+=t.replace(' opacity="0.2"','').replace('<path','<path class="b"').replace('<circle','<circle class="b"').replace('<rect','<rect class="b"').replace('<polygon','<polygon class="b"').replace('<ellipse','<ellipse class="b"')
        else:a+=re.sub(r'^<(\w+)',r'<\1 class="a"',t)
    o.append([ic,nom,col,re.sub(r'\s*,\s*',',',pal.strip()),b+a])
if mal:sys.exit('No existen: '+', '.join(mal))
(aqui.parent/'galeria.js').write_text('// Generado por galeria/genera.py: no editar a mano. Iconos de Phosphor Icons, licencia MIT (galeria/LICENCIA.txt).\nconst GALERIA=[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in o)+'];\nif(typeof module!=\'undefined\')module.exports=GALERIA;\n');print(len(o),'iconos')
