"""Acertijo del descanso y datos de matemáticas y matemáticos."""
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
    pg.goto(B);pg.wait_for_selector('.modo');pg.click('.ver-estilo summary');pg.click('#v-app .estilo[data-e="cuaderno"]');pg.click('.modo[data-m="completa"]');pg.wait_for_selector('details.lib')
    pg.click('#v-app .aj-btn');pg.wait_for_selector('#v-app input[data-acert]');ok(pg.locator('#v-app input[data-acert]').is_checked(),'acertijo activado por defecto en Ajustes')
    pg.goto(B+'#/p/primera-dominada');pg.wait_for_selector('#weeks button')
    pg.clock.install();pg.locator('#v-dom .rest').first.click();pg.wait_for_timeout(200)
    ok(pg.locator('#tq').is_visible() and 'Acertijo' in pg.inner_text('#tq'),'aparece un acertijo en el descanso: '+pg.inner_text('#tq')[:70])
    pg.click('#tq-ver');ok(pg.locator('#tq .ans').count()==1,'Ver respuesta muestra la respuesta');pg.screenshot(path=OUT+'/a_timer.png')
    pg.click('#tstop');pg.locator('#v-dom .rest').first.click();pg.clock.run_for(65000);pg.wait_for_timeout(300)
    ok(pg.locator('#timer.end').count()==1 and pg.locator('#tq .ans').count()==1,'al sonar el descanso se revela la respuesta')
    pg.click('#tstop')
    pg.click('#v-dom .aj-btn');pg.locator('#v-app input[data-acert]').uncheck();pg.click('#v-app .back');pg.wait_for_selector('#v-dom .rest');pg.locator('#v-dom .rest').first.click();pg.wait_for_timeout(200)
    ok(not pg.locator('#tq').is_visible(),'se puede apagar el acertijo');pg.click('#tstop')
    pg.goto(B+'#/ajustes');pg.wait_for_selector('#v-app input[data-acert]');ok(not pg.locator('#v-app input[data-acert]').is_checked(),'el apagado se refleja en Ajustes')
    pg.goto(B+'#/c/cubano');pg.wait_for_selector('#c-go');pg.fill('#c-sentadilla','120');pg.fill('#c-banca','70');pg.fill('#c-peso_muerto','140');pg.click('#c-go');pg.wait_for_selector('#f-week .day')
    w1=pg.inner_text('#f-week .mx .who');ok(len(w1)>2,'el programa de fuerza muestra un dato ('+w1+')')
    pg.click('#f-more');pg.wait_for_timeout(100);ok(pg.inner_text('#f-week .mx .who')!=w1,'Otro dato cambia ('+pg.inner_text('#f-week .mx .who')+')')
    pg.locator('#f-week .mx').screenshot(path=OUT+'/a_dato.png')
    print('errores JS:',errs);b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
