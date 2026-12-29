"""Pantalla inicial: app completa o solo dominadas."""
import sys,os
OUT=os.environ.get("CAPTURAS","/tmp")
from playwright.sync_api import sync_playwright
import _abre
SIN='try{var k="tdh-templo-v1",r=JSON.parse(localStorage.getItem(k)||"{}");if(r.hojaAuto===undefined){r.hojaAuto=false;r.tab="programa";localStorage.setItem(k,JSON.stringify(r))}}catch(e){}'  # las otras pruebas corren sin la hoja del cuaderno (tiene su propia prueba)
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});pg.add_init_script(SIN);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(B);pg.wait_for_selector('.modo');ok(pg.locator('.modo').count()==2,'primera vez: elegir cómo usarla');pg.screenshot(path=OUT+'/modo.png')
    pg.click('.modo[data-m="dominada"]');pg.wait_for_timeout(500);ok(pg.locator('#v-dom').is_visible(),'solo dominada abre la dominada')
    ok(pg.locator('#v-dom .aj-btn').is_visible() and not pg.locator('#v-dom .back').is_visible(),'solo dominadas: Ajustes a mano y sin biblioteca')
    pg.goto(B);pg.reload();pg.wait_for_timeout(800);ok(pg.locator('#v-dom').is_visible(),'al volver a abrir va directo a la dominada')
    pg.click('#v-dom .aj-btn');pg.click('#v-app a[href="#/modo"]');pg.wait_for_selector('.modo');ok('solo dominadas' in pg.inner_text('#v-app'),'muestra el modo actual')
    pg.click('.modo[data-m="completa"]');pg.wait_for_selector('details.lib');ok(pg.locator('details.lib').count()==7,'completa abre el inicio con la biblioteca')
    ok('Primera dominada' in pg.inner_text('#h-mine'),'la dominada sigue en Tus programas')
    pg.reload();pg.wait_for_selector('details.lib');ok(True,'al volver a abrir queda en la completa')
    pg.click('#v-app .aj-btn');pg.click('#v-app a[href="#/modo"]');pg.wait_for_selector('.modo');ok(True,'desde el inicio se puede cambiar el modo')
    print('errores JS:',errs);b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
