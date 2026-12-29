"""Dominada: logro fuera de la prueba, corregir respuestas, sesión liviana, retorno tras pausa, cuidado, banda, agarre, descanso y avisos."""
import sys,os,json,datetime
from playwright.sync_api import sync_playwright
import _abre
OUT=os.environ.get('CAPTURAS','/tmp');B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/'
R={'ok':0,'fail':0};K='tdh-primera-dominada-v2'
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
hace=lambda n:(datetime.date.today()-datetime.timedelta(days=n)).isoformat()
A={'hang':'mid','neg':'fast','days':'3','band':'si','mode':'full'};TQ={k:1 for k in A}
def W(*l): return [{'p':p,'k':k} for p,k in l]
F2=W((1,0),(1,1),(2,0),(2,1),(3,0),(3,1),(4,0))
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    def nueva(st=None,ua=UA,tab='hoy',prog='primera-dominada'):
        c=b.new_context(viewport={'width':390,'height':750},user_agent=ua,is_mobile=True,has_touch=True);g=c.new_page();g.on('pageerror',lambda e:errs.append(str(e)))
        r={'modo':'dominada','tab':tab,'pixel1':1,'estilo':'pixel','hojaAuto':False,'activos':[prog],'hojas':[],'logro':prog}
        base={'v':2,'a':A,'tq':TQ,'started':hace(20),'weeks':F2,'done':{},'notes':{},'log':{},'checks':{},'last':hace(1),'nov':'2026-12-remo'}
        g.goto(B+'version-no-existe',wait_until='commit')
        g.evaluate('([k,s,r])=>{localStorage.clear();if(s)localStorage.setItem(k,s);localStorage.setItem("tdh-templo-v1",r)}',[K if prog=='primera-dominada' else 'tdh-logro-'+prog,json.dumps({**base,**st}) if st is not None else None,json.dumps(r)])
        g.goto(B+'#/p/'+prog);g.wait_for_function('window.TDHDom&&TDHDom.ready()');g.wait_for_timeout(400);return g
    est=lambda g,k=K:json.loads(g.evaluate('k=>localStorage.getItem(k)',k))
    casi=[f'{i}-{j}' for i in range(4) for j in range(3)];CK={'1':{'c':'go','date':hace(5)},'2':{'c':'go','date':hace(1)}}
    # logro en la fase Casi
    g=nueva({'done':{k:True for k in casi},'checks':CK})
    i=g.locator('#hoy input[data-log="4-0|single"]');i.fill('1');i.press('Tab');g.wait_for_timeout(200)
    ok(g.locator('#hoy [data-meta]').count()==1,'anotar una dominada en Casi pregunta si salió completa')
    g.screenshot(path=OUT+'/r_meta.png',full_page=True)
    i.fill('0');i.press('Tab');ok(g.locator('#hoy [data-meta]').count()==0,'con cero no pregunta')
    i.fill('1');i.press('Tab');g.tap('#hoy [data-logro]');g.wait_for_selector('#qed:not([hidden]) [data-cert]');g.wait_for_timeout(300);g.screenshot(path=OUT+'/r_qed.png')
    s=est(g);ok(s['qed']==hace(0) and s['done'].get('4-0') is True,'se celebra ahí mismo y la sesión cuenta')
    # logro en la prueba desde Hoy
    g=nueva({'weeks':W((3,0),(3,1),(4,0)),'done':{f'{i}-{j}':True for i in range(2) for j in range(3)},'checks':{'3':{'c':'go','date':hace(1)}},'sel':0})
    g.tap('#win');g.wait_for_timeout(300);ok('2-0' in est(g)['done'],'en la prueba, la sesión del logro queda hecha')
    g=nueva({'done':{}, 'weeks':W((0,0),(1,0),(4,0))},prog='de-1-a-5')
    g.evaluate("TDHApp.setTab('programa');TDHDom.refresh()");d=g.locator('#week input[data-log$="|dom"]')
    g.tap('#weeks button[data-w="1"]');d=g.locator('#week input[data-log="1-0|dom"]');d.fill('4');d.press('Tab');x=g.locator('[data-meta]').count();d.fill('5');d.press('Tab');ok(x==0 and g.locator('[data-meta]').count()==1,'en el corolario pregunta recién con cinco')
    # empezar sin responder y corregir
    g=nueva(None,tab='programa');i=g.locator('input[data-log="0-0|neg"]');i.fill('4');i.press('Tab');g.wait_for_timeout(200)
    g.check('input[data-id="0-0"]');g.tap('#qs button[data-k="hang"][data-v="<10"]');s=est(g)
    ok(len(s['weeks'])==9 and s['log']['0-0']['neg']==4 and s['done'].get('0-0'),'corregir el punto de partida rehace el plan sin perder lo anotado')
    for k,v in A.items():
        if k!='hang': g.tap(f'#qs button[data-k="{k}"][data-v="{v}"]')
    ok(g.locator('#qs button').first.is_disabled(),'con todo respondido, quedan fijas');g.tap('#qedit');ok(g.locator('#qs button').first.is_enabled(),'«Cambiar mis respuestas» las reabre')
    g=nueva({'done':{f'0-{j}':True for j in range(2)},'a':{**A,'days':'2'}},tab='programa');g.tap('#qedit')
    ok(g.locator('#qs button[data-k="hang"]').first.is_disabled(),'más adelante el punto de partida ya no se toca')
    g.tap('#qs button[data-k="days"][data-v="3"]');g.tap('#qok');pr=g.evaluate('TDHDom.progress()');ok(pr['week']==2 and pr['t']==2+5*3+2,'cambiar los días no reabre las semanas hechas')
    # liviana
    t=g.locator('#week .day').nth(2).inner_text();ok('2 × 8' in t and '2 × 3 de 4 s' in t or '2 × 8' in t,'el día liviano muestra una serie menos')
    g.tap('#weeks button[data-w="4"]');t=g.locator('#week .day').all_inner_texts();ok('Intento' in t[0] and 'Intento' not in t[2],'en Casi, el día liviano va sin intentos máximos')
    # retorno
    g=nueva({'done':{f'0-{j}':True for j in range(3)},'log':{'1-0':{'neg':6}},'last':hace(12)})
    ok('12 días' in g.inner_text('#vuelta'),'tras 12 días ofrece cómo volver');g.screenshot(path=OUT+'/r_vuelta.png',full_page=True)
    g.tap('[data-vuelta="suave"]');s=est(g);ok(s['weeks'][1]=={'p':1,'k':1,'l':1} and s['log']['2-0']['neg']==6 and len(s['weeks'])==8,'la semana suave se intercala y corre lo anotado')
    ok('semana suave' in g.inner_text('#hoy') and '3 × 3 de 4 s' in g.inner_text('#hoy .day') and g.locator('#vuelta').count()==0,'Hoy muestra la semana suave y no insiste')
    g=nueva({'done':{f'{i}-{j}':True for i in range(2) for j in range(3)},'checks':{},'last':hace(40)});g.tap('[data-vuelta="suave"]');s=est(g)
    ok(s['weeks'][2]=={'p':1,'k':1,'l':1},'tras 40 días, la semana suave es de la fase anterior')
    s['done'].update({f'2-{j}':True for j in range(3)});g.evaluate('([k,v])=>localStorage.setItem(k,v)',[K,json.dumps(s)]);g.reload();g.wait_for_timeout(700);ok(g.locator('#chkp').count()==1,'después de la semana suave viene el chequeo pendiente')
    g=nueva({'done':{f'0-{j}':True for j in range(3)},'last':hace(12)});g.tap('[data-vuelta="igual"]');ok(g.locator('#vuelta').count()==0 and len(est(g)['weeks'])==7,'seguir igual no cambia el plan')
    g=nueva({'done':{f'0-{j}':True for j in range(3)},'last':hace(4)});ok(g.locator('#vuelta').count()==0,'con 4 días no pregunta')
    # cuidado
    g=nueva({});g.tap('#hoy [data-care]');t=g.inner_text('#hoy .day');ok('Negativa' not in t and '2 × 8' in t and 'consulta' in t,'versión suave: sin negativas y con menos series');g.screenshot(path=OUT+'/r_care.png',full_page=True)
    g.tap('#hoy [data-care]');ok('Negativa' in g.inner_text('#hoy .day'),'se puede volver a la normal')
    # banda y agarre
    g=nueva({'weeks':W((2,0),(2,1),(4,0)),'done':{'0-0':True,'0-1':True},'bnd':{'0-0':'gruesa','0-1':'gruesa'}})
    ok('más delgada' in g.inner_text('#hoy .day'),'tras dos sesiones con la misma banda sugiere una más delgada')
    g.select_option('#hoy select[data-banda]','mediana');ok(est(g)['bnd']['0-2']=='mediana','la banda queda guardada')
    g.evaluate("TDHApp.setTab('programa');TDHDom.refresh()");g.tap('#qedit');g.tap('[data-agarre="supino"]');g.evaluate("TDHApp.setTab('hoy');TDHDom.refresh()");ok(g.inner_text('#hoy .day').count('Palmas hacia ti')==3,'el agarre elegido aparece en los ejercicios de barra')
    g.tap('#hoy .rest >> nth=0');g.wait_for_timeout(300);g.reload();g.wait_for_timeout(900);ok(g.locator('#timer').is_visible() and g.inner_text('#tnum').startswith('1:'),'el descanso sigue tras recargar ('+g.inner_text('#tnum')+')')
    g.tap('#tstop');g.reload();g.wait_for_timeout(700);ok(g.locator('#timer').is_hidden(),'y al cerrarlo no vuelve')
    # respaldo
    g=nueva({'done':{f'{i}-{j}':True for i in range(1) for j in range(3)}});ok(g.locator('.bk-aviso').count()==0,'con 3 sesiones no pide respaldo')
    g=nueva({'done':{**{f'0-{j}':True for j in range(3)},'1-0':True}});ok('4 sesiones' in g.inner_text('.bk-aviso'),'desde la cuarta recuerda guardar un respaldo');g.tap('[data-bk-no]');g.reload();g.wait_for_timeout(700);ok(g.locator('.bk-aviso').count()==0,'«Más tarde» la calla')
    # secciones
    g.evaluate("TDHApp.setTab('programa');TDHDom.refresh()");alt=[]
    for n in ['plan','progreso','tecnica']:
        g.tap({'plan':'#dom-tabs [data-vtab="programa"]','progreso':'#dom-tabs [data-vtab="progreso"]','tecnica':'#dom-tabs [data-vtab="programa"]'}[n]);n=='tecnica' and g.tap('#planver [data-ir-secc="tecnica"]');g.wait_for_timeout(300);alt.append(g.evaluate('document.documentElement.scrollHeight'));g.screenshot(path=OUT+f'/r_{n}.png',full_page=True)
        if g.evaluate('document.documentElement.scrollWidth')>390: ok(False,n+' se sale del ancho')
    ok(max(alt[1:])<4000,'cada sección cabe en pocas pantallas '+str(alt))
    # instalar
    for ua,txt,m in [(UA,'···','iOS 26: menciona los tres puntitos'),(UA.replace('Version/26.0','CriOS/140.0'),'arriba junto','Chrome en iPhone: arriba'),(UA.replace(' Safari/604.1',' Instagram 400.0'),'Ábrela en Safari','dentro de Instagram: manda a Safari')]:
        c=b.new_context(viewport={'width':390,'height':750},user_agent=ua,is_mobile=True,has_touch=True);g=c.new_page();g.goto(B);g.wait_for_selector('.modo');t=g.inner_text('.inst-card');ok(txt in t and 'Copiar enlace' in t,m)
        if '···'==txt: g.screenshot(path=OUT+'/r_bienv.png',full_page=True)
    ok(not errs,'sin errores de JavaScript '+str(errs[:3]));b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
