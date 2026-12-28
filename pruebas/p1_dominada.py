"""Primera dominada: plan, temporizador, chequeos, prueba, celebración y respaldo en archivo."""
import sys,os
OUT=os.environ.get("CAPTURAS","/tmp")
from playwright.sync_api import sync_playwright
SIN='try{var k="tdh-templo-v1",r=JSON.parse(localStorage.getItem(k)||"{}");if(r.hojaAuto===undefined){r.hojaAuto=false;r.tab="programa";localStorage.setItem(k,JSON.stringify(r))}}catch(e){}'  # las otras pruebas corren sin la hoja del cuaderno (tiene su propia prueba)
R={'ok':0,'fail':0}
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/'
def ok(c,m):
    R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write']);ctx.add_init_script(SIN)
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(BASE+'#/p/primera-dominada');pg.wait_for_selector('#weeks button')
    nweeks=lambda: pg.locator('#weeks button').count()
    ok(nweeks()==7,'plan inicial 7 semanas (fase 2)')
    ok(not pg.locator('.seg button').first.is_disabled(),'evaluación editable al inicio')
    pg.fill('input[data-log="0-0|neg"]','4');pg.locator('input[data-log="0-0|neg"]').press('Tab');pg.wait_for_timeout(200)
    ok(pg.locator('.seg button').first.is_enabled() and pg.locator('#qok').count()==1,'anotar sin responder deja las preguntas abiertas');pg.click('#qok');ok(pg.locator('.seg button').first.is_disabled(),'al confirmar, las respuestas quedan fijas')
    pg.locator('#v-dom .rest').first.click();pg.wait_for_timeout(300)
    ok(pg.locator('#timer').is_visible(),'temporizador visible');t1=pg.inner_text('#tnum')
    pg.click('#tplus');pg.wait_for_timeout(300);ok(pg.inner_text('#tnum')!=t1,'suma 15 s ('+t1+' -> '+pg.inner_text('#tnum')+')')
    pg.screenshot(path=OUT+'/e_day.png');pg.click('#tstop');ok(not pg.locator('#timer').is_visible(),'temporizador se cierra')
    for w in range(2):
        pg.click(f'.weeks button[data-w="{w}"]');pg.wait_for_timeout(150)
        for d in range(3): pg.check(f'input[data-id="{w}-{d}"]');pg.wait_for_timeout(100)
    pg.click('#weeks button[data-w="2"]');pg.wait_for_timeout(200)
    ok(pg.locator('#chkp').count()==1,'aparece chequeo de fin de fase')
    pg.fill('#chkneg','5');pg.click('#chkp button[data-c="skip"]');pg.wait_for_timeout(200)
    ok(pg.locator('#chkp').count()==1 and 'necesitas' in pg.inner_text('#chkp'),'no deja saltar con 5 s')
    pg.fill('#chkneg','9');pg.click('#chkp button[data-c="skip"]');pg.wait_for_timeout(300)
    ok(nweeks()==5,'saltar quita la fase Control (quedan %d semanas)'%nweeks())
    ok('Casi' in pg.inner_text('.wkhead'),'semana 3 ahora es fase Casi')
    pg.click('#weeks button[data-w="4"]');pg.wait_for_timeout(200)
    pg.check('input[data-id="4-0"]');pg.wait_for_timeout(200)
    ok(pg.locator('#morecasi').count()==1,'ofrece más semanas si no salió')
    pg.click('#morecasi');pg.wait_for_timeout(200);ok(nweeks()==8,'suma 3 semanas (total %d)'%nweeks())
    pg.click('#weeks button[data-w="7"]');pg.wait_for_timeout(200)
    pg.check('#win');pg.wait_for_timeout(500);ok(pg.locator('#qed').is_visible(),'celebración Q.E.D.')
    pg.screenshot(path=OUT+'/e_qed.png');pg.click('#qclose')
    ok('Demostrado' in pg.inner_text('#stat'),'encabezado muestra Demostrado')
    pg.click('#dom-secc [data-ir-secc="progreso"]');pg.locator('#chart').scroll_into_view_if_needed();ok(pg.locator('#chart svg').count()==1,'gráfico con datos')
    pg.click('#dom-secc [data-ir-secc="ajustes"]');
    with pg.expect_download() as dl: pg.click('#v-dom [data-bk-save]')
    bk=dl.value.path();ok(open(bk).read().startswith('{'),'respaldo en archivo')
    pg.click('#rs');pg.click('#rs');pg.wait_for_timeout(200);ok(nweeks()==7 and not pg.locator('.seg button').first.is_disabled(),'empezar de nuevo reinicia')
    with pg.expect_file_chooser() as fc: pg.click('#v-dom [data-bk-load]')
    fc.value.set_files(bk);pg.wait_for_timeout(2000);pg.wait_for_selector('#weeks button');ok(nweeks()==8 and 'Demostrado' in pg.inner_text('#stat'),'restaurar recupera todo')
    pg.reload();pg.wait_for_selector('#weeks button');ok(nweeks()==8,'persiste al recargar');pg.click('#dom-secc [data-ir-secc="ajustes"]');
    pg.click('#rs');pg.click('#rs');pg.wait_for_timeout(200)
    pg.click('#dom-secc [data-ir-secc="plan"]');pg.click('.seg button[data-v="add"]');pg.wait_for_timeout(200);ok(pg.locator('.ex a',has_text='Remo').count()>0 and pg.locator('.ex .tag',has_text='Opcional').count()>0,'modo complemento deja remo y curl opcionales')
    pg.click('#dom-secc [data-ir-secc="tecnica"]');pg.locator('#tec').scroll_into_view_if_needed();pg.locator('#tec').screenshot(path=OUT+'/e_tec.png')
    print('errores JS:',errs);ok(not errs,'sin errores de JavaScript');b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
