"""Estudio, segunda parte: unidades nuevas comprobadas de forma independiente, olimpiada, demostraciones para ordenar,
repaso espaciado, tarjetas, graficador, rutas de lectura y guías imprimibles."""
import sys,os,math,json,re
from playwright.sync_api import sync_playwright
import _abre
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8767/';R={'ok':0,'fail':0}
OUT=os.environ.get('CAPTURAS','/tmp')
def ok(c,m): R['ok' if c else 'fail']+=1;print(('PASS ' if c else 'FAIL ')+m)

# respuestas de la olimpiada calculadas aquí, sin mirar la app
def birthday():
    p=1
    for i in range(23):p*=(365-i)/365
    return 1-p
OLI={'ceros':sum(100//5**k for k in range(1,4)),'ultimo7':pow(7,2026,10),'div720':sum(1 for d in range(1,721) if 720%d==0),
 'telesc':sum(1/(k*(k+1)) for k in range(1,100)),'manos':next(n for n in range(2,100) if n*(n-1)//2==66),'pot2':sum(50//2**k for k in range(1,7)),
 'coprimos':sum(1 for n in range(1,1001) if n%2 and n%3 and n%5),'maxab':max(a*(10-a) for a in [x/100 for x in range(0,1001)]),
 'heron':math.sqrt(21*8*7*6),'diag20':20*17//2,'mod7':pow(2,100,7),'caminos':math.comb(10,5),'suman':next(n for n in range(1,100) if n*(n+1)//2==210),
 'loglog':3**2,'sen2':sum(math.sin(math.radians(k))**2 for k in range(1,90)),'tanprod':math.prod(math.tan(math.radians(k)) for k in range(1,90)),
 'cumple':birthday(),'cuadrados':sum(k*k for k in range(1,9)),'rect':math.comb(9,2)**2,'decagono':8*180}

JS=r'''(()=>{const E=TDHEstudio,out={err:[],n:{}};
 const S=t=>t.replace(/−/g,'-');
 const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6)*(1+Math.abs(b));
 const num=t=>+S(t).replace(/\./g,'');
 const cpx=t=>{t=S(t).replace(/\s/g,'');let m=t.match(/^(-?\d+)?([+-]\d*)?i$/);if(m){const re=m[2]===undefined?0:+(m[1]||0);let im;if(m[2]===undefined){im=m[1]===undefined?1:(m[1]==='-'?-1:+m[1])}else im=m[2]==='+'?1:m[2]==='-'?-1:+m[2];return[re,im]}
  m=t.match(/^(-?\d*)i$/);if(m)return[0,m[1]===''?1:m[1]==='-'?-1:+m[1]];if(/^-?\d+$/.test(t))return[+t,0];return null};
 const cx2=t=>{t=S(t).replace(/\s/g,'');const m=t.match(/^(-?\d+)([+-])(\d*)i$/);if(m)return[+m[1],(m[2]==='-'?-1:1)*(m[3]===''?1:+m[3])];const n=t.match(/^(-?)(\d*)i$/);if(n)return[0,(n[1]?-1:1)*(n[2]===''?1:+n[2])];if(/^-?\d+$/.test(t))return[+t,0];return null};
 const deriv=(f,x)=>{const h=1e-5;return(f(x+h)-f(x-h))/(2*h)};
 E.UNIDADES.filter(u=>u.grupo).forEach(u=>{out.n[u.id]=0;for(let l=1;l<=3;l++)for(let k=0;k<250;k++){let p;try{p=u.gen(l)}catch(e){out.err.push(u.id+l+' lanza '+e.message);continue}out.n[u.id]++;
  const txt=p.q+' '+p.pasos.join(' ')+' '+p.pista+' '+(p.ansTxt||[]).join(' ');
  if(/NaN|undefined|Infinity|\[object|\+ −|− −|\+ -/.test(txt))out.err.push(u.id+l+' texto raro: '+txt.slice(0,160));
  if(p.ins.length!==p.ans.length)out.err.push(u.id+l+' entradas');
  if(p.expr){p.ans.forEach(a=>{try{const f=E.compilar(a);let fin=0;for(let x=-2.9;x<3;x+=.37)if(Number.isFinite(f(x)))fin++;if(fin<5)out.err.push(u.id+l+' respuesta no evaluable '+a)}catch(e){out.err.push(u.id+l+' respuesta ilegible '+a)}})}
  else if(!p.ans.every(Number.isFinite))out.err.push(u.id+l+' respuesta no finita: '+p.q);
  let m;const q=S(p.q);
  if(u.id==='combinatoria'){
   if(m=q.match(/ordenar (\d+) libros/)){let f=1;for(let i=2;i<=+m[1];i++)f*=i;if(f!==p.ans[0])out.err.push('libros '+q)}
   else if(m=q.match(/curso de (\d+) personas hay que elegir una comisión de (\d+)/)){const n=+m[1],r=+m[2];let c=0;for(let s=0;s<1<<n;s++){let b=0;for(let j=0;j<n;j++)if(s>>j&1)b++;if(b===r)c++}if(c!==p.ans[0])out.err.push('comisión '+q)}
   else if(m=q.match(/corren (\d+) personas/)){const n=+m[1];let c=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let d=0;d<n;d++)if(a!==b&&b!==d&&a!==d)c++;if(c!==p.ans[0])out.err.push('podio '+q)}
   else if(m=q.match(/letras de ([A-Z]+)\?/)){const w=m[1],seen=new Set();const go=(pre,rest)=>{if(!rest.length){seen.add(pre);return}for(let i=0;i<rest.length;i++){if(rest.indexOf(rest[i])!==i)continue;go(pre+rest[i],rest.slice(0,i)+rest.slice(i+1))}};go('',w);if(seen.size!==p.ans[0])out.err.push('anagramas '+q+' '+seen.size)}
   else if(m=q.match(/códigos de (\d+) dígitos .* (se pueden repetir|ningún dígito se repite)/)){const k=+m[1];let c=0;for(let n=0;n<10**k;n++){const s=String(n).padStart(k,'0');if(m[2]==='se pueden repetir'||new Set(s).size===k)c++}if(c!==p.ans[0])out.err.push('códigos '+q)}
   else if(m=q.match(/cuadrícula de (\d+) × (\d+) cuadrados/)){const a=+m[1],b=+m[2],C=[];for(let i=0;i<=a;i++){C[i]=[];for(let j=0;j<=b;j++)C[i][j]=i&&j?C[i-1][j]+C[i][j-1]:1}if(C[a][b]!==p.ans[0])out.err.push('caminos '+q)}
   else if(m=q.match(/polígono convexo de (\d+) lados/)){const n=+m[1];let c=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=j-i;if(d!==1&&d!==n-1)c++}if(c!==p.ans[0])out.err.push('diagonales '+q)}
   else if(m=q.match(/sentar (\d+) personas alrededor/)){const n=+m[1];let f=1;for(let i=2;i<n;i++)f*=i;if(f!==p.ans[0])out.err.push('mesa '+q)}
   else if(m=q.match(/tiene (\d+) elementos/)){if(2**+m[1]!==p.ans[0])out.err.push('subconjuntos '+q)}
   else out.err.push('combinatoria sin revisar: '+q)}
  if(u.id==='modular'){const pw=(b,e,md)=>{let r=1;b%=md;for(let i=0;i<e;i++)r=r*b%md;return r};
   if(m=q.match(/resto deja ([\d.]+) al dividirlo por (\d+)/)){if(num(m[1])%+m[2]!==p.ans[0])out.err.push('resto '+q)}
   else if(m=q.match(/último dígito de (\d+)\^(\d+)/)){if(pw(+m[1],+m[2],10)!==p.ans[0])out.err.push('último '+q)}
   else if(m=q.match(/resto deja (\d+)\^(\d+) al dividirlo por (\d+)/)){if(pw(+m[1],+m[2],+m[3])!==p.ans[0])out.err.push('potmod '+q)}
   else if(m=q.match(/inverso de (\d+) módulo (\d+)/)){if((+m[1])*p.ans[0]%+m[2]!==1||p.ans[0]<1||p.ans[0]>=+m[2])out.err.push('inverso '+q)}
   else if(m=q.match(/Resuelve (\d+)x ≡ (\d+) \(mod (\d+)\)/)){if((+m[1])*p.ans[0]%+m[3]!==+m[2]||p.ans[0]<0||p.ans[0]>=+m[3])out.err.push('congruencia '+q)}
   else out.err.push('modular sin revisar: '+q)}
  if(u.id==='complejos'){
   if(m=q.match(/^Calcula \(([^)]+)\) ([+·\/-]) \(([^)]+)\)/)){const A=cx2(m[1]),C=cx2(m[3]);if(!A||!C){out.err.push('complejo ilegible '+q)}else{const [a,b]=A,[c,d]=C;let r;
     if(m[2]==='+')r=[a+c,b+d];else if(m[2]==='-')r=[a-c,b-d];else if(m[2]==='·')r=[a*c-b*d,a*d+b*c];else{const N=c*c+d*d;r=[(a*c+b*d)/N,(b*c-a*d)/N]}
     if(!near(r[0],p.ans[0])||!near(r[1],p.ans[1]))out.err.push('complejo '+q+' → '+r)}}
   else if(m=q.match(/módulo \|([^|]+)\|/)){const A=cx2(m[1]);if(!near(Math.hypot(A[0],A[1]),p.ans[0]))out.err.push('módulo '+q)}
   else if(m=q.match(/^Calcula i\^(\d+)/)){let re=1,im=0;for(let j=0;j<+m[1];j++)[re,im]=[-im,re];if(re!==p.ans[0]||im!==p.ans[1])out.err.push('i^n '+q)}
   else if(m=q.match(/\(1 \+ i\)\^(\d+)/)){const n=+m[1],r=Math.SQRT2**n;if(!near(r*Math.cos(n*Math.PI/4),p.ans[0],1e-9)||!near(r*Math.sin(n*Math.PI/4),p.ans[1],1e-9))out.err.push('De Moivre '+q)}
   else out.err.push('complejo sin revisar: '+q)}
  if(u.id==='limites'){
   if(m=q.match(/límite cuando x → (-?\d+) de \((.+)\) \/ \((.+)\)\.$/)){const a=+m[1],f=E.compilar('('+m[2]+')/('+m[3]+')');const v=(f(a+1e-6)+f(a-1e-6))/2;if(!near(v,p.ans[0],1e-4))out.err.push('lím '+q+' ≈ '+v)}
   else if(m=q.match(/límite cuando x → ∞ de \((.+)\) \/ \((.+)\)\.$/)){const f=E.compilar('('+m[1]+')/('+m[2]+')');if(!near(f(1e7),p.ans[0],1e-4))out.err.push('lím∞ '+q)}
   else if(m=q.match(/límite cuando x → 0 de (sen\(-?\d+x\)) \/ \((\d*x)\)/)){const f=E.compilar(m[1]+'/('+m[2]+')');if(!near(f(1e-6),p.ans[0],1e-4))out.err.push('lím sen '+q)}
   else if(m=q.match(/límite cuando x → 0 de \((√\(x \+ \d+\) - \d+)\) \/ x/)){const f=E.compilar('('+m[1]+')/x');if(!near(f(1e-7),p.ans[0],1e-3))out.err.push('lím raíz '+q)}
   else if(m=q.match(/\(1 \+ (\d+)\/x\)\^x/)){const k=+m[1],x=1e8;if(!near(Math.pow(1+k/x,x),p.ans[0],1e-5))out.err.push('lím e '+q)}
   else out.err.push('límite sin revisar: '+q)}
  if(u.id==='derivadas'){
   if(p.expr){const f=E.compilar(p.graf[0]),d=E.compilar(p.ans[0]);for(let x=-2.3;x<2.4;x+=.41){const a=deriv(f,x),b=d(x);if(Number.isFinite(a)&&!near(a,b,1e-4))out.err.push('derivada '+q+' en '+x+': '+a+' vs '+b)}
    if(!/^Deriva f\(x\) = /.test(p.q))out.err.push('derivada enunciado '+q);try{const vis=E.compilar(p.q.replace(/^Deriva f\(x\) = /,'').replace(/\.$/,'').replace(/·/g,'*'));for(let x=-1.7;x<2;x+=.53)if(!near(vis(x),f(x),1e-9))out.err.push('enunciado y función no calzan: '+q)}catch(e){out.err.push('enunciado ilegible: '+q)}}
   else if(m=q.match(/Para f\(x\) = (.+), encuentra la recta tangente en x = (-?\d+)/)){const f=E.compilar(m[1]),A=+m[2],mm=deriv(f,A);if(!near(mm,p.ans[0],1e-4)||!near(f(A),p.ans[0]*A+p.ans[1],1e-6))out.err.push('tangente '+q)}
   else out.err.push('derivada sin revisar: '+q)}
  if(u.id==='desigualdades'){
   if(m=q.match(/el (mayor|menor) número entero x que cumple (.+) < (-?\d+)\?/)){const f=E.compilar(m[2]),c=+m[3],cum=x=>f(x)<c;const ok=[];for(let x=-60;x<=60;x++)if(cum(x))ok.push(x);const r=m[1]==='mayor'?Math.max(...ok):Math.min(...ok);if(r!==p.ans[0])out.err.push('ineq '+q+' '+r)}
   else if(m=q.match(/enteros cumplen (.+) (≤|<) 0\?/)){const f=E.compilar(m[1]);let c=0;for(let x=-40;x<=40;x++){const v=f(x);if(m[2]==='<'?v<0:v<=1e-12)c++}if(c!==p.ans[0])out.err.push('cuadr '+q)}
   else if(m=q.match(/soluciones de (.+) > 0 son x < a o x > b/)){const f=E.compilar(m[1]);const [a,b]=p.ans;if(!(a<b)||Math.abs(f(a))>1e-9||Math.abs(f(b))>1e-9||f((a+b)/2)>=0||f(b+1)<=0)out.err.push('fuera '+q)}
   else if(m=q.match(/mínimo de (.+), y en qué x/)){const f=E.compilar(m[1]);let mn=Infinity,xm=0;for(let x=.01;x<40;x+=.001){const v=f(x);if(v<mn){mn=v;xm=x}}if(!near(mn,p.ans[0],1e-4)||Math.abs(xm-p.ans[1])>.01)out.err.push('medias '+q)}
   else out.err.push('desigualdad sin revisar: '+q)}
  if(u.id==='sumatorias'){const F=E.compilar(p.ans[0]);let terms=null;
   if(m=q.match(/términos: (-?\d+) \+ (-?\d+) \+/)){const a=+m[1],d=+m[2]-a;terms=k=>a+(k-1)*d}
   else if(m=q.match(/fórmula para (\d+) \+ (\d+) \+/)){const a=+m[1],r=+m[2]/a;terms=k=>a*r**(k-1)}
   else if(q.includes('1 · 2 + 2 · 3'))terms=k=>k*(k+1);else if(q.includes('1/(1 · 2)'))terms=k=>1/(k*(k+1));else if(q.includes('1² + 2²'))terms=k=>k*k;else if(q.includes('1³ + 2³'))terms=k=>k**3;else if(q.includes('1/(1 · 3)'))terms=k=>1/((2*k-1)*(2*k+1));
   if(!terms)out.err.push('suma sin revisar: '+q);else{let s=0;for(let n=1;n<=9;n++){s+=terms(n);if(!near(F(n),s,1e-9))out.err.push('fórmula '+q+' n='+n)}}}
 }});
 const D=window.TDHDatosEstudio;out.oli=D.olimpiada.map(p=>[p.id,p.ans,p.tol||0]);
 D.puzzles.forEach(p=>{if(p.pasos.length<4||new Set(p.pasos).size!==p.pasos.length||(p.sobra&&p.pasos.includes(p.sobra)))out.err.push('puzzle '+p.id)});
 out.pz=D.puzzles.length;out.ru=D.rutas.length;
 return out})()'''

with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script('if(!sessionStorage.getItem("ya")){sessionStorage.setItem("ya","1");localStorage.setItem("tdh-templo-v1",JSON.stringify({modo:"completa",estilo:"jardin",trato:"f",nombre:"Valentina",activos:[],hojas:[{n:1},{n:2},{n:3}],tab:"programa"}))}')
    pg.goto(B+'#/estudio/todo');pg.wait_for_selector('.est-h')
    r=pg.evaluate(JS)
    tot=sum(r['n'].values())
    ok(len(r['n'])==8,'8 unidades nuevas: '+', '.join(r['n']))
    ok(not r['err'],'motor: %d ejercicios nuevos comprobados por fuera (fuerza bruta, derivada numérica, sumas parciales)%s'%(tot,'' if not r['err'] else ' → '+' | '.join(r['err'][:6])))
    malos=[i for i,a,t in r['oli'] if abs(a-OLI[i])>max(t,1e-6*(1+abs(OLI[i])))]
    ok(len(r['oli'])==20 and not malos,'20 problemas de olimpiada con la respuesta correcta'+(' → '+str(malos) if malos else ''))
    ok(r['pz']==12 and r['ru']==6,'12 demostraciones para ordenar y 6 rutas de lectura')
    txt=pg.inner_text('#v-app')
    ok(all(s in txt for s in ['Practicar','Para ir más lejos','Demostrar','Retos','Herramientas','Leer']),'el índice de Estudio se ordena en secciones')
    pg.screenshot(path=OUT+'/e2_indice.png',full_page=True)
    # portada «Estudia»: primero el nivel, después el tema
    pg.goto(B+'#/estudio');pg.wait_for_selector('.niv-sel')
    ok(pg.locator('.niv').count()==3 and pg.locator('.niv[aria-pressed=true]').inner_text().startswith('Básico'),'Estudia pregunta el nivel: básico, medio o avanzado')
    ok(pg.locator('[data-temas] a[href="#/estudio/lineales/1"]').count()==1 and pg.locator('[data-temas] a[href^="#/estudio/derivadas"]').count()==0,'en Básico salen los temas del colegio')
    pg.click('.niv[data-tier="3"]');ok(pg.locator('[data-temas] a[href="#/estudio/derivadas/2"]').count()==1 and pg.locator('[data-temas] a[href="#/estudio/retos"]').count()==1,'en Avanzado salen derivadas, olimpiada y demostraciones')
    pg.screenshot(path=OUT+'/e2_estudia.png',full_page=True)
    pg.click('[data-temas] a[href="#/estudio/derivadas/2"]');pg.wait_for_selector('.pr-card')
    ok(pg.locator('[data-nivel="2"][aria-pressed=true]').count()==1,'el tema abre en el nivel que corresponde')
    pg.goto(B+'#/estudio');pg.wait_for_selector('.niv-sel');ok(pg.locator('.niv[data-tier="3"][aria-pressed=true]').count()==1,'recuerda el nivel elegido')
    # derivadas: respuesta como expresión
    pg.goto(B+'#/estudio/derivadas');pg.wait_for_selector('.pr-card')
    ans=pg.evaluate('()=>{const u=TDHEstudio.UNIDADES.find(x=>x.id==="derivadas");return null}')
    q=pg.inner_text('.pr-q');f=q.replace('Deriva f(x) = ','').rstrip('.')
    pg.fill('[data-ans="0"]','x');pg.click('.pr-in button[type=submit]')
    ok('Todavía no' in pg.inner_text('.pr-msg'),'una derivada equivocada no pasa')
    # la respuesta correcta sale de la solución visible
    pg.click('[data-pr-sol]');pg.wait_for_selector('.graf svg path')
    ok(pg.locator('.pr-sol .graf path.g-f').count()==2,'la solución dibuja f y f′')
    pg.click('[data-pr-otro]');pg.wait_for_timeout(100)
    e=pg.evaluate('()=>JSON.parse(localStorage.getItem("tdh-templo-v1")).estudio.rep')
    ok(len(e)==1 and e[0]['u']=='derivadas','el ejercicio que costó queda en el repaso para mañana')
    # una derivada bien escrita a mano
    pg.goto(B+'#/estudio/sumatorias');pg.wait_for_selector('.pr-card')
    pg.evaluate('()=>{}')
    q=pg.inner_text('.pr-q')
    m=re.search(r'términos: (\d+) \+ (\d+) \+',q)
    if m:
        a,d=int(m.group(1)),int(m.group(2))-int(m.group(1));resp=f'n(2*{a}+(n-1)*{d})/2'
        pg.fill('[data-ans="0"]',resp);pg.click('.pr-in button[type=submit]')
        ok(pg.locator('.pr-msg.bien').count()==1,'sumas: acepta una fórmula en n escrita a mano ('+resp+')')
    else: ok(False,'sumas: enunciado inesperado '+q)
    # repaso: adelantar la fecha y resolver
    pg.evaluate('()=>{const r=JSON.parse(localStorage.getItem("tdh-templo-v1"));r.estudio.rep[0].d="2000-01-01";localStorage.setItem("tdh-templo-v1",JSON.stringify(r))}')
    pg.goto(B+'#/estudio');pg.reload();pg.wait_for_selector('.est-h')
    ok('1 ejercicio para repasar' in pg.inner_text('.est-banner'),'el índice avisa lo que toca repasar hoy')
    pg.click('.est-banner');pg.wait_for_selector('.pr-card')
    ok('Siguiente' in pg.inner_text('[data-pr-otro]') and 'Derivadas' in pg.inner_text('#v-app'),'el repaso muestra el ejercicio guardado')
    sol=pg.evaluate('()=>JSON.parse(localStorage.getItem("tdh-templo-v1")).estudio.rep[0].p.ans[0]')
    pg.fill('[data-ans="0"]',sol);pg.click('.pr-in button[type=submit]')
    ok('Vuelve en 3 días' in pg.inner_text('.pr-msg'),'resuelto en el repaso, vuelve en 3 días')
    pg.screenshot(path=OUT+'/e2_repaso.png',full_page=True)
    # olimpiada
    pg.goto(B+'#/estudio/retos/ceros');pg.wait_for_selector('.pr-card')
    pg.click('[data-ol-p]');pg.click('[data-ol-p]')
    ok(pg.locator('[data-ol-ps] li').count()==2 and 'Pista 3 de 3' in pg.inner_text('[data-ol-p]'),'las pistas se abren de a una')
    pg.fill('[data-ans="0"]','24');pg.click('.pr-in button[type=submit]')
    ok('Con 2 pistas' in pg.inner_text('.pr-msg'),'olimpiada: correcto, y cuenta las pistas usadas')
    pg.goto(B+'#/estudio/retos/cumple');pg.wait_for_selector('.pr-card');pg.fill('[data-ans="0"]','0,51');pg.click('.pr-in button[type=submit]')
    ok(pg.locator('.pr-msg.bien').count()==1,'la paradoja del cumpleaños acepta 0,51')
    # demostraciones para ordenar
    pg.goto(B+'#/estudio/demostrar/raiz2');pg.wait_for_selector('[data-pz-pool]')
    pasos=pg.evaluate('()=>TDHDatosEstudio.puzzles.find(p=>p.id==="raiz2").pasos')
    pg.locator('[data-pz-a]',has_text=pasos[1]).click();pg.click('[data-pz-rev]')
    ok('El primer paso no es ese' in pg.inner_text('.pr-msg'),'un orden equivocado se señala con calma')
    pg.click('[data-pz-reset]')
    for s in pasos[:2]: pg.locator('[data-pz-a]',has_text=s).click()
    sob=pg.evaluate('()=>TDHDatosEstudio.puzzles.find(p=>p.id==="raiz2").sobra');pg.locator('[data-pz-a]',has_text=sob).click();pg.click('[data-pz-rev]')
    ok('es el que sobra' in pg.inner_text('.pr-msg'),'detecta el paso que sobra')
    pg.locator('[data-pz-q="2"]').click()
    for s in pasos[2:]: pg.locator('[data-pz-a]',has_text=s).click()
    pg.click('[data-pz-rev]');ok('Q.E.D.' in pg.inner_text('.pr-msg'),'la demostración completa y en orden recibe su Q.E.D.')
    pg.screenshot(path=OUT+'/e2_demostrar.png',full_page=True)
    # graficador
    pg.goto(B+'#/estudio/graficar');pg.wait_for_selector('.graf svg')
    d=pg.locator('.graf path.g-f').first.get_attribute('d')
    ok(d and d.count('L')>100 and pg.locator('.graf path.g-f').count()==2,'el graficador dibuja seno y coseno')
    pg.click('[data-gf-ej="4"]');pg.wait_for_timeout(50);d=pg.locator('.graf path.g-f').first.get_attribute('d')
    ok(d.count('M')>=3,'la tangente se corta en sus asíntotas en vez de unir los saltos')
    pg.fill('[data-gf-f]','sen(x');pg.click('[data-gf] button');ok('paréntesis' in pg.inner_text('[data-gf-msg]'),'un error de escritura en el graficador da un mensaje claro')
    pg.goto(B+'#/estudio/identidades');pg.wait_for_selector('.ident');pg.locator('.ident summary').first.click();pg.locator('[data-id-graf]').first.click()
    ok(pg.locator('.ident .graf path.g-f').count()==2,'cada identidad se puede ver en un gráfico')
    # tarjetas
    pg.goto(B+'#/estudio/tarjetas');pg.wait_for_selector('.tj-card')
    ok('Quedan 8' in pg.inner_text('#v-app'),'tarjetas: ocho nuevas por día')
    pg.click('[data-tj-ver]');pg.click('[data-tj-si]');pg.click('[data-tj-ver]');pg.click('[data-tj-no]')
    ok('Quedan 7' in pg.inner_text('#v-app'),'la que no recordaba vuelve al final de la sesión')
    tj=pg.evaluate('()=>JSON.parse(localStorage.getItem("tdh-templo-v1")).estudio.tj')
    ok(len(tj)==2 and sorted(v['c'] for v in tj.values())==[0,1],'cada tarjeta guarda su caja y su próxima fecha')
    pg.screenshot(path=OUT+'/e2_tarjetas.png',full_page=True)
    # rutas
    pg.goto(B+'#/estudio/rutas/primos');pg.wait_for_selector('.ru-lista')
    ok(pg.locator('.ru-paso').count()==6,'la ruta de los primos tiene 6 paradas')
    ok('Se desbloquea con tu hoja' in pg.inner_text('.ru-lista') or pg.locator('.ru-lista a[href^="#/aprende/m/"]').count()==3,'las mentes bloqueadas no se adelantan')
    pg.locator('.ru-paso [data-ap-ans]').first.click();ok(pg.locator('.ru-q p:not([hidden])').count()>=2,'la respuesta de cada parada se abre al tocarla')
    pg.locator('[data-ru="0"]').check();pg.goto(B+'#/estudio/rutas');pg.wait_for_selector('.ap-card')
    ok('1 de 6' in pg.inner_text('#v-app'),'el avance de la ruta queda guardado')
    # guía
    pg.goto(B+'#/estudio/guia');pg.wait_for_selector('[data-guia]')
    pg.locator('.guia-us input[value="complejos"]').check();pg.fill('[data-g-n]','12');pg.click('[data-guia] button[type=submit]');pg.wait_for_selector('.hoja')
    ok(pg.locator('.hoja').first.locator('.hoja-ej > li').count()==12 and pg.locator('.hoja.pauta').count()==1,'la guía trae 12 ejercicios y su pauta')
    ok('Números complejos' in pg.inner_text('.hoja-sub'),'la guía mezcla las unidades elegidas')
    t1=pg.inner_text('.hoja');pg.click('[data-g-otra]');ok(pg.inner_text('.hoja')!=t1,'«Otra versión» cambia los ejercicios')
    pg.emulate_media(media='print');pg.screenshot(path=OUT+'/e2_guia_impresa.png',full_page=True)
    vis=pg.evaluate('()=>[...document.querySelectorAll("#v-app header,#v-app .guia-form,#v-dom")].map(e=>getComputedStyle(e).display)')
    ok(all(v=='none' for v in vis),'al imprimir solo sale la hoja')
    pg.emulate_media(media='screen')
    # tu entrenamiento en números (sin datos: ejemplo)
    pg.goto(B+'#/estudio/tusdatos');pg.wait_for_selector('.pr-card')
    ok('datos de ejemplo' in pg.inner_text('.pr-q'),'sin entrenamientos, los problemas usan datos de ejemplo y lo dicen')
    ok(not errs,'sin errores de JavaScript'+(' '+str(errs[:2]) if errs else ''))
    b.close()
print(f"\n{R['ok']} bien, {R['fail']} mal");sys.exit(1 if R['fail'] else 0)
