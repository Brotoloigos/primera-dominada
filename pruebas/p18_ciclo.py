"""Al terminar un programa se puede partir el ciclo siguiente con los máximos más altos, sin perder lo hecho."""
import sys
from playwright.sync_api import sync_playwright
import _abre
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/'
R={'ok':0,'fail':0}
def ok(c,m):
    R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(viewport={'width':390,'height':844}).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script('try{var k="tdh-templo-v1",r=JSON.parse(localStorage.getItem(k)||"{}");if(r.hojaAuto===undefined){r.hojaAuto=false;r.tab="programa";localStorage.setItem(k,JSON.stringify(r))}}catch(e){}')
    pg.goto(BASE);pg.wait_for_selector('.modo')
    pg.click('.modo[data-m="completa"]');pg.wait_for_selector('details.lib')
    pg.goto(BASE+'#/c/cubano');pg.wait_for_selector('#c-go')
    for k,v in (('sentadilla','200'),('banca','140'),('peso_muerto','200')): pg.fill('#c-'+k,v)
    pg.click('#c-go');pg.wait_for_selector('#f-tabs')
    n=pg.evaluate("""()=>{const k='tdh-fuerza-cubano',s=JSON.parse(localStorage.getItem(k));for(let w=1;w<=12;w++)for(let d=1;d<=7;d++)s.done[w+'-'+d]='2026-01-01';s.started='2026-01-01';s.ton=1000;s.log['1-1']={0:150};localStorage.setItem(k,JSON.stringify(s));const r=JSON.parse(localStorage.getItem('tdh-templo-v1'));r.tab='hoy';localStorage.setItem('tdh-templo-v1',JSON.stringify(r));return s.total}""")
    pg.reload();pg.wait_for_selector('[data-ciclo]')
    ok('Programa terminado' in pg.inner_text('#f-hoy'),'muestra el programa terminado')
    ok(pg.input_value('#n-sentadilla')=='202.5' and pg.input_value('#n-banca')=='142.5','propone +2,5 kg en cada máximo')
    pg.fill('#n-banca','');pg.click('[data-ciclo]');ok('Falta tu máximo' in pg.inner_text('#n-msg'),'avisa si falta un máximo')
    pg.fill('#n-banca','145');pg.click('[data-ciclo]');pg.wait_for_timeout(500)
    s=pg.evaluate("JSON.parse(localStorage.getItem('tdh-fuerza-cubano'))")
    ok(s['maxes']['sentadilla']==202.5 and s['maxes']['banca']==145,'el ciclo nuevo usa los máximos elegidos')
    ok(not s['done'] and not s['log'] and s['sel']==1,'parte de la semana 1')
    ok(s['ciclos'][0]['maxes']['sentadilla']==200 and s['ciclos'][0]['log']['1-1']['0']==150 and s['ciclos'][0]['ton']==1000,'lo hecho queda guardado')
    ok(pg.text_content('#f-stat').startswith('0 / '),'el avance parte de cero')
    ok('Programa terminado' not in pg.inner_text('#f-hoy') and pg.locator('#f-hoy .day').count()==1,'Hoy muestra la primera sesión')
    ok(not errs,'sin errores JS '+str(errs[:3]));b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
