"""Actualización automática: con la app abierta se publica una versión nueva (otro sello en version.json);
al volver a la app se recarga sola en la misma pantalla, pero no mientras se está escribiendo."""
import sys,os,tempfile,threading,functools,http.server,subprocess,time
from playwright.sync_api import sync_playwright
import _abre
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R={'ok':0,'fail':0}
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
d=tempfile.mkdtemp();dest=os.path.join(d,'sitio')
# una publicación real cambia todo de una vez: se arma aparte y recién entonces se sirve
def armar(sello): subprocess.run([sys.executable,os.path.join(RAIZ,'herramientas','armar_sabor.py'),'fernanda',dest,'--sello='+sello],check=True,capture_output=True)
armar('a1')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=dest,**k)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script('if(!localStorage.getItem("tdh-templo-v1"))localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"completa",estilo:"jardin",activos:[],hojas:[]}))')
    pg.goto(B+'#/estudio');pg.wait_for_selector('.niv-sel');pg.wait_for_timeout(500)
    ok(pg.evaluate('TDHVersion.actual()')=='a1','la app sabe qué versión tiene (a1)')
    armar('b2')
    pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    try: pg.wait_for_function("window.TDHVersion&&TDHVersion.actual()==='b2'",timeout=15000)
    except Exception: pass
    ok(pg.evaluate('window.TDHVersion&&TDHVersion.actual()')=='b2','al volver a la app con una versión nueva publicada, se recarga sola (b2)')
    ok(pg.evaluate('location.hash')=='#/estudio','y vuelve a la misma pantalla')
    pg.goto(B+'#/estudio/lineales/1');pg.wait_for_selector('[data-ans]');pg.wait_for_timeout(3500)
    armar('c3');pg.focus('[data-ans="0"]');pg.keyboard.type('12')
    pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))");pg.wait_for_timeout(2500)
    ok(pg.evaluate('TDHVersion.actual()')=='b2' and pg.input_value('[data-ans="0"]')=='12','mientras escribe una respuesta, no la interrumpe')
    pg.locator('[data-ans="0"]').blur();pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    try: pg.wait_for_function("window.TDHVersion&&TDHVersion.actual()==='c3'",timeout=15000)
    except Exception: pass
    ok(pg.evaluate('window.TDHVersion&&TDHVersion.actual()')=='c3','al dejar de escribir, se actualiza (c3)')
    pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))");pg.wait_for_timeout(1500)
    ok(pg.evaluate('TDHVersion.actual()')=='c3','sin una versión nueva no se recarga de más')
    ok(not errs,'sin errores de JavaScript'+(' '+str(errs[:2]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
