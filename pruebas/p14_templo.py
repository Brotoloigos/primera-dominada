"""Sabor «templo»: la versión para los amigos con iPhone. Se arma en una carpeta aparte y se revisa que no traiga
la matemática, que use el tema Tiza, que guarde sus datos aparte y que funcione el recorrido básico."""
import sys,os,re,json,tempfile,threading,functools,http.server,subprocess
from playwright.sync_api import sync_playwright
import _abre
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R={'ok':0,'fail':0}
OUT=os.environ.get('CAPTURAS','/tmp')
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
# la URL que recibe correr.py es la de Fernanda: el Templo se arma aparte, salvo que se pida probar uno publicado
if os.environ.get('TEMPLO_URL'):B=os.environ['TEMPLO_URL']
else:
    d=tempfile.mkdtemp();dest=os.path.join(d,'templo')
    subprocess.run([sys.executable,os.path.join(RAIZ,'herramientas','armar_sabor.py'),'templo',dest],check=True,capture_output=True)
    h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=dest);h.log_message=lambda *a:None
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);threading.Thread(target=s.serve_forever,daemon=True).start()
    B=f'http://127.0.0.1:{s.server_port}/'
MATE=re.compile(r'Hipótesis|Demostraci|teorema|Teorema|Corolario|Lema|x = 1|Q\.E\.D|matemátic|\bCuaderno\b|\bAprende\b|\bEstudio\b|φ')
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    # datos de la otra app en el mismo sitio: no deben mezclarse
    pg.add_init_script('if(!sessionStorage.getItem("ya")){sessionStorage.setItem("ya","1");localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"dominada",estilo:"jardin",nombre:"Fernanda",activos:["primera-dominada"],hojas:[{n:1}]}))}')
    pg.goto(B);pg.wait_for_selector('.modo')
    ok(True,'abre en la bienvenida aunque haya datos de la otra app en el mismo sitio')
    t=pg.inner_text('body');ok('Fernanda' not in pg.input_value('#v-app input[data-nombre]'),'no lee el nombre guardado por la otra app')
    ok(not MATE.search(pg.inner_text('#v-app')),'la bienvenida no trae matemática')
    bg=pg.evaluate('getComputedStyle(document.body).backgroundColor');ok(bg=='rgb(244, 242, 238)','tema Tiza: papel claro ('+bg+')')
    ok(pg.locator('.estilo[data-e]').count()==0 and pg.locator('#v-app button[data-luz]').count()==3,'sin selector de estilos; solo la luz')
    pg.screenshot(path=OUT+'/t_bienvenida.png',full_page=True)
    pg.locator('#v-app input[data-nombre]').fill('Pedro');pg.locator('#v-app input[data-nombre]').dispatch_event('change')
    pg.click('.modo[data-m="completa"]');pg.wait_for_selector('#h-lib .lrow')
    ok(not MATE.search(pg.inner_text('#v-app')),'el inicio no trae cuaderno ni matemática')
    ok(pg.locator('#h-lib .lrow').count()>=30,'la biblioteca trae todos los sistemas (%d)'%pg.locator('#h-lib .lrow').count())
    pg.screenshot(path=OUT+'/t_inicio.png',full_page=True)
    keys=pg.evaluate('Object.keys(localStorage)')
    ok('tdt-templo-v1' in keys and json.loads(pg.evaluate('localStorage.getItem("tdh-templo-v1")'))['nombre']=='Fernanda','guarda sus datos con su propio prefijo y no toca los de la otra app')
    for r in ['#/cuaderno','#/aprende','#/estudio']:
        pg.goto(B+r);pg.wait_for_timeout(300);ok(pg.evaluate('location.hash') in ('#/',''),r+' no existe en esta versión')
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_selector('[data-vtab="hoy"]',timeout=15000);pg.click('[data-vtab="hoy"]');pg.wait_for_selector('#hoy .hoy-top');pg.wait_for_timeout(300)
    vis=pg.evaluate('[...document.querySelectorAll("#v-dom *")].filter(e=>e.offsetParent!==null&&e.children.length===0).map(e=>e.textContent).join(" ")')
    m=MATE.search(vis);ok(not m,'la primera dominada (Hoy) sin matemática'+(' → «'+m.group(0)+'»' if m else ''))
    ok(pg.locator('.vtabs a').count()==0 and pg.locator('svg.anillo').count()==1,'pestañas sin Cuaderno ni Aprende, y un anillo de avance en vez de la planta')
    pg.screenshot(path=OUT+'/t_dominada.png',full_page=True)
    pg.click('[data-vtab="programa"]');pg.wait_for_timeout(300)
    vis=pg.evaluate('[...document.querySelectorAll("#v-dom *")].filter(e=>e.offsetParent!==null&&e.children.length===0).map(e=>e.textContent).join(" ")')
    m=MATE.search(vis);ok(not m,'la primera dominada (Programa) sin matemática'+(' → «'+m.group(0)+'»' if m else ''))
    man=pg.evaluate('fetch("manifest.webmanifest").then(r=>r.json())');ok(man['background_color']=='#f4f2ee' and man['short_name']=='Templo','manifiesto del Templo')
    sw=pg.evaluate('fetch("sw.js").then(r=>r.text())');ok("const C='hierro-v" in sw and 'aprende' not in sw,'su propio caché sin los archivos de matemática')
    ok(not errs,'sin errores de JavaScript'+(' '+str(errs[:2]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
