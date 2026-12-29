"""Barra única, ajustes juntos, días plegados, series visibles, una casilla para todo, respaldo revisado, guardado que falla,
dos pestañas, dosis a la medida, prueba repetida y uso sin conexión. No importa _abre: los pliegues se prueban de verdad."""
import sys,os,json,datetime,tempfile,re
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';OUT=os.environ.get('CAPTURAS','/tmp');R={'ok':0,'fail':0}
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
hace=lambda n:(datetime.date.today()-datetime.timedelta(days=n)).isoformat()
A={'hang':'mid','neg':'fast','days':'3','band':'si','mode':'full'};TQ={k:1 for k in A};KD='tdh-primera-dominada-v2';KR='tdh-templo-v1';KC='tdh-fuerza-cubano'
W=lambda *l:[{'p':p,'k':k} for p,k in l]
F2=W((1,0),(1,1),(2,0),(2,1),(3,0),(3,1),(4,0))
MX={'sentadilla':100,'banca':70,'peso_muerto':120}
cub=lambda **k:{'v':1,'id':'cubano','started':hace(3),'done':{},'log':{},'notes':{},'sel':None,'maxes':MX,'dias':4,'paso':2.5,'comp':{'on':False,'dias':[]},'total':16,**k}
dom=lambda **k:{'v':2,'a':A,'tq':TQ,'tqok':1,'started':hace(20),'weeks':F2,'done':{},'notes':{},'log':{},'checks':{},'last':hace(1),'nov':'2026-12-opcional',**k}
reg=lambda **k:{'modo':'completa','pixel1':1,'estilo':'pixel','hojaAuto':False,'activos':['primera-dominada','cubano'],'hojas':[],'perfil':{'maxes':{},'paso':2.5},**k}
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    def nueva(datos,ruta='',ctx=None,sw='block'):
        c=ctx or b.new_context(viewport={'width':390,'height':844},service_workers=sw,is_mobile=True,has_touch=True,accept_downloads=True);g=c.new_page();g.on('pageerror',lambda e:errs.append(str(e)))
        if datos is not None:
            g.goto(B+'icon-192.png');g.evaluate('d=>{localStorage.clear();for(const k in d)localStorage.setItem(k,JSON.stringify(d[k]))}',datos)
        g.goto(B+ruta);g.wait_for_function('window.TDHDom&&TDHDom.ready()');g.wait_for_timeout(500);return g
    lee=lambda g,k:json.loads(g.evaluate('k=>localStorage.getItem(k)',k) or 'null')
    # fuerza: abre en la sesión, series a la vista
    g=nueva({KR:reg(ult='cubano'),KC:cub()})
    ok(g.url.endswith('#/p/cubano') and g.locator('#f-hoy .day').count()==1,'al abrir la app se llega directo a la sesión en curso')
    bx=g.locator('#f-hoy .ln .sxr').first.bounding_box();ok(bx['width']>25 and bx['height']>12,'series y repeticiones se ven de verdad (%d×%d px)'%(bx['width'],bx['height']))
    y=g.locator('#f-hoy .day').bounding_box()['y'];ok(y<600,'la sesión parte en la primera pantalla (y=%d)'%y);g.screenshot(path=OUT+'/s_hoy_fuerza.png')
    ok(g.locator('#f-tabs [data-vtab]').all_inner_texts()==['Hoy','Plan','Progreso'],'una sola barra: Hoy, Plan y Progreso')
    g.tap('#f-tabs [data-vtab="programa"]');g.wait_for_timeout(200)
    ok(g.locator('#f-week .dia-p').count()==4 and g.locator('#f-week .dia-p[open]').count()==1,'en Plan, solo el día que toca está abierto');g.screenshot(path=OUT+'/s_plan_fuerza.png',full_page=True)
    g.tap('#f-week .dia-p:nth-child(3)>summary');g.fill('#f-week .dia-p:nth-child(3) input[data-fnote]','x');g.evaluate("document.querySelector('#f-weeks button').click()");ok(g.locator('#f-week .dia-p').nth(2).get_attribute('open') is not None,'un día abierto sigue abierto al repintar')
    g.tap('#f-tabs [data-vtab="progreso"]');g.wait_for_timeout(300);ok(g.locator('#f-fig svg').is_visible() and g.locator('#f-stat').is_visible(),'Progreso junta gráfico y avance');g.screenshot(path=OUT+'/s_prog_fuerza.png')
    # ajustes en un lugar
    g.tap('#v-app .aj-btn');g.wait_for_selector('#v-app .aj-g');ok(all(g.locator('#v-app '+x).count()==1 for x in('[data-personal]','[data-estilos]','[data-respaldo]')),'nombre, apariencia y respaldo en una sola pantalla');g.screenshot(path=OUT+'/s_ajustes.png',full_page=True)
    ok(g.evaluate('document.documentElement.scrollWidth')<=390,'sin desborde lateral');g.tap('#v-app .back');g.wait_for_timeout(300);ok(g.url.endswith('#/p/cubano'),'y se vuelve al programa')
    # biblioteca con buscador
    g.goto(B+'#/');g.wait_for_selector('#h-bus');g.fill('#h-bus','bulg');g.wait_for_selector('#h-lib .lrow:visible');n=g.locator('.lrow:visible').all_inner_texts();ok(len(n)>=1 and any('búlgaro' in x.lower() for x in n),'buscar en la biblioteca, sin importar los tildes');ok(g.evaluate('document.documentElement.scrollWidth')<=390,'la biblioteca cabe en el ancho')
    # Smolov
    g.goto(B+'#/c/smolovjr_bp');g.wait_for_selector('#c-dias');ok(not any(g.locator(f'#c-dias [data-v="{x}"]').is_disabled() for x in range(2,7)),'Smolov Jr. se puede hacer de 2 a 6 días')
    P=lambda i:json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','programas',i+'.json')))
    mal=[(i,n) for i,e in(('smolovjr_bp','Press banca'),('smolovjr_sq','Sentadilla')) for n,v in P(i)['variantes'].items() if any(l.get('rpe')==10 for l in ([x for d in v if d['semana']==4 for x in d['ejercicios'] if x['nombre']==e][-1])['series']) is False]
    ok(not mal,'y el test de máximo queda siempre en la última sesión '+str(mal))
    mal=[(n,d['semana'],d['dia'],e['nombre']) for n,v in P('bulgaro')['variantes'].items() for d in v for e in d['ejercicios'] if any('tope' in l for l in e['series']) and not any('pct' not in l and 'tope' not in l for l in e['series'])]
    ok(not mal,'ningún respaldo del búlgaro queda sin su máximo '+str(mal[:3]))
    # descanso del programa
    g=nueva({KR:reg(activos=['westside']),'tdh-fuerza-westside':{**cub(),'id':'westside','maxes':{'sentadilla':100,'banca':70,'peso_muerto':120,'press_militar':50}}},'#/p/westside');g.tap('#f-tabs [data-vtab="programa"]')
    ok(g.locator('#f-week .rest[data-rest="60"]').count()>=1 and g.locator('#f-week .rest[data-rest="45"]').count()>=1,'Westside: el botón de descanso respeta los 45–60 s del día dinámico')
    # complemento: una casilla
    g=nueva({KR:reg(),KC:cub(comp={'on':True,'dias':[1,3]}),KD:dom(a={**A,'mode':'add'})},'#/p/cubano')
    ok(g.locator('#f-hoy .compb input[data-log="0-0|neg"]').count()==1 and 'Opcional' in g.inner_text('#f-hoy .compb'),'las dominadas se anotan dentro de la sesión de pesas');g.tap('#f-hoy .compb .ex a >> nth=0');ok(g.locator('#f-hoy .compb .tec-in').count()==1,'con su técnica a mano')
    g.locator('#f-hoy input[data-fdone]').tap();g.wait_for_timeout(400);ok(lee(g,KD)['done']=={'0-0':True} and '1-1' in lee(g,KC)['done'],'una casilla cierra las dos');ok('Hoy ya entrenaste' in g.inner_text('#f-hoy'),'y Hoy lo reconoce')
    g.tap('#f-hoy [data-reabrir]');g.wait_for_timeout(200);ok(lee(g,KD)['done']=={},'reabrir deshace las dos')
    g.locator('#f-hoy [data-sindom]').tap();g.wait_for_timeout(200);g.locator('#f-hoy input[data-fdone]').tap();g.wait_for_timeout(300);ok(lee(g,KD)['done']=={} and '1-1' in lee(g,KC)['done'],'«Hoy no hago las dominadas» deja solo las pesas')
    # dominada: plan plegado antes de empezar
    g=nueva({KR:reg(modo='dominada',activos=['primera-dominada'])});ok(not g.locator('#weeks').is_visible() and g.locator('#qs').is_visible(),'antes de empezar se ven solo las preguntas');g.screenshot(path=OUT+'/s_preguntas.png',full_page=True)
    # agarre y dosis a la medida
    ok(g.locator('[data-agarre="supino"]').get_attribute('aria-pressed')=='true','un plan nuevo parte con las palmas hacia ti')
    for k,v in {'hang':'<10','neg':'no','days':'3','band':'no','mode':'full'}.items(): g.tap(f'#qs button[data-k="{k}"][data-v="{v}"]')
    g.tap('#empezar');g.wait_for_timeout(300);ok('3 × 8 s' in g.inner_text('#hoy .day'),'si aguanta menos de 10 s, la colgada parte en 8 s')
    g=nueva({KR:reg(modo='dominada'),KD:dom(a={**A,'neg':'mid','hang':'>30'},weeks=W((2,0),(2,1),(3,0),(3,1),(4,0)))});t=g.inner_text('#hoy .day');ok('4 × 3 de 4 s' in t and 'Ajustada' in t,'las bajadas no superan el 70 % de su mejor marca')
    g=nueva({KR:reg(modo='dominada'),KD:dom(weeks=W((2,0),(2,1),(4,0)),log={'0-1':{'neg':14}})});ok('4 × 3 de 8 s' in g.inner_text('#hoy .day'),'con buena marca se hace lo del plan')
    # cuidado sin banda
    g=nueva({KR:reg(modo='dominada'),KD:dom(a={**A,'band':'no'},weeks=W((2,0),(2,1),(4,0)))});g.tap('#hoy [data-care]');ok('Salto' not in g.inner_text('#hoy .day'),'sin banda, la versión suave tampoco lleva saltos con bajada lenta')
    # prueba fallida
    g=nueva({KR:reg(modo='dominada'),KD:dom(weeks=W((3,0),(3,1),(4,0)),done={**{f'{i}-{j}':True for i in range(2) for j in range(3)},'2-0':True},checks={'3':{'c':'go','date':hace(1)}})})
    ok('1 intento máximo' in g.inner_text('#hoy .day'),'el segundo día de prueba pide un solo intento');g.tap('#morecasi');g.wait_for_timeout(200);ok(g.inner_text('#hoy .hoy-h')=='Semana 4 · Día 1','al sumar semanas, Hoy pasa a la semana nueva')
    # chequeo
    g=nueva({KR:reg(modo='dominada'),KD:dom(done={f'{i}-{j}':True for i in range(2) for j in range(3)})});g.tap('#chkp [data-c="go"]');ok(g.locator('#chkp').count()==1,'sin anotar, el chequeo pregunta una vez');g.fill('#chkneg','3');g.tap('#chkp [data-c="rep"]');g.wait_for_timeout(150);s=lee(g,KD);s['done'].update({f'2-{j}':True for j in range(3)});g.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[KD,s]);g.reload();g.wait_for_timeout(900);ok(g.locator('#chkp').count()==1,'tras repetir la semana, el chequeo vuelve')
    # saltar fase archiva lo anotado
    g=nueva({KR:reg(modo='dominada'),KD:dom(done={f'{i}-{j}':True for i in range(2) for j in range(3)},notes={'2-0':'mía','4-0':'casi'})});g.fill('#chkneg','9');g.tap('#chkp [data-c="skip"]');s=lee(g,KD);ok(s['notes']=={'2-0':'casi'} and s['fuera'][0]['notes']=={'2-0':'mía'},'al saltar una fase, cada nota queda con su semana')
    # de 3 a 2 días
    g=nueva({KR:reg(modo='dominada'),KD:dom(done={'0-0':True,'0-2':True})});g.tap('#dom-tabs [data-vtab="programa"]');g.tap('#qedit');g.tap('#qs button[data-k="days"][data-v="2"]');ok(g.evaluate('TDHDom.progress()')['d']==2,'pasar a 2 días no esconde lo hecho')
    # se guarda mientras se escribe
    g=nueva({KR:reg(modo='dominada'),KD:dom()});g.locator('#hoy input[data-log="0-0|neg"]').focus();g.keyboard.type('12');ok(lee(g,KD)['log']['0-0']['neg']==12,'los números se guardan mientras se escriben')
    # sin espacio
    g=nueva({KR:reg(modo='dominada'),KD:dom()});g.evaluate("()=>{Storage.prototype.setItem=function(){throw new DOMException('x','QuotaExceededError')}}");g.locator('#hoy input[data-id]').tap();g.wait_for_timeout(200);ok(g.locator('#nog').is_visible(),'si no se puede guardar, avisa');g.screenshot(path=OUT+'/s_nog.png')
    with g.expect_download() as d: g.tap('#nog [data-bk-save]')
    ok(json.loads(json.load(open(d.value.path()))['datos'][KD])['done']=={'0-0':True},'y el respaldo incluye lo que no alcanzó a guardarse')
    # dos pestañas
    c=b.new_context(service_workers='block');g=nueva({KR:reg(modo='dominada'),KD:dom()},ctx=c);h=nueva(None,ctx=c);g.locator('#hoy input[data-id]').click();h.wait_for_timeout(400);h.locator('#hoy .hoy-next input[data-n]').last.evaluate("e=>{e.value='hola';e.dispatchEvent(new Event('input',{bubbles:true}))}");s=lee(h,KD);ok(s['done']=={'0-0':True} and 'hola' in s['notes'].values(),'con dos pestañas, una no borra lo de la otra')
    # respaldo
    g=nueva({KR:reg(modo='dominada'),KD:dom(done={'0-0':True,'0-1':True})},'#/ajustes');f=tempfile.mktemp('.json')
    def sube(datos):
        json.dump({'app':'templo-web','v':1,'fecha':hace(30),'datos':{k:json.dumps(v) for k,v in datos.items()}},open(f,'w'))
        with g.expect_file_chooser() as fc: g.tap('[data-bk-load]')
        fc.value.set_files(f);g.wait_for_timeout(200);return g.inner_text('[data-bk-msg]')
    ok('otra versión' in sube({'tdt-templo-v1':{}}),'reconoce un respaldo de la otra versión');ok('No se cambió nada' in sube({KD:{'v':2,'a':None}}),'no acepta datos dañados')
    m=sube({KD:dom(done={'0-0':True},log={'0-0':{'neg':'"><img src=x onerror=window.XX=1>','curl':8}}),KR:{**reg(modo='dominada'),'activos':None}});ok('1 sesión' in m and 'Ahora tienes 2' in m,'antes de restaurar compara las sesiones');ok(len(lee(g,KD)['done'])==2,'y no toca nada hasta confirmar')
    g.tap('[data-bk-si]');g.wait_for_timeout(1800);s=lee(g,KD);ok(s['log']=={'0-0':{'curl':8}} and not g.evaluate('window.XX'),'descarta lo que no es un número')
    g.goto(B+'#/ajustes');g.wait_for_selector('[data-bk-deshacer]');g.tap('[data-bk-deshacer]');g.wait_for_timeout(1500);ok(len(lee(g,KD)['done'])==2,'se puede volver a como estaba antes')
    # diálogo
    g=nueva({KR:reg(modo='dominada'),KD:dom(done={'0-0':True},log={'0-0':{'neg':5}})});g.tap('#dom-tabs [data-vtab="progreso"]');g.locator('#v-dom [data-share-resumen]').tap();g.wait_for_selector('#share img',timeout=15000);g.keyboard.press('Tab');g.keyboard.press('Tab');g.keyboard.press('Tab');ok(g.evaluate("!!document.activeElement.closest('#share')"),'el foco no se sale del diálogo');g.keyboard.press('Escape');ok(g.locator('#share').is_hidden(),'Escape lo cierra')
    g.screenshot(path=OUT+'/s_prog_dom.png',full_page=True)
    # sin conexión
    c=b.new_context(viewport={'width':390,'height':844});g=nueva({KR:reg(),KC:cub()},'#/',ctx=c);g.reload()
    for _ in range(40):
        g.wait_for_timeout(750)
        if g.evaluate("async()=>{const r=await caches.match('programas/ppl.json');return !!r&&!!navigator.serviceWorker.controller}"): break
    g.wait_for_timeout(1500);c.set_offline(True)
    g.goto(B+'#/c/ppl');g.reload();g.wait_for_selector('#c-go',timeout=15000);ok(True,'sin conexión abre hasta un programa que nunca se había abierto');c.set_offline(False)
    ok(not errs,'sin errores de JavaScript '+str(errs[:3]));b.close()
print('TOTAL',R);sys.exit(1 if R['fail'] else 0)
