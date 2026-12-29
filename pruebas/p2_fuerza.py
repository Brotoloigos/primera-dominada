"""Inicio, biblioteca, los 34 sistemas, kilos desde los máximos, complemento y respaldo."""
import sys,os
OUT=os.environ.get("CAPTURAS","/tmp")
import json,sys
from playwright.sync_api import sync_playwright
import _abre
SIN='try{var k="tdh-templo-v1",r=JSON.parse(localStorage.getItem(k)||"{}");if(r.hojaAuto===undefined){r.hojaAuto=false;r.tab="programa";localStorage.setItem(k,JSON.stringify(r))}}catch(e){}'  # las otras pruebas corren sin la hoja del cuaderno (tiene su propia prueba)
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/'
R={'ok':0,'fail':0}
def ok(c,m):
    R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
def con_tope(j):
    """Marca los respaldos por si los programas publicados todavía no traen «tope»."""
    for ds in j['variantes'].values():
        for d in ds:
            for e in d['ejercicios']:
                for l in e['series']:
                    if l.get('nota','').startswith('Respaldo al'): l.setdefault('tope',.85)
    return j
ids=[p['id'] for p in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','programas','indice.json')))['programas']]
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write'],accept_downloads=True);ctx.add_init_script(SIN)
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(BASE);pg.wait_for_selector('.modo');pg.click('.modo[data-m="completa"]');pg.wait_for_selector('details.lib');pg.wait_for_timeout(400)
    ok(pg.locator('details.lib').count()==7,'biblioteca con 7 categorías')
    ok(pg.locator('.lrow').count()==36,'36 programas en la biblioteca: 34 sistemas y 2 de dominadas (%d)'%pg.locator('.lrow').count())
    pg.screenshot(path=OUT+'/h_home.png',full_page=False)
    pg.click('.lrow[href="#/c/primera-dominada"]');pg.wait_for_timeout(500)
    ok(pg.locator('#v-dom').is_visible() and pg.locator('#weeks button').count()==7,'abre la dominada (7 semanas)')
    pg.goto(BASE+'#t-neg');pg.wait_for_timeout(300);ok(pg.locator('#v-dom').is_visible(),'ancla de ficha no saca de la dominada')
    pg.click('a.back');pg.wait_for_timeout(500);ok('Primera dominada' in pg.inner_text('#h-mine'),'dominada aparece en Tus programas')
    # cubano con máximos y complemento
    pg.goto(BASE+'#/c/cubano');pg.wait_for_selector('#c-go')
    pg.fill('#c-sentadilla','210');pg.fill('#c-banca','150');pg.fill('#c-peso_muerto','210')
    pg.check('#c-comp');pg.wait_for_timeout(100)
    ok(pg.locator('#c-cd button[aria-pressed=true]').count()==2,'complemento propone 2 días')
    pg.click('#c-go');pg.wait_for_selector('#f-week .day')
    ok(pg.locator('#f-week .day').count()==4,'cubano semana 1 con 4 días')
    first=pg.locator('#f-week .day').first.locator('.ln .kg').first.inner_text()
    ok(first=='147,5 kg','sentadilla 70 %% de 210 = 147,5 kg (%s)'%first)
    ok('Calentamiento' in pg.locator('#f-week .day').first.inner_text(),'calentamiento calculado')
    days=pg.locator('#f-week .day');ok(days.nth(0).locator('.compb').count()==1 and 'Parte con las dominadas' in days.nth(2).inner_text() and days.nth(1).locator('.compb').count()==0,'dominada en días 1 y 3')
    ok(days.nth(0).locator('.compb .ex',has_text='Remo').locator('.tag').count()==1,'complemento con remo opcional')
    pg.fill('#f-week .compb input[data-log="0-0|neg"]','4');pg.locator('#f-week .compb input[data-log="0-0|neg"]').press('Tab')
    pg.locator('#v-app .rest').nth(2).click();pg.wait_for_timeout(200);ok(pg.locator('#timer').is_visible(),'temporizador en fuerza');pg.click('#tstop')
    pg.locator('input[data-fdone="1-1"]').check();pg.wait_for_timeout(200);ok(pg.evaluate("JSON.parse(localStorage.getItem('tdh-fuerza-cubano')).done['1-1']") is not None,'sesión de fuerza marcada')
    pr=pg.evaluate('TDHDom.progress()');ok(pr['d']==1 and 'Dominadas hechas' in pg.locator('#f-week .day').first.inner_text(),'una sola casilla cierra también las dominadas')
    pg.locator('input[data-fdone="1-1"]').uncheck();pg.wait_for_timeout(150);ok(pg.evaluate('TDHDom.progress()')['d']==0,'al desmarcarla, también vuelve atrás la de dominadas');pg.locator('input[data-fdone="1-1"]').check()
    pg.fill('input[data-flog="1-1|0"]','150');pg.locator('input[data-flog="1-1|0"]').press('Tab')
    pg.reload();pg.wait_for_selector('#f-week .day');ok(pg.locator('input[data-fdone="1-1"]').is_checked() and pg.input_value('input[data-flog="1-1|0"]')=='150','persiste al recargar')
    pg.locator('details.ficha').first.click();ok(pg.locator('details.ficha').first.locator('li').count()>2,'ficha de técnica')
    with pg.expect_download() as d: pg.click('#f-xl')
    ok(d.value.suggested_filename.endswith('.xlsx'),'Excel del programa ('+d.value.suggested_filename+')')
    pg.screenshot(path=OUT+'/h_cubano.png')
    # otro número de días
    pg.goto(BASE+'#/c/sheiko');pg.wait_for_selector('#c-go')
    for k in ['sentadilla','banca','peso_muerto']:
        if pg.locator('#c-'+k).count(): pg.fill('#c-'+k,'100')
    pg.click('#c-dias button[data-v="3"]');pg.click('#c-go');pg.wait_for_selector('#f-week .day')
    ok(pg.locator('#f-week .day').count()==3,'Sheiko adaptado a 3 días')
    # respaldo: parte del máximo del día que se anota
    ct=b.new_context(viewport={'width':390,'height':844},service_workers='block');ct.add_init_script(SIN);pt=ct.new_page();pt.on('pageerror',lambda e:errs.append(str(e)))
    pt.goto(BASE);pt.wait_for_selector('.modo');pt.click('.modo[data-m="completa"]');pt.wait_for_selector('details.lib')
    pt.route('**/programas/bulgaro.json*',lambda r:(lambda resp:r.fulfill(response=resp,json=con_tope(resp.json())))(r.fetch()))
    pt.goto(BASE+'#/c/bulgaro');pt.wait_for_selector('#c-go')
    for k in ['sentadilla','banca','peso_muerto']:
        if pt.locator('#c-'+k).count(): pt.fill('#c-'+k,'150')
    pt.click('#c-go');pt.wait_for_selector('#f-week .day')
    ex=pt.locator('#f-week .ex',has=pt.locator('[data-tope]')).first;tp=ex.locator('[data-tope]').first
    ok('85 % del máximo del día' in tp.inner_text(),'respaldo sin máximo anotado: dice su parte (%s)'%tp.inner_text())
    ex.locator('input[data-flog]').fill('140');ex.locator('input[data-flog]').press('Tab');pt.wait_for_timeout(150)
    ok(tp.inner_text()=='120 kg','respaldo 85 %% de 140 = 120 kg (%s)'%tp.inner_text())
    pt.reload();pt.wait_for_selector('#f-week .day');ok(pt.locator('#f-week [data-tope]').first.inner_text()=='120 kg','el respaldo sigue al recargar')
    ex=pt.locator('#f-week .ex',has=pt.locator('[data-tope]')).first;ex.locator('input[data-flog]').fill('');ex.locator('input[data-flog]').press('Tab');pt.wait_for_timeout(150)
    ok('85 %' in pt.locator('#f-week [data-tope]').first.inner_text(),'al borrar el máximo vuelve a su parte')
    ct.close()
    # programa por RPE
    pg.goto(BASE+'#/c/ppl');pg.wait_for_timeout(600)
    ok(pg.locator('#c-go').count()==1,'abre configuración de un programa de culturismo')
    # inicio lista programas
    pg.goto(BASE+'#/');pg.wait_for_selector('#h-mine .pcard');ok(pg.locator('#h-mine .pcard').count()>=3,'inicio muestra %d programas'%pg.locator('#h-mine .pcard').count())
    # respaldo global
    pg.goto(BASE+'#/ajustes');pg.wait_for_selector('#v-app [data-bk-save]')
    with pg.expect_download() as dl: pg.click('#v-app [data-bk-save]')
    bk=dl.value.path();ok(True,'respaldo de todo en archivo')
    pg.evaluate('localStorage.clear()');pg.goto(BASE+'#/');pg.reload();pg.wait_for_selector('.modo');pg.click('.modo[data-m="completa"]');pg.wait_for_selector('details.lib');ok(pg.locator('#h-mine .pcard').count()==0,'sin datos tras borrar')
    pg.goto(BASE+'#/ajustes');pg.wait_for_selector('#v-app [data-bk-load]')
    with pg.expect_file_chooser() as fc: pg.click('#v-app [data-bk-load]')
    fc.value.set_files(bk);pg.click('[data-bk-si]');pg.wait_for_timeout(2000);pg.goto(BASE+'#/');pg.wait_for_selector('#h-mine .pcard');ok(pg.locator('#h-mine .pcard').count()>=3,'restaurar trae todo de vuelta')
    # barrido de los 34 sistemas, días por defecto y máximos de 100
    bad=[]
    for pid in ids:
        e0=len(errs)
        pg.evaluate("""(pid)=>{const r=JSON.parse(localStorage.getItem('tdh-templo-v1')||'{"activos":[],"perfil":{"maxes":{},"paso":2.5}}');if(!r.activos.includes(pid))r.activos.push(pid);localStorage.setItem('tdh-templo-v1',JSON.stringify(r));localStorage.setItem('tdh-fuerza-'+pid,JSON.stringify({v:1,id:pid,maxes:{sentadilla:100,banca:100,peso_muerto:100,press_militar:100},dias:null,paso:2.5,done:{},log:{},notes:{},comp:{on:false,dias:[]}}))}""",pid)
        pg.goto(BASE+'#/p/'+pid);pg.reload()
        try: pg.wait_for_selector('#f-week .day',timeout=5000);n=pg.locator('#f-week .day').count()
        except Exception: n=0
        if n==0 or len(errs)>e0: bad.append(pid)
    ok(not bad,'los 34 sistemas abren sin errores'+(' — fallan: '+', '.join(bad) if bad else ''))
    print('errores JS:',errs[:5]);b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
