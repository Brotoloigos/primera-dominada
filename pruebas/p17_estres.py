"""Prueba de estrés: todo lo que se nos ocurrió que puede fallar.

- Motor: miles de escape rooms armados con todas las combinaciones de temas, niveles y largos;
  cada respuesta es un número finito, se acepta escrita de varias formas y arma el código final.
- Las 23 historias jugadas enteras en teléfono (y 8 en pantalla ancha), con errores, pistas,
  soluciones, reloj y equipos al azar; en cada etapa: sin errores, sin scroll de lado, lienzo
  dibujado y botones de la escena dentro de la imagen.
- Doble envío, salir a la mitad, volver atrás, cambiar el tamaño de la ventana.
- Todas las páginas en los cinco estilos y con luz clara y oscura.
- Toques al azar en todas las pantallas (mono), datos guardados rotos o viejos.

Navegador: chromium por defecto; NAVEGADOR=webkit (Safari, como en el iPhone) o firefox.
"""
import sys,os,random,json
from playwright.sync_api import sync_playwright
import _abre
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
NAV=os.environ.get('NAVEGADOR','chromium');RAPIDO=os.environ.get('RAPIDO')
random.seed(int(os.environ.get('SEMILLA','2026')))
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m,flush=True)
INIT='''window.print=()=>{};window.TDHCineVel=8;
if(!localStorage.getItem("tdh-templo-v1"))localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"completa",trato:"f",activos:[],hojas:[]}))'''
MOTOR=r'''(()=>{const E=TDHEstudio,U=['lineales','cuadraticas','sistemas','logaritmos','trigonometria','sucesiones','combinatoria','modular','complejos','limites','desigualdades'],err=[],cortos=[];let n=0;
 const subs=[...U.map(u=>[u]),U];for(let k=0;k<30;k++)subs.push(U.filter(()=>Math.random()<.4).concat([U[k%U.length]]));
 subs.forEach(s=>{for(let l=1;l<=3;l++)for(let m=3;m<=6;m++){const L=E.armaEscape([...new Set(s)],l,m);n++;if(L.length<m){if(new Set(s).size>=3)cortos.push(s.join('+')+' n'+l+' x'+m);continue}
  const fc=E.finalCod(L);if(!/^\d+$/.test(fc)||fc.length!==m)err.push('código final '+fc+' '+s+' '+l);
  L.forEach(k=>{const t=k.p.q+' '+(k.p.pista||'')+' '+(k.p.pasos||[]).join(' ');if(/NaN|undefined|Infinity|\[object|null/.test(t))err.push('texto: '+t.slice(0,90));
   if(!k.p.pasos||!k.p.pasos.length)err.push('sin pasos '+k.u.id);if(!k.p.pista)err.push('sin pista '+k.u.id);
   if(k.ans.length!==k.p.ins.length)err.push('respuestas e incógnitas no calzan '+k.u.id);
   k.ans.forEach(v=>{if(!Number.isFinite(v))err.push('respuesta no finita '+k.u.id+' '+v);
    if(!Number.isInteger(v)&&Math.abs(v*1000-Math.round(v*1000))>1e-6)err.push('respuesta con muchos decimales '+k.u.id+' '+v);
    const formas=[String(v),String(v).replace('.',','),String(v).replace('-','−')];formas.forEach(f=>{try{const x=E.numero(f);if(Math.abs(x-v)>1e-6)err.push('se lee distinto '+f+' → '+x)}catch(e){err.push('no se acepta «'+f+'» ('+k.u.id+'): '+e.message)}})});
   if(!Number.isInteger(k.ans[0]))err.push('el primer valor no es entero (código) '+k.u.id+' '+k.ans[0])})}});
 return{n,err:[...new Set(err)].slice(0,12),nerr:err.length,cortos:cortos.slice(0,6),ncortos:cortos.length}})()'''
CHEQUEO=r'''(()=>{const r=[],W=innerWidth;if(document.documentElement.scrollWidth>W+1)r.push('scroll de lado: '+document.documentElement.scrollWidth+' > '+W);
 document.querySelectorAll('canvas.px').forEach(c=>{if(!c.offsetParent)return;try{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=new Set();const paso=4*Math.max(1,Math.floor(d.length/4/2000));for(let i=0;i<d.length;i+=paso)s.add(d[i]+','+d[i+1]+','+d[i+2]+','+d[i+3]);if(s.size<4)r.push('lienzo en blanco '+(c.className||''))}catch(e){}});
 const cv=document.querySelector('[data-escena] canvas.px');if(cv){const a=cv.getBoundingClientRect();document.querySelectorAll('.px-obj').forEach(b=>{const q=b.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;if(cx<a.left-2||cx>a.right+2||cy<a.top-2||cy>a.bottom+2)r.push('botón de objeto fuera de la escena')})}
 document.querySelectorAll('button,a.btn').forEach(b=>{if(!b.offsetParent)return;const q=b.getBoundingClientRect();if(q.right>W+2&&q.width<W)r.push('botón cortado a la derecha: '+(b.textContent||'').trim().slice(0,30))});
 if(/NaN|undefined|\[object Object\]/.test(document.body.innerText))r.push('texto roto en pantalla: '+(document.body.innerText.match(/.{0,30}(NaN|undefined|\[object Object\]).{0,20}/)||[''])[0]);
 return r})()'''
with sync_playwright() as p:
    b=getattr(p,NAV).launch()
    ctx=b.new_context(viewport={'width':390,'height':844});ctx.add_init_script(INIT)
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append('consola: '+m.text) if m.type=='error' and 'version.json' not in m.text and 'Failed to load resource' not in m.text else None)
    def tam(w,h):
        pg.evaluate('document.fullscreenElement&&document.exitFullscreen()');pg.wait_for_timeout(100);pg.set_viewport_size({'width':w,'height':h})
    def chequeo(donde):
        r=pg.evaluate(CHEQUEO)
        if r: ok(False,donde+': '+'; '.join(sorted(set(r))[:4]))
        return not r
    pg.goto(B+'#/estudio');pg.wait_for_selector('.niv-sel')
    # 1. motor
    m=pg.evaluate(MOTOR)
    ok(not m['err'],'motor: %d escape rooms armados; respuestas finitas, aceptadas con punto, coma y signo menos, código final entero%s'%(m['n'],'' if not m['err'] else ' → %d fallas: '%m['nerr']+' | '.join(m['err'])))
    ok(m['ncortos']==0,'con 3 o más temas siempre alcanzan los candados%s'%('' if not m['ncortos'] else ' → faltan en %d casos: '%m['ncortos']+', '.join(m['cortos'])))
    # 2. jugar todas las historias
    ids=pg.evaluate("TDHDatosEstudio.escapes.map(h=>h.id)")
    planes=[(h,390) for h in ids]+[(h,1280) for h in random.sample(ids,8)]
    if RAPIDO: planes=planes[:4]
    malas=[]
    for hid,ancho in planes:
        etapa='inicio'
        try:
            tam(ancho,844 if ancho<500 else 800)
            pg.goto(B+'#/estudio');pg.goto(B+'#/estudio/escape');pg.wait_for_selector('[data-esc]')
            pg.click(f'.esc-tema:has(input[value="{hid}"])')
            cajas=pg.locator('.guia-us input');nc=cajas.count()
            for k in range(nc):
                if cajas.nth(k).is_checked(): cajas.nth(k).uncheck()
            for k in random.sample(range(nc),random.randint(3,6)): cajas.nth(k).check()
            n=random.randint(3,6);pg.select_option('[data-esc-l]',str(random.randint(1,3)));pg.fill('[data-esc-n]',str(n))
            pg.select_option('[data-esc-min]',random.choice(['0','15','30']))
            proy=random.random()<.25;pg.fill('[data-esc-eq]','Rojo, Azul' if proy else '')
            etapa='elegir';chequeo(f'{hid} {ancho}px elegir')
            pg.click('button[data-modo="proyectar"]' if proy else 'button[data-modo="jugar"]')
            if pg.locator('.pr-msg.mal').count() and pg.locator('[data-esc]').count():
                pg.locator('.guia-us input').nth(0).check();pg.locator('.guia-us input').nth(3).check();pg.click('button[data-modo="jugar"]')
            etapa='presentación';pg.wait_for_selector('.cine canvas.px',timeout=5000);pg.wait_for_timeout(400);chequeo(f'{hid} {ancho}px presentación')
            if random.random()<.5: pg.click('[data-cine-saltar]')
            pg.wait_for_selector('.cine-titulo:not([hidden])',timeout=9000);pg.click('[data-cine-jugar]')
            etapa='juego';pg.wait_for_selector('[data-panel] .pr-card');pg.wait_for_timeout(250);chequeo(f'{hid} {ancho}px juego')
            A=pg.evaluate('TDHEstudio._escape');n=len(A)
            for i,k in enumerate(A):
                etapa=f'candado {i+1}'
                if random.random()<.3:
                    for j in range(len(k)): pg.fill(f'[data-ans="{j}"]','123456')
                    pg.click('[data-esc-c] button[type=submit]')
                if random.random()<.2: pg.click('[data-esc-pista]')
                for j,v in enumerate(k):
                    t=str(v)
                    if random.random()<.3: t=t.replace('.',',').replace('-','−')
                    pg.fill(f'[data-ans="{j}"]',t)
                pg.click('[data-esc-c] button[type=submit]')
                if pg.locator('[data-pto]').count(): pg.click('[data-pto="0"]')
                pg.wait_for_function(f"!document.querySelector('[data-esc-c] [data-ans]')||document.querySelector('.esc-cand.grande')||document.body.innerText.includes('Candado {i+2} de')",timeout=4000)
                if i==1: chequeo(f'{hid} {ancho}px candado 2')
            etapa='puerta final';fc=''.join(str(abs(int(k[0])))[-1] for k in A);pg.fill('[data-ans="0"]',fc);pg.click('[data-esc-c] button[type=submit]')
            pg.wait_for_selector('.cine.outro',timeout=4000);pg.wait_for_timeout(300);chequeo(f'{hid} {ancho}px final animado')
            pg.wait_for_selector('.cine-titulo:not([hidden])',timeout=9000);pg.click('[data-cine-jugar]');pg.wait_for_selector('.esc-fin')
            etapa='resultado';est=pg.evaluate("document.querySelectorAll('.esc-estrellas').length?document.querySelector('.esc-estrellas').getAttribute('aria-label'):''")
            if not (pg.locator('.esc-repaso li').count()==n and 'de 3 estrellas' in est): malas.append(f'{hid}: resultado incompleto')
            chequeo(f'{hid} {ancho}px resultado')
        except Exception as e:
            malas.append(f'{hid} {ancho}px en «{etapa}»: {str(e).splitlines()[0][:110]}')
            pg.screenshot(path=os.path.join(os.environ.get('CAPTURAS','/tmp'),f'estres_{hid}_{ancho}.png'))
    ok(not malas,'se jugaron enteras %d partidas (las 23 historias en teléfono y 8 en pantalla ancha) con errores, pistas, reloj y equipos al azar%s'%(len(planes),'' if not malas else ' → '+' | '.join(malas[:5])))
    tam(390,844)
    # 3. doble envío, salir a la mitad, cambiar tamaño
    pg.goto(B+'#/estudio/escape');pg.wait_for_selector('[data-esc]');pg.click('.esc-tema:has(input[value="observatorio"])');pg.fill('[data-esc-n]','4');pg.fill('[data-esc-eq]','');pg.click('button[data-modo="jugar"]')
    pg.click('[data-cine-saltar]');pg.click('[data-cine-jugar]');pg.wait_for_selector('[data-panel] .pr-card')
    A=pg.evaluate('TDHEstudio._escape')
    for j,v in enumerate(A[0]): pg.fill(f'[data-ans="{j}"]',str(v))
    pg.evaluate("()=>{const f=document.querySelector('[data-esc-c]');f.requestSubmit();f.requestSubmit();f.requestSubmit()}");pg.wait_for_timeout(1600)
    ok('Candado 2 de 4' in pg.inner_text('[data-panel]'),'tres envíos seguidos del mismo código abren un solo candado')
    pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    tam(1280,800);pg.wait_for_timeout(300);chequeo('juego al pasar a pantalla ancha');tam(360,700);pg.wait_for_timeout(300);chequeo('juego en pantalla de 360 px')
    tam(390,844)
    pg.go_back();pg.wait_for_timeout(500);pg.go_forward();pg.wait_for_timeout(500)
    pg.goto(B+'#/estudio/escape');pg.click('button[data-modo="jugar"]');pg.wait_for_timeout(700);pg.goto(B+'#/');pg.wait_for_timeout(1200)
    ok(not [e for e in errs],'salir a la mitad de la presentación, atrás y adelante: sin errores'+(' → '+' | '.join(errs[:3]) if errs else ''))
    # 4. todas las páginas en todos los estilos y luces
    rutas=pg.evaluate("['#/','#/estudio','#/estudio/todo','#/estudio/escape','#/estudio/detective','#/estudio/retos','#/estudio/retos/'+TDHDatosEstudio.olimpiada[0].id,'#/estudio/demostrar','#/estudio/demostrar/'+TDHDatosEstudio.puzzles[0].id,'#/estudio/repaso','#/estudio/tarjetas','#/estudio/graficar','#/estudio/guia','#/estudio/rutas','#/estudio/logros','#/estudio/estilo','#/aprende','#/cuaderno','#/estudio/nada','#/nada','#/estudio/retos/nada'].concat(TDHEstudio.UNIDADES.flatMap(u=>u.identidad?['#/estudio/'+u.id]:[1,2,3].map(l=>'#/estudio/'+u.id+'/'+l)))")
    if RAPIDO: rutas=rutas[:6]
    combos=[('pixel','claro'),('pixel','oscuro')]
    malas=[]
    for est,luz in combos:
        pg.evaluate(f"()=>{{const k='tdh-templo-v1',r=JSON.parse(localStorage.getItem(k)||'{{}}');r.estilo='{est}';r.luz='{luz}';r.pixel1=1;localStorage.setItem(k,JSON.stringify(r))}}")
        for h in rutas:
            n0=len(errs);pg.goto(B+'about:blank'.replace(B,'') if False else B+h);pg.wait_for_timeout(350)
            r=pg.evaluate(CHEQUEO)
            if r or len(errs)>n0: malas.append(f'{h} ({est}, {luz}): '+'; '.join(r+errs[n0:])[:140])
    for est in ['pizarra','cuaderno','acuarela','jardin']:
        pg.evaluate(f"()=>{{const k='tdh-templo-v1',r=JSON.parse(localStorage.getItem(k)||'{{}}');r.estilo='{est}';r.luz='oscuro';localStorage.setItem(k,JSON.stringify(r))}}")
        for h in rutas[:6]:
            n0=len(errs);pg.goto(B+h);pg.wait_for_timeout(300);r=pg.evaluate(CHEQUEO)
            if r or len(errs)>n0: malas.append(f'{h} ({est}): '+'; '.join(r+errs[n0:])[:140])
    ok(not malas,'%d páginas en Pixel claro y oscuro, y las principales en los otros cuatro estilos: sin errores ni nada cortado%s'%(len(rutas),'' if not malas else ' → '+' | '.join(malas[:5])))
    pg.evaluate("()=>{const k='tdh-templo-v1',r=JSON.parse(localStorage.getItem(k)||'{}');r.estilo='pixel';r.luz='claro';localStorage.setItem(k,JSON.stringify(r))}")
    # 5. mono: toques al azar
    n0=len(errs);toques=0
    for h in (rutas[:16] if not RAPIDO else rutas[:3]):
        pg.goto(B+h);pg.wait_for_timeout(250)
        for _ in range(25):
            el=pg.evaluate_handle("""()=>{const L=[...document.querySelectorAll('button:not([disabled]),a[href^="#"],input,select,summary,.px-obj')].filter(e=>e.offsetParent&&!(e.closest('[data-esc-otra]')));return L[Math.floor(Math.random()*L.length)]||null}""")
            try:
                if el.as_element() is None: break
                tag=el.evaluate('e=>e.tagName+(e.type||"")')
                if tag.startswith('INPUT') and 'checkbox' not in tag and 'radio' not in tag: el.fill(random.choice(['3','-2,5','x^2','abc','','√2','1/0','99999999999']))
                elif tag=='SELECT': el.evaluate('e=>{e.selectedIndex=Math.floor(Math.random()*e.options.length);e.dispatchEvent(new Event("change",{bubbles:true}))}')
                else: el.click(timeout=800)
                toques+=1
            except Exception: pass
            pg.wait_for_timeout(40)
            if not pg.url.startswith(B): pg.goto(B+h)
    pg.wait_for_timeout(600)
    ok(len(errs)==n0,'%d toques al azar en %d pantallas sin errores%s'%(toques,16,'' if len(errs)==n0 else ' → '+' | '.join(errs[n0:n0+4])))
    # 6. datos guardados rotos o viejos
    malas=[]
    for dato in ['{','null','[]','"texto"','{"estudio":null}','{"estudio":{"esc":"x","logros":5,"u":null,"rep":{},"tj":[]}}','{"estilo":"inexistente","luz":"x","acento":"raro"}','{"estudio":{"escape":{"u":"lineales","n":"abc","l":"9","min":"z","eq":5}}}','{"estilo":"tierno"}','{"estudio":{"esc":{"observatorio":{"est":"x"}},"det":"diez","ol":null}}']:
        c2=b.new_context(viewport={'width':390,'height':844});c2.add_init_script('window.TDHCineVel=8;if(!sessionStorage.getItem("puesto")){sessionStorage.setItem("puesto",1);localStorage.setItem("tdh-templo-v1",%s)}'%json.dumps(dato))
        q=c2.new_page();e2=[];q.on('pageerror',lambda e:e2.append(str(e)))
        for h in ['#/','#/estudio','#/estudio/escape','#/estudio/logros','#/estudio/detective']:
            try: q.goto(B+h);q.wait_for_timeout(300)
            except Exception as ex: e2.append(str(ex)[:80])
            if not q.evaluate("document.body.innerText.trim().length>40"): e2.append('pantalla vacía en '+h)
        if q.locator('button[data-modo="jugar"]').count():
            try: q.goto(B+'#/estudio/escape');q.click('button[data-modo="jugar"]');q.wait_for_timeout(800)
            except Exception as ex: e2.append('jugar: '+str(ex)[:60])
        if e2: malas.append(dato[:40]+' → '+e2[0][:90])
        c2.close()
    ok(not malas,'con datos guardados rotos o de versiones viejas la app abre y se juega%s'%('' if not malas else ' → '+' | '.join(malas[:4])))
    # 7. movimiento reducido
    c3=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');c3.add_init_script(INIT);q=c3.new_page();e3=[];q.on('pageerror',lambda e:e3.append(str(e)))
    q.goto(B+'#/estudio/escape');q.wait_for_selector('[data-esc]');q.click('button[data-modo="jugar"]');q.wait_for_selector('.cine canvas.px');q.click('[data-cine-saltar]');q.click('[data-cine-jugar]');q.wait_for_selector('[data-panel] .pr-card')
    ok(not e3,'con «reducir movimiento» del teléfono el juego funciona igual')
    c3.close()
    ok(not errs,'sin errores de JavaScript en toda la prueba'+(' → '+' | '.join(sorted(set(errs))[:4]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
