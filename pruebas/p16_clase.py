"""Para tu clase: detective de errores (cada caso con un solo error, comprobado con números) y escape room
(candados con códigos enteros, en pantalla e impreso)."""
import sys,os
from playwright.sync_api import sync_playwright
import _abre
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
OUT=os.environ.get('CAPTURAS','/tmp')
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
JS=r'''(()=>{const E=TDHEstudio,out={err:[],n:0,temas:new Set()};const near=(a,b)=>Math.abs(a-b)<=1e-6*(1+Math.abs(b));
 E.DETECTIVE.forEach((d,j)=>{for(let k=0;k<300;k++){const c=d.gen();out.n++;out.temas.add(d.tema);
  const txt=c.q+c.pasos.join(' ')+c.por+c.bien.join(' ');if(/NaN|undefined|Infinity|\[object/.test(txt))out.err.push('texto '+j+': '+txt.slice(0,120));
  if(!(c.mal>=0&&c.mal<c.pasos.length)||!c.bien.length||!c.por)out.err.push('estructura '+j);
  (c.ok||[]).forEach(([x,v])=>{const r=E.compilar(x)(0);if(!near(r,v))out.err.push('ok '+j+': '+x+' = '+r+' ≠ '+v)});
  if(c.mal_){const r=E.compilar(c.mal_[0])(0);if(near(r,c.mal_[1]))out.err.push('el error no es error '+j+': '+c.q)}
  if(c.deriv){const [f,d1,d2]=c.deriv.map(s=>E.compilar(s));let distinto=false;for(let x=-1.9;x<2;x+=.37){const h=1e-5,n=(f(x+h)-f(x-h))/(2*h);if(Math.abs(n-d1(x))>1e-4*(1+Math.abs(n)))out.err.push('derivada correcta mal '+j+' en '+x);if(Math.abs(n-d2(x))>1e-3*(1+Math.abs(n)))distinto=true}if(!distinto)out.err.push('la derivada del alumno no está mal '+j)}
  if(!c.ok&&!c.deriv)out.err.push('sin comprobación '+j)}});
 ['observatorio','biblioteca','maquina'].forEach(()=>{for(let l=1;l<=3;l++){const L=E.armaEscape(['lineales','sistemas','logaritmos','sucesiones','combinatoria','modular'],l,6);if(L.length!==6)out.err.push('escape nivel '+l+': '+L.length+' candados');L.forEach(k=>{if(!k.ans.every(Number.isInteger))out.err.push('código no entero '+k.p.q)});if(E.finalCod(L).length!==6)out.err.push('código final')}});
 out.temas=[...out.temas];
 const H=window.TDHDatosEstudio.escapes;out.hist=H.length;out.lit=H.filter(h=>h.grupo==='lit').length;H.forEach(h=>{E.armaEscena(h);const S=E.ESCENAS[h.id],C=E.CINE[h.id];if(!S||!C){out.err.push('sin escena o presentación: '+h.id);return}if(h.caps.length!==6||S.obj.length<6)out.err.push('capítulos u objetos: '+h.id);S.obj.forEach(o=>{if(!E.ICON[o.ic])out.err.push('ícono '+o.ic+' en '+h.id)});const fin=C.pasos[C.pasos.length-1].t;if(fin>10000)out.err.push('presentación de '+fin+' ms: '+h.id);if(!C.pasos.some(p=>p.on&&p.on.includes('nota')&&/«[^»]+»/.test(p.sub)))out.err.push('sin frase: '+h.id);if(/undefined|NaN/.test(JSON.stringify(h)+S.fondo))out.err.push('texto raro: '+h.id)});
 return out})()'''
with sync_playwright() as p:
    b=getattr(p,os.environ.get('NAVEGADOR','chromium')).launch();pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script('if(!localStorage.getItem("tdh-templo-v1"))localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"completa",estilo:"jardin",trato:"f",activos:[],hojas:[]}))')
    pg.goto(B+'#/estudio');pg.wait_for_selector('.niv-sel')
    ok(pg.locator('a.esc-hero').count()==1 and pg.locator('a.esc-hero canvas[data-sala]').count()==1 and pg.evaluate('''()=>{const a=document.querySelector('a.esc-hero'),b=document.querySelector('.niv-sel');return !!(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)}'''),'el escape room es lo primero en Estudia, con una escena y su botón')
    pg.screenshot(path=OUT+'/c_estudia.png')
    ok(pg.locator('a.ap-card[href="#/estudio/escape"]').count()==1 and pg.locator('a.ap-card[href="#/estudio/detective"]').count()==1,'Estudia tiene «Para tu clase» con escape room y detective de errores')
    r=pg.evaluate(JS)
    ok(not r['err'],'detective: %d casos generados, cada error comprobado con números (y derivadas con derivada numérica)%s'%(r['n'],'' if not r['err'] else ' → '+' | '.join(r['err'][:5])))
    ok(r['lit']==20 and r['hist']==23,'23 historias de escape room, 20 inspiradas en la literatura, cada una con escena y presentación de 10 segundos o menos')
    ok(len(r['temas'])>=8,'casos de %d temas: %s'%(len(r['temas']),', '.join(r['temas'])))
    # detective en pantalla
    pg.goto(B+'#/estudio/detective');pg.wait_for_selector('[data-det-p]')
    pg.click('[data-det-t="Probabilidad"]');ok('Probabilidad' in pg.inner_text('[data-det] .note'),'el filtro de temas trae un caso del tema elegido')
    mal=pg.evaluate(r'''()=>{const t=[...document.querySelectorAll('[data-det-p]')].map(b=>b.textContent);return t.findIndex(s=>/ \+ \d+\/6 =/.test(s))}''')
    otro=0 if mal!=0 else 1
    pg.click(f'[data-det-p="{otro}"]');ok(pg.locator('.pr-msg.mal').count()==1,'tocar un paso correcto avisa que siga buscando')
    pg.click(f'[data-det-p="{mal}"]');piensa=pg.locator('.det-piensa').is_visible() and not pg.locator('[data-det] .pr-sol').is_visible()
    pg.click('[data-det-exp]');ok(piensa and pg.locator('.pr-msg.bien').count()==1 and pg.locator('[data-det] .pr-sol').is_visible(),'tocar el paso con error lo confirma, pide pensar por qué y después muestra la explicación y cómo debió ser')
    pg.screenshot(path=OUT+'/c_detective.png',full_page=True)
    pg.click('[data-det-t="Todos"]');pg.click('details.est-teo summary');pg.fill('[data-det-n]','6');pg.click('[data-det-hoja] button[type=submit]');pg.wait_for_selector('.hoja')
    ok(pg.locator('.hoja').first.locator('.hoja-ej > li').count()==6 and pg.locator('.hoja.pauta .hoja-ej > li').count()==6,'hoja imprimible de 6 casos con pauta')
    # escape room en pantalla
    pg.goto(B+'#/estudio/escape');pg.wait_for_selector('[data-esc]')
    ok(pg.locator('.esc-tema').count()==23 and pg.locator('.esc-grupo').count()==2,'23 historias para elegir, en dos grupos')
    mini=pg.evaluate('''()=>[...document.querySelectorAll('[data-mini]')].filter(c=>{const d=c.getContext('2d').getImageData(0,0,160,100).data;let n=new Set();for(let i=0;i<d.length;i+=40)n.add(d[i]+','+d[i+1]+','+d[i+2]);return n.size>6}).length''')
    ok(mini==23 and pg.locator('.esc-ir').count()==1,'cada historia tiene su miniatura dibujada (%d de 23) y la barra para jugar queda a la vista'%mini)
    pg.evaluate('window.TDHCineVel=8')
    pg.click('.esc-tema:has(input[value="biblioteca"])');pg.fill('[data-esc-n]','4');pg.select_option('[data-esc-min]','20');pg.click('button[data-modo="jugar"]');pg.wait_for_selector('.cine canvas.px')
    ok(pg.locator('.cine-sub').inner_text()!='','al jugar parte una presentación animada con la protagonista y subtítulos')
    pg.wait_for_selector('.cine-titulo:not([hidden])',timeout=8000);ok(pg.locator('.cine.candados.nota').count()==1 and pg.inner_text('.cine-nota')!='','la presentación cuenta la historia hasta los candados y termina en la portada')
    pg.click('[data-cine-otra]');pg.wait_for_timeout(200);pg.click('[data-cine-saltar]');ok(pg.locator('.cine-titulo:not([hidden])').count()==1,'«Saltar» va directo a la portada')
    pg.click('[data-cine-jugar]');pg.wait_for_selector('[data-panel] .pr-card')
    ok('Hipatia' in pg.inner_text('#v-app') and pg.locator('[data-escena] canvas.px').count()==1 and pg.locator('.px-obj').count()==4 and pg.locator('.px-obj.meta').count()==1 and pg.locator('.px-etq').count()==1,'empieza la historia: escena con 4 objetos con candado y la puerta final')
    ok(pg.inner_text('.esc-reloj') in ('20:00','19:59','19:58'),'con reloj de 20 minutos el tiempo corre hacia atrás (%s)'%pg.inner_text('.esc-reloj'))
    pg.fill('[data-ans="0"]','99999');pg.click('[data-esc-c] button[type=submit]');ok(pg.locator('.pr-msg.mal').count()==1,'un código equivocado no abre')
    sol0=pg.locator('[data-esc-sol]').is_visible()
    for _ in range(2): pg.click('[data-esc-c] button[type=submit]');pg.wait_for_timeout(50)
    ok(not sol0 and pg.locator('[data-esc-pista].llama').count()==1 and pg.locator('[data-esc-sol]').is_visible(),'tras dos intentos fallidos se destaca la pista y tras tres se ofrece ver cómo se resuelve')
    pg.click('[data-esc-sol]');ok(pg.locator('.pr-sol').is_visible() and pg.locator('.pr-sol li').count()>=1,'«Ver cómo se resuelve» muestra los pasos')
    A=pg.evaluate('TDHEstudio._escape')
    for k in A:
        for j,v in enumerate(k): pg.fill(f'[data-ans="{j}"]',str(v))
        pg.click('[data-esc-c] button[type=submit]');pg.wait_for_timeout(1100)
    ok('La puerta final' in pg.inner_text('#v-app') and pg.locator('.px-obj.ok').count()==4 and pg.locator('.esc-item').count()==4,'los cuatro candados se abren con sus códigos y dejan objetos en el inventario')
    fc=''.join(str(abs(k[0]))[-1] for k in A);pg.fill('[data-ans="0"]',fc);pg.click('[data-esc-c] button[type=submit]');pg.wait_for_selector('.cine.outro')
    ok(pg.locator('.cine.outro canvas.px').count()==1,'al abrir la puerta final corre el final animado')
    pg.wait_for_selector('.cine-titulo:not([hidden])',timeout=8000);pg.click('[data-cine-jugar]');pg.wait_for_selector('.esc-fin')
    ok('Escaparon' in pg.inner_text('#v-app') and 'Tiempo:' in pg.inner_text('#v-app'),'el candado final (último dígito de cada código) abre la puerta')
    ok(pg.locator('.esc-estrellas').count()==1 and pg.locator('[data-escena] canvas.px').count()==1,'la puerta final se abre y hay estrellas según las pistas y errores')
    ok(pg.locator('.esc-repaso li').count()==4 and 'intentos fallidos' in pg.text_content('.esc-repaso'),'al final se pueden repasar los 4 problemas con su solución y los intentos fallidos')
    pg.screenshot(path=OUT+'/c_escape.png',full_page=True)
    # escape room impreso
    pg.click('[data-esc-otra]');pg.wait_for_selector('[data-esc]');pg.fill('[data-esc-n]','5');pg.click('button[data-modo="imprimir"]');pg.wait_for_selector('.hoja')
    ok(pg.locator('.hoja').count()==8 and 'Código final' in pg.inner_text('.hoja.pauta'),'versión impresa: portada, 5 candados, candado final y pauta')
    pg.emulate_media(media='print');pg.screenshot(path=OUT+'/c_escape_impreso.png',full_page=True);pg.emulate_media(media='screen')
    lg=pg.evaluate("Object.keys((JSON.parse(localStorage.getItem('tdh-templo-v1')||'{}').estudio||{}).logros||{})")
    ok('fuga1' in lg,'escapar gana el logro «Primera fuga» (%s)'%','.join(lg))
    pg.goto(B+'#/estudio/logros');pg.wait_for_selector('.logro')
    ok(pg.locator('.logro').count()==12 and pg.locator('.logro.ok').count()>=1,'la página de logros muestra las 12 medallas y las ganadas')
    a=pg.get_attribute('[data-sonido]','aria-pressed');pg.click('[data-sonido]');b2=pg.get_attribute('[data-sonido]','aria-pressed')
    ok(a=='true' and b2=='false','el sonido se puede apagar')
    pg.goto(B+'#/estudio');pg.wait_for_timeout(400)
    ok(pg.get_attribute('html','data-estilo')=='pixel' and 'url(' in pg.evaluate("getComputedStyle(document.querySelector('.board')).backgroundImage"),'la app entera usa el estilo pixel, con paisaje en la franja de arriba')
    pg.goto(B+'#/estudio/estilo');pg.wait_for_selector('.gal');pg.wait_for_timeout(300)
    ok(pg.locator('.gal-c').count()>=60,'la galería de diseño muestra personajes, objetos, escenas, portadas y medallas (%d dibujos)'%pg.locator('.gal-c').count())
    pg.goto(B+'#/estudio/escape');pg.wait_for_selector('[data-esc]');pg.click('.esc-tema:has(input[value="castillo"])');pg.fill('[data-esc-n]','3');pg.fill('[data-esc-eq]','Rojo, Azul');pg.click('button[data-modo="proyectar"]')
    pg.wait_for_selector('[data-cine-saltar]');pg.click('[data-cine-saltar]');pg.click('[data-cine-jugar]');pg.wait_for_selector('.esc-proy [data-panel] .pr-card')
    A=pg.evaluate('TDHEstudio._escape')
    for j,v in enumerate(A[0]): pg.fill(f'[data-ans="{j}"]',str(v))
    pg.click('[data-esc-c] button[type=submit]');pg.wait_for_selector('[data-pto]');pg.click('[data-pto="1"]');pg.wait_for_timeout(300)
    ok('Azul 1' in pg.inner_text('[data-eq]') and 'Candado 2' in pg.inner_text('[data-panel]'),'al proyectar, cada candado abierto se anota al equipo que lo abrió primero')
    ok(not errs,'sin errores de JavaScript'+(' '+str(errs[:2]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
