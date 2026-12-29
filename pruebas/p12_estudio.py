"""Estudio: el evaluador de expresiones, las identidades y cientos de ejercicios generados, comprobados reemplazando la respuesta."""
import sys,os
from playwright.sync_api import sync_playwright
import _abre
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
OUT=os.environ.get('CAPTURAS','/tmp')
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)
JS=r'''(()=>{const E=TDHEstudio,out={err:[],n:0};
 const num=s=>E.numero(s);
 const casos=[['√3/2',Math.sqrt(3)/2],['1/2',.5],['0,5',.5],['-√2/2',-Math.SQRT2/2],['(−1 + √5)/2',(Math.sqrt(5)-1)/2],['1.024',1024],['2,5',2.5],['3π/4',3*Math.PI/4],['raiz(2)',Math.SQRT2],['2^10',1024],['10.000',10000],['0.125',.125],['1/6',1/6],['sen(π/6)',.5]];
 casos.forEach(([s,v])=>{try{const r=num(s);if(Math.abs(r-v)>1e-9)out.err.push('evaluador '+s+' = '+r)}catch(e){out.err.push('evaluador '+s+': '+e.message)}});
 E.IDENT.forEach(d=>{const r=E.iguales(d.l,d.r);if(r.ok!==true)out.err.push('identidad '+d.id)});
 [['sen(x)^2','cos(x)^2'],['sen(2x)','2sen(x)'],['tan(x)','sen(x)']].forEach(([l,r])=>{if(E.iguales(l,r).ok!==false)out.err.push('no-identidad aceptada '+l)});
 if(E.iguales('sen²x','1-cos²x').ok!==true)out.err.push('notación sen²x');
 const ecu=q=>{const m=q.replace(/^Resuelve: /,'').replace(/\. Puedes.*$/,'').split('=');return x=>E.compilar(m[0])(x)-E.compilar(m[1])(x)};
 E.UNIDADES.filter(u=>u.gen&&!u.grupo).forEach(u=>{for(let l=1;l<=3;l++)for(let k=0;k<300;k++){let p;try{p=u.gen(l)}catch(e){out.err.push(u.id+l+' lanza '+e.message);continue}out.n++;
  if(!p.ans.every(Number.isFinite))out.err.push(u.id+l+' respuesta no finita: '+p.q);
  if(p.ins.length!==p.ans.length)out.err.push(u.id+l+' entradas');
  if(/NaN|undefined|Infinity/.test(p.q+p.pasos.join(' ')+p.pista))out.err.push(u.id+l+' texto: '+p.q);
  if((u.id==='lineales'||u.id==='cuadraticas')&&/^Resuelve: [^\n]*=/.test(p.q)){const f=ecu(p.q);p.ans.forEach(x=>{if(Math.abs(f(x))>1e-6)out.err.push(u.id+l+' no cumple: '+p.q+' con '+x)})}
  if(u.id==='cuadraticas'&&Math.abs(p.ans[0]-p.ans[1])<1e-9)out.err.push('raíces repetidas '+p.q);

  const S=t=>t.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/(\d)\.(?=\d{3})/g,'$1').replace(/−/g,'-');
  const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6)*(1+Math.abs(b));
  if(u.id==='logaritmos'){let m;const q=S(p.q);
   if(m=q.match(/^Calcula: log(\d+)\((\d+)\)/)){if(!near((+m[1])**p.ans[0],+m[2]))out.err.push('log '+p.q)}
   else if(m=q.match(/^Resuelve: (\d+)ˣ = (\d+)/)){if(!near((+m[1])**p.ans[0],+m[2]))out.err.push('exp '+p.q)}
   else if(m=q.match(/^Resuelve: (\d+)\^\(x ([+−-]) (\d+)\) = (\d+)/)){const k=(m[2]==='+'?1:-1)*m[3];if(!near((+m[1])**(p.ans[0]+k),+m[4]))out.err.push('exp2 '+p.q)}
   else if(m=q.match(/^Resuelve: log(\d+)\(x\) = (\d+)/)){if(!near(Math.log(p.ans[0])/Math.log(+m[1]),+m[2]))out.err.push('logx '+p.q)}
   else if(m=q.match(/^Resuelve: log2\(x\) \+ log2\(x [−-] (\d+)\) = (\d+)/)){const x=p.ans[0];if(!(x-m[1]>0)||!near(Math.log2(x)+Math.log2(x-m[1]),+m[2]))out.err.push('logsum '+p.q)}
   else out.err.push('log sin revisar: '+p.q)}
  if(u.id==='trigonometria'){let m;const F={sen:Math.sin,cos:Math.cos,tan:Math.tan},rad=a=>a*Math.PI/180;
   if(m=p.q.match(/valor exacto de (sen|cos|tan)[ (](\d+)°/)){if(!near(F[m[1]](rad(+m[2])),p.ans[0],1e-9))out.err.push('exacto '+p.q)}
   else if(m=p.q.match(/valor exacto de (sen|cos|tan)\(([^)]+)\)/)){const a=E.numero(m[2]);if(!near(F[m[1]](a),p.ans[0],1e-9))out.err.push('exacto rad '+p.q)}
   else if(m=p.q.match(/hipotenusa mide (\d+) cm y un ángulo agudo mide (\d+)°/)){if(Math.abs(m[1]*Math.sin(rad(+m[2]))-p.ans[0])>0.006)out.err.push('triángulo '+p.q)}
   else if(m=p.q.match(/tales que (sen|cos|tan) x = ([^.]+)\./)){const v=E.numero(m[2]);p.ans.forEach(a=>{if(a<0||a>=360||!near(F[m[1]](rad(a)),v,1e-9))out.err.push('ecuación trig '+p.q+' '+a)});
     const todas=[];for(let a=0;a<360;a+=1)if(near(F[m[1]](rad(a)),v,1e-9))todas.push(a);if(todas.length!==2)out.err.push('ecuación trig con '+todas.length+' soluciones: '+p.q)}
   else out.err.push('trig sin revisar: '+p.q)}
  if(u.id==='sucesiones'){let m;const q=S(p.q);
   if(m=q.match(/a1 = ([−-]?\d+) y la diferencia es d = ([−-]?\d+)\. Calcula a(\d+)/)){const a=+m[1].replace('−','-'),d=+m[2].replace('−','-'),n=+m[3];if(a+(n-1)*d!==p.ans[0])out.err.push('aritm '+p.q)}
   else if(m=q.match(/primeros (\d+) términos de la progresión ([−-]?\d+), ([−-]?\d+),/)){const n=+m[1],a=+m[2].replace('−','-'),d=+m[3].replace('−','-')-a;let s=0;for(let i=0;i<n;i++)s+=a+i*d;if(s!==p.ans[0])out.err.push('suma '+p.q)}
   else if(m=q.match(/primeros (\d+) términos de la progresión geométrica ([−-]?\d+), ([−-]?\d+),/)){const n=+m[1],a=+m[2].replace('−','-'),r=(+m[3].replace('−','-'))/a;let s=0,t=a;for(let i=0;i<n;i++){s+=t;t*=r}if(s!==p.ans[0])out.err.push('geom '+p.q)}
   else out.err.push('sucesión sin revisar: '+p.q)}
  if(u.id==='probabilidad'){let m;
   if(m=p.q.match(/sacar (un número par|un número mayor que 4|un múltiplo de 3|un número primo|un 6|un número menor que 3)/)){const T={'un número par':x=>x%2===0,'un número mayor que 4':x=>x>4,'un múltiplo de 3':x=>x%3===0,'un número primo':x=>[2,3,5].includes(x),'un 6':x=>x===6,'un número menor que 3':x=>x<3}[m[1]];let c=0;for(let x=1;x<=6;x++)if(T(x))c++;if(!near(c/6,p.ans[0]))out.err.push('dado '+p.q)}
   else if(m=p.q.match(/suma sea (\d+)/)){let c=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===+m[1])c++;if(!near(c/36,p.ans[0]))out.err.push('dos dados '+p.q)}
   else if(m=p.q.match(/tiene (\d+) bolitas rojas y (\d+) azules/)){const r=+m[1],z=+m[2];let c=0,tot=0;for(let i=0;i<r+z;i++)for(let j=0;j<r+z;j++)if(i!==j){tot++;if(i<r&&j<r)c++}if(!near(c/tot,p.ans[0]))out.err.push('urna '+p.q)}
   else out.err.push('prob sin revisar: '+p.q)}
  if(u.id==='sistemas'){const L=p.q.split('\n').slice(1);L.forEach(e=>{const [a,b]=e.split('=');let g;try{g=E.compilar(a.replace(/y/g,'('+p.ans[1]+')'))}catch(e){out.err.push('sistema ilegible '+e.message+': '+a);return}if(Math.abs(g(p.ans[0])-E.numero(b))>1e-6)out.err.push('sistema no cumple '+e)})}
 }});
 return out})()'''
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script('localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"completa",estilo:"jardin",trato:"f",nombre:"Valentina",activos:[],hojas:[],tab:"programa"}))')
    pg.goto(B+'#/aprende');pg.wait_for_selector('.est-banner')
    ok(pg.locator('.est-banner').count()==1,'Aprende invita a Estudio')
    r=pg.evaluate(JS)
    ok(not r['err'],'motor: %d ejercicios generados y comprobados, evaluador e identidades sin errores%s'%(r['n'],'' if not r['err'] else ' → '+'; '.join(r['err'][:6])))
    pg.click('.est-banner');pg.wait_for_selector('.niv-sel');pg.goto(B+'#/estudio/todo');pg.wait_for_selector('.ap-cards')
    ok(all(pg.locator('a.ap-card[href="#/estudio/%s"]'%u).count()==1 for u in ['lineales','cuadraticas','sistemas','logaritmos','trigonometria','identidades','sucesiones','probabilidad']),'las 8 unidades escolares siguen en Estudio')
    pg.click('a.ap-card[href="#/estudio/cuadraticas"]');pg.wait_for_selector('.pr-card')
    # resolver bien con las respuestas del motor
    pg.screenshot(path=OUT+'/e_cuadratica.png',full_page=True)
    pg.fill('[data-ans="0"]','1000');pg.fill('[data-ans="1"]','1000');pg.click('.pr-in button[type=submit]')
    ok('Todavía no' in pg.inner_text('.pr-msg'),'una respuesta errónea recibe ánimo, no un error')
    pg.click('[data-pr-pista]');ok(pg.locator('.pr-card .pr-pista').is_visible(),'la pista se muestra al pedirla')
    pg.click('[data-pr-otro]');pg.wait_for_timeout(100)
    q=pg.inner_text('.pr-q');import re
    m=re.search(r'Resuelve: (.*) = 0',q)
    sol=pg.evaluate('''q=>{const f=TDHEstudio.compilar(q);const r=[];for(let x=-20;x<=20;x++)if(Math.abs(f(x))<1e-9)r.push(x);return r}''',m.group(1))
    pg.fill('[data-ans="0"]',str(sol[-1]));pg.fill('[data-ans="1"]',str(sol[0]));pg.click('.pr-in button[type=submit]')
    ok(pg.locator('.pr-msg.bien').count()==1 and pg.locator('.pr-card .pr-sol').is_visible(),'respuesta correcta (en cualquier orden): felicita y muestra la solución')
    ok('Resueltos: 1' in pg.inner_text('.pr-marc'),'cuenta lo resuelto')
    pg.click('[data-nivel="3"]');pg.wait_for_timeout(100);ok('raíces' in pg.inner_text('.pr-q'),'el nivel Desafío trae raíces irracionales')
    pg.goto(B+'#/estudio/trigonometria');pg.wait_for_selector('.pr-card')
    q=pg.inner_text('.pr-q');m=re.search(r'de (sen|cos|tan) (\d+)°',q)
    v={('sen','0'):'0',('sen','30'):'1/2',('sen','45'):'√2/2',('sen','60'):'√3/2',('sen','90'):'1',('cos','0'):'1',('cos','30'):'√3/2',('cos','45'):'√2/2',('cos','60'):'1/2',('cos','90'):'0',('tan','0'):'0',('tan','30'):'√3/3',('tan','45'):'1',('tan','60'):'√3'}[(m.group(1),m.group(2))]
    pg.fill('[data-ans="0"]',v);pg.click('.pr-in button[type=submit]');ok(pg.locator('.pr-msg.bien').count()==1,'trigonometría acepta valores exactos como '+v)
    pg.goto(B+'#/estudio/identidades');pg.wait_for_selector('.ident')
    ok(pg.locator('.ident').count()==14,'14 identidades para demostrar')
    pg.locator('.ident summary').first.click();pg.locator('.ident [data-id-num]').first.click()
    ok('Coinciden' in pg.locator('.ident .pr-msg').first.inner_text(),'la comprobación numérica confirma la identidad')
    pg.locator('.ident [data-id-sol]').first.click();ok(pg.locator('.ident .pr-sol').first.is_visible(),'la demostración paso a paso se puede ver')
    pg.locator('.ident [data-id-dem]').first.check();ok(pg.locator('.ident .ident-ok').count()==1,'marcarla como demostrada deja un visto bueno')
    pg.click('.ident-libre button');ok('Coinciden' in pg.inner_text('[data-libre-msg]'),'comprobador libre: sen²x = (1 − cos 2x)/2')
    pg.fill('[data-der]','cos(x)^2');pg.click('.ident-libre button');ok('No son iguales' in pg.inner_text('[data-libre-msg]'),'y muestra un contraejemplo cuando no son iguales')
    pg.fill('[data-der]','sen(x');pg.click('.ident-libre button');ok('paréntesis' in pg.inner_text('[data-libre-msg]'),'un error de escritura da un mensaje claro')
    pg.screenshot(path=OUT+'/e_identidades.png',full_page=True)
    pg.goto(B+'#/estudio/todo');pg.wait_for_selector('.ap-cards');ok('1 de 14 demostradas' in pg.inner_text('#v-app') and '1 resuelto' in pg.inner_text('#v-app'),'el índice muestra el avance de cada unidad')
    ok(not errs,'sin errores de JavaScript'+(' '+str(errs[:2]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
