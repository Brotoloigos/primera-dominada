"""Arma una copia de la app para otro sabor: python3 herramientas/armar_sabor.py templo <carpeta>.
La raíz del repositorio es el sabor «fernanda»; los demás salen de sabores/<id>.json.
Cada reemplazo debe calzar exactamente una vez: si algo cambió en el código, el armado falla en vez de publicar a medias."""
import json,os,shutil,sys
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUERA={'.git','.github','pruebas','herramientas','sabores','dist','node_modules','__pycache__','docs'}
def armar(sid,dest,sello=None):
    cfg=json.load(open(os.path.join(RAIZ,'sabores',sid+'.json'),encoding='utf-8'))
    if os.path.exists(dest):shutil.rmtree(dest)
    os.makedirs(dest)
    excl=set(cfg.get('excluir',[]))
    for base,dirs,files in os.walk(RAIZ):
        dirs[:]=[d for d in dirs if d not in FUERA and not d.startswith('.')]
        for f in files:
            src=os.path.join(base,f);rel=os.path.relpath(src,RAIZ).replace(os.sep,'/')
            if rel in excl or f.startswith('.'):continue
            os.makedirs(os.path.dirname(os.path.join(dest,rel)),exist_ok=True);shutil.copy2(src,os.path.join(dest,rel))
    for src,rel in cfg.get('archivos',{}).items():shutil.copy2(os.path.join(RAIZ,src),os.path.join(dest,rel))
    def leer(rel):return open(os.path.join(dest,rel),encoding='utf-8').read()
    def escribir(rel,t):open(os.path.join(dest,rel),'w',encoding='utf-8').write(t)
    for rel,pares in cfg.get('reemplazos',{}).items():
        t=leer(rel)
        for old,new in pares:
            n=t.count(old)
            if n!=1:sys.exit(f'{rel}: «{old[:60]}» aparece {n} veces (debe ser 1)')
            t=t.replace(old,new)
        escribir(rel,t)
    escribir('sabor.js','/* Sabor armado con herramientas/armar_sabor.py: no editar aquí. */\nwindow.SABOR='+json.dumps(cfg['sabor'],ensure_ascii=False)+';\n')
    m=json.loads(leer('manifest.webmanifest'));m.update(cfg.get('manifest',{}));escribir('manifest.webmanifest',json.dumps(m,ensure_ascii=False,indent=2)+'\n')
    sw=leer('service-worker.js' if os.path.exists(os.path.join(dest,'service-worker.js')) else 'sw.js')
    if sw.count("const C='fernanda-v")!=1:sys.exit('sw.js: no encuentro el nombre del caché')
    sw=sw.replace("const C='fernanda-v","const C='"+cfg.get('cache',sid)+"-v")
    core=sw[sw.index('const CORE=['):];core=core[:core.index('];')+2]
    lista=json.loads(core[len('const CORE='):-1].replace("'",'"'))
    lista=[x for x in lista if x.split('?')[0] not in excl]
    sw=sw.replace(core,'const CORE='+json.dumps(lista).replace('"',"'")+';')
    escribir('sw.js',sw)
    if sello:
        # sello de versión: cada publicación tiene el suyo; la app lo compara con version.json para recargarse sola
        import re
        t=leer('index.html');t,n=re.subn(r'\?v=\d+','?v='+sello,t)
        if not n:sys.exit('index.html: no encuentro los ?v= de los scripts')
        escribir('index.html',t)
        sw2=leer('sw.js');pref=cfg.get('cache',sid)
        sw2=re.sub(r"const C='[a-z]+-v[^']*';","const C='"+pref+"-v"+sello+"';",sw2,count=1);sw2=re.sub(r"\?v=\d+'","?v="+sello+"'",sw2);escribir('sw.js',sw2)
        escribir('version.json',json.dumps({'v':sello})+'\n')
    for pid,cambios in cfg.get('programas',{}).items():
        rel=f'programas/{pid}.json';p=json.loads(leer(rel))
        for k,v in cambios.items():
            p[k]=dict(p.get(k,{}),**v) if isinstance(v,dict) and isinstance(p.get(k),dict) else v
        escribir(rel,json.dumps(p,ensure_ascii=False,indent=1)+'\n')
    return dest
if __name__=='__main__':
    args=[x for x in sys.argv[1:] if not x.startswith('--sello=')]
    sello=next((x.split('=',1)[1] for x in sys.argv[1:] if x.startswith('--sello=')),None)
    print('Armado en',armar(args[0],args[1],sello))
