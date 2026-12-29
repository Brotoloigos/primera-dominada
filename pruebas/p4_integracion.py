"""Estilo Cuaderno y dominada como complemento de un programa de fuerza."""
import sys,os
OUT=os.environ.get("CAPTURAS","/tmp")
import sys
from playwright.sync_api import sync_playwright
import _abre
SIN='try{var k="tdh-templo-v1",r=JSON.parse(localStorage.getItem(k)||"{}");if(r.hojaAuto===undefined){r.hojaAuto=false;r.tab="programa";localStorage.setItem(k,JSON.stringify(r))}}catch(e){}'  # las otras pruebas corren sin la hoja del cuaderno (tiene su propia prueba)
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});pg.add_init_script(SIN);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(B);pg.wait_for_selector('.modo');pg.click('.ver-estilo summary')
    ok(pg.locator('#v-app .estilo').count()==5 and 'Pixel' in pg.inner_text('#v-app .estilos') and 'Acuarela' in pg.inner_text('#v-app .estilos') and 'Cuaderno' in pg.inner_text('#v-app .estilos'),'pantalla inicial ofrece Pixel, Pizarra, Cuaderno y Acuarela')
    pg.click('#v-app .estilo[data-e="cuaderno"]');pg.wait_for_timeout(200);ok(pg.evaluate('document.documentElement.dataset.estilo')=='cuaderno','elige Cuaderno');pg.screenshot(path=OUT+'/c_modo.png')
    pg.click('.modo[data-m="completa"]');pg.wait_for_selector('details.lib')
    pg.screenshot(path=OUT+'/c_home.png');pg.click('#v-app .aj-btn');pg.wait_for_selector('.aj [data-estilos] .estilo');ok(pg.locator('#v-app [data-estilos] .estilo').count()==5,'el estilo se cambia en Ajustes')
    # dominada: elegir complemento sin programas
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_selector('#weeks button')
    pg.click('#qs button[data-k="mode"][data-v="add"]');pg.wait_for_timeout(300)
    ok('¿A qué rutina de la app la sumas?' in pg.inner_text('#dom-link'),'complemento pregunta a qué rutina se suma')
    # crear cubano sin complemento, volver
    pg.goto(B+'#/c/cubano');pg.wait_for_selector('#c-go');pg.fill('#c-sentadilla','120');pg.fill('#c-banca','70');pg.fill('#c-peso_muerto','140');pg.click('#c-go');pg.wait_for_selector('#f-week .day')
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_timeout(500)
    ok(pg.locator('#dom-link a',has_text='Método cubano').count()==1,'ofrece sumarla al Método cubano')
    pg.click('#dom-link a:has-text("Método cubano")');pg.wait_for_selector('#c-go')
    ok(pg.is_checked('#c-comp') and pg.locator('#c-cd button[aria-pressed=true]').count()==2,'llega con el complemento marcado y días propuestos')
    pg.click('#c-go');pg.wait_for_selector('#f-week .day');ok(pg.locator('#f-week .compb').count()==1 and pg.locator('#f-week .day',has_text='Parte con las dominadas').count()==1,'el cubano muestra la dominada en 2 días')
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_timeout(500);t=pg.inner_text('#dom-link')
    ok('Va dentro de Método cubano' in t and '1 y 3' in t,'la dominada dice dónde va ('+t.split('.')[0]+')')
    # moverla a otro programa
    pg.goto(B+'#/c/sheiko');pg.wait_for_selector('#c-go')
    for k in ['sentadilla','banca','peso_muerto']:
        if pg.locator('#c-'+k).count(): pg.fill('#c-'+k,'100')
    pg.check('#c-comp');pg.click('#c-go');pg.wait_for_selector('#f-week .day')
    pg.goto(B+'#/p/cubano');pg.wait_for_selector('#f-week .day');ok(pg.locator('#f-week .compb').count()==0,'al sumarla a Sheiko sale del cubano')
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_timeout(500);ok('Sheiko' in pg.inner_text('#dom-link'),'la dominada ahora apunta a Sheiko')
    # check en curva y aviso
    for d in range(pg.locator("input[data-id^=\"0-\"]").count()): pg.check(f'input[data-id="0-{d}"]');pg.wait_for_timeout(80)
    pg.wait_for_timeout(200);ok(pg.locator('#toast svg text').count()==1,'semana completa: nota en rojo (7,0 o el número del hito)');pg.evaluate('scrollTo(0,0)');pg.screenshot(path=OUT+'/c_dom.png')
    print('errores JS:',errs);b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
