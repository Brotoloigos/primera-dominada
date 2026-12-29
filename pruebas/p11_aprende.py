"""Aprende: fichas de mentes y conceptos, herramientas para probar y enlaces desde hojas, cuaderno y datos de la semana."""
import sys,os,json
from playwright.sync_api import sync_playwright
import _abre
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
OUT=os.environ.get('CAPTURAS','/tmp')
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
CASOS=[('primo','2026','2 · 1013'),('primo','97','97 es primo'),('divisores','28','¡Es perfecto!'),('divisores','12','abundante'),('fibonacci','10','1, 1, 2, 3, 5, 8, 13, 21, 34, 55'),
 ('triangular','100','5.050'),('potencias','2','1.024'),('binario','13','1101'),('capicua','57','363'),('factorial','5','120'),('pitagoras','3','5'),
 ('kaprekar','3524','3 pasos'),('pi','1000','3,14'),('e','365','2,714'),('logaritmo','1000','≈ 3'),('coordenadas','-2','segundo cuadrante'),('algoritmo','48','Máximo común divisor: 6'),('taxi','1729','9³ + 10³'),('pascal','4','1, 4, 6, 4, 1')]
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844})
    ctx.add_init_script('if(!sessionStorage.getItem("i")){sessionStorage.setItem("i","1");localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"dominada",tab:"programa",trato:"f",activos:["primera-dominada"],hojaAuto:true}))}')
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    ap=json.load(open(os.path.join(os.path.dirname(__file__),'..','temas','aprende.json')));th=json.load(open(os.path.join(os.path.dirname(__file__),'..','temas','pizarra-matematica.json')))
    ok(len(th['frases'])==50 and all(f['quien'] in ap['mentes'] and ap['mentes'][f['quien']].get('fuentes') for f in th['frases']),'50 mentes, cada una con su ficha y fuentes')
    ok(all(c in {x['id'] for x in ap['conceptos']} for m in ap['mentes'].values() for c in m['conceptos']),'los conceptos citados existen')
    pg.goto(B+'#/aprende');pg.wait_for_selector('.ap-cards')
    ok(pg.locator('a.ap-card[href^="#/aprende/c/"]').count()==19,'19 conceptos para explorar')
    ok(pg.locator('.ap-card.lock').count()==50,'sin hojas, las mentes esperan bloqueadas')
    for cid,v,esp in CASOS:
        pg.goto(B+f'#/aprende/c/{cid}');pg.wait_for_selector('.tool-out');pg.fill('.tool [data-tin="0"]',v);pg.wait_for_timeout(80)
        out=pg.inner_text('.tool-out');ok(esp in out,f'herramienta {cid} con {v}: «{esp}»'+('' if esp in out else ' → '+out[:80]))
    pg.goto(B+'#/aprende/c/primo');pg.wait_for_selector('.tool-out');pg.fill('.tool [data-tin="0"]','1');ok('Escribe' in pg.inner_text('.tool-out'),'un número fuera de rango da una ayuda, no un error')
    # desbloquear con una hoja
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_selector('#weeks button');pg.locator('#v-dom input[data-id="0-0"]').check();pg.wait_for_selector('#hoja .hj-cover');pg.click('#hoja .hj-cover');pg.wait_for_selector('#hoja .hj-in.vista')
    ok(pg.locator('#hoja .chip-c').count()>=1,'la hoja enlaza los conceptos de su número')
    pg.click('#hoja .hj-mente a.link');pg.wait_for_selector('.ficha-ap')
    ok('Maryam Mirzakhani' in pg.inner_text('#v-app h1') and pg.locator('#hoja').is_hidden(),'«Leer su historia» abre la ficha de la mente')
    t=pg.inner_text('.ficha-ap');ok('Un ejemplo' in t and 'Por qué importa' in t and 'Para pensar' in t,'la ficha explica, da un ejemplo y una pregunta')
    pg.click('[data-ap-ans]');ok(pg.locator('.ap-q .ans').is_visible(),'la respuesta se muestra al pedirla')
    pg.screenshot(path=OUT+'/a_ficha.png',full_page=True)
    pg.click('#v-app a.back');pg.wait_for_selector('.ap-cards');ok(pg.locator('a.ap-card[href="#/aprende/m/0"]').count()==1,'en Aprende, la primera mente ya está desbloqueada')
    pg.click('#v-app a.back');pg.wait_for_selector('#weeks button');ok('/p/primera-dominada' in pg.url,'Volver regresa al programa')
    ok(pg.locator('#week a.more[href^="#/aprende/m/"]').count()==1,'el dato de la semana tiene «Leer más»')
    ok(pg.locator('#dom-tabs a[href="#/estudio"]').count()==1,'Estudia está en las pestañas (y desde ahí, Aprende)')
    pg.goto(B+'#/cuaderno');pg.wait_for_selector('.mentes');ok(pg.locator('.mentes a.mt[href="#/aprende/m/0"]').count()==1,'en el cuaderno, la mente desbloqueada abre su ficha')
    pg.goto(B+'#/aprende/m/7');pg.wait_for_selector('.ficha-ap');ok('Leonhard Euler' in pg.inner_text('#v-app h1') and 'Laplace' in pg.inner_text('.ap-frase'),'la frase de Laplace lleva a la ficha de Euler')
    w=sum(1 for f in th['frases'] if ap['mentes'][f['quien']].get('mujer'));ok(w/len(th['frases'])>=0.6,'al menos 60 %% de mujeres (%d de %d)'%(w,len(th['frases'])))
    ok(not errs,'sin errores de JavaScript'+(' '+str(errs[:2]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
