"""Corre todas las pruebas de la app web en un navegador simulado (Chromium, pantalla de teléfono).

Uso:  python pruebas/correr.py            (levanta un servidor local y prueba la carpeta del repositorio)
      python pruebas/correr.py URL        (prueba un sitio ya publicado, por ejemplo GitHub Pages)
Sale con código 1 si falla alguna prueba.
"""
import functools,http.server,os,subprocess,sys,threading,glob,tempfile
RAIZ=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
def servidor():
    h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=RAIZ)
    h.log_message=lambda *a:None
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h)
    threading.Thread(target=s.serve_forever,daemon=True).start()
    return s,f'http://127.0.0.1:{s.server_address[1]}/'
if len(sys.argv)>1: base=sys.argv[1]
else: _,base=servidor()
os.environ.setdefault('CAPTURAS',tempfile.mkdtemp(prefix='capturas-'))
fallas=[]
import re
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__),'p[0-9]*_*.py')),key=lambda x:int(re.match(r'p(\d+)_',os.path.basename(x)).group(1))):
    nombre=os.path.basename(f);print(f'\n=== {nombre} ===',flush=True)
    r=subprocess.run([sys.executable,f,base],timeout=900)
    if r.returncode: fallas.append(nombre)
print('\nCapturas en',os.environ['CAPTURAS'])
print('RESULTADO:','todo bien' if not fallas else 'fallaron '+', '.join(fallas))
sys.exit(1 if fallas else 0)
