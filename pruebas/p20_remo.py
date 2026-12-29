"""Remo en todas las sesiones, técnica con pasos y dibujo, camino de agarres y aviso de novedades."""
import json,os,sys
from playwright.sync_api import sync_playwright
import _abre
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';OUT=os.environ.get('CAPTURAS','/tmp');R={'ok':0,'fail':0}
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
W=[{'p':3,'k':0},{'p':3,'k':1},{'p':4,'k':0}]
def abre(b,modo='full',clave='primera-dominada-v2',nov=None,ruta='#/p/primera-dominada',extra=None):
    ctx=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=ctx.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)))
    pg.goto(B+'version-no-existe.txt')
    st={'v':2,'a':{'hang':'>30','neg':'slow','days':'3','band':'si','mode':modo},'weeks':W,'started':'2026-12-20','done':{'0-0':True},'last':'2026-12-27','notes':{},'log':{'0-0':{'neg':9}},'checks':{},'tqok':1}
    if nov: st['nov']=nov
    pg.evaluate("([st,k])=>{for(const ns of ['tdh-','templo-'])localStorage.setItem(ns+k,JSON.stringify(st))}",[st,clave])
    NS=pg.request.get(B+'sabor.js').text().split("ns")[1].split("'" if "ns:'" in pg.request.get(B+'sabor.js').text() else '"')[1 if "ns:'" in pg.request.get(B+'sabor.js').text() else 2]
    pg.evaluate("([k,s])=>localStorage.setItem(k,s)",[NS+clave,json.dumps(st)]);pg.K=NS+clave
    pg.goto(B+ruta);pg.wait_for_timeout(1600);return pg
with sync_playwright() as p:
    b=p.chromium.launch()
    for pid in ('primera-dominada','de-1-a-5'):
        d=b.new_context().request.get(B+f'programas/{pid}.json').json()
        ok(all('remo' in [x['ejercicio'] for x in s] for f in d['fases'] for s in f['semanas']) and 'remo' in [x['ejercicio'] for x in d['prueba']['ejercicios']],pid+': remo en todas las sesiones')
        ok(all('curl' in [x['ejercicio'] for x in s] for f in d['fases'] for s in f['semanas']),pid+': curl en todas las fases')
    pg=abre(b);ok(pg.locator('#nov').count()==1,'aviso a quien ya entrenaba');pg.screenshot(path=OUT+'/r_aviso.png')
    pg.click('#nov [data-agarre=supino]');ok(pg.evaluate("k=>JSON.parse(localStorage[k]).grip",pg.K)=='supino','cambia el agarre desde el aviso')
    pg.click('#nov [data-nov=tec]');pg.wait_for_timeout(600)
    ok(pg.locator('#nov').count()==0 and pg.locator('#t-remo svg.diag').is_visible() and pg.locator('#t-remo ol li').count()==5,'lleva a la técnica con dibujo y pasos')
    pg.locator('#t-remo').screenshot(path=OUT+'/r_tecnica.png')
    ok(pg.evaluate("document.documentElement.scrollWidth<=innerWidth"),'sin desborde lateral')
    pg.click('#dom-tabs [data-vtab="programa"]');pg.click('#qedit');pg.click('.camino summary');pg.locator('#agarre').screenshot(path=OUT+'/r_agarre.png');ok('Palmas hacia ti' in pg.inner_text('#agarre') and pg.locator('.camino li').count()==2,'explica el camino de agarres')
    for w,n in ((0,3),(1,3),(2,2)):
        pg.click(f'#weeks button[data-w="{w}"]');pg.wait_for_timeout(120);ok(pg.locator('#week .ex a',has_text='Remo Pendlay').count()==n,f'remo en los {n} días de la semana {w+1}')
    ok(pg.evaluate("k=>JSON.parse(localStorage[k]).log['0-0'].neg",pg.K)==9,'lo anotado sigue igual')
    pg.locator('#week .ex a',has_text='Remo Pendlay').first.click();ok(pg.locator('#week .tec-in svg.diag').is_visible(),'el dibujo se abre dentro de la sesión')
    pg.reload();pg.wait_for_timeout(1600);ok(pg.locator('#nov').count()==0,'el aviso sale una sola vez');ok(not pg.errs,'sin errores '+str(pg.errs))
    pg=abre(b,'add');ok('opcionales' in pg.inner_text('#nov'),'texto propio para complemento');pg.click('#nov [data-nov=ok]')
    pg.evaluate("TDHApp.setTab('programa');TDHDom.refresh()");pg.click('#weeks button[data-w="2"]');ok(pg.locator('#week .ex',has_text='Remo').locator('.tag').count()==2,'complemento: remo opcional en la prueba')
    pg.click('#weeks button[data-w="0"]');n=pg.locator('#week .day').first.locator('.ex').all_inner_texts();ok('Remo' in n[-2] and 'Curl' in n[-1] and 'Opcional' in n[-1] and 'Opcional' not in n[0],'opcionales al final');pg.locator('#week .day').first.screenshot(path=OUT+'/r_opcional.png');ok(not pg.errs,'sin errores')
    pg=abre(b,'add',nov='2026-12-remo');ok(pg.locator('#nov .nov-p').count()==1,'quien ya vio el aviso ve solo lo nuevo');pg.click('#nov [data-nov=ok]');pg.reload();pg.wait_for_timeout(1600);ok(pg.locator('#nov').count()==0,'y sale una sola vez')
    pg=abre(b,nov='2026-12-remo');ok(pg.locator('#nov').count()==0,'rutina completa no ve el aviso otra vez')
    pg=b.new_context(viewport={'width':390,'height':844}).new_page();pg.goto(B+'#/p/primera-dominada');pg.wait_for_timeout(1600);ok(pg.locator('#nov').count()==0,'sin aviso para quien recién llega');pg.evaluate("TDHApp.setTab('programa');TDHDom.refresh()");ok(pg.locator('.camino li').first.is_visible(),'quien parte ve abierto el camino de agarres')
    b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
