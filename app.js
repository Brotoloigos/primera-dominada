{
/* El Templo del Hierro (web): inicio, biblioteca, configuración y vista de programas de fuerza.
   La Primera dominada vive en dominada.js y se muestra en #v-dom; aquí se integra como complemento. */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const V=$('v-app'),VD=$('v-dom');
const DOM='primera-dominada';
const LIFTS={sentadilla:'Sentadilla',banca:'Press banca',peso_muerto:'Peso muerto',press_militar:'Press militar'};
const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const REG='tdh-templo-v1';
let R=Object.assign({activos:[],perfil:{maxes:{},paso:2.5}},load(REG)||{});
const saveR=()=>store(REG,R);
const fkey=id=>'tdh-fuerza-'+id;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const kgf=n=>(+n).toLocaleString('es-CL',{maximumFractionDigits:2});
let IDX=null;const PC={};
async function indice(){if(!IDX){const r=await fetch('programas/indice.json');if(!r.ok)throw 0;IDX=await r.json()}return IDX}
let TH=null;async function tema(){if(!TH){try{const r=await fetch('temas/pizarra-matematica.json');TH=r.ok?await r.json():{frases:[]}}catch(e){TH={frases:[]}}}return TH}
async function prog(id){if(!PC[id]){const r=await fetch('programas/'+id+'.json');if(!r.ok)throw 0;PC[id]=await r.json()}return PC[id]}

/* ---------- estilo ---------- */
const ILL=`<svg viewBox="0 0 240 180" aria-hidden="true"><text x="14" y="28" fill="var(--on-board)" style="font-family:Caveat,cursive" font-size="25">φ = (1 + √5) / 2 ≈ 1,618</text><rect x="14" y="40" width="88" height="88" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="102" y="40" width="55" height="55" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="124" y="95" width="33" height="33" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="102" y="106" width="22" height="22" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="102" y="95" width="11" height="11" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="113" y="95" width="11" height="11" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><text x="58.0" y="91.0" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="22">8</text><text x="129.5" y="74.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="22">5</text><text x="140.5" y="118.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="14">3</text><text x="113.0" y="121.0" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="14">2</text><text x="107.5" y="104.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="9">1</text><text x="118.5" y="104.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="9">1</text><path d="M14,128 A88,88 0 0 1 102,40 A55,55 0 0 1 157,95 A33,33 0 0 1 124,128 A22,22 0 0 1 102,106 A11,11 0 0 1 113,95 A11,11 0 0 1 124,106" fill="none" stroke="var(--acc-b)" stroke-width="3.2" stroke-linecap="round"/><text x="14" y="160" fill="var(--on-board)" fill-opacity=".8" style="font-family:Caveat,cursive" font-size="19">1, 1, 2, 3, 5, 8, 13, …</text><ellipse cx="203" cy="166" rx="28" ry="4" fill="var(--on-board-soft)"/><path d="M187 124 C187 98 219 98 219 124" fill="none" stroke="var(--on-board)" stroke-width="7" stroke-linecap="round"/><circle cx="203" cy="138" r="26" fill="var(--petal)" stroke="var(--on-board)" stroke-width="2.6"/><circle cx="195" cy="136" r="2.6" fill="var(--on-board)"/><circle cx="211" cy="136" r="2.6" fill="var(--on-board)"/><path d="M197 144 Q203 149 209 144" fill="none" stroke="var(--on-board)" stroke-width="2.4" stroke-linecap="round"/><text x="203" y="90" text-anchor="middle" fill="var(--acc-b)" style="font-family:Caveat,cursive" font-size="20">x = 1 ✓</text></svg>`;
const TICK=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--acc-b)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const NOTA=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 C36 5 44 13 43 24 C42 36 33 43 22 43 C11 42 5 34 5 23 C6 13 14 6 27 6" fill="none" stroke="var(--acc-b)" stroke-width="2.6" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="var(--acc-b)" style="font-family:Caveat,cursive" font-weight="700" font-size="21">7,0</text></svg>`;
const QEDG=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="12" width="24" height="24" rx="3" fill="var(--acc-b)"/></svg>`;
if(R.estilo==='tierno'){R.estilo='cuaderno';saveR()}
const ESTILOS=['pizarra','cuaderno','acuarela','jardin'];
const LUCES=[['claro','Claro'],['oscuro','Oscuro'],['auto','Como el teléfono']];
const luz=()=>['claro','oscuro','auto'].includes(R.luz)?R.luz:'claro';
const estilo=()=>ESTILOS.includes(R.estilo)?R.estilo:'jardin';
const ACENTOS=[['','Original',null],['terracota','Terracota','#b0553d'],['salvia','Salvia','#4d7759'],['ciruela','Ciruela','#8a4a7c'],['tinta','Tinta','#2f5d9a']];
const trato=()=>['f','m','n'].includes(R.trato)?R.trato:'n';
const g=(f,m,n)=>({f,m,n})[trato()];
function applyEstilo(){document.querySelectorAll('#v-app [data-respaldo]').forEach(c=>{if(!c.innerHTML)c.innerHTML=respaldoHTML()});const t=estilo(),de=document.documentElement;de.dataset.estilo=t;de.dataset.luz=luz();if(R.acento)de.dataset.acento=R.acento;else delete de.dataset.acento;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(de).getPropertyValue('--board').trim().startsWith('#')?getComputedStyle(de).getPropertyValue('--board').trim():(t==='pizarra'?'#22332d':t==='jardin'?'#fdeae6':t==='acuarela'?'#eaf0e5':'#fbf8f1');document.querySelectorAll('[data-toggle-estilo]').forEach(b=>b.textContent='Estilo: '+(t==='jardin'?'jardín':t));document.querySelectorAll('[data-estilos]').forEach(c=>c.innerHTML=estilosHTML()+acentosHTML()+lucesHTML());document.querySelectorAll('[data-personal]').forEach(c=>{if(!c.innerHTML)c.innerHTML=personalHTML()});document.querySelectorAll('[data-acertijos]').forEach(c=>c.innerHTML=acertHTML()+hojaAjHTML())}
function estilosHTML(){const t=estilo(),b=(e,sw,ic,l)=>`<button type="button" class="estilo" data-e="${e}" aria-pressed="${t===e}"><span class="sw ${sw}">${ic}</span>${l}</button>`;return b('pizarra','sw-p','<svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 14 L7 14 L7 10 L11 10 L11 6 L17 6" fill="none" stroke="#ff7a5c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>','Pizarra')+b('cuaderno','sw-c','<svg viewBox="0 0 20 20" width="20" height="20"><path d="M4 10.5 L8.5 15 L16.5 5" fill="none" stroke="#c8372d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>','Cuaderno')+b('acuarela','sw-a','<svg viewBox="0 0 20 20" width="20" height="20"><path d="M6 17 C7 11 10 7 15 4 M8 12 C5 11 4 9 4.5 7 C7 7.5 8 9.5 8 12Z M10 9 C12 9.5 14 8.5 14.5 6.5" fill="none" stroke="#4d7759" stroke-width="1.8" stroke-linecap="round"/></svg>','Acuarela')+b('jardin','sw-j','','Jardín')}
function lucesHTML(){const v=luz();return `<div class="luces" role="group" aria-label="Luz">${LUCES.map(([k,l])=>`<button type="button" class="acento" data-luz="${k}" aria-pressed="${v===k}">${l}</button>`).join('')}</div>`}
function acentosHTML(){const v=R.acento||'';return `<div class="acentos" role="group" aria-label="Color de acento">${ACENTOS.map(([k,l,c])=>`<button type="button" class="acento" data-acento="${k}" aria-pressed="${v===k}"><i style="background:${c||'radial-gradient(circle at 35% 35%,#fff 0 18%,transparent 19%),linear-gradient(135deg,#d94a2f,#b0553d)'}"></i>${l}</button>`).join('')}</div>`}
function personalHTML(){return `<label class="campo">Tu nombre<input type="text" data-nombre maxlength="30" autocomplete="given-name" placeholder="Opcional" value="${esc(R.nombre||'')}"></label><p class="campo-l">Cómo te hablo</p><div class="seg2" data-tratos>${[['f','En femenino'],['m','En masculino'],['n','Neutro']].map(([v,l])=>`<button type="button" data-trato="${v}" aria-pressed="${trato()===v}">${l}</button>`).join('')}</div><p class="note" style="margin:8px 0 0">Se usa en los saludos y en las figuras de los ejercicios.</p>`}
function setEstilo(t){R.estilo=t;saveR();applyEstilo();window.TDHDom&&TDHDom.refresh()}
document.addEventListener('click',e=>{const b=e.target.closest('.estilo[data-e]');if(b)setEstilo(b.dataset.e);
 const lz=e.target.closest('[data-luz]');if(lz&&lz.tagName==='BUTTON'){R.luz=lz.dataset.luz;saveR();applyEstilo();window.TDHDom&&TDHDom.refresh();return}
 const ac=e.target.closest('.acento[data-acento]');if(ac){R.acento=ac.dataset.acento||undefined;saveR();applyEstilo();window.TDHDom&&TDHDom.refresh()}
 const tr=e.target.closest('[data-trato]');if(tr){R.trato=tr.dataset.trato;saveR();document.querySelectorAll('[data-trato]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.trato===R.trato));window.TDHDom&&TDHDom.refresh();pintaBienv()}});
document.addEventListener('change',e=>{const n=e.target.closest('input[data-nombre]');if(n){R.nombre=n.value.trim();saveR();document.querySelectorAll('input[data-nombre]').forEach(x=>{if(x!==n)x.value=R.nombre});pintaBienv()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-toggle-estilo]');if(b){setEstilo(ESTILOS[(ESTILOS.indexOf(estilo())+1)%ESTILOS.length]);const h=location.hash||'#/';const m=h.match(/^#\/p\/([a-z0-9-]+)/);if(h.startsWith('#/')&&!(m&&isLogro(m[1])))route()}});
const ANIMO={sesion:['Bien hecho. Cada sesión suma.','Hoy le ganaste a la versión de ayer.','Lo hiciste aunque costara: eso cuenta doble.','Una sesión más cerca de tu meta.','Constancia: tu mejor ejercicio.','Descansa y come rico, te lo ganaste.','Tu cuerpo te lo va a agradecer.','Si hoy costó, igual viniste. Eso es lo que construye.','No tenía que ser perfecto: tenía que ser hecho. Y lo hiciste.'],
 semana:['Semana completa. Tómate un momento para notarlo.','Otra semana demostrada. Vas muy bien.','Semana lista: la fuerza se construye así, de a poco.']};
let tT=null;
window.TDHAnimo=kind=>{const el=$('toast');if(!el)return;const hi=hitoNuevo();if(hi){el.innerHTML=hitoSvg(hi.n)+`<p>${esc(hi.txt)}</p>`;el.hidden=false;clearTimeout(tT);tT=setTimeout(()=>{el.hidden=true},7000);return}const l=ANIMO[kind]||ANIMO.sesion;el.innerHTML=(kind==='semana'?(estilo()!=='pizarra'?NOTA:QEDG):(estilo()!=='pizarra'?TICK:QEDG))+`<p>${esc(l[Math.floor(Math.random()*l.length)])}</p>`;el.hidden=false;clearTimeout(tT);tT=setTimeout(()=>{el.hidden=true},4200)};
document.addEventListener('click',e=>{if(e.target.closest('#toast'))$('toast').hidden=true});

/* ---------- acertijo del descanso ---------- */
const ACERTIJOS=[
 ['Si 6 personas se saludan todas entre sí con un apretón de manos, ¿cuántos apretones hay?','15 (6 × 5 ÷ 2)'],
 ['Un ladrillo pesa 1 kg más medio ladrillo. ¿Cuánto pesa el ladrillo?','2 kg'],
 ['Un bate y una pelota cuestan $1.100. El bate cuesta $1.000 más que la pelota. ¿Cuánto cuesta la pelota?','$50 (no $100)'],
 ['¿Cuánto suman todos los números del 1 al 100?','5.050: cincuenta pares que suman 101, como hizo Gauss de niño'],
 ['¿Cuántos cuadrados de todos los tamaños hay en un tablero de ajedrez?','204 (1² + 2² + … + 8²)'],
 ['Si 5 máquinas hacen 5 piezas en 5 minutos, ¿cuánto tardan 100 máquinas en hacer 100 piezas?','5 minutos'],
 ['Un nenúfar duplica su tamaño cada día y cubre el lago en 48 días. ¿En qué día cubría la mitad?','El día 47'],
 ['¿Qué número sigue? 1, 1, 2, 3, 5, 8, …','13: cada uno es la suma de los dos anteriores (Fibonacci)'],
 ['¿Con cuántos ceros termina 10! (10 factorial)?','2: 10! = 3.628.800'],
 ['Levantas 100 kg, subes un 10 % y después bajas un 10 %. ¿Con cuánto quedas?','99 kg: el 10 % de bajada se calcula sobre 110'],
 ['¿Cuál es el único número primo par?','El 2'],
 ['Dos monedas suman $150 y una de ellas no es de $50. ¿Cuáles son?','Una de $100 y una de $50: la que no es de $50 es la de $100'],
 ['¿Cuánto suman los ángulos interiores de un hexágono?','720°: (6 − 2) × 180°'],
 ['En una sala hay 23 personas. ¿Es más probable que haya dos con el mismo cumpleaños, o que no?','Que sí: poco más de 50 % (la paradoja del cumpleaños)'],
 ['¿Cuántas diagonales tiene un pentágono?','5'],
 ['Haces 3 series de 5 repeticiones con 60 kg. ¿Cuánto tonelaje moviste?','900 kg (3 × 5 × 60)'],
 ['¿Qué es mayor: 2¹⁰ o 10³?','2¹⁰ = 1.024, por muy poco'],
 ['Un caracol sube 3 m de día y resbala 2 m de noche en un pozo de 10 m. ¿En cuántos días sale?','En 8 días: el octavo día llega a 10 m antes de resbalar'],
 ['¿Cuánto es la mitad de dos más dos?','3 (primero la mitad de dos)'],
 ['¿El número 0,999… (con nueves infinitos) es menor que 1?','No: es exactamente igual a 1'],
 ['¿Cuánto mide la diagonal de un cuadrado de lado 1?','√2 ≈ 1,414'],
 ['¿Cuántos números de tres cifras distintas se forman con 1, 2 y 3?','6 (3 × 2 × 1)'],
 ['A las 3:00, ¿qué ángulo forman las manecillas del reloj?','90°'],
 ['¿Cuántas veces se juntan las manecillas de un reloj en 12 horas?','11 veces'],
 ['Doblas una hoja por la mitad 3 veces. ¿Cuántas capas quedan?','8 (2³)'],
 ['Al lanzar dos dados, ¿qué suma es la más probable?','7: sale de 6 maneras distintas'],
 ['¿Cuál es el siguiente cuadrado perfecto después de 144?','169 (13²)'],
 ['Un tren sale a las 9:50 y el viaje dura 1 h 25 min. ¿A qué hora llega?','A las 11:15'],
 ['¿Cuántas caras, aristas y vértices tiene un cubo?','6 caras, 12 aristas y 8 vértices (6 − 12 + 8 = 2, la fórmula de Euler)'],
 ['Si un número es divisible por 2 y por 3, ¿por cuál otro también lo es seguro?','Por 6'],
];
const acertOn=()=>R.acertijos!==false;
let lastQ=-1;
window.TDHPuzzle={
 start(){const el=$('tq');if(!el)return;if(!acertOn()){el.hidden=true;return}let i;do{i=Math.floor(Math.random()*ACERTIJOS.length)}while(i===lastQ&&ACERTIJOS.length>1);lastQ=i;
  el.innerHTML=`<span class="tqh">Acertijo:</span>${esc(ACERTIJOS[i][0])} <button type="button" id="tq-ver">Ver respuesta</button>`;el.hidden=false},
 end(){const el=$('tq');if(!el||el.hidden||lastQ<0)return;el.innerHTML=`<span class="tqh">Acertijo:</span>${esc(ACERTIJOS[lastQ][0])} <span class="ans">${esc(ACERTIJOS[lastQ][1])}</span>`},
 hide(){const el=$('tq');if(el)el.hidden=true}
};
document.addEventListener('click',e=>{if(e.target.id==='tq-ver')TDHPuzzle.end()});
document.addEventListener('change',e=>{if(e.target.matches('input[data-acert]')){R.acertijos=e.target.checked;saveR();document.querySelectorAll('input[data-acert]').forEach(x=>x.checked=acertOn());if(!acertOn())TDHPuzzle.hide()}});
const acertHTML=()=>`<label class="chk" style="margin-top:10px"><input type="checkbox" data-acert ${acertOn()?'checked':''}> Acertijo matemático durante el descanso</label>`;

/* ---------- utilidades de fuerza ---------- */
const daysOf=(p,st)=>p.variantes[String(st.dias)]||p.variantes[String(p.diasPorSemana)];
function weekList(ds){const m=new Map();ds.forEach(d=>{if(!m.has(d.semana))m.set(d.semana,[]);m.get(d.semana).push(d)});return [...m.entries()].sort((a,b)=>a[0]-b[0]).map(([w,l])=>({w,days:l.sort((a,b)=>a.dia-b.dia)}))}
function kgFor(line,ex,st){if(line.kg!=null)return line.kg;if(line.pct==null||!ex.base)return null;const mx=+st.maxes[ex.base];if(!mx)return null;const step=+st.paso||2.5;return Math.round(line.pct*mx/step)*step}
function warm(work,step){if(!work||work<=20+step)return[];const out=[[20,10]];[[.4,5],[.6,3],[.8,1]].forEach(([p,r])=>{const w=Math.round(work*p/step)*step;if(w>20&&w<=work-step&&!out.some(x=>x[0]===w))out.push([w,r])});return out}
function lineText(l){return `${l.series} × ${l.reps}${l.amrap?'+':''}`}
const dkey=d=>d.semana+'-'+d.dia;
function totalsF(p,st){const ds=daysOf(p,st);return{t:ds.length,d:ds.filter(d=>st.done[dkey(d)]).length}}
function curWeekF(p,st){const wl=weekList(daysOf(p,st));for(const w of wl)if(w.days.some(d=>!st.done[dkey(d)]))return w.w;return wl[wl.length-1].w}
function weekIntensity(w){let s=0,n=0;w.days.forEach(d=>d.ejercicios.forEach(e=>{if(!e.base)return;e.series.forEach(l=>{if(l.pct!=null){s+=l.pct*l.series*l.reps;n+=l.series*l.reps}})}));return n?s/n:null}

/* ---------- vistas ---------- */
function show(app){VD.hidden=app;V.hidden=!app}
let PREV=null;
function route(){
 const h=location.hash||'#/';
 if(!h.startsWith('#/'))return; // anclas internas (fichas de la dominada)
 document.body.classList.remove('timing');V.onclick=V.onchange=V.oninput=null;delete V.dataset.tab;
 const [hp,qs]=h.split('?');const [,a,b,c]=hp.split('/');const Q=new URLSearchParams(qs||'');
 setTimeout(applyEstilo,0);
 if(a!=='cuaderno'&&a!=='modo'&&a!=='aprende'&&a!=='estudio')PREV=h;
 if(a==='modo')return viewModo();
 if(!R.modo&&!a)return viewModo();
 if(R.modo==='dominada'&&!a){location.replace('#/p/'+curLogro());return}
 if(a==='p'&&isLogro(b)){if(window.TDHDom&&TDHDom.current()!==b)TDHDom.load(b);const bk=VD.querySelector('.back');if(bk){bk.textContent=R.modo==='dominada'?'← Inicio y ajustes':'← El Templo del Hierro';bk.setAttribute('href',R.modo==='dominada'?'#/modo':'#/')}if(!R.activos.includes(b)){R.activos.push(b);saveR()}show(false);document.title=LOGROS[b].nombre;window.TDHDom&&TDHDom.refresh();applyEstilo();scrollTo(0,0);return}
 show(true);scrollTo(0,0);
 if(a==='p'&&b)return viewF(decodeURIComponent(b));
 if(a==='cuaderno')return viewCuaderno();
 if(a==='aprende')return viewAprende(b,c);
 if(a==='estudio')return viewEstudio(b);
 if(a==='c'&&b)return viewC(decodeURIComponent(b),Q.get('comp')==='1');
 return viewHome();
}
addEventListener('hashchange',route);

function pintaBienv(){const h=document.querySelector('#v-app .bv-h1');if(h)h.textContent=R.nombre?`${g('Bienvenida','Bienvenido','Te damos la bienvenida')}, ${R.nombre}`:'El Templo del Hierro'}
function viewModo(){
 show(true);scrollTo(0,0);document.title='El Templo del Hierro';
 V.innerHTML=`<header class="band board"><div class="wrap hero-t"><div><p class="hand" style="margin:0 0 6px;opacity:.8">Hecho por Carlos</p><h1 class="bv-h1"></h1><p class="lead">Tu entrenamiento de fuerza, con un poco de matemática y mucho cariño. Antes de empezar, hazla tuya: son tres pasos y todo se puede cambiar después.</p></div><div class="ill">${ILL}</div></div></header>
 <section class="band"><div class="wrap bienv">${instalarHTML('bienvenida')}
 <div class="paso"><h2><span class="pn">1</span>Tú</h2><div data-personal></div></div>
 <div class="paso"><h2><span class="pn">2</span>Cómo se ve</h2><p class="note" style="margin:0">El estilo, el color y la luz cambian al tiro.</p><div class="estilos" data-estilos></div></div>
 <div class="paso"><h2><span class="pn">3</span>Cómo quieres usarla</h2><p class="note" style="margin:0 0 10px">Toca una para entrar.</p><div class="modos">
 <button type="button" class="modo" data-m="completa"><span class="cat">Todo</span><b>La app completa</b><span>Powerlifting, fuerza, culturismo y la dominada: los programas de la app con kilos calculados desde tus máximos.</span></button>
 <button type="button" class="modo" data-m="dominada"><span class="cat">Simple</span><b>Solo dominadas</b><span>De cero a tu primera dominada, y después de una a cinco. Sin nada más en la pantalla.</span></button>
 </div>${R.modo?`<p class="note" style="margin-top:16px">Ahora usas: ${R.modo==='dominada'?'solo dominadas':'la app completa'}.</p>`:''}</div>
 </div></section>${footer}`;applyEstilo();pintaBienv();
 V.querySelectorAll('.modo').forEach(btn=>btn.onclick=()=>{R.modo=btn.dataset.m;const lg=curLogro();if(R.modo==='dominada'&&!R.activos.includes(lg))R.activos.push(lg);saveR();location.hash=R.modo==='dominada'?'#/p/'+lg:'#/'});
}
function header(title,lead,extra=''){return `<header class="band board"><div class="wrap"><p style="margin:0 0 6px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px"><a href="#/" class="back">← El Templo del Hierro</a><button type="button" class="estilo-btn" data-toggle-estilo></button></p><h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}${extra}</div></header>`}
const footer=`<footer class="band"><div class="wrap"><span>Hecho por Carlos · El Templo del Hierro</span><span class="hand">∎</span></div></footer>`;

async function viewHome(){
 document.title='El Templo del Hierro';
 V.innerHTML=`<header class="band board"><div class="wrap hero-t"><div><p class="hand" style="margin:0 0 6px;opacity:.8;display:flex;justify-content:space-between;align-items:center;gap:8px">Hecho por Carlos<button type="button" class="estilo-btn" data-toggle-estilo></button></p><h1>El Templo del Hierro</h1><p class="lead">Powerlifting, fuerza, culturismo y complementos. Elige un programa, anota tus máximos y sigue el plan semana a semana. Puedes sumarle las dominadas a cualquiera.</p></div><div class="ill">${ILL}</div></div></header>
 <section class="band"><div class="wrap"><h2>Tus programas</h2><div id="h-mine" class="cards"><p class="note">Cargando…</p></div><p style="margin:16px 0 0"><a class="btn ghost" href="#/cuaderno">Tu cuaderno · ${R.hojas.length} ${R.hojas.length===1?'hoja':'hojas'}</a></p></div></section>
 <section class="band" style="padding-top:0"><div class="wrap"><h2>Biblioteca</h2><p class="sub">Los mismos sistemas de la app Android, con sus semanas y porcentajes.</p><div id="h-lib"><p class="note">Cargando…</p></div></div></section>
 <section class="band" style="background:var(--soft)"><div class="wrap"><h2>Ajustes de la app</h2><div data-personal></div><h3 style="margin:22px 0 4px;font-size:19px">Estilo</h3><div class="estilos" data-estilos></div><div data-acertijos></div><div data-respaldo></div><p style="margin:14px 0 0"><a class="link" href="#/modo">Usar solo dominadas</a></p></div></section>${footer}`;applyEstilo();
 let ix;try{ix=await indice()}catch(e){$('h-lib').innerHTML='<p class="note">No se pudo cargar la biblioteca. Revisa tu conexión.</p>';$('h-mine').innerHTML='';return}
 // mis programas
 const mine=[];
 Object.keys(LOGROS).forEach(id=>{if(logroActive(id))mine.push(logroCard(id))});
 R.activos.filter(id=>!isLogro(id)).forEach(id=>{const st=load(fkey(id)),meta=ix.programas.find(x=>x.id===id);if(!st||!meta)return;
  mine.push(`<a class="pcard" href="#/p/${esc(id)}"><span class="cat">${esc(meta.categoria)}</span><b>${esc(meta.nombre)}</b><span class="note">${st.total?`${Object.keys(st.done).length}/${st.total} sesiones`:'Sin empezar'} · ${st.dias} días${st.comp&&st.comp.on?' · + dominada':''}</span></a>`)});
 $('h-mine').innerHTML=mine.length?mine.join(''):'<p class="note">Todavía no tienes programas. Elige uno de la biblioteca.</p>';
 // biblioteca
 const cats=['Complementos',...ix.categorias];
 $('h-lib').innerHTML=cats.map((c,ci)=>{const items=c==='Complementos'?Object.entries(LOGROS).map(([id,l])=>({id,nombre:l.nombre,lema:l.lema,semanas:l.sem,diasPorSemana:'2 o 3'})):ix.programas.filter(x=>x.categoria===c);
  return `<details class="lib"${ci<2?' open':''}><summary><b>${esc(c)}</b><span class="note">${items.length}</span></summary>${items.map(x=>`<a class="lrow" href="#/c/${esc(x.id)}"><span><b>${esc(x.nombre)}</b><span class="note">${esc(x.lema)}</span></span><span class="meta">${esc(x.semanas)} sem · ${esc(x.diasPorSemana)} días</span></a>`).join('')}</details>`}).join('');

}

async function viewC(id,wantComp=false){
 if(isLogro(id)){TDHApp.startLogro(id);return}
 let p;try{p=await prog(id)}catch(e){V.innerHTML=header('No encontrado','Ese programa no está disponible.')+footer;return}
 document.title=p.nombre;
 const st=load(fkey(id));const started=!!(st&&st.started);
 const dias=st?st.dias:p.diasPorSemana,paso=st?st.paso:(R.perfil.paso||2.5),comp=st&&st.comp?{...st.comp}:{on:false,dias:[]};if(wantComp&&!comp.on){comp.on=true;comp.dias=[]}
 const mx=Object.assign({},R.perfil.maxes,st?st.maxes:{});
 V.innerHTML=header(esc(p.nombre),esc(p.lema))+`<section class="band"><div class="wrap cfg">
 <p class="desc">${esc(p.descripcion)}</p>
 <p class="note">${p.semanas} semanas: ${p.etiquetasSemana.map(esc).join(' · ')}</p>
 ${p.maximos.length?`<h3>Tus máximos (1RM)</h3><p class="note">El peso que levantas una vez con buena técnica. Los kilos de cada serie salen de aquí.</p><div class="mx">${p.maximos.map(k=>`<label class="lg">${LIFTS[k]} <input type="number" inputmode="decimal" min="0" step="0.5" id="c-${k}" value="${mx[k]??''}"> kg</label>`).join('')}</div>`:`<p class="note">Este programa se guía por esfuerzo (RPE): eliges el peso según cómo se siente.</p>`}
 <h3>Días por semana</h3><div class="seg" id="c-dias">${[2,3,4,5,6].map(n=>`<button type="button" data-v="${n}" aria-pressed="${n==dias}" ${started?'disabled':''}>${n}${n==p.diasPorSemana?' (original)':''}</button>`).join('')}</div>
 ${started?'<p class="note">Ya empezaste: para cambiar los días, quítalo y vuelve a empezarlo.</p>':`<p class="note">Con otra cantidad de días se reparten o juntan las sesiones conservando el volumen, igual que en la app.</p>`}
 <h3>Redondeo de kilos</h3><div class="seg" id="c-paso">${[1.25,2.5,5].map(n=>`<button type="button" data-v="${n}" aria-pressed="${n==paso}">${kgf(n)} kg</button>`).join('')}</div>
 <h3>Complemento</h3><p class="note" style="margin:0 0 4px">Las dominadas van dentro de un programa a la vez.</p><label class="chk"><input type="checkbox" id="c-comp" ${comp.on?'checked':''}> Sumar las dominadas (${esc(LOGROS[curLogro()].nombre)})</label>
 <div id="c-cdias" ${comp.on?'':'hidden'}><p class="note">Elige 2 o 3 días. Se hace al inicio de esos días, sin remo ni curl.</p><div class="seg" id="c-cd"></div></div>
 <p class="msg" id="c-msg" style="min-height:1.5em"></p>
 <div class="tools"><button class="btn coral" id="c-go">${st?'Guardar cambios':'Empezar programa'}</button>${st?'<button class="btn ghost" id="c-rm">Quitar de mis programas</button>':''}</div>
 </div></section>${footer}`;applyEstilo();
 let D=+dias,P=+paso,CD=comp.dias.length?[...comp.dias]:(comp.on?(+dias>=3?[1,3]:[1,2]):[]);
 const drawCD=()=>{$('c-cd').innerHTML=Array.from({length:D},(_,i)=>i+1).map(n=>`<button type="button" data-v="${n}" aria-pressed="${CD.includes(n)}">Día ${n}</button>`).join('')};drawCD();
 $('c-dias').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;D=+b.dataset.v;CD=CD.filter(n=>n<=D);[...$('c-dias').children].forEach(x=>x.setAttribute('aria-pressed',x===b));drawCD()};
 $('c-paso').onclick=e=>{const b=e.target.closest('button');if(!b)return;P=+b.dataset.v;[...$('c-paso').children].forEach(x=>x.setAttribute('aria-pressed',x===b))};
 $('c-comp').onchange=e=>{$('c-cdias').hidden=!e.target.checked;if(e.target.checked&&!CD.length){CD=D>=3?[1,3]:[1,2];drawCD()}};
 $('c-cd').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.v;CD=CD.includes(n)?CD.filter(x=>x!==n):[...CD,n].sort();drawCD()};
 $('c-go').onclick=async()=>{
  const maxes={};for(const k of p.maximos){const v=+($('c-'+k).value||0);if(!(v>0)){$('c-msg').textContent=`Falta tu máximo de ${LIFTS[k].toLowerCase()}.`;$('c-'+k).focus();return}maxes[k]=v}
  const con=$('c-comp').checked;if(con&&(CD.length<2||CD.length>3)){$('c-msg').textContent='Para la dominada elige 2 o 3 días.';return}
  const nst=Object.assign({v:1,id,started:null,done:{},log:{},notes:{},sel:null},st||{},{maxes,dias:D,paso:P,comp:{on:con,dias:con?CD:[]}});
  nst.total=(p.variantes[String(D)]||[]).length;
  store(fkey(id),nst);Object.assign(R.perfil.maxes,maxes);R.perfil.paso=P;if(!R.activos.includes(id))R.activos.push(id);
  if(con){R.activos.filter(x=>x!==id&&!isLogro(x)).forEach(o=>{const so=load(fkey(o));if(so&&so.comp&&so.comp.on){so.comp={on:false,dias:[]};store(fkey(o),so)}});const lg=curLogro();if(!R.activos.includes(lg))R.activos.push(lg);if(window.TDHDom){if(TDHDom.current()!==lg)await TDHDom.load(lg);TDHDom.asComplement(CD.length)}}
  saveR();location.hash='#/p/'+encodeURIComponent(id)};
 let cr=false;if($('c-rm'))$('c-rm').onclick=()=>{if(!cr){cr=true;$('c-rm').textContent='¿Seguro? Se borra su progreso. Toca otra vez';setTimeout(()=>{cr=false;if($('c-rm'))$('c-rm').textContent='Quitar de mis programas'},5000);return}
  try{localStorage.removeItem(fkey(id))}catch(e){}R.activos=R.activos.filter(x=>x!==id);saveR();location.hash='#/'};
}

async function viewF(id){
 let p;try{p=await prog(id)}catch(e){V.innerHTML=header('No encontrado','Ese programa no está disponible.')+footer;return}
 const st=load(fkey(id));if(!st){location.hash='#/c/'+encodeURIComponent(id);return}
 document.title=p.nombre;const th=await tema();let mo=0;curF={p,st,id};
 if(st.comp&&st.comp.on&&window.TDHDom&&TDHDom.current()!==curLogro())await TDHDom.load(curLogro());
 const ds=daysOf(p,st),wl=weekList(ds);
 if(st.sel==null||!wl.some(w=>w.w===st.sel))st.sel=curWeekF(p,st);
 const save=()=>store(fkey(id),st);
 V.innerHTML=header(esc(p.nombre),`${esc(p.categoria)} · ${st.dias} días por semana · <a href="#/c/${encodeURIComponent(id)}" class="back">Ajustes y máximos</a>`,`<div class="stat" id="f-stat"></div><div class="fig" id="f-fig" style="min-height:190px;margin-top:18px" role="img" aria-label="Intensidad media de cada semana"></div>`)+
 `<div class="band tabsb"><div class="wrap" id="f-tabs"></div></div><section class="band" data-pane="hoy"><div class="wrap" id="f-hoy"></div></section><section class="band" data-pane="programa"><div class="wrap"><div class="weeks" id="f-weeks" role="tablist" aria-label="Semanas"></div><div id="f-week"></div></div></section>
 <section class="band" data-pane="programa" style="padding-top:0"><div class="wrap"><h2>Llevártelo</h2><div class="tools"><button class="btn" id="f-xl">Descargar Excel del programa</button><button class="btn ghost" data-share-resumen>Compartir mi resumen</button></div><p class="msg" id="f-msg" style="min-height:1.5em"></p><div data-recordar></div></div></section>${footer}`;applyEstilo();
 const stat=()=>{const r=totalsF(p,st),cw=curWeekF(p,st),lab=p.etiquetasSemana[cw-1]||'';$('f-stat').innerHTML=`<div><b>${r.d} / ${r.t}</b><span>sesiones hechas</span></div><div><b>Semana ${cw}</b><span>${esc(lab)}</span></div>${p.maximos.map(k=>`<div><b>${kgf(st.maxes[k])} kg</b><span>${LIFTS[k].toLowerCase()}</span></div>`).join('')}`};
 const fig=$('f-fig');
 const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;const vals=wl.map(weekIntensity),mxv=Math.max(...vals.filter(v=>v!=null),.01),mn=Math.min(...vals.filter(v=>v!=null),mxv)-.08;
  const m={l:4,r:4,t:22,b:24},bw=(W-m.l-m.r)/wl.length,cw=curWeekF(p,st);
  fig.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${wl.map((w,i)=>{const v=vals[i];const h=v==null?6:Math.max(6,(H-m.t-m.b)*(v-mn)/(mxv-mn));const x=m.l+i*bw+3,y=H-m.b-h;const done=w.days.every(d=>st.done[dkey(d)]);
   return `<rect x="${x}" y="${y}" width="${Math.max(2,bw-6)}" height="${h}" rx="3" fill="${done?'var(--acc-b)':'var(--on-board)'}" fill-opacity="${done?1:(w.w===cw?.55:.22)}"/>${bw>34&&v!=null?`<text x="${x+(bw-6)/2}" y="${y-6}" text-anchor="middle" font-size="12" fill="var(--on-board)" fill-opacity=".8">${Math.round(v*100)}%</text>`:''}${bw>26?`<text x="${x+(bw-6)/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="var(--on-board)" fill-opacity=".7">${w.w}</text>`:''}`}).join('')}</svg>`};
 new ResizeObserver(draw).observe(fig);
 function dayHTML(d){const comp=st.comp&&st.comp.on?st.comp:null,dn=comp&&window.TDHDom?TDHDom.next():null;const k=dkey(d),lg=st.log[k]||{};let firstBase=true;
   const compBlock=comp&&comp.dias.includes(d.dia)?`<details class="compb" open><summary>Primero: ${esc(LOGROS[curLogro()].nombre)}</summary>${dn?`<p class="note" style="margin:6px 0">${esc(dn.title)}</p>${dn.ex.map(e=>`<div class="ln2"><span>${esc(e.name)}</span><b>${esc(e.dose)}</b><button type="button" class="rest" data-rest="${e.rest}" data-name="${esc(e.name)}">⏱ ${e.rest>=60&&e.rest%60===0?e.rest/60+' min':e.rest+' s'}</button></div>`).join('')}<div class="tools" style="margin-top:8px"><button class="btn ghost" data-domdone="1">Complemento hecho</button><a class="link" href="#/p/${curLogro()}">Abrir →</a></div>`:`<p class="note">Completaste ${esc(LOGROS[curLogro()].nombre)} ∎</p>`}</details>`:'';
   return `<div class="day ${st.done[k]?'done':''}"><h4><span>Día ${d.dia} · ${esc(d.titulo)}</span>${st.done[k]?'<span class="hand" style="color:var(--coral)">∎</span>':''}</h4>${compBlock}
   ${d.ejercicios.map((e,ei)=>{const ws=e.series.map(l=>kgFor(l,e,st));let wu='';if(e.base&&ws[0]&&firstBase){firstBase=false;const ww=warm(ws[0],+st.paso||2.5);if(ww.length)wu=`<p class="note wu2">Calentamiento: ${ww.map(([w,r])=>kgf(w)+'×'+r).join(' · ')}</p>`}
    const fi=p.fichas&&p.fichas[e.nombre];const rest=e.base?(e.series.some(l=>(l.pct||0)>=.85)?240:180):90;
    return `<div class="ex fx"><div class="exh"><b>${esc(e.nombre)}</b>${e.grupo?`<span class="tag">Superserie ${esc(e.grupo)}</span>`:''}</div>${e.nota?`<p class="note" style="margin:0">${esc(e.nota)}</p>`:''}${wu}
    <div class="lines">${e.series.map((l,li)=>`<div class="ln"><span class="sr">${lineText(l)}</span><span class="pc">${l.pct!=null?Math.round(l.pct*100)+' %':''}</span><b class="kg">${ws[li]!=null?kgf(ws[li])+' kg':(l.rpe!=null?'RPE '+kgf(l.rpe):'')}</b>${l.nota?`<span class="lnote">${esc(l.nota)}</span>`:''}</div>`).join('')}</div>
    <div class="row2"><button type="button" class="rest" data-rest="${rest}" data-name="${esc(e.nombre)}">⏱ Descanso ${rest%60?rest+' s':rest/60+' min'}</button><label class="lg"><input type="number" inputmode="decimal" min="0" step="0.5" data-flog="${k}|${ei}" value="${lg[ei]??''}" aria-label="${esc(e.nombre)}: kilos usados"> kg usados</label></div>
    ${fi?`<details class="ficha"><summary>Cómo se hace</summary>${fi.claves?`<p><b>${fi.claves.map(esc).join(' · ')}</b></p>`:''}<ol>${fi.pasos.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${fi.errores.length?`<p class="note">Errores comunes:</p><ul>${fi.errores.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</details>`:''}</div>`}).join('')}
   <label class="chk"><input type="checkbox" data-fdone="${k}" ${st.done[k]?'checked':''}> Sesión hecha</label>
   <input type="text" class="fnote" data-fnote="${k}" placeholder="Notas (cómo te sentiste, RPE real…)" value="${esc(st.notes[k]||'')}"></div>`}
 function renderHoyF(){const el=$('f-hoy');if(!el)return;const r=totalsF(p,st),nx=ds.slice().sort((x,y)=>x.semana-y.semana||x.dia-y.dia).find(d=>!st.done[dkey(d)]),hh=hojaHoy(id),lab=d=>`Semana ${d.semana} · Día ${d.dia}`;
  const hecho=!!(hh&&st.done[hh.k]);let h=hoyTop(r.d,r.t,!nx,hecho)+instalarHTML('hoy');
  if(hecho){const hd=ds.find(x=>dkey(x)===hh.k);h+=`<div class="hoy-ok"><svg class="hoy-tick" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h2>Hoy ya entrenaste</h2><p>${esc(hh.t||'')}</p><div class="btns"><button type="button" class="btn" data-ver-hoja="${hh.n}">Ver la hoja ${hh.n}</button><button type="button" class="btn ghost" data-reabrir="${hh.k}">Reabrir la sesión de hoy</button></div></div></div>${hd?`<details class="hoy-next"><summary>Ver o corregir lo de hoy</summary><div class="days one">${dayHTML(hd)}</div></details>`:''}`;if(nx)h+=`<details class="hoy-next"><summary>La próxima sesión: ${lab(nx)}</summary><div class="days one">${dayHTML(nx)}</div></details>`}
  else if(nx)h+=`<h2 class="hoy-h">${lab(nx)}</h2><p class="sub" style="margin-bottom:0">${esc(nx.titulo)}${p.etiquetasSemana[nx.semana-1]?' · '+esc(p.etiquetasSemana[nx.semana-1]):''}</p>${teaserHTML()}<div class="days one">${dayHTML(nx)}</div>`;
  else h+='<div class="hoy-ok"><svg class="hoy-tick" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h2>Programa terminado</h2><p>Hiciste todas las sesiones. Puedes repetirlo o elegir otro desde el inicio.</p></div></div>';
  el.innerHTML=h}
 function renderTab(){const t=tabDe(!!st.started);V.dataset.tab=t;$('f-tabs').innerHTML=tabsHTML(t);if(t==='hoy'){$('f-week').innerHTML='';$('f-weeks').innerHTML='';renderHoyF()}else{$('f-hoy').innerHTML='';renderWeek()}}
 function renderWeek(){
  $('f-weeks').innerHTML=wl.map(w=>`<button role="tab" data-w="${w.w}" class="${w.w===st.sel?'on':''} ${w.days.every(d=>st.done[dkey(d)])?'ok':''}">Sem ${w.w}${p.etiquetasSemana[w.w-1]?' · '+esc(p.etiquetasSemana[w.w-1]):''}</button>`).join('');
  const w=wl.find(x=>x.w===st.sel);
  const fr=th.frases&&th.frases.length?th.frases[(st.sel-1+mo)%th.frases.length]:null;
  $('f-week').innerHTML=(fr?`<div class="mx">${fr.frase?`<p class="quote">“${esc(fr.frase)}”</p>`:''}<p class="who">${esc(fr.quien)}${fr.frase&&fr.atribuida?' · frase atribuida':''}</p><p class="fact"><b>¿Sabías que…?</b> ${esc(fr.dato)}</p><div class="mx-acc"><a class="more" href="#/aprende/m/${(st.sel-1+mo)%th.frases.length}">Leer más</a><button type="button" class="more" id="f-more">Otro dato →</button></div></div>`:'')+`<div class="days">${w.days.map(dayHTML).join('')}</div>`;
  const wb=$('f-weeks'),b=wb.querySelector('.on');if(b){const l=b.offsetLeft-wb.offsetLeft;if(l<wb.scrollLeft||l+b.offsetWidth>wb.scrollLeft+wb.clientWidth)wb.scrollLeft=l-16}
 }
 stat();renderTab();{const r=totalsF(p,st);fillRecordar({id,nombre:p.nombre,dias:st.dias,restantes:r.t-r.d})}
 V.onclick=e=>{const t=e.target;
  if(t.id==='f-more'){mo++;renderWeek();return}
  const wbtn=t.closest('#f-weeks button');if(wbtn){st.sel=+wbtn.dataset.w;save();renderWeek();return}
  const r=t.closest('.rest');if(r&&window.TDHTimer){TDHTimer(+r.dataset.rest,r.dataset.name);return}
  if(t.closest('[data-domdone]')&&window.TDHDom){TDHDom.markNext();renderTab();return}
  const ra=t.closest('[data-reabrir]');if(ra){delete st.done[ra.dataset.reabrir];st.ton=tonDe(p,st);save();stat();renderTab();draw();return}
  const vt=t.closest('[data-vtab]');if(vt){R.tab=vt.dataset.vtab;saveR();renderTab();scrollTo(0,0);return}};
 V.onchange=e=>{const t=e.target;
  if(t.dataset.fdone){if(!st.started)st.started=today();if(t.checked)st.done[t.dataset.fdone]=today();else delete st.done[t.dataset.fdone];st.ton=tonDe(p,st);save();if(t.checked){const w=wl.find(x=>x.days.some(d=>dkey(d)===t.dataset.fdone));const dd=daysOf(p,st).find(x=>dkey(x)===t.dataset.fdone);let kg=0;if(dd)dd.ejercicios.forEach(e=>e.series.forEach(l=>{const v=kgFor(l,e,st);if(v)kg+=v*l.series*(+l.reps||0)}));TDHFin(w&&w.days.every(d=>st.done[dkey(d)])?'semana':'sesion',{p:id,k:t.dataset.fdone,t:dd?`${p.nombre} · semana ${dd.semana}, día ${dd.dia}`:p.nombre,kg:Math.round(kg)})}stat();renderTab();draw();return}
  if(t.dataset.flog){const [k,ei]=t.dataset.flog.split('|');st.log[k]=st.log[k]||{};if(t.value==='')delete st.log[k][ei];else st.log[k][ei]=+t.value;if(!st.started)st.started=today();save()}};
 V.oninput=e=>{const t=e.target;if(t.dataset.fnote){st.notes[t.dataset.fnote]=t.value;save()}};
 $('f-xl').onclick=async()=>{const msg=x=>$('f-msg').textContent=x;msg('Preparando planilla…');
  try{if(!window.XLSX)await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='xlsx.full.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
   const rows=[['Semana','Etapa','Día','Sesión','Ejercicio','Series','Reps','%','Kg','RPE','Nota','Kg usados','Hecho']];
   ds.forEach(d=>d.ejercicios.forEach((e,ei)=>e.series.forEach((l,li)=>rows.push([d.semana,p.etiquetasSemana[d.semana-1]||'',d.dia,d.titulo,e.nombre,l.series,l.reps+(l.amrap?'+':''),l.pct!=null?Math.round(l.pct*100):'',kgFor(l,e,st)??'',l.rpe??'',[e.nota,l.nota].filter(Boolean).join(' · '),li===0?(st.log[dkey(d)]?.[ei]??''):'',li===0&&ei===0&&st.done[dkey(d)]?'Sí':'']))));
   const ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=[{wch:7},{wch:10},{wch:5},{wch:30},{wch:30},{wch:7},{wch:6},{wch:5},{wch:8},{wch:5},{wch:30},{wch:10},{wch:6}];
   const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Programa');const buf=XLSX.write(wb,{type:'array',bookType:'xlsx'});
   const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),name=p.nombre.replace(/[^\p{L}\p{N} _.-]/gu,'')+'.xlsx',f=new File([blob],name,{type:blob.type});
   if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:p.nombre});msg('Planilla lista.');return}catch(err){if(err&&err.name==='AbortError'){msg('');return}}}
   const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg('Planilla lista.')}catch(err){msg('No se pudo crear la planilla.')}};
}

/* Integración: la pregunta «¿Cómo lo vas a hacer?» de la dominada y los programas de la app */
function compHost(){for(const id of R.activos){if(isLogro(id))continue;const so=load(fkey(id));if(so&&so.comp&&so.comp.on)return{id,st:so}}return null}
window.TDHApp={domRendered(){const el=$('dom-link');if(!el||!window.TDHDom)return;
 const sum=TDHDom.summary(),cb=document.querySelector('[data-cert-btn]');if(cb)cb.hidden=!(sum&&sum.qed);
 if(sum)fillRecordar({dom:true,id:sum.id,nombre:sum.nombre,dias:sum.dias,restantes:sum.t-sum.d});
 const rb=document.querySelector('#v-dom [data-respaldo]');if(rb&&!rb.innerHTML)rb.innerHTML=respaldoHTML();
 const cur=TDHDom.current(),otro=cur==='primera-dominada'?'de-1-a-5':'primera-dominada',os=load(keyOf(otro));
 const nav=cur==='primera-dominada'&&sum&&sum.qed&&!(os&&os.started)?`<p style="margin:0"><b>Siguiente paso:</b> ya puedes hacer una dominada. El corolario te lleva a cinco seguidas.</p><div class="btns"><button type="button" class="btn coral" data-start-logro="de-1-a-5">Corolario: de una a cinco →</button></div>`:os&&(os.started||os.qed)?`<p class="note" style="margin:0">${cur==='primera-dominada'?`Ya empezaste el corolario: <a href="#/p/de-1-a-5">ir a De una a cinco →</a>`:`<a href="#/p/primera-dominada">Ver tu primera dominada${os.qed?' ∎':''}</a>`}</p>`:'';
 if(R.modo!=='completa'){el.innerHTML=nav;return}
 const host=compHost(),modo=TDHDom.modo();
 const name=id=>{const m=IDX&&IDX.programas.find(x=>x.id===id);return m?m.nombre:id};
 if(host){el.innerHTML=nav+`<p><b>Va dentro de ${esc(name(host.id))}</b>, al inicio de los días ${host.st.comp.dias.join(' y ')}.${modo==='completa'?' Como allá ya trabajas espalda y brazos, elige arriba «complemento» para no repetir remo ni curl.':''}</p><div class="btns"><a class="btn" href="#/p/${encodeURIComponent(host.id)}">Abrir ${esc(name(host.id))}</a><a class="btn ghost" href="#/c/${encodeURIComponent(host.id)}">Cambiar días</a></div>`;if(!IDX)indice().then(()=>TDHApp.domRendered()).catch(()=>{});return}
 if(modo!=='complemento'){el.innerHTML=nav;return}
 const fz=R.activos.filter(id=>!isLogro(id)&&load(fkey(id)));
 el.innerHTML=nav+`<p><b>¿A qué rutina de la app la sumas?</b> Así aparece al inicio de los días que elijas, junto a tus kilos.</p><div class="btns">${fz.map(id=>`<a class="btn" href="#/c/${encodeURIComponent(id)}?comp=1">${esc(name(id))}</a>`).join('')}<a class="btn ghost" href="#/">Elegir una rutina de la biblioteca</a></div><p class="note">Si tu rutina de pesas no está en la app, sigue así: haz estos ejercicios al inicio de tu día de espalda.</p>`;
 if(!IDX)indice().then(()=>TDHApp.domRendered()).catch(()=>{})}};

/* ---------- programas de dominadas (logros) ---------- */
const LOGROS={'primera-dominada':{nombre:'Primera dominada',lema:'De cero a tu primera dominada, por fases',sem:'3 a 9'},'de-1-a-5':{nombre:'De una a cinco dominadas',lema:'Corolario: de tu primera a cinco seguidas',sem:'3 a 9'}};
const isLogro=id=>Object.prototype.hasOwnProperty.call(LOGROS,id);
const keyOf=id=>id==='primera-dominada'?'tdh-primera-dominada-v2':'tdh-logro-'+id;
const curLogro=()=>R.logro&&isLogro(R.logro)?R.logro:DOM;
const logroActive=id=>R.activos.includes(id)||!!(load(keyOf(id))||{}).started;
function logroCard(id){const s=load(keyOf(id))||{};let txt;
 if(window.TDHDom&&TDHDom.current()===id){const pr=TDHDom.progress();txt=pr?(pr.qed?'∎ Demostrado':`Semana ${pr.week} de ${pr.weeks} · ${pr.d}/${pr.t} sesiones`):''}
 else txt=s.qed?'∎ Demostrado':s.started?`${Object.keys(s.done||{}).length} sesiones hechas`:'Sin empezar';
 return `<a class="pcard" href="#/p/${id}"><span class="cat">Dominadas</span><b>${esc(LOGROS[id].nombre)}</b><span class="note">${esc(txt)}</span></a>`}
window.TDHApp=window.TDHApp||{};
TDHApp.startLogro=async id=>{if(!isLogro(id))return;R.logro=id;if(!R.activos.includes(id))R.activos.push(id);saveR();
 const host=compHost();if(window.TDHDom){await TDHDom.load(id);if(host)TDHDom.asComplement(host.st.comp.dias.length)}
 location.hash='#/p/'+id};

/* ---------- respaldo como archivo ---------- */
function bkMsg(t){document.querySelectorAll('[data-bk-msg]').forEach(x=>x.textContent=t)}
const respaldoHTML=()=>`<h3 style="margin:24px 0 4px;font-size:19px">Respaldo</h3><p class="note" style="margin:0 0 10px">Todo tu progreso vive en este teléfono. Guarda un archivo de respaldo (por ejemplo en iCloud, Drive o tus archivos) y restáuralo si cambias de teléfono.</p><div class="tools"><button type="button" class="btn ghost" data-bk-save>Guardar respaldo</button><button type="button" class="btn ghost" data-bk-load>Restaurar desde archivo</button></div><p class="msg" data-bk-msg aria-live="polite" style="min-height:1.5em;margin:8px 0 0"></p>`;
async function entregar(blob,nombre,titulo){const f=new File([blob],nombre,{type:blob.type});
 if(navigator.canShare&&navigator.canShare({files:[f]})&&/iPhone|iPad|iPod|Android/.test(navigator.userAgent)){try{await navigator.share({files:[f],title:titulo});return 'ok'}catch(e){if(e&&e.name==='AbortError')return 'cancel'}}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return 'ok'}
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-bk-save]')){const datos={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('tdh-'))datos[k]=localStorage.getItem(k)}
  const blob=new Blob([JSON.stringify({app:'templo-web',v:1,fecha:today(),datos},null,1)],{type:'application/json'});
  const r=await entregar(blob,'Templo respaldo '+today()+'.json','Respaldo El Templo del Hierro');bkMsg(r==='ok'?'Respaldo listo. Guárdalo en un lugar seguro.':'');return}
 if(e.target.closest('[data-bk-load]')){let inp=$('bk-file');if(!inp){inp=document.createElement('input');inp.type='file';inp.id='bk-file';inp.accept='.json,application/json';inp.hidden=true;document.body.appendChild(inp);
   inp.addEventListener('change',async()=>{const f=inp.files&&inp.files[0];inp.value='';if(!f)return;try{const o=JSON.parse(await f.text());if(!o||o.app!=='templo-web'||!o.datos)throw 0;Object.entries(o.datos).forEach(([k,v])=>{if(k.startsWith('tdh-')&&typeof v==='string')localStorage.setItem(k,v)});bkMsg('Respaldo restaurado. Recargando…');setTimeout(()=>location.reload(),700)}catch(err){bkMsg('Ese archivo no es un respaldo de El Templo del Hierro.')}})}
  inp.click();return}
});

/* ---------- recordatorios en el calendario ---------- */
const DIAS=[['LU','Lun','MO'],['MA','Mar','TU'],['MI','Mié','WE'],['JU','Jue','TH'],['VI','Vie','FR'],['SA','Sáb','SA'],['DO','Dom','SU']];
const DEF_DIAS={1:[2],2:[1,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]};
let RCTX=null;
function recordarHTML(ctx){RCTX=ctx;R.recordar=R.recordar||{};const c=R.recordar[ctx.id]||{};const sel=c.dias||DEF_DIAS[ctx.dias]||DEF_DIAS[3];
 return `<h3 style="margin:24px 0 4px;font-size:19px">Recordatorios</h3><p class="note" style="margin:0 0 10px">Agrega tus días de entrenamiento al calendario del teléfono, con un aviso 30 minutos antes. Elige ${ctx.dias} día${ctx.dias>1?'s':''}.</p>
 <div class="seg" data-rc-dias>${DIAS.map((d,i)=>`<button type="button" data-i="${i}" aria-pressed="${sel.includes(i)}">${d[1]}</button>`).join('')}</div>
 <div class="tools" style="margin-top:10px"><label class="lg" style="color:var(--ink)">Hora <input type="time" data-rc-hora value="${esc(c.hora||'19:00')}" style="width:auto"></label><button type="button" class="btn" data-rc-go>Agregar al calendario</button></div><p class="msg" data-rc-msg aria-live="polite" style="min-height:1.5em;margin:8px 0 0"></p>`}
function fillRecordar(ctx){const el=document.querySelector(ctx.dom?'#v-dom [data-recordar]':'#v-app [data-recordar]');if(el)el.innerHTML=recordarHTML(ctx)}
function icsDate(d){const p=n=>String(n).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'T'+p(d.getHours())+p(d.getMinutes())+'00'}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-rc-dias] button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');return}
 if(!e.target.closest('[data-rc-go]')||!RCTX)return;
 const box=e.target.closest('[data-recordar]'),sel=[...box.querySelectorAll('[data-rc-dias] button[aria-pressed=true]')].map(x=>+x.dataset.i),hora=(box.querySelector('[data-rc-hora]').value||'19:00'),msg=t=>box.querySelector('[data-rc-msg]').textContent=t;
 if(!sel.length){msg('Elige al menos un día.');return}
 R.recordar=R.recordar||{};R.recordar[RCTX.id]={dias:sel,hora};saveR();
 const [hh,mm]=hora.split(':').map(Number),now=new Date();let start=null;
 for(let k=0;k<8&&!start;k++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k,hh,mm);const wd=(d.getDay()+6)%7;if(sel.includes(wd)&&d>now)start=d}
 const n=Math.max(1,RCTX.restantes||1),fin=new Date(start.getTime()+60*60000),stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//El Templo del Hierro//ES','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+Date.now()+'-'+Math.random().toString(36).slice(2)+'@templo','DTSTAMP:'+stamp,'DTSTART:'+icsDate(start),'DTEND:'+icsDate(fin),
  'RRULE:FREQ=WEEKLY;BYDAY='+sel.map(i=>DIAS[i][2]).join(',')+';COUNT='+n,'SUMMARY:Entrenar · '+RCTX.nombre,'DESCRIPTION:Abre El Templo del Hierro: '+location.origin+location.pathname,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Entrenar · '+RCTX.nombre,'TRIGGER:-PT30M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const blob=new Blob([ics],{type:'text/calendar'});
 if(/iPhone|iPad|iPod/.test(navigator.userAgent)){const u=URL.createObjectURL(blob);location.assign(u);msg('Abre el archivo y toca «Agregar todo» para sumarlo a tu calendario.');return}
 await entregar(blob,'Entrenar '+RCTX.nombre+'.ics','Recordatorios');msg(`Listo: ${n} sesiones. Abre el archivo descargado para sumarlas a tu calendario.`)});

/* ---------- hitos con números con historia ---------- */
const HITOS_S={1:'Primera sesión registrada. Todo teorema empieza con una primera línea.',2:'Sesión 2: el único número primo par.',5:'Sesión 5: primo, Fibonacci y la cantidad de sólidos platónicos.',6:'Sesión 6: el primer número perfecto, porque 1 + 2 + 3 = 6.',7:'Sesión 7: primo, y además 2³ − 1, un primo de Mersenne.',8:'Sesión 8: Fibonacci y cubo perfecto, 2³.',10:'Sesión 10: un número triangular, 1 + 2 + 3 + 4.',12:'Sesión 12: el primer número abundante: sus divisores 1, 2, 3, 4 y 6 suman 16, más que él.',13:'Sesión 13: primo y Fibonacci a la vez.',16:'Sesión 16: 2⁴ = 4². Es el único caso en que intercambiar base y exponente distintos da lo mismo.',21:'Sesión 21: Fibonacci y triangular, 1 + 2 + … + 6.',25:'Sesión 25: 3² + 4² = 5², el triángulo de Pitágoras más famoso.',28:'Sesión 28: el segundo número perfecto, 1 + 2 + 4 + 7 + 14.',34:'Sesión 34: otro número de Fibonacci.',36:'Sesión 36: cuadrado y triangular a la vez: 6² y 1 + 2 + … + 8.',42:'Sesión 42: según la Guía del autoestopista galáctico, la respuesta a todo.',55:'Sesión 55: Fibonacci y triangular, como el 21.',64:'Sesión 64: 2⁶, las casillas de un tablero de ajedrez.',89:'Sesión 89: Fibonacci, y además primo.',100:'Sesión 100: 1³ + 2³ + 3³ + 4³ = 100.',144:'Sesión 144: 12². Fuera del 1, es el único número de Fibonacci que es un cuadrado.'};
const HITOS_T={1000:'Ya moviste una tonelada en total.',1729:'1.729 kg: el número del taxi de Ramanujan, el menor que es suma de dos cubos de dos maneras.',2718:'2.718 kg: las primeras cifras de e, el número de Euler.',3141:'3.141 kg: las primeras cifras de π.',6174:'6.174 kg: la constante de Kaprekar. Toma cuatro cifras no todas iguales, ordénalas de mayor a menor y de menor a mayor, réstalas y repite: siempre llegas a 6174.',10000:'Diez toneladas: 10⁴ kg.',65536:'65.536 kg: 2¹⁶.',100000:'Cien toneladas: 10⁵ kg.'};
function sesionesTotal(){let n=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k)continue;if(k==='tdh-primera-dominada-v2'||k.startsWith('tdh-logro-')||k.startsWith('tdh-fuerza-')){const s=load(k);if(s&&s.done)n+=Object.keys(s.done).length}}return n}
function tonTotal(){let t=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('tdh-fuerza-')){const s=load(k);if(s&&s.ton)t+=s.ton}}return t}
function hitoNuevo(){R.hitos=R.hitos||{s:{},t:{}};const n=sesionesTotal(),t=tonTotal();let out=null,tt=null;
 Object.keys(HITOS_T).map(Number).filter(v=>v<=t&&!R.hitos.t[v]).forEach(v=>{R.hitos.t[v]=today();tt=HITOS_T[v];out={n:v>=10000?(v/1000)+' t':kgf(v),txt:HITOS_T[v]}});
 if(HITOS_S[n]&&!R.hitos.s[n]){R.hitos.s[n]=today();out={n:String(n),txt:HITOS_S[n]}}
 if(out){if(tt)out.ton=tt;saveR()}return out}
function hitosLista(){R.hitos=R.hitos||{s:{},t:{}};const l=[];Object.entries(R.hitos.s).forEach(([k,d])=>l.push({d,txt:HITOS_S[k]}));Object.entries(R.hitos.t).forEach(([k,d])=>l.push({d,txt:HITOS_T[k]}));return l.filter(x=>x.txt).sort((a,b)=>a.d<b.d?-1:1)}
const hitoSvg=n=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 C36 5 44 13 43 24 C42 36 33 43 22 43 C11 42 5 34 5 23 C6 13 14 6 27 6" fill="none" stroke="var(--acc-b)" stroke-width="2.6" stroke-linecap="round"/><text x="24" y="30" text-anchor="middle" fill="var(--acc-b)" style="font-family:Caveat,cursive" font-weight="700" font-size="${n.length>3?12:n.length>2?16:20}">${esc(n)}</text></svg>`;

/* ---------- imágenes para compartir: resumen y certificado ---------- */
let curF=null;
function pal(){const pr=document.createElement('span');pr.style.position='absolute';pr.style.visibility='hidden';document.body.appendChild(pr);const g=v=>{pr.style.color=`var(${v})`;return getComputedStyle(pr).color};
 const o={board:g('--board'),on:g('--on-board'),acc:g('--acc-b'),bg:g('--bg'),ink:g('--ink'),mut:g('--mut'),grid:g('--grid'),soft:g('--on-board-soft')};pr.remove();o.cuaderno=estilo()==='cuaderno';o.font=o.cuaderno?'Nunito':'Archivo';return o}
async function fuentes(f){try{await Promise.all([document.fonts.load(`800 80px ${f}`),document.fonts.load(`400 40px ${f}`),document.fonts.load(`italic 400 40px ${f}`),document.fonts.load('600 60px Caveat')])}catch(e){}}
function wrap(c,txt,max){const w=String(txt).split(' '),l=[];let s='';w.forEach(x=>{const t=s?s+' '+x:x;if(c.measureText(t).width>max&&s){l.push(s);s=x}else s=t});if(s)l.push(s);return l}
function fondo(c,P,W,H){c.fillStyle=P.board;c.fillRect(0,0,W,H);
 if(P.cuaderno){c.strokeStyle=P.grid;c.lineWidth=2;for(let x=0;x<=W;x+=54){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<=H;y+=54){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.strokeStyle=P.acc;c.globalAlpha=.55;c.lineWidth=3;c.beginPath();c.moveTo(118,0);c.lineTo(118,H);c.stroke();c.globalAlpha=1}
 else{let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9;i++){const x=rnd()*W,y=rnd()*H,r=180+rnd()*320,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=3;c.strokeRect(36,36,W-72,H-72)}}
function check(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=s/5;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+s*.35,y+s*.35);c.lineTo(x+s,y-s*.45);c.stroke()}
function fraseMujer(){const th=TH&&TH.frases?TH.frases:[];const M=['Maryam Mirzakhani','Sofia Kovalévskaya','Sophie Germain','Emmy Noether','Ada Lovelace','Grace Hopper','Katherine Johnson'];const l=th.filter(f=>M.includes(f.quien)&&f.frase);if(!l.length)return null;return l[new Date().getDate()%l.length]}
function resumenDatos(){
 if(!VD.hidden&&window.TDHDom){const s=TDHDom.summary();if(!s)return null;const sr=s.metric?s.metric.serie:[];
  return{titulo:s.titulo,sub:s.started?(s.qed?(s.qed===s.started?`Demostrado el ${fdl(s.qed)}`:`${fdl(s.started)} → ${fdl(s.qed)}`):`Desde el ${fdl(s.started)}`):'Recién empezando',nums:[[String(s.d),'sesiones hechas'],[`${s.weeksDone} de ${s.weeks}`,s.weeksDone===1?'semana completa':'semanas completas'],[s.metric&&s.metric.mejor?s.metric.texto:'—',s.metric?s.metric.nombre.toLowerCase():'mejor marca'],[s.qed?'Q.E.D.':String(hitosLista().length),s.qed?'demostrado':'hitos']],serie:sr,meta:null,qed:s.qed}}
 if(curF){const {p,st}=curF,r=totalsF(p,st),wl=weekList(daysOf(p,st));const vals=wl.map(weekIntensity);const sem=wl.filter(w=>w.days.every(d=>st.done[dkey(d)])).length;const ton=st.ton||0;
  return{titulo:p.nombre,sub:st.started?`Desde el ${fdl(st.started)}`:'Recién empezando',nums:[[String(r.d),'sesiones hechas'],[`${sem} de ${wl.length}`,'semanas completas'],[ton>=1000?kgf(Math.round(ton/100)/10)+' t':kgf(Math.round(ton))+' kg','movidos en total'],[String(hitosLista().length),'hitos']],barras:vals.map((v,i)=>({v,done:wl[i].days.every(d=>st.done[dkey(d)])}))}}
 return null}
const fdl=s=>{if(!s)return'';const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-CL',{day:'numeric',month:'long'})};
async function dibujarResumen(){const D=resumenDatos();if(!D)return null;const P=pal();await fuentes(P.font);await tema();
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');fondo(c,P,W,H);
 const L=P.cuaderno?170:110,RW=W-L-110;c.textBaseline='alphabetic';
 c.fillStyle=P.on;c.globalAlpha=.8;c.font='600 54px Caveat';c.fillText('El Templo del Hierro',L,190);c.globalAlpha=1;
 c.font=`800 96px ${P.font}`;let y=310;wrap(c,D.titulo,RW).slice(0,2).forEach(t=>{c.fillText(t,L,y);y+=104});
 c.font=`400 40px ${P.font}`;c.globalAlpha=.75;c.fillText(D.sub,L,y+6);c.globalAlpha=1;
 let gy=y+110;const cw=RW/2;
 D.nums.forEach((nm,i)=>{const x=L+(i%2)*cw,yy=gy+Math.floor(i/2)*205;c.fillStyle=i===0?P.acc:P.on;c.font=`800 ${nm[0].length>8?84:120}px ${P.font}`;c.fillText(nm[0],x,yy+110);c.fillStyle=P.on;c.globalAlpha=.7;c.font=`400 36px ${P.font}`;c.fillText(nm[1],x,yy+165);c.globalAlpha=1});
 let cy=gy+455;const ch=240;
 c.strokeStyle=P.on;c.globalAlpha=.25;c.lineWidth=2;c.beginPath();c.moveTo(L,cy+ch);c.lineTo(L+RW,cy+ch);c.stroke();c.globalAlpha=1;
 if(D.serie&&D.serie.length>=2){const mx=Math.max(...D.serie)*1.15,n=D.serie.length,px=i=>L+RW*i/(n-1),py=v=>cy+ch-ch*v/mx;
  c.beginPath();D.serie.forEach((v,i)=>i?c.lineTo(px(i),py(v)):c.moveTo(px(i),py(v)));c.lineTo(px(n-1),cy+ch);c.lineTo(px(0),cy+ch);c.closePath();c.fillStyle=P.acc;c.globalAlpha=.16;c.fill();c.globalAlpha=1;
  c.beginPath();D.serie.forEach((v,i)=>i?c.lineTo(px(i),py(v)):c.moveTo(px(i),py(v)));c.strokeStyle=P.acc;c.lineWidth=8;c.lineJoin='round';c.lineCap='round';c.stroke();
  D.serie.forEach((v,i)=>{c.beginPath();c.arc(px(i),py(v),10,0,7);c.fillStyle=P.board;c.fill();c.lineWidth=5;c.stroke()});
  c.fillStyle=P.on;c.globalAlpha=.7;c.font=`400 32px ${P.font}`;c.fillText('Tu progreso, registro a registro',L,cy-24);c.globalAlpha=1}
 else if(D.barras&&D.barras.length){const vs=D.barras.map(b=>b.v).filter(v=>v!=null),mx=Math.max(...vs,.01),mn=Math.min(...vs,mx)-.1,bw=RW/D.barras.length;
  D.barras.forEach((b,i)=>{const h=b.v==null?10:Math.max(10,ch*(b.v-mn)/(mx-mn));c.fillStyle=b.done?P.acc:P.on;c.globalAlpha=b.done?1:.22;const x=L+i*bw+6;c.beginPath();c.roundRect?c.roundRect(x,cy+ch-h,bw-12,h,8):c.rect(x,cy+ch-h,bw-12,h);c.fill();c.globalAlpha=1});
  c.fillStyle=P.on;c.globalAlpha=.7;c.font=`400 32px ${P.font}`;c.fillText('Intensidad de cada semana',L,cy-24);c.globalAlpha=1}
 else{c.fillStyle=P.on;c.globalAlpha=.6;c.font=`400 36px ${P.font}`;c.fillText('Anota tus marcas y aquí aparecerá tu curva.',L,cy+ch/2);c.globalAlpha=1}
 let hy=cy+ch+90;const hl=hitosLista().slice(-2).reverse();
 if(hl.length){c.fillStyle=P.on;c.font='600 50px Caveat';c.fillText('Hitos',L,hy);hy+=30;c.font=`400 34px ${P.font}`;hl.forEach(h=>{const ls=wrap(c,h.txt,RW-70).slice(0,4);check(c,L,hy+30,34,P.acc);c.fillStyle=P.on;ls.forEach((t,j)=>c.fillText(t,L+60,hy+40+j*44));hy+=40+ls.length*44+14})}
 const fr=fraseMujer();if(fr&&hy<H-250){let qy=Math.max(hy+40,H-300);c.fillStyle=P.on;c.font=`italic 400 38px ${P.font}`;const ls=wrap(c,'“'+fr.frase+'”',RW).slice(0,3);ls.forEach((t,j)=>c.fillText(t,L,qy+j*50));c.globalAlpha=.7;c.font=`700 32px ${P.font}`;c.fillText('— '+fr.quien,L,qy+ls.length*50+14);c.globalAlpha=1}
 c.fillStyle=P.acc;c.font=`800 64px ${P.font}`;c.textAlign='right';c.fillText('∎',W-100,H-100);c.textAlign='left';c.fillStyle=P.on;c.globalAlpha=.6;c.font=`400 30px ${P.font}`;c.fillText('El Templo del Hierro · hecho por Carlos',L,H-110);c.globalAlpha=1;
 return cv}
async function dibujarCert(){const s=window.TDHDom&&TDHDom.summary();if(!s||!s.qed)return null;const P=pal();await fuentes(P.font);
 const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');fondo(c,P,W,H);
 c.strokeStyle=P.on;c.globalAlpha=.35;c.lineWidth=3;c.strokeRect(48,48,W-96,H-96);c.lineWidth=1.5;c.strokeRect(62,62,W-124,H-124);c.globalAlpha=1;
 const L=P.cuaderno?170:120,RW=W-L-120;
 c.fillStyle=P.on;c.globalAlpha=.8;c.font='600 48px Caveat';c.textAlign='center';c.fillText('El Templo del Hierro',W/2,160);c.textAlign='left';c.globalAlpha=1;
 const th=s.teorema||{nombre:'Teorema',enunciado:'{quien} logró su meta.'};const nom=(R.nombre||'').trim();
 const enun=nom?th.enunciado.replace('{quien}',nom):th.enunciado.replace('{quien} puede','Puedo').replace('{quien}','Yo');
 c.font=`800 60px ${P.font}`;c.fillText(th.nombre+'.',L,290);
 c.font=`italic 400 52px ${P.font}`;let y=370;wrap(c,enun,RW).forEach(t=>{c.fillText(t,L,y);y+=66});
 y+=50;c.font=`italic 800 42px ${P.font}`;c.fillText('Demostración.',L,y);y+=62;c.font=`400 38px ${P.font}`;
 const lin=[s.started===s.qed?`${s.d} ${s.d===1?'sesión':'sesiones'}, el ${fdl(s.qed)}.`:`${s.d} ${s.d===1?'sesión':'sesiones'} entre el ${fdl(s.started)} y el ${fdl(s.qed)}.`,s.metric&&s.metric.primero!=null&&s.metric.mejor?`${s.metric.nombre}: de ${s.metric.primero} a ${s.metric.texto}.`:null,s.weeksDone>1?`${s.weeksDone} semanas completas, una sobre otra.`:null].filter(Boolean);
 lin.forEach(t=>{wrap(c,t,RW-50).forEach((u,j)=>{if(j===0){c.fillStyle=P.acc;c.fillText('•',L,y)}c.fillStyle=P.on;c.fillText(u,L+40,y);y+=52});y+=8});
 c.fillStyle=P.acc;c.font=`800 70px ${P.font}`;c.textAlign='right';c.fillText('∎',L+RW,y+20);c.textAlign='left';
 const sx=W-260,sy=H-260,r=138;c.save();c.translate(sx,sy);c.rotate(-.21);c.strokeStyle=P.acc;c.fillStyle=P.acc;c.lineWidth=6;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.lineWidth=2.5;c.beginPath();c.arc(0,0,r-18,0,7);c.stroke();
 c.font=`800 46px ${P.font}`;c.textAlign='center';c.fillText('Q.E.D.',0,10);c.font=`700 20px ${P.font}`;c.fillText(fdl(s.qed),0,44);
 const ring='DEMOSTRADO · EL TEMPLO DEL HIERRO · ';c.font=`800 19px ${P.font}`;const ang=2*Math.PI/ring.length;for(let i=0;i<ring.length;i++){c.save();c.rotate(i*ang);c.translate(0,-(r-32));c.fillText(ring[i],0,0);c.restore()}c.restore();
 c.fillStyle=P.on;c.font='600 46px Caveat';c.fillText('Hecho por Carlos',L,H-150);c.globalAlpha=.4;c.lineWidth=2;c.strokeStyle=P.on;c.beginPath();c.moveTo(L,H-130);c.lineTo(L+360,H-130);c.stroke();c.globalAlpha=1;
 return cv}
let SH=null;
async function abrirCompartir(tipo){let m=$('share');if(!m){m=document.createElement('div');m.id='share';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m)}
 const titulo=tipo==='cert'?'Tu certificado':'Tu resumen';
 m.innerHTML=`<div class="sh-in"><h3>${titulo}</h3>${tipo==='cert'?`<label class="lg" style="color:var(--ink)">Nombre en el certificado <input type="text" id="sh-nom" value="${esc(R.nombre||'')}" placeholder="Opcional" style="width:180px"></label>`:''}<div class="sh-img"><p class="note">Dibujando…</p></div><div class="tools" style="justify-content:center"><button type="button" class="btn coral" id="sh-go">Compartir o guardar</button><button type="button" class="btn ghost" id="sh-x">Cerrar</button></div></div>`;m.hidden=false;
 const pintar=async()=>{const cv=tipo==='cert'?await dibujarCert():await dibujarResumen();if(!cv){m.querySelector('.sh-img').innerHTML='<p class="note">Todavía no hay datos para mostrar.</p>';SH=null;return}SH=cv;const im=new Image();im.alt=titulo;im.src=cv.toDataURL('image/png');m.querySelector('.sh-img').innerHTML='';m.querySelector('.sh-img').appendChild(im)};
 await pintar();
 const nm=$('sh-nom');if(nm)nm.onchange=()=>{R.nombre=nm.value.trim();saveR();pintar()};
 $('sh-x').onclick=()=>{m.hidden=true};
 $('sh-go').onclick=()=>{if(!SH)return;SH.toBlob(async b=>{if(!b)return;await entregar(b,(tipo==='cert'?'Certificado':'Resumen')+' El Templo del Hierro.png',titulo)},'image/png')}}
window.TDHShare={cert:()=>abrirCompartir('cert'),resumen:()=>abrirCompartir('resumen')};
document.addEventListener('click',e=>{const sl=e.target.closest('[data-start-logro]');if(sl){TDHApp.startLogro(sl.dataset.startLogro);return}if(e.target.closest('[data-share-resumen]'))TDHShare.resumen();else if(e.target.closest('[data-cert-btn]'))TDHShare.cert()});

function tonDe(p,st){let t=0;daysOf(p,st).forEach(d=>{if(!st.done[dkey(d)])return;d.ejercicios.forEach(e=>e.series.forEach(l=>{const k=kgFor(l,e,st);if(k)t+=k*l.series*(+l.reps||0)}))});return Math.round(t)}

/* ---------- cuaderno: una hoja por cada sesión terminada ---------- */
const SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(c=>SUPD[+c]).join('');
const NUM={1:'El 1 no es primo ni compuesto: es la unidad. Todo teorema empieza con una primera línea.',
 2:'El 2 es el único número primo par.',
 3:'El 3 es triangular (1 + 2) y es el primer primo impar.',
 4:'4 = 2². Y con 4 colores basta para pintar cualquier mapa sin que dos países vecinos queden del mismo color: lo demostraron Appel y Haken en 1976.',
 5:'El 5 es primo, está en la sucesión de Fibonacci y es la cantidad de sólidos platónicos que existen.',
 6:'El 6 es el primer número perfecto: sus divisores 1, 2 y 3 suman justo 6.',
 7:'El 7 es primo y además 2³ − 1: un primo de Mersenne.',
 8:'8 = 2³, y está en la sucesión de Fibonacci.',
 9:'9 = 3², y también 1³ + 2³ = 9.',
 10:'El 10 es triangular: 1 + 2 + 3 + 4. Así se ordenan los palos del bowling.',
 11:'El 11 es primo y capicúa: se lee igual al revés.',
 12:'El 12 es el primer número abundante: sus divisores 1, 2, 3, 4 y 6 suman 16, más que él.',
 13:'El 13 es primo y está en la sucesión de Fibonacci.',
 14:'14 = 1² + 2² + 3²: con 14 naranjas se arma una pirámide de base cuadrada de tres pisos.',
 15:'El 15 es triangular: 1 + 2 + 3 + 4 + 5, como las bolas de pool dentro del triángulo.',
 16:'16 = 2⁴ = 4². Es el único caso en que intercambiar una base y un exponente distintos da lo mismo.',
 17:'Con regla y compás se puede dibujar un polígono regular de 17 lados. Gauss lo demostró a los 18 años y quería ese polígono en su lápida.',
 18:'El 18 es el único número que es el doble de la suma de sus cifras: 2 × (1 + 8) = 18.',
 20:'Un icosaedro tiene 20 caras: es el sólido platónico con más caras.',
 21:'El 21 está en la sucesión de Fibonacci y es triangular: 1 + 2 + … + 6.',
 23:'Con solo 23 personas en una sala, ya es más probable que no que dos estén de cumpleaños el mismo día: la paradoja del cumpleaños.',
 24:'24 = 4! = 4 · 3 · 2 · 1: las maneras distintas de ordenar cuatro cosas.',
 25:'25 = 5² = 3² + 4²: el triángulo de Pitágoras más famoso.',
 26:'El 26 es el único número que está justo entre un cuadrado (25) y un cubo (27). Lo demostró Fermat.',
 27:'27 = 3³: las piezas de un cubo de Rubik de 3 × 3 × 3.',
 28:'El 28 es el segundo número perfecto: 1 + 2 + 4 + 7 + 14 = 28.',
 31:'31 = 2⁵ − 1, otro primo de Mersenne.',
 32:'32 = 2⁵: si doblas una hoja por la mitad cinco veces, quedan 32 capas.',
 34:'El 34 está en la sucesión de Fibonacci, y es lo que suma cada fila, columna y diagonal de un cuadrado mágico de 4 × 4.',
 36:'36 es cuadrado y triangular a la vez: 6² y 1 + 2 + … + 8.',
 42:'Según la Guía del autoestopista galáctico, 42 es la respuesta a la pregunta fundamental de la vida, el universo y todo lo demás.',
 45:'45 es triangular: 1 + 2 + … + 9, la suma de todas las cifras.',
 55:'El 55 está en la sucesión de Fibonacci y es triangular: 1 + 2 + … + 10.',
 60:'Los babilonios contaban en base 60, y por eso una hora tiene 60 minutos. El 60 se divide por 1, 2, 3, 4, 5 y 6.',
 64:'64 = 2⁶ = 8²: las casillas de un tablero de ajedrez.',
 70:'El 70 es el menor número raro: sus divisores suman más que él, pero ningún grupo de ellos suma justo 70.',
 72:'La regla del 72: divide 72 por el interés anual y sabrás, aproximadamente, en cuántos años se duplica un ahorro.',
 73:'El 73 es el primo número 21; al revés, 37, es el primo número 12; y 21 = 7 × 3.',
 81:'81 = 3⁴ = 9².',
 89:'El 89 está en la sucesión de Fibonacci y es primo.',
 100:'100 = 1³ + 2³ + 3³ + 4³.',
 120:'120 = 5!: las maneras de ordenar cinco cosas.',
 127:'127 = 2⁷ − 1, un primo de Mersenne.',
 144:'144 = 12². Fuera del 1, es el único número de Fibonacci que es un cuadrado.',
 153:'153 = 1³ + 5³ + 3³: es igual a la suma de los cubos de sus cifras.',
 220:'220 y 284 son números amigos: los divisores de cada uno suman el otro.',
 284:'284 y 220 son números amigos: los divisores de cada uno suman el otro.',
 365:'365 = 10² + 11² + 12² = 13² + 14². Un año entero en cinco cuadrados.',
 496:'El 496 es el tercer número perfecto.',
 720:'720 = 6!: las maneras de ordenar seis cosas.'};
function factores(n){const f=[];let m=n;for(let p=2;p*p<=m;p++){let e=0;while(m%p===0){m/=p;e++}if(e)f.push([p,e])}if(m>1)f.push([m,1]);return f}
const ndiv=n=>{let c=0;for(let i=1;i*i<=n;i++)if(n%i===0)c+=i*i===n?1:2;return c};
const FIBS=(()=>{const a=[1,2];while(a[a.length-1]<1e7)a.push(a[a.length-1]+a[a.length-2]);return new Set(a)})();
function propiedad(n){
 if(NUM[n])return NUM[n];
 const l=[],f=factores(n),r=Math.round(Math.sqrt(n)),c=Math.round(Math.cbrt(n)),tk=(Math.sqrt(8*n+1)-1)/2,s=String(n);
 if(f.length===1&&f[0][1]===1)l.push(`El ${n} es primo: solo se divide por 1 y por sí mismo.`);
 if(f.length===1&&f[0][0]===2)l.push(`${n} = 2${sup(f[0][1])}.`);
 else if(r*r===n)l.push(`${n} es un cuadrado perfecto: ${r}².`);
 else if(c*c*c===n)l.push(`${n} es un cubo perfecto: ${c}³.`);
 if(Number.isInteger(tk))l.push(`El ${n} es triangular: 1 + 2 + … + ${tk}.`);
 if(FIBS.has(n))l.push(`El ${n} está en la sucesión de Fibonacci.`);
 if(s.length>1&&s===[...s].reverse().join(''))l.push(`El ${n} es capicúa.`);
 if(!l.length)l.push(`${n} = ${f.map(([p,e])=>p+(e>1?sup(e):'')).join(' · ')}, y tiene ${ndiv(n)} divisores.`);
 return l.slice(0,2).join(' ')+` En binario se escribe ${n.toString(2)}.`}
const hojaOn=()=>R.hojaAuto!==false;
if(!Array.isArray(R.hojas)){R.hojas=[];const n=sesionesTotal();for(let i=1;i<=n;i++)R.hojas.push({n:i,f:null,t:'Antes del cuaderno'});saveR()}
const mentes=()=>TH&&TH.frases?TH.frases:[];
const menteDe=n=>{const m=mentes();return m.length?m[(n-1)%m.length]:null};
const fechaL=f=>{if(!f)return '';const [y,m,d]=f.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'})};
function hojaNueva(ctx,sem){if(R.hojas.some(x=>x.p===ctx.p&&x.k===ctx.k&&x.f===today()))return null;
 const h={n:R.hojas.length+1,f:today(),p:ctx.p,k:ctx.k,t:ctx.t};if(ctx.kg)h.kg=ctx.kg;if(sem)h.sem=1;R.hojas.push(h);saveR();return h}
window.TDHFin=async(kind,ctx)=>{const h=ctx?hojaNueva(ctx,kind==='semana'):null;
 if(!h||!hojaOn()){TDHAnimo(kind);return}
 const hi=hitoNuevo();if(hi&&hi.ton){h.ton=hi.ton;saveR()}
 await tema();abrirHoja(h,false)};
const circ=(n,big)=>`<svg class="hj-circ" viewBox="0 0 120 120" aria-hidden="true"><path pathLength="1" d="M60 10 C92 10 112 32 110 62 C108 94 86 112 56 110 C26 108 9 88 10 58 C11 30 32 12 68 13" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><text x="60" y="${big?78:76}" text-anchor="middle" fill="currentColor" style="font-family:Caveat,cursive" font-weight="700" font-size="${String(n).length>3?36:String(n).length>2?46:58}">${n}</text></svg>`;
function hojaHTML(h,tapa){
 const m=menteDe(h.n),total=mentes().length,q=ACERTIJOS[(h.n-1)%ACERTIJOS.length],dia=h.f?h.f.split('-').map(Number):null;
 const pag=`<div class="hj-page"><div class="hj-top"><span class="hand">Hoja ${h.n}</span><span>${esc(h.f?fechaL(h.f):'Antes del cuaderno')}</span></div>
 ${h.t&&h.f?`<p class="hj-t">${esc(h.t)}</p>`:''}
 <div class="hj-num">${circ(h.n)}<p>${esc(propiedad(h.n))}</p></div>${chipsC(conceptosDe(h.n))}
 ${h.sem||h.kg||h.ton?`<ul class="hj-extra">${h.sem?'<li>Semana completa. Otra demostrada.</li>':''}${h.kg?`<li>Hoy moviste ${kgf(h.kg)} kg.</li>`:''}${h.ton?`<li>${esc(h.ton)}</li>`:''}</ul>`:''}
 ${m?`<div class="hj-mente"><p class="hj-lab">Se desbloqueó · mente ${((h.n-1)%total)+1} de ${total}</p>${m.frase?`<p class="quote">“${esc(m.frase)}”</p>`:''}<p class="who">${esc(m.quien)}${m.frase&&m.atribuida?' · frase atribuida':''}</p><p class="fact">${m.frase?'':'<b>¿Sabías que…?</b> '}${esc(m.dato)}</p><a class="link" href="#/aprende/m/${(h.n-1)%total}">Leer su historia →</a></div>`:''}
 <div class="hj-q"><p class="hj-lab">Para pensar de vuelta a casa</p><p>${esc(q[0])}</p><button type="button" class="link" data-hj-ans>Ver respuesta</button><p class="ans" hidden>${esc(q[1])}</p></div>
 <div class="tools"><a class="btn" href="#/cuaderno">Ver mi cuaderno</a><button type="button" class="btn ghost" data-hj-x>Cerrar</button></div></div>`;
 const cover=tapa&&dia?`<button type="button" class="hj-cover" aria-label="Arrancar la hoja ${h.n} y ver lo que trae"><span class="hj-band"><span>Hoja ${h.n}</span></span><span class="hj-dn">${dia[2]}</span><span class="hj-mo">${esc((d=>d.toLocaleDateString('es-CL',{weekday:'long'})+' · '+d.toLocaleDateString('es-CL',{month:'long'}))(new Date(dia[0],dia[1]-1,dia[2])))}</span><span class="hj-ct">${esc(h.t||'')}</span><span class="hj-hint">Toca para arrancar la hoja</span></button>`:'';
 return `<div class="hj-in${tapa?'':' vista'}" role="dialog" aria-modal="true" aria-label="Hoja ${h.n} de tu cuaderno">${pag}${cover}</div>`}
function abrirHoja(h,vista){let el=$('hoja');if(!el){el=document.createElement('div');el.id='hoja';document.body.appendChild(el)}
 el.innerHTML=hojaHTML(h,!vista);el.hidden=false;document.body.classList.add('hj-abierta');const t=el.querySelector('.hj-cover')||el.querySelector('[data-hj-x]');t&&t.focus({preventScroll:true})}
function cerrarHoja(){const el=$('hoja');if(el&&!el.hidden){el.hidden=true;el.innerHTML='';document.body.classList.remove('hj-abierta')}}
document.addEventListener('click',e=>{const el=$('hoja');if(!el||el.hidden||!el.contains(e.target))return;
 const cv=e.target.closest('.hj-cover');if(cv){const fin=()=>{cv.remove();const hi=el.querySelector('.hj-in');if(!hi)return;hi.classList.add('vista');const x=el.querySelector('[data-hj-x]');x&&x.focus({preventScroll:true})};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)fin();else{cv.classList.add('tear');setTimeout(fin,650)}return}
 if(e.target.closest('[data-hj-ans]')){const b=e.target.closest('[data-hj-ans]');b.nextElementSibling.hidden=false;b.remove();return}
 if(e.target.closest('[data-hj-x]')||e.target===el)cerrarHoja()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')cerrarHoja()});
addEventListener('hashchange',cerrarHoja);
const hojaAjHTML=()=>`<label class="chk" style="margin-top:10px"><input type="checkbox" data-hoja-aj ${hojaOn()?'checked':''}> Hoja del cuaderno al terminar cada sesión</label>`;
document.addEventListener('change',e=>{if(e.target.matches('input[data-hoja-aj]')){R.hojaAuto=e.target.checked;saveR();document.querySelectorAll('input[data-hoja-aj]').forEach(x=>x.checked=hojaOn())}});
const lunes=d=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function racha(){const S=new Set(R.hojas.filter(h=>h.f).map(h=>{const [y,m,d]=h.f.split('-').map(Number);return ymd(lunes(new Date(y,m-1,d)))}));
 let w=lunes(new Date()),n=0;if(!S.has(ymd(w)))w.setDate(w.getDate()-7);while(S.has(ymd(w))){n++;w.setDate(w.getDate()-7)}return n}
async function viewCuaderno(){
 await tema();document.title='Tu cuaderno';const H=R.hojas,total=mentes().length,des=Math.min(H.length,total);
 const back=PREV&&PREV!=='#/cuaderno'?PREV:(R.modo==='dominada'?'#/p/'+curLogro():'#/');
 const porDia={};H.forEach(h=>{if(h.f)(porDia[h.f]=porDia[h.f]||[]).push(h.n)});
 const hoy=today(),ini=lunes(new Date()),pri=H.filter(x=>x.f).map(x=>x.f).sort()[0];let nS=4;if(pri){const [y,m,dd]=pri.split('-').map(Number);nS=Math.min(12,Math.max(4,Math.round((ini-lunes(new Date(y,m-1,dd)))/6048e5)+1))}ini.setDate(ini.getDate()-7*(nS-1));
 let cal='<span></span>'+['L','M','M','J','V','S','D'].map(x=>`<span class="cw">${x}</span>`).join('');
 for(let w=0;w<nS;w++){const d0=new Date(ini);d0.setDate(d0.getDate()+7*w);const prev=new Date(d0);prev.setDate(prev.getDate()-7);
  cal+=`<span class="cm">${w===0||prev.getMonth()!==d0.getMonth()?esc(d0.toLocaleDateString('es-CL',{month:'short'}).replace('.','')):''}</span>`;
  for(let i=0;i<7;i++){const d=new Date(d0);d.setDate(d.getDate()+i);const k=ymd(d),l=porDia[k];
   cal+=`<span class="c${l?' on':''}${k===hoy?' hoy':''}${k>hoy?' fut':''}" title="${esc(fechaL(k))}${l?' · hoja '+l.join(', '):''}">${l?l[l.length-1]:d.getDate()}</span>`}}
 V.innerHTML=`<header class="band board"><div class="wrap"><p style="margin:0 0 6px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px"><a href="${back}" class="back">← Volver</a><button type="button" class="estilo-btn" data-toggle-estilo></button></p><h1>Tu cuaderno</h1><p class="lead">Una hoja por cada sesión que terminas. Cada una trae su número, una mente de la matemática y algo para pensar.</p>
 <div class="stat" id="cu-stat"><div><b>${H.length}</b><span>${H.length===1?'hoja':'hojas'}</span></div><div><b>${des} de ${total}</b><span>mentes desbloqueadas</span></div><div><b>${racha()}</b><span>semanas seguidas</span></div></div></div></header>
 <section class="band"><div class="wrap cuad"><div><h2>Calendario</h2><p class="sub">Cada día entrenado muestra el número de su hoja.</p><div class="cal">${cal}</div></div>
 <div><h2>Hojas</h2>${H.length?`<div class="minis">${H.slice().reverse().map(h=>{const m=menteDe(h.n);return `<button type="button" class="mini" data-hoja="${h.n}"><span class="hand">${h.n}</span><span class="mf">${esc(h.f?fechaL(h.f):'Antes del cuaderno')}</span>${m?`<span class="mm">${esc(m.quien)}</span>`:''}</button>`}).join('')}</div>`:'<p class="note">Todavía no hay hojas. Marca una sesión como hecha y aparece la primera.</p>'}</div></div></section>
 <section class="band" style="padding-top:0"><div class="wrap"><h2>Mentes del cuaderno</h2><p class="sub"><a class="link" href="#/aprende">Todo para aprender →</a> ${des===total?'Colección completa. Las hojas que vienen repasan a estas mismas mentes.':`Cada hoja desbloquea una. Te faltan ${total-des}.`}</p><div class="mentes">${mentes().map((m,i)=>i<des?`<a class="mt" href="#/aprende/m/${i}"><b>${esc(m.quien)}</b><span>hoja ${i+1}</span></a>`:`<span class="mt lock"><b>?</b><span>hoja ${i+1}</span></span>`).join('')}</div>${hojaAjHTML()}</div></section>${footer}`;applyEstilo();
 V.onclick=e=>{const b=e.target.closest('[data-hoja]');if(b){const h=R.hojas[+b.dataset.hoja-1];if(h)abrirHoja(h,true)}}}

/* ---------- pestañas Hoy / Programa ---------- */
let TAB0=null;
const tabDe=started=>{if(R.tab==='hoy'||R.tab==='programa')return R.tab;if(!TAB0)TAB0=started?'hoy':'programa';return TAB0};
const tabsHTML=t=>`<nav class="vtabs" aria-label="Vista"><button type="button" data-vtab="hoy" aria-selected="${t==='hoy'}">Hoy</button><button type="button" data-vtab="programa" aria-selected="${t==='programa'}">Programa</button><a href="#/cuaderno" aria-selected="false">Cuaderno</a><a href="#/aprende" aria-selected="false">Aprende</a></nav>`;
function hojaHoy(pid){for(let i=R.hojas.length-1;i>=0;i--){const h=R.hojas[i];if(h.f!==today())break;if(h.p===pid)return h}return null}
function teaserHTML(){const n=R.hojas.length+1,m=menteDe(n),nueva=n<=mentes().length;
 return `<div class="hoy-teaser">${circ(n)}<p><b>Al terminar arrancas la hoja ${n}.</b> ${m?(nueva?`Trae una mente nueva. Pista: su nombre empieza con «${esc([...m.quien][0])}».`:`Vuelve ${esc(m.quien)}, con un número nuevo.`):''}</p></div>`}
const hoyFecha=()=>new Date().toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'});
Object.assign(window.TDHApp,{tab:tabDe,setTab:t=>{R.tab=t;saveR()},hojaHoy,teaser:teaserHTML,tabs:tabsHTML});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver-hoja]');if(b){const h=R.hojas[+b.dataset.verHoja-1];if(h)tema().then(()=>abrirHoja(h,true))}});

/* ---------- Hoy: saludo, cuidado y planta ---------- */
function saludo(){const hr=new Date().getHours(),s=hr<5?'Buenas noches':hr<12?'Buenos días':hr<20?'Buenas tardes':'Buenas noches';return R.nombre?`${s}, ${R.nombre}`:s}
const CUIDA_PRE=['La constancia le gana al apuro.','Hoy no tiene que ser perfecto: tiene que ser hecho.','Técnica primero, números después.','Escucha a tu cuerpo: cansancio sí, dolor no.','Una sesión a la vez. Así se demuestran los teoremas largos.'];
const CUIDA_POST=['Ahora: agua, algo rico y dormir bien. La fuerza se construye descansando.','Lo más importante de hoy ya está hecho. El resto es descansar.','Tus músculos crecen mientras descansas. Date ese regalo.','Mañana puedes notar los músculos: es normal y se pasa.'];
const diaN=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)};
function cuidado(hecho){if(hecho)return CUIDA_POST[diaN()%CUIDA_POST.length];
 const l=R.hojas.filter(h=>h.f).map(h=>h.f).sort().pop();
 if(!R.hojas.length)return 'Primera sesión: tómala con calma y fíjate en la técnica. Lo demás llega solo.';
 if(l){const [y,m,d]=l.split('-').map(Number),dias=Math.round((new Date().setHours(12,0,0,0)-new Date(y,m-1,d,12))/864e5);
  if(dias===1)return 'Entrenaste ayer. Si sientes el cuerpo cargado, descansar hoy también es parte del plan.';
  if(dias>=7)return `Volver también es parte del plan. ${g('Bienvenida de vuelta','Bienvenido de vuelta','Qué bueno verte de nuevo')}: hoy, suave y con buena técnica.`}
 return CUIDA_PRE[diaN()%CUIDA_PRE.length]}
function planta(d,t,flor){const n=Math.max(0,Math.min(d,16)),H=40+56*Math.min(1,t?d/t:0),top=104-H,nueva=R.hojas.length&&R.hojas[R.hojas.length-1].f===today();
 let lv='';for(let i=0;i<n;i++){const y=100-(i+1)*(H/(n+1)),s=i%2?1:-1,len=10+Math.min(6,i*.5);
  lv+=`<path class="${nueva&&i===n-1?'nueva':''}" d="M40 ${y} q ${s*len*.55} ${-len*.75} ${s*len} ${-len*.25} q ${-s*len*.45} ${len*.6} ${-s*len} ${len*.25}Z" fill="var(--leaf)" fill-opacity=".85" stroke="var(--leaf)" stroke-width="1" style="transform-origin:40px ${y}px"/>`}
 const cima=flor?[0,72,144,216,288].map(r=>`<ellipse cx="40" cy="${top-7}" rx="5" ry="9" fill="var(--acc-b)" fill-opacity=".9" transform="rotate(${r} 40 ${top})"/>`).join('')+`<circle cx="40" cy="${top}" r="4" fill="var(--sun)"/>`:`<ellipse cx="40" cy="${top-3}" rx="3.6" ry="6" fill="var(--acc-b)" fill-opacity=".85"/>`;
 return `<svg class="planta" viewBox="0 0 80 140" role="img" aria-label="Tu planta: ${d} ${d===1?'hoja':'hojas'}, una por sesión"><path d="M40 104 C ${38} ${104-H*.4} ${43} ${104-H*.7} 40 ${top}" fill="none" stroke="var(--leaf)" stroke-width="2.4" stroke-linecap="round"/>${lv}${cima}<path d="M24 106 L56 106 L52 132 Q40 136 28 132Z" fill="var(--petal)" stroke="var(--ink)" stroke-opacity=".35" stroke-width="1.4"/><path d="M22 104 L58 104" stroke="var(--ink)" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></svg>`}
function hoyTop(d,t,flor,hecho){return `<div class="hoy-top"><div><p class="hoy-hola">${esc(saludo())}</p><p class="hoy-k">${esc(hoyFecha())} · ${d} de ${t} sesiones hechas</p><p class="hoy-cuida">${esc(cuidado(hecho))}</p></div>${planta(d,t,flor)}</div>`}
Object.assign(window.TDHApp,{hoyTop,trato});

/* ---------- instalar en la pantalla de inicio ---------- */
const esIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const esMovil=esIOS||/Android|Mobile/.test(navigator.userAgent);
const instalada=()=>!!(navigator.standalone||matchMedia('(display-mode: standalone)').matches);
let BIP=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;document.querySelectorAll('[data-inst-go]').forEach(b=>b.hidden=false)});
addEventListener('appinstalled',()=>{document.querySelectorAll('.inst-card').forEach(c=>c.remove())});
const COMPARTIR='<svg class="ic-share" viewBox="0 0 20 24" aria-label="Compartir"><path d="M10 15 V2 M5.5 6.5 L10 2 L14.5 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10 H3.5 V22 H16.5 V10 H14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
function instalarHTML(lugar){if(!esMovil||instalada())return'';if(lugar==='hoy'&&R.instNo&&Date.now()-R.instNo<7*864e5)return'';
 const no=lugar==='hoy'?'<button type="button" class="link" data-inst-no>Ahora no</button>':'';
 if(lugar==='hoy')return `<div class="inst-card inst-mini"><p>${esIOS?`Agrégala a tu inicio: ${COMPARTIR} <b>Compartir</b> → <b>«Agregar a inicio»</b>.`:'Instálala: menú ⋮ → <b>«Instalar app»</b>.'}</p>${!esIOS&&BIP?'<button type="button" class="btn coral" data-inst-go>Instalar</button>':''}${no}</div>`;
 if(esIOS)return `<div class="inst-card"><p class="inst-t">Tenla a un toque, como una app</p><ol><li>Toca ${COMPARTIR} <b>Compartir</b>, abajo en Safari.</li><li>Elige <b>«Agregar a inicio»</b>.</li><li>Ábrela desde el ícono nuevo.</li></ol><p class="note">Mejor antes de anotar: la app de la pantalla de inicio guarda su progreso aparte de Safari.</p>${no}</div>`;
 return `<div class="inst-card"><p class="inst-t">Instálala en tu teléfono</p><p>Queda con su ícono y funciona sin internet.</p><div class="btns"><button type="button" class="btn coral" data-inst-go ${BIP?'':'hidden'}>Instalar</button>${no}</div><p class="note" ${BIP?'hidden':''}>En el menú ⋮ del navegador, elige «Instalar app» o «Agregar a pantalla de inicio».</p></div>`}
document.addEventListener('click',async e=>{if(e.target.closest('[data-inst-no]')){R.instNo=Date.now();saveR();e.target.closest('.inst-card').remove();return}
 if(e.target.closest('[data-inst-go]')&&BIP){BIP.prompt();try{await BIP.userChoice}catch(x){}BIP=null}});
Object.assign(window.TDHApp,{instalar:instalarHTML});
/* ---------- Aprende: fichas de mentes y conceptos ---------- */
let AP=null;async function aprende(){if(!AP){try{const r=await fetch('temas/aprende.json');AP=r.ok?await r.json():{mentes:{},conceptos:[]}}catch(e){AP={mentes:{},conceptos:[]}}}return AP}
const nf=n=>(typeof n==='bigint'?n:Number(n)).toLocaleString('es-CL',{maximumFractionDigits:10});
const entero=(v,min,max)=>{const n=Number(v);return Number.isInteger(n)&&n>=min&&n<=max?n:null};
const fact=n=>factores(n).map(([p,e])=>p+(e>1?sup(e):'')).join(' · ');
const HERR={
 primo:{c:[['n','Escribe un número',97]],f:([v])=>{const n=entero(v,2,1e12);if(n==null)return 'Escribe un entero entre 2 y un billón.';const f=factores(n);return f.length===1&&f[0][1]===1?`${nf(n)} es primo: solo se divide por 1 y por sí mismo.`:`${nf(n)} no es primo: ${nf(n)} = ${fact(n)}.`}},
 divisores:{c:[['n','Escribe un número',28]],f:([v])=>{const n=entero(v,2,1e7);if(n==null)return 'Escribe un entero entre 2 y 10 millones.';const d=[];for(let i=1;i*i<=n;i++)if(n%i===0){d.push(i);if(i*i!==n&&i!==1)d.push(n/i)}const p=d.filter(x=>x!==n).sort((a,b)=>a-b),s=p.reduce((a,b)=>a+b,0);
  return `Divisores sin contarlo: ${p.length>30?p.slice(0,30).map(nf).join(', ')+'…':p.map(nf).join(' + ')} = ${nf(s)}.\n${s===n?'¡Es perfecto!':s>n?`Es abundante: la suma pasa a ${nf(n)}.`:`Es deficiente: la suma no alcanza a ${nf(n)}.`}`}},
 fibonacci:{c:[['n','¿Cuántos términos?',15]],f:([v])=>{const n=entero(v,2,70);if(n==null)return 'Elige entre 2 y 70 términos.';const a=[1,1];while(a.length<n)a.push(a[a.length-1]+a[a.length-2]);const r=a[n-1]/a[n-2];
  return `${a.map(nf).join(', ')}\nEl último dividido por el anterior: ${r.toLocaleString('es-CL',{maximumFractionDigits:8})}. φ ≈ 1,61803399.`}},
 triangular:{c:[['n','¿Hasta qué número sumas?',100]],f:([v])=>{const n=entero(v,1,1e6);if(n==null)return 'Elige un entero entre 1 y un millón.';return `1 + 2 + … + ${nf(n)} = ${nf(n)} · ${nf(n+1)} / 2 = ${nf(n*(n+1)/2)}.`}},
 potencias:{c:[['a','Base',2],['b','Exponente',10]],f:([x,y])=>{const a=entero(x,0,1000),b=entero(y,0,200);if(a==null||b==null)return 'Base entre 0 y 1000, exponente entre 0 y 200.';const r=BigInt(a)**BigInt(b),s=r.toString();return `${a}${sup(b)} = ${s.length>60?s.slice(0,60)+'…':nf(r)}${s.length>6?`\nTiene ${nf(s.length)} cifras.`:''}`}},
 binario:{c:[['n','Escribe un número',13]],f:([v])=>{const n=entero(v,1,1e15);if(n==null)return 'Escribe un entero entre 1 y mil billones.';const b=n.toString(2),p=[];[...b].reverse().forEach((c,i)=>{if(c==='1')p.unshift(2**i)});return `En binario: ${b}\n${nf(n)} = ${p.length>12?p.slice(0,12).map(nf).join(' + ')+' + …':p.map(nf).join(' + ')}`}},
 capicua:{c:[['n','Escribe un número',87]],f:([v])=>{const n=entero(v,1,1e9);if(n==null)return 'Escribe un entero entre 1 y mil millones.';let x=BigInt(n);const pasos=[];const rev=y=>BigInt([...y.toString()].reverse().join(''));const cap=y=>{const s=y.toString();return s===[...s].reverse().join('')};
  if(cap(x))return `${nf(x)} ya es capicúa.`;for(let i=0;i<40;i++){const r=rev(x),s=x+r;pasos.push(`${nf(x)} + ${nf(r)} = ${nf(s)}`);x=s;if(cap(x))return pasos.join('\n')+`\nCapicúa en ${i+1} ${i?'pasos':'paso'}.`}return pasos.slice(0,6).join('\n')+'\n…\nDespués de 40 pasos todavía no aparece un capicúa'+(n===196?': ¡es el famoso 196!':'.')}},
 factorial:{c:[['n','Escribe un número',10]],f:([v])=>{const n=entero(v,0,200);if(n==null)return 'Escribe un entero entre 0 y 200.';let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;const s=r.toString();return `${n}! = ${s.length>60?s.slice(0,60)+'…':nf(r)}${s.length>6?`\nTiene ${nf(s.length)} cifras.`:''}`}},
 pitagoras:{c:[['a','Cateto a',6],['b','Cateto b',8]],f:([x,y])=>{const a=Number(x),b=Number(y);if(!(a>0&&b>0&&a<1e6&&b<1e6))return 'Escribe dos largos positivos.';const c=Math.hypot(a,b),ent=Number.isInteger(c)&&Number.isInteger(a)&&Number.isInteger(b);return `${nf(a)}² + ${nf(b)}² = ${nf(a*a+b*b)}\nHipotenusa: ${c.toLocaleString('es-CL',{maximumFractionDigits:4})}${ent?'. ¡Un trío pitagórico, todo entero!':''}`}},
 kaprekar:{c:[['n','Número de 4 cifras',2026]],f:([v])=>{const n=entero(v,1,9999);if(n==null)return 'Escribe un número de hasta cuatro cifras.';let s=String(n).padStart(4,'0');if(new Set(s).size===1)return 'Las cuatro cifras no pueden ser todas iguales.';const p=[];let i=0;while(s!=='6174'&&i<8){const d=[...s].sort().reverse().join(''),a=[...s].sort().join('');s=String(+d-+a).padStart(4,'0');p.push(`${d} − ${a} = ${s}`);i++}return p.length?p.join('\n')+`\nLlegaste a 6174 en ${p.length} ${p.length===1?'paso':'pasos'}.`:'¡Ya es 6174!'}},
 pi:{c:[['n','Términos de la serie',1000]],f:([v])=>{const n=entero(v,1,1e7);if(n==null)return 'Elige entre 1 y 10 millones de términos.';let s=0;for(let k=0;k<n;k++)s+=(k%2?-1:1)/(2*k+1);const a=4*s;return `4 · (1 − 1/3 + 1/5 − …) con ${nf(n)} términos ≈ ${a.toLocaleString('es-CL',{maximumFractionDigits:10})}\nπ = 3,1415926536. Diferencia: ${Math.abs(a-Math.PI).toExponential(2).replace('.',',')}.`}},
 e:{c:[['n','¿Cuántas veces al año se calcula el interés?',12]],f:([v])=>{const n=entero(v,1,1e9);if(n==null)return 'Elige un entero entre 1 y mil millones.';const r=Math.pow(1+1/n,n);return `(1 + 1/${nf(n)})^${nf(n)} ≈ ${r.toLocaleString('es-CL',{maximumFractionDigits:8})}\ne ≈ 2,71828183.`}},
 logaritmo:{c:[['n','Escribe un número positivo',1000]],f:([v])=>{const n=Number(v);if(!(n>0&&n<1e300))return 'Escribe un número positivo.';const l=Math.log10(n);return `log ${nf(n)} ≈ ${l.toLocaleString('es-CL',{maximumFractionDigits:6})}, porque 10 elevado a eso da ${nf(n)}.${n>=1&&Number.isInteger(n)?`\nTiene ${Math.floor(l)+1} ${Math.floor(l)+1===1?'cifra':'cifras'}.`:''}`}},
 coordenadas:{c:[['x','x',-2],['y','y',3]],f:([a,b])=>{const x=Number(a),y=Number(b);if(!Number.isFinite(x)||!Number.isFinite(y))return 'Escribe dos números.';const q=x===0||y===0?'sobre un eje':x>0?(y>0?'en el primer cuadrante':'en el cuarto cuadrante'):(y>0?'en el segundo cuadrante':'en el tercer cuadrante');return `(${nf(x)}, ${nf(y)}) está ${q}.\nDistancia al origen: √(${nf(x*x)} + ${nf(y*y)}) ≈ ${Math.hypot(x,y).toLocaleString('es-CL',{maximumFractionDigits:4})}.`}},
 algoritmo:{c:[['a','Primer número',48],['b','Segundo número',18]],f:([x,y])=>{let a=entero(x,1,1e12),b=entero(y,1,1e12);if(a==null||b==null)return 'Escribe dos enteros positivos.';if(a<b)[a,b]=[b,a];const p=[];while(b){const q=Math.floor(a/b),r=a%b;p.push(`${nf(a)} = ${nf(q)} · ${nf(b)} + ${nf(r)}`);[a,b]=[b,r]}return p.join('\n')+`\nMáximo común divisor: ${nf(a)}.`}},
 pascal:{c:[['n','Fila n',6],['k','Elegir k',2]],f:([x,y])=>{const n=entero(x,0,60),k=entero(y,0,60);if(n==null)return 'Elige una fila entre 0 y 60.';const fila=[1n];for(let i=1;i<=n;i++)fila.push(fila[i-1]*BigInt(n-i+1)/BigInt(i));return `Fila ${n}: ${n<=14?fila.map(nf).join(', '):fila.slice(0,6).map(nf).join(', ')+', …'}${k!=null&&k<=n?`\nC(${n}, ${k}) = ${nf(fila[k])}: hay ${nf(fila[k])} maneras de elegir ${k} entre ${n}.`:''}`}},
 taxi:{c:[['n','Escribe un número',1729]],f:([v])=>{const n=entero(v,1,1e9);if(n==null)return 'Escribe un entero entre 1 y mil millones.';const r=[];for(let a=1;2*a**3<=n;a++){const b=Math.round(Math.cbrt(n-a**3));if(b>=a&&a**3+b**3===n)r.push(`${a}³ + ${b}³`)}return r.length?`${nf(n)} = ${r.join(' = ')}${r.length>1?'\n¡Un número taxicab!':''}`:`${nf(n)} no es suma de dos cubos positivos.`}}};
function herrHTML(id){const h=HERR[id];if(!h)return'';return `<div class="tool" data-tool="${id}"><p class="hj-lab">Pruébalo</p><div class="tool-in">${h.c.map(([k,l,d],i)=>`<label>${esc(l)}<input type="number" inputmode="decimal" data-tin="${i}" value="${d}"></label>`).join('')}</div><p class="tool-out" aria-live="polite"></p></div>`}
function herrCalc(t){const h=HERR[t.dataset.tool];const v=[...t.querySelectorAll('[data-tin]')].map(i=>i.value);let o;try{o=h.f(v)}catch(e){o='Ese número es demasiado grande para calcularlo aquí.'}t.querySelector('.tool-out').textContent=o}
document.addEventListener('input',e=>{const t=e.target.closest('.tool[data-tool]');if(t&&e.target.matches('[data-tin]'))herrCalc(t)});
/* conceptos de cada número, para las hojas */
function conceptosDe(n){const l=[],f=factores(n),r=Math.round(Math.sqrt(n)),c=Math.round(Math.cbrt(n)),tk=(Math.sqrt(8*n+1)-1)/2,s=String(n);
 if(f.length===1&&f[0][1]===1)l.push('primo');if([6,12,28,70,220,284,496].includes(n))l.push('divisores');if(FIBS.has(n))l.push('fibonacci');if(Number.isInteger(tk))l.push('triangular');
 if(r*r===n||c*c*c===n||(f.length===1&&f[0][0]===2)||[7,31,127].includes(n))l.push(l.includes('primo')?'potencias':'potencias');if(s.length>1&&s===[...s].reverse().join(''))l.push('capicua');
 if([24,120,720].includes(n))l.push('factorial');if(n===25)l.push('pitagoras');if(n===4)l.push('cuatro_colores');if(n===72)l.push('e');l.push('binario');return [...new Set(l)].slice(0,4)}
const NOMBRE_C={primo:'Números primos',divisores:'Perfectos y abundantes',fibonacci:'Fibonacci',triangular:'Triangulares',potencias:'Potencias',binario:'Binario',capicua:'Capicúas',factorial:'Factoriales',pitagoras:'Pitágoras',kaprekar:'Kaprekar',pi:'El número π',e:'El número e',logaritmo:'Logaritmos',coordenadas:'Coordenadas',algoritmo:'Algoritmos',cuatro_colores:'Cuatro colores',taxi:'El número del taxi',pascal:'Triángulo de Pascal',infinito:'El infinito'};
const chipsC=ids=>ids.length?`<div class="chips-c">${ids.map(id=>`<a class="chip-c" href="#/aprende/c/${id}">${esc(NOMBRE_C[id]||id)}</a>`).join('')}</div>`:'';
const idxMente=quien=>mentes().findIndex(m=>m.quien===quien);
const desbloq=()=>Math.min(R.hojas.length,mentes().length);
async function viewAprende(tipo,id){await Promise.all([tema(),aprende()]);const back=PREV&&!PREV.startsWith('#/aprende')?PREV:(R.modo==='dominada'?'#/p/'+curLogro():'#/');
 const cab=(kick,t,lead)=>`<header class="band board"><div class="wrap"><p style="margin:0 0 6px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px"><a href="${tipo?'#/aprende':back}" class="back">← ${tipo?'Aprende':'Volver'}</a></p>${kick?`<p class="hand" style="margin:0;color:var(--coral)">${esc(kick)}</p>`:''}<h1>${esc(t)}</h1>${lead?`<p class="lead">${esc(lead)}</p>`:''}</div></header>`;
 if(tipo==='m'){const i=+id,f=mentes()[i],a=f&&AP.mentes[f.quien];if(!f||!a){location.replace('#/aprende');return}
  const nom=a.nombre||f.quien,nd=desbloq(),ok=i<nd,abre=j=>j>=0&&j<mentes().length;
  document.title=nom;
  V.innerHTML=cab(`Mente ${i+1} de ${mentes().length}`,nom,`${a.anios} · ${a.lugar}`)+`<section class="band"><div class="wrap ficha-ap">
  ${f.frase?`<blockquote class="ap-frase">“${esc(f.frase)}”<span>${a.nombre?`${esc(f.quien.replace(/, sobre .*/,''))}, sobre ${esc(a.nombre)}`:esc(f.quien)}${f.fuente_frase?` · ${esc(f.fuente_frase)}`:''}${f.atribuida?' · frase atribuida'+(f.nota?`: ${esc(f.nota)}`:''):''}</span></blockquote>`:''}
  <p class="ap-quien">${esc(a.quien_es)}</p>
  <h2>${esc(a.idea.titulo)}</h2>${a.idea.texto.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}
  <div class="ap-ej"><p class="hj-lab">Un ejemplo</p><p>${esc(a.idea.ejemplo)}</p></div>
  <h3>Por qué importa</h3><p>${esc(a.importa)}</p>
  <h3>¿Sabías que…?</h3><p>${esc(f.dato)}</p>
  <div class="ap-q"><p class="hj-lab">Para pensar</p><p>${esc(a.pregunta.q)}</p><button type="button" class="link" data-ap-ans>Ver una respuesta</button><p class="ans" hidden>${esc(a.pregunta.a)}</p></div>
  ${a.conceptos.length?`<h3>Conceptos para seguir</h3>${chipsC(a.conceptos)}`:''}
  <p class="note">Para saber más, busca «${esc(a.buscar)}».</p>
  ${a.fuentes&&a.fuentes.length?`<details class="ap-fuentes"><summary>Fuentes</summary><ul>${a.fuentes.map(([t,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></details>`:''}
  <nav class="ap-nav">${abre(i-1)?`<a class="btn ghost" href="#/aprende/m/${i-1}">← Anterior</a>`:'<span></span>'}${abre(i+1)?`<a class="btn ghost" href="#/aprende/m/${i+1}">Siguiente →</a>`:''}</nav>
  ${ok?'':`<p class="note">Esta mente aparece en tu cuaderno en la hoja ${i+1}.</p>`}</div></section>${footer}`;applyEstilo();return}
 if(tipo==='c'){const c=AP.conceptos.find(x=>x.id===id);if(!c){location.replace('#/aprende');return}document.title=c.nombre;
  const rel=mentes().map((f,j)=>({f,j,a:AP.mentes[f.quien]})).filter(x=>x.a&&x.a.conceptos.includes(c.id));
  V.innerHTML=cab('Concepto',c.nombre,c.corto)+`<section class="band"><div class="wrap ficha-ap">
  <p>${esc(c.que)}</p><div class="ap-ej"><p class="hj-lab">Un ejemplo</p><p>${esc(c.ejemplo)}</p></div>
  ${herrHTML(c.herramienta)}
  <h3>Una curiosidad</h3><p>${esc(c.curiosidad)}</p>
  ${rel.length?`<h3>Mentes relacionadas</h3><div class="chips-c">${rel.map(x=>`<a class="chip-c" href="#/aprende/m/${x.j}">${esc(x.a.nombre||x.f.quien)}</a>`).join('')}</div>`:''}
  </div></section>${footer}`;applyEstilo();const t=V.querySelector('.tool');if(t)herrCalc(t);return}
 document.title='Aprende';const nd=desbloq();
 V.innerHTML=cab('',`Aprende`,'Las ideas detrás de tus hojas: quiénes fueron estas mentes, qué descubrieron y conceptos para probar tú misma.'.replace('tú misma',g('tú misma','tú mismo','con tus propias manos')))+`<section class="band"><div class="wrap">
  <a class="est-banner" href="#/estudio"><b>Estudio</b><span>Ecuaciones, sistemas, logaritmos, trigonometría e identidades: ejercicios que se generan solos, con pistas y solución paso a paso.</span><span class="est-ir">Practicar →</span></a>
  <h2 style="margin-top:32px">Conceptos</h2><p class="sub">Cada uno trae algo para probar: escribe un número y mira qué pasa.</p>
  <div class="ap-cards">${AP.conceptos.map(c=>`<a class="ap-card" href="#/aprende/c/${c.id}"><b>${esc(c.nombre)}</b><span>${esc(c.corto)}</span></a>`).join('')}</div>
  <h2 style="margin-top:36px">Mentes</h2><p class="sub">${nd?`Llevas ${nd} de ${mentes().length}. Cada hoja de tu cuaderno desbloquea una.`:'Cada hoja de tu cuaderno desbloquea una. Termina tu primera sesión y aparece la primera.'}</p>
  <div class="ap-cards">${mentes().map((f,j)=>{const a=AP.mentes[f.quien]||{};return j<nd?`<a class="ap-card" href="#/aprende/m/${j}"><b>${esc(a.nombre||f.quien)}</b><span>${esc(a.idea?a.idea.titulo:'')}</span></a>`:`<span class="ap-card lock"><b>?</b><span>hoja ${j+1}</span></span>`}).join('')}</div>
  </div></section>${footer}`;applyEstilo()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ap-ans]');if(b){b.nextElementSibling.hidden=false;b.remove()}});
/* ---------- Estudio: ejercicios generados, pistas y soluciones paso a paso ---------- */
/* Evaluador de expresiones propio (sin eval): números, + − · / ^, raíces, π, e, sen, cos, tan, sec, csc, cot, ln, log, x */
const NOMBRES=['cosec','cotg','raiz','sqrt','sen','sin','cos','tan','sec','csc','cot','abs','log','tg','ln','pi','e','x'];
const FN={sen:Math.sin,sin:Math.sin,cos:Math.cos,tan:Math.tan,tg:Math.tan,sec:t=>1/Math.cos(t),csc:t=>1/Math.sin(t),cosec:t=>1/Math.sin(t),cot:t=>1/Math.tan(t),cotg:t=>1/Math.tan(t),raiz:Math.sqrt,sqrt:Math.sqrt,ln:Math.log,log:Math.log10,abs:Math.abs};
function compilar(src){
 let s0=String(src).toLowerCase().replace(/\s+/g,'');
 s0=s0.includes(',')?s0.replace(/\.(?=\d{3}(?!\d))/g,'').replace(/,/g,'.'):s0.replace(/(^|[^\d.])([1-9]\d{0,2}(?:\.\d{3})+)(?![\d.])/g,(m,p,n)=>p+n.replace(/\./g,''));
 const s=s0.replace(/[·×∙]/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁴/g,'^4').replace(/π/g,'pi').replace(/[θα]/g,'x').replace(/√/g,'raiz');
 if(!s)throw new Error('Escribe una respuesta.');
 const T=[];let i=0;
 while(i<s.length){const c=s[i];
  if(/[0-9.]/.test(c)){const m=s.slice(i).match(/^\d*\.?\d+|^\d+\.?/);T.push({t:'n',v:parseFloat(m[0])});i+=m[0].length;continue}
  if(/[a-z]/.test(c)){const n=NOMBRES.find(n=>s.startsWith(n,i));if(!n)throw new Error('No reconozco «'+s.slice(i).match(/^[a-z]+/)[0]+'».');T.push(n in FN?{t:'f',v:n}:{t:'id',v:n});i+=n.length;continue}
  if('+-*/^()'.includes(c)){T.push({t:c});i++;continue}
  throw new Error('No reconozco el símbolo «'+c+'».')}
 let p=0;const ve=()=>T[p],toma=t=>{if(ve()&&ve().t===t){p++;return true}return false};
 const empieza=k=>k&&(k.t==='n'||k.t==='id'||k.t==='f'||k.t==='(');
 function expr(){let f=term();for(;;){if(toma('+')){const a=f,b=term();f=x=>a(x)+b(x)}else if(toma('-')){const a=f,b=term();f=x=>a(x)-b(x)}else return f}}
 function term(){let f=unario();for(;;){if(toma('*')){const a=f,b=unario();f=x=>a(x)*b(x)}else if(toma('/')){const a=f,b=unario();f=x=>a(x)/b(x)}else if(empieza(ve())){const a=f,b=potencia();f=x=>a(x)*b(x)}else return f}}
 function unario(){if(toma('-')){const a=unario();return x=>-a(x)}if(toma('+'))return unario();return potencia()}
 function potencia(){const b=atomo();if(toma('^')){const e=unario();return x=>Math.pow(b(x),e(x))}return b}
 function atomo(){const k=ve();if(!k)throw new Error('Falta algo al final.');p++;
  if(k.t==='n')return ()=>k.v;
  if(k.t==='id'){if(k.v==='x')return x=>x;if(k.v==='pi')return ()=>Math.PI;return ()=>Math.E}
  if(k.t==='('){const a=expr();if(!toma(')'))throw new Error('Falta cerrar un paréntesis.');return a}
  if(k.t==='f'){const g=FN[k.v];let ex=null;if(toma('^'))ex=atomo();let a;
   if(ve()&&ve().t==='('){p++;a=expr();if(!toma(')'))throw new Error('Falta cerrar un paréntesis.')}
   else{a=atomo();if(ve()&&ve().t==='id'&&ve().v==='x'){const c=a;p++;a=x=>c(x)*x}}
   return ex?x=>Math.pow(g(a(x)),ex(x)):x=>g(a(x))}
  throw new Error('Hay un «'+k.t+'» fuera de lugar.')}
 const f=expr();if(p<T.length)throw new Error('Sobra algo en la expresión.');return f}
const numero=src=>{const f=compilar(src);const a=f(0.731),b=f(1.917);if(!Number.isFinite(a))throw new Error('Eso no da un número.');if(Math.abs(a-b)>1e-12)throw new Error('La respuesta no debe tener x: escribe un número.');return a};
function iguales(l,r,deg){const fl=compilar(l),fr=compilar(r);let ok=0;for(let k=0;k<60&&ok<24;k++){const x=-3+6*Math.random(),a=fl(x),b=fr(x);if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>1e6||Math.abs(b)>1e6)continue;if(Math.abs(a-b)>1e-7*(1+Math.abs(a)))return{ok:false,x,a,b};ok++}return ok?{ok:true,n:ok}:{ok:null}}
/* utilidades de formato */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const riNo0=(a,b)=>{let v;do v=ri(a,b);while(!v);return v};
const pn=n=>n<0?'('+nf(n)+')':nf(n);
const sg=n=>n<0?'− '+nf(-n):'+ '+nf(n);
function poli(c,v='x'){const g=c.length-1;let s='';c.forEach((k,i)=>{if(!k)return;const e=g-i,abs=Math.abs(k),coef=(abs===1&&e>0)?'':nf(abs),pot=e===0?'':e===1?v:v+sup(e);s+=(s?(k<0?' − ':' + '):(k<0?'−':''))+coef+pot});return s||'0'}
const fr=(n,d)=>{const g=(a,b)=>b?g(b,a%b):Math.abs(a);const k=g(n,d)||1;n/=k;d/=k;if(d<0){n=-n;d=-d}return d===1?nf(n):`${n<0?'−':''}${Math.abs(n)}/${d}`};
const sub=n=>String(n).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[+c]).join('');
const refAng=(f,a)=>f==='tan'?(a%180>90?180-a%180:a%180):a<=90?a:a<=180?180-a:a<=270?a-180:360-a;
const decimales=s=>{const m=String(s).replace(',', '.').match(/\.(\d+)/);return m?m[1].length:0};
/* valores exactos de trigonometría */
const EXACTOS={0:[0,1,0],30:['1/2','√3/2','√3/3'],45:['√2/2','√2/2','1'],60:['√3/2','1/2','√3'],90:['1','0',null]};
function trigExacto(f,ang){const red=((ang%360)+360)%360,ref=[0,30,45,60,90].includes(red)?red:red<=90?red:red<=180?180-red:red<=270?red-180:360-red;
 const base=EXACTOS[ref];const i={sen:0,cos:1,tan:2}[f];let v=base[i];if(v===null)return null;v=String(v);
 const q=red<90?1:red<180?2:red<270?3:4,signo={sen:[1,1,-1,-1],cos:[1,-1,-1,1],tan:[1,-1,1,-1]}[f][q-1];
 return (signo<0&&v!=='0'?'−':'')+v}
const RAD={0:'0',30:'π/6',45:'π/4',60:'π/3',90:'π/2',120:'2π/3',135:'3π/4',150:'5π/6',180:'π',210:'7π/6',225:'5π/4',240:'4π/3',270:'3π/2',300:'5π/3',315:'7π/4',330:'11π/6'};
/* ---------- unidades ---------- */
const UNIDADES=[
 {id:'lineales',nombre:'Ecuaciones lineales',corto:'Despejar x paso a paso',
  teoria:['Una ecuación es una balanza: lo que haces a un lado, lo haces al otro.','Para despejar x, deshaz las operaciones en orden inverso: primero sumas y restas, después multiplicaciones y divisiones.','Con paréntesis, primero distribuye: a(x + b) = ax + ab.','Comprueba siempre reemplazando tu respuesta en la ecuación original.'],
  gen(l){if(l===1){const a=ri(2,9),x=ri(-10,10),b=riNo0(-20,20),c=a*x+b;return{q:`Resuelve: ${a}x ${sg(b)} = ${nf(c)}`,ins:['x'],ans:[x],pista:`Primero deja sola la expresión ${a}x: ${b>0?'resta':'suma'} ${nf(Math.abs(b))} a ambos lados.`,pasos:[`${b>0?'Resta':'Suma'} ${nf(Math.abs(b))} a ambos lados: ${a}x = ${nf(c-b)}.`,`Divide ambos lados por ${a}: x = ${nf(c-b)} / ${a} = ${nf(x)}.`,`Comprueba: ${a} · (${nf(x)}) ${sg(b)} = ${nf(c)}. ✓`]}}
   if(l===2){let x,a,b,c,d;do{x=ri(-8,8);a=ri(2,7);b=riNo0(-6,6);do c=ri(1,9);while(c===a);d=a*(x+b)-c*x}while(!d);return{q:`Resuelve: ${a}(x ${sg(b)}) = ${c===1?'':c}x ${sg(d)}`,ins:['x'],ans:[x],pista:`Distribuye el ${a} en el paréntesis y junta las x a un lado.`,pasos:[`Distribuye: ${a}x ${sg(a*b)} = ${c===1?'':c}x ${sg(d)}.`,`Resta ${c===1?'':c}x a ambos lados: ${a-c}x ${sg(a*b)} = ${nf(d)}.`,`${a*b>0?'Resta':'Suma'} ${nf(Math.abs(a*b))}: ${a-c}x = ${nf(d-a*b)}.`,`Divide por ${a-c}: x = ${nf(x)}.`]}}
   let a,b,x,k,p,q;do{do{a=ri(2,6);b=ri(2,6)}while(a===b);x=ri(-9,9);k=ri(-3,3);p=a*k-x;q=x-b*(x+p)/a}while(!p||!q);
   return{q:`Resuelve: (x ${sg(p)}) / ${a} = (x ${sg(-q)}) / ${b}`,ins:['x'],ans:[x],pista:`Multiplica en cruz: ${b}(x ${sg(p)}) = ${a}(x ${sg(-q)}).`,pasos:[`Multiplica en cruz: ${b}(x ${sg(p)}) = ${a}(x ${sg(-q)}).`,`Distribuye: ${b}x ${sg(b*p)} = ${a}x ${sg(-a*q)}.`,`Agrupa: ${b-a}x = ${nf(-a*q-b*p)}.`,`Divide por ${b-a}: x = ${nf(x)}.`]}}},
 {id:'cuadraticas',nombre:'Ecuaciones cuadráticas',corto:'ax² + bx + c = 0',
  teoria:['Forma general: ax² + bx + c = 0, con a ≠ 0.','Discriminante: Δ = b² − 4ac. Si Δ > 0 hay dos soluciones reales; si Δ = 0, una; si Δ < 0, ninguna real.','Fórmula: x = (−b ± √Δ) / (2a).','Atajo cuando a = 1: busca dos números que sumen −b y multipliquen c; esas son las soluciones.'],
  gen(l){if(l===1){let r1,r2;do{r1=ri(-9,9);r2=ri(-9,9)}while(r1===r2);const b=-(r1+r2),c=r1*r2;return{q:`Resuelve: ${poli([1,b,c])} = 0`,ins:['x₁','x₂'],ans:[r1,r2],orden:false,pista:`Busca dos números que sumen ${nf(-b)} y cuyo producto sea ${nf(c)}.`,pasos:[`Δ = b² − 4ac = ${nf(b*b)} − 4 · ${pn(c)} = ${nf(b*b-4*c)}, y √Δ = ${nf(Math.abs(r1-r2))}.`,`x = (${nf(-b)} ± ${nf(Math.abs(r1-r2))}) / 2.`,`Soluciones: x = ${nf(Math.max(r1,r2))} y x = ${nf(Math.min(r1,r2))}.`,`Comprueba: ${nf(r1)} + ${pn(r2)} = ${nf(-b)} y ${pn(r1)} · ${pn(r2)} = ${nf(c)}. ✓`]}}
   if(l===2){const a=ri(2,5);let r1,r2;do{r1=ri(-6,6);r2=ri(-6,6)}while(r1===r2);const b=-a*(r1+r2),c=a*r1*r2;return{q:`Resuelve: ${poli([a,b,c])} = 0`,ins:['x₁','x₂'],ans:[r1,r2],orden:false,pista:`Todos los coeficientes son múltiplos de ${a}: divide la ecuación por ${a} primero.`,pasos:[`Divide por ${a}: ${poli([1,b/a,c/a])} = 0.`,`Δ = ${nf((b/a)**2)} − 4 · ${pn(c/a)} = ${nf((b/a)**2-4*c/a)}.`,`x = (${nf(-b/a)} ± ${nf(Math.abs(r1-r2))}) / 2, o sea x = ${nf(Math.max(r1,r2))} o x = ${nf(Math.min(r1,r2))}.`]}}
   let b,c,D;do{b=ri(-6,6);c=ri(-6,6);D=b*b-4*c}while(D<=0||Number.isInteger(Math.sqrt(D)));const s1=(-b+Math.sqrt(D))/2,s2=(-b-Math.sqrt(D))/2;
   return{q:`Resuelve: ${poli([1,b,c])} = 0. Puedes escribir raíces, por ejemplo (−1 + √5)/2.`,ins:['x₁','x₂'],ans:[s1,s2],orden:false,pista:`Aquí no hay números enteros que sirvan: usa la fórmula. Δ = ${nf(b*b)} − 4 · ${pn(c)}.`,pasos:[`Δ = b² − 4ac = ${nf(b*b)} − ${pn(4*c)} = ${nf(D)}.`,`x = (${nf(-b)} ± √${nf(D)}) / 2.`,`Soluciones: x ≈ ${s1.toLocaleString('es-CL',{maximumFractionDigits:4})} y x ≈ ${s2.toLocaleString('es-CL',{maximumFractionDigits:4})}.`]}}},
 {id:'sistemas',nombre:'Sistemas de ecuaciones',corto:'Dos ecuaciones, dos incógnitas',
  teoria:['Un sistema de dos ecuaciones lineales se resuelve por sustitución, igualación o reducción.','Reducción: multiplica una o ambas ecuaciones para que, al sumarlas, se elimine una incógnita.','Si las rectas se cortan en un punto, ese punto (x, y) es la solución.','Comprueba en las dos ecuaciones, no solo en una.'],
  gen(l){const R=l===1?4:l===2?7:12;let a1,b1,a2,b2,D;do{a1=riNo0(-R,R);b1=riNo0(-R,R);a2=riNo0(-R,R);b2=riNo0(-R,R);D=a1*b2-a2*b1}while(!D||(l===1&&Math.abs(a1)!==1&&Math.abs(b1)!==1));
   const x=ri(-8,8),y=ri(-8,8),c1=a1*x+b1*y,c2=a2*x+b2*y,ec=(a,b,c)=>`${poli([a,0]).replace(' + 0','')}${b<0?' − ':' + '}${Math.abs(b)===1?'':nf(Math.abs(b))}y = ${nf(c)}`;
   return{q:`Resuelve el sistema:\n${ec(a1,b1,c1)}\n${ec(a2,b2,c2)}`,ins:['x','y'],ans:[x,y],orden:true,pista:`Multiplica la primera ecuación por ${nf(b2)} y la segunda por ${nf(b1)}, y réstalas: se elimina la y.`,
    pasos:[`Determinante: ${pn(a1)} · ${pn(b2)} − ${pn(a2)} · ${pn(b1)} = ${nf(D)}.`,`x = (${pn(c1)} · ${pn(b2)} − ${pn(c2)} · ${pn(b1)}) / ${pn(D)} = ${nf(x)}.`,`y = (${pn(a1)} · ${pn(c2)} − ${pn(a2)} · ${pn(c1)}) / ${pn(D)} = ${nf(y)}.`,`Comprueba: ${pn(a1)} · ${pn(x)} ${sg(b1)} · ${pn(y)} = ${nf(c1)} ✓ y ${pn(a2)} · ${pn(x)} ${sg(b2)} · ${pn(y)} = ${nf(c2)} ✓.`]}}},
 {id:'logaritmos',nombre:'Potencias y logaritmos',corto:'Ecuaciones exponenciales y logarítmicas',
  teoria:['log_b(N) = k significa bᵏ = N.','log_b(M · N) = log_b M + log_b N;  log_b(M / N) = log_b M − log_b N;  log_b(Mⁿ) = n · log_b M.','Para resolver bˣ = N, escribe N como potencia de b, o aplica logaritmo: x = log N / log b.','En una ecuación logarítmica, revisa el dominio: lo que está dentro del logaritmo debe ser positivo.'],
  gen(l){const b=[2,3,5,10][ri(0,l===1?3:2)];if(l===1){const k=ri(1,b===10?5:6),N=b**k;return Math.random()<.5?{q:`Calcula: log${sub(b)}(${nf(N)})`,ins:['valor'],ans:[k],pista:`¿A qué potencia hay que elevar ${b} para obtener ${nf(N)}?`,pasos:[`${b}${sup(k)} = ${nf(N)}, así que log${sub(b)}(${nf(N)}) = ${k}.`]}:{q:`Resuelve: ${b}ˣ = ${nf(N)}`,ins:['x'],ans:[k],pista:`Escribe ${nf(N)} como potencia de ${b}.`,pasos:[`${nf(N)} = ${b}${sup(k)}.`,`Como las bases son iguales, los exponentes también: x = ${k}.`]}}
   if(l===2){const n=ri(2,5),k=ri(-3,3);return Math.random()<.5?{q:`Resuelve: ${b}^(x ${sg(k)}) = ${nf(b**n)}`,ins:['x'],ans:[n-k],pista:`Escribe ${nf(b**n)} como potencia de ${b} e iguala exponentes.`,pasos:[`${nf(b**n)} = ${b}${sup(n)}.`,`x ${sg(k)} = ${n}, entonces x = ${n-k}.`]}:{q:`Resuelve: log${sub(b)}(x) = ${n}`,ins:['x'],ans:[b**n],pista:`Por definición, x = ${b} elevado a ${n}.`,pasos:[`log${sub(b)}(x) = ${n} significa x = ${b}${sup(n)} = ${nf(b**n)}.`]}}
   let i,j;do{i=ri(2,5);j=ri(0,4)}while(j>=i);const X=2**i,d=X-2**j,n=i+j;
   return{q:`Resuelve: log₂(x) + log₂(x − ${d}) = ${n}`,ins:['x'],ans:[X],pista:'Junta los logaritmos en uno solo con la propiedad del producto, y no olvides revisar el dominio.',pasos:[`log₂(x(x − ${d})) = ${n}, así que x(x − ${d}) = 2${sup(n)} = ${nf(2**n)}.`,`x² − ${d}x − ${nf(2**n)} = 0, que da x = ${X} o x = ${nf(-(2**j))}.`,`La negativa no sirve: log₂ de un número negativo no existe. Solución: x = ${X}.`]}}},
 {id:'trigonometria',nombre:'Trigonometría',corto:'Valores exactos, triángulos y ecuaciones',
  teoria:['En un triángulo rectángulo: sen θ = opuesto / hipotenusa, cos θ = adyacente / hipotenusa, tan θ = opuesto / adyacente.','Valores exactos: sen 30° = 1/2, sen 45° = √2/2, sen 60° = √3/2; cos 30° = √3/2, cos 60° = 1/2; tan 45° = 1.','Radianes: 180° = π, así que 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2.','Signos por cuadrante: seno positivo en I y II; coseno en I y IV; tangente en I y III.'],
  gen(l){if(l===1){const f=['sen','cos','tan'][ri(0,2)];let a;do a=[0,30,45,60,90][ri(0,4)];while(f==='tan'&&a===90);const v=trigExacto(f,a);return{q:`Calcula el valor exacto de ${f} ${a}°. Puedes escribir raíces: √3/2.`,ins:[`${f} ${a}°`],ans:[numero(v.replace('−','-'))],pista:'Piensa en el triángulo equilátero partido por la mitad (30° y 60°) o en el cuadrado partido por su diagonal (45°).',pasos:[`${f} ${a}° = ${v}.`]}}
   if(l===2){if(Math.random()<.5){const f=['sen','cos','tan'][ri(0,2)];let a;do a=[120,135,150,210,225,240,300,315,330][ri(0,8)];while(false);const v=trigExacto(f,a);const rad=Math.random()<.5;return{q:`Calcula el valor exacto de ${f}(${rad?RAD[a]:a+'°'}).`,ins:['valor'],ans:[numero(v.replace('−','-'))],pista:`Busca el ángulo de referencia y el signo según el cuadrante. ${rad?RAD[a]+' = '+a+'°.':''}`,pasos:[`${rad?RAD[a]+' = '+a+'°. ':''}El ángulo de referencia es ${a<180?180-a:a<270?a-180:360-a}°, y ${a}° está en el cuadrante ${a<180?'II':a<270?'III':'IV'}.`,`${f}(${a}°) = ${v}.`]}}
    const h=ri(5,20),t=ri(20,70),op=h*Math.sin(t*Math.PI/180);return{q:`En un triángulo rectángulo, la hipotenusa mide ${h} cm y un ángulo agudo mide ${t}°. ¿Cuánto mide el cateto opuesto a ese ángulo? Redondea a dos decimales.`,ins:['cm'],ans:[Math.round(op*100)/100],tol:.011,pista:'El cateto opuesto se relaciona con la hipotenusa a través del seno.',pasos:[`sen ${t}° = opuesto / ${h}.`,`opuesto = ${h} · sen ${t}° ≈ ${h} · ${Math.sin(t*Math.PI/180).toLocaleString('es-CL',{maximumFractionDigits:4})} ≈ ${(Math.round(op*100)/100).toLocaleString('es-CL')} cm.`]}}
   const C=[['sen','1/2',30,150],['sen','√2/2',45,135],['sen','√3/2',60,120],['sen','−1/2',210,330],['cos','1/2',60,300],['cos','√2/2',45,315],['cos','−1/2',120,240],['cos','√3/2',30,330],['tan','1',45,225],['tan','√3',60,240]][ri(0,9)];
   return{q:`Encuentra los ángulos x entre 0° y 360° (sin incluir 360°) tales que ${C[0]} x = ${C[1]}. Responde en grados.`,ins:['x₁','x₂'],ans:[C[2],C[3]],orden:false,pista:`Primero busca el ángulo agudo con ${C[0]} igual a ${C[1].replace('−','')}; después piensa en qué cuadrantes el ${C[0]} tiene ese signo.`,pasos:[`El ángulo de referencia es ${refAng(C[0],C[2])}°.`,`${C[0]} es ${C[1].startsWith('−')?'negativo':'positivo'} en dos cuadrantes, que dan x = ${C[2]}° y x = ${C[3]}°.`]}}},
 {id:'identidades',nombre:'Identidades trigonométricas',corto:'Demostrar, con pistas y comprobación numérica',
  teoria:['Identidad fundamental: sen²x + cos²x = 1.','Cocientes: tan x = sen x / cos x; cot x = cos x / sen x; sec x = 1 / cos x; csc x = 1 / sen x.','Ángulo doble: sen 2x = 2 sen x cos x; cos 2x = cos²x − sen²x = 1 − 2sen²x = 2cos²x − 1.','Suma: sen(a + b) = sen a cos b + cos a sen b; cos(a + b) = cos a cos b − sen a sen b.','Estrategia: parte del lado más complicado, escribe todo en senos y cosenos y simplifica hasta llegar al otro lado.'],
  identidad:true},
 {id:'sucesiones',nombre:'Sucesiones y series',corto:'Progresiones aritméticas y geométricas',
  teoria:['Aritmética: cada término suma una diferencia d. aₙ = a₁ + (n − 1)d.','Suma aritmética: Sₙ = n(a₁ + aₙ) / 2, la idea de Gauss.','Geométrica: cada término se multiplica por una razón r. aₙ = a₁ · rⁿ⁻¹.','Suma geométrica (r ≠ 1): Sₙ = a₁(rⁿ − 1) / (r − 1).'],
  gen(l){if(l===1){const a=ri(-10,20),d=riNo0(-5,9),n=ri(10,40),an=a+(n-1)*d;return{q:`En una progresión aritmética, a₁ = ${nf(a)} y la diferencia es d = ${nf(d)}. Calcula a${String(n).split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[+c]).join('')}.`,ins:['valor'],ans:[an],pista:'Desde a₁ hasta el término n hay n − 1 saltos de tamaño d.',pasos:[`aₙ = a₁ + (n − 1)d = ${nf(a)} + ${n-1} · ${pn(d)} = ${nf(an)}.`]}}
   if(l===2){const a=ri(1,15),d=ri(1,8),n=ri(10,50),an=a+(n-1)*d,S=n*(a+an)/2;return{q:`Suma los primeros ${n} términos de la progresión ${nf(a)}, ${nf(a+d)}, ${nf(a+2*d)}, …`,ins:['suma'],ans:[S],pista:'Calcula primero el último término, y después usa la idea de Gauss: emparejar el primero con el último.',pasos:[`Diferencia d = ${d}; último término a${n} = ${nf(a)} + ${n-1} · ${d} = ${nf(an)}.`,`S = ${n} · (${nf(a)} + ${nf(an)}) / 2 = ${nf(S)}.`]}}
   const a=ri(1,5),r=[2,3,-2][ri(0,2)],n=ri(4,9),S=a*(r**n-1)/(r-1);return{q:`Suma los primeros ${n} términos de la progresión geométrica ${a}, ${a*r}, ${a*r*r}, …`,ins:['suma'],ans:[S],pista:'Identifica la razón r dividiendo un término por el anterior, y usa la fórmula de la suma geométrica.',pasos:[`Razón r = ${r}.`,`S = ${a} · (${r<0?'('+r+')':r}${sup(n).replace('-','')} − 1) / (${r} − 1) = ${a} · (${nf(r**n)} − 1) / ${nf(r-1)} = ${nf(S)}.`]}}},
 {id:'probabilidad',nombre:'Probabilidad',corto:'Dados, monedas y urnas',
  teoria:['Si todos los resultados son igual de probables: P = casos favorables / casos posibles.','P(no A) = 1 − P(A).','Dos sucesos independientes: P(A y B) = P(A) · P(B).','Sin reposición, los casos cambian después de cada extracción.'],
  gen(l){if(l===1){const E=[['un número par',3],['un número mayor que 4',2],['un múltiplo de 3',2],['un número primo',3],['un 6',1],['un número menor que 3',2]][ri(0,5)];return{q:`Lanzas un dado común. ¿Cuál es la probabilidad de sacar ${E[0]}? Escribe una fracción, como 1/6.`,ins:['P'],ans:[E[1]/6],pista:'Cuenta cuántas caras cumplen la condición; el dado tiene 6 caras.',pasos:[`Casos favorables: ${E[1]}. Casos posibles: 6.`,`P = ${E[1]}/6 = ${fr(E[1],6)}.`]}}
   if(l===2){const k=ri(2,12),f=6-Math.abs(7-k);return{q:`Lanzas dos dados. ¿Cuál es la probabilidad de que la suma sea ${k}?`,ins:['P'],ans:[f/36],pista:'Hay 36 resultados posibles. Haz una lista de los pares (primer dado, segundo dado) que suman lo pedido.',pasos:[`Hay ${f} ${f===1?'par que suma':'pares que suman'} ${k}.`,`P = ${f}/36 = ${fr(f,36)}.`]}}
   const r=ri(2,7),z=ri(2,7),t=r+z;return{q:`Una bolsa tiene ${r} bolitas rojas y ${z} azules. Sacas dos, una después de otra, sin devolver la primera. ¿Cuál es la probabilidad de que las dos sean rojas?`,ins:['P'],ans:[r*(r-1)/(t*(t-1))],pista:'Multiplica la probabilidad de que la primera sea roja por la de que la segunda también lo sea, sabiendo que ya sacaste una roja.',pasos:[`Primera roja: ${r}/${t}.`,`Segunda roja, quedando ${r-1} rojas de ${t-1}: ${r-1}/${t-1}.`,`P = ${r}/${t} · ${r-1}/${t-1} = ${fr(r*(r-1),t*(t-1))}.`]}}}];
const IDENT=[
 {id:'pit',l:'sen(x)^2+cos(x)^2',r:'1',txt:'sen²x + cos²x = 1',nivel:'Básica',pista:'Ubica el punto (cos x, sen x) en el círculo de radio 1.',pasos:['El punto P = (cos x, sen x) está en el círculo de centro en el origen y radio 1.','Con el eje x, P forma un triángulo rectángulo de catetos |cos x| y |sen x| e hipotenusa 1.','Por Pitágoras: cos²x + sen²x = 1². ∎']},
 {id:'tan2',l:'1+tan(x)^2',r:'sec(x)^2',txt:'1 + tan²x = sec²x',nivel:'Básica',pista:'Divide la identidad fundamental por cos²x.',pasos:['Parte de sen²x + cos²x = 1.','Divide todo por cos²x (con cos x ≠ 0): sen²x / cos²x + 1 = 1 / cos²x.','Como sen x / cos x = tan x y 1 / cos x = sec x: tan²x + 1 = sec²x. ∎']},
 {id:'cot2',l:'1+cot(x)^2',r:'csc(x)^2',txt:'1 + cot²x = csc²x',nivel:'Básica',pista:'Ahora divide la identidad fundamental por sen²x.',pasos:['Parte de sen²x + cos²x = 1 y divide por sen²x (con sen x ≠ 0).','1 + cos²x / sen²x = 1 / sen²x.','O sea, 1 + cot²x = csc²x. ∎']},
 {id:'tancos',l:'tan(x)*cos(x)',r:'sen(x)',txt:'tan x · cos x = sen x',nivel:'Básica',pista:'Escribe la tangente como cociente.',pasos:['tan x · cos x = (sen x / cos x) · cos x.','Se simplifica cos x (con cos x ≠ 0) y queda sen x. ∎']},
 {id:'prod',l:'(1-cos(x))*(1+cos(x))',r:'sen(x)^2',txt:'(1 − cos x)(1 + cos x) = sen²x',nivel:'Básica',pista:'Es una suma por su diferencia.',pasos:['(1 − cos x)(1 + cos x) = 1 − cos²x, por suma por diferencia.','De sen²x + cos²x = 1 se obtiene 1 − cos²x = sen²x. ∎']},
 {id:'sen2',l:'sen(2x)',r:'2sen(x)cos(x)',txt:'sen 2x = 2 sen x cos x',nivel:'Media',pista:'Usa la fórmula del seno de una suma con a = b = x.',pasos:['sen(a + b) = sen a cos b + cos a sen b.','Con a = b = x: sen 2x = sen x cos x + cos x sen x = 2 sen x cos x. ∎']},
 {id:'cos2',l:'cos(2x)',r:'1-2sen(x)^2',txt:'cos 2x = 1 − 2 sen²x',nivel:'Media',pista:'Primero escribe cos 2x con la fórmula del coseno de una suma, y después reemplaza cos²x.',pasos:['cos 2x = cos(x + x) = cos²x − sen²x.','Reemplaza cos²x = 1 − sen²x: cos 2x = 1 − sen²x − sen²x = 1 − 2sen²x. ∎']},
 {id:'cuad',l:'(sen(x)+cos(x))^2',r:'1+sen(2x)',txt:'(sen x + cos x)² = 1 + sen 2x',nivel:'Media',pista:'Desarrolla el cuadrado de un binomio.',pasos:['(sen x + cos x)² = sen²x + 2 sen x cos x + cos²x.','sen²x + cos²x = 1, y 2 sen x cos x = sen 2x.','Queda 1 + sen 2x. ∎']},
 {id:'secos',l:'sec(x)-cos(x)',r:'sen(x)tan(x)',txt:'sec x − cos x = sen x · tan x',nivel:'Media',pista:'Escribe sec x como 1 / cos x y usa denominador común.',pasos:['sec x − cos x = 1/cos x − cos x = (1 − cos²x) / cos x.','1 − cos²x = sen²x, así que queda sen²x / cos x.','sen²x / cos x = sen x · (sen x / cos x) = sen x · tan x. ∎']},
 {id:'tancot',l:'tan(x)+cot(x)',r:'sec(x)csc(x)',txt:'tan x + cot x = sec x · csc x',nivel:'Media',pista:'Escribe todo en senos y cosenos y suma las fracciones.',pasos:['tan x + cot x = sen x / cos x + cos x / sen x.','Con denominador común: (sen²x + cos²x) / (sen x cos x) = 1 / (sen x cos x).','1 / (sen x cos x) = (1 / cos x) · (1 / sen x) = sec x · csc x. ∎']},
 {id:'cuarta',l:'sen(x)^4-cos(x)^4',r:'sen(x)^2-cos(x)^2',txt:'sen⁴x − cos⁴x = sen²x − cos²x',nivel:'Media',pista:'sen⁴x − cos⁴x es una diferencia de cuadrados.',pasos:['sen⁴x − cos⁴x = (sen²x − cos²x)(sen²x + cos²x).','El segundo factor vale 1.','Queda sen²x − cos²x. ∎']},
 {id:'frac',l:'cos(x)/(1-sen(x))',r:'(1+sen(x))/cos(x)',txt:'cos x / (1 − sen x) = (1 + sen x) / cos x',nivel:'Desafío',pista:'Multiplica arriba y abajo del lado izquierdo por (1 + sen x).',pasos:['cos x / (1 − sen x) · (1 + sen x)/(1 + sen x) = cos x (1 + sen x) / (1 − sen²x).','1 − sen²x = cos²x, así que queda cos x (1 + sen x) / cos²x.','Simplifica un cos x: (1 + sen x) / cos x. ∎']},
 {id:'tanmitad',l:'(1-cos(2x))/sen(2x)',r:'tan(x)',txt:'(1 − cos 2x) / sen 2x = tan x',nivel:'Desafío',pista:'Reemplaza cos 2x por 1 − 2sen²x y sen 2x por 2 sen x cos x.',pasos:['1 − cos 2x = 1 − (1 − 2sen²x) = 2sen²x.','sen 2x = 2 sen x cos x.','El cociente es 2sen²x / (2 sen x cos x) = sen x / cos x = tan x. ∎']},
 {id:'triple',l:'sen(3x)',r:'3sen(x)-4sen(x)^3',txt:'sen 3x = 3 sen x − 4 sen³x',nivel:'Desafío',pista:'Escribe 3x = 2x + x y usa el seno de una suma; después todo en sen x.',pasos:['sen 3x = sen(2x + x) = sen 2x cos x + cos 2x sen x.','= 2 sen x cos²x + (1 − 2sen²x) sen x.','Con cos²x = 1 − sen²x: 2 sen x (1 − sen²x) + sen x − 2sen³x.','= 2 sen x − 2sen³x + sen x − 2sen³x = 3 sen x − 4 sen³x. ∎']}];
/* ---------- estado y vistas ---------- */
const EST=()=>{R.estudio=R.estudio||{u:{},dem:{}};return R.estudio};
let ACT=null;
function nuevoProblema(u,l){ACT={u:u.id,l,p:u.gen(l),int:0,visto:false}}
const menos=s=>esc(s).replace(/(^|[^\w])-(?=\d|√|\()/g,'$1−');
function probHTML(){const p=ACT.p;return `<div class="pr-card"><p class="pr-q">${menos(p.q).replace(/\n/g,'<br>')}</p><form class="pr-in" data-pr>${p.ins.map((l,i)=>`<label>${esc(l)} =<input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-ans="${i}"></label>`).join('')}<div class="btns"><button class="btn coral" type="submit">Comprobar</button><button type="button" class="btn ghost" data-pr-pista>Pista</button><button type="button" class="btn ghost" data-pr-sol>Ver solución</button><button type="button" class="link" data-pr-otro>Otro ejercicio →</button></div></form><p class="pr-msg" aria-live="polite"></p><div class="pr-pista" hidden><p class="hj-lab">Pista</p><p>${menos(p.pista)}</p></div><div class="pr-sol" hidden><p class="hj-lab">Solución paso a paso</p><ol>${p.pasos.map(s=>`<li>${menos(s)}</li>`).join('')}</ol></div></div>`}
function revisar(form){const p=ACT.p,vals=[...form.querySelectorAll('[data-ans]')].map(i=>i.value.trim()),msg=V.querySelector('.pr-msg');let nums;
 try{nums=vals.map(v=>numero(v))}catch(e){msg.className='pr-msg mal';msg.textContent=e.message;return}
 const cerca=(v,a,s)=>Math.abs(v-a)<=Math.max(p.tol||1e-6*(1+Math.abs(a)),decimales(s)>=2?0.5*10**-decimales(s):0);
 let ok;if(p.orden===false){ok=nums.length===2&&((cerca(nums[0],p.ans[0],vals[0])&&cerca(nums[1],p.ans[1],vals[1]))||(cerca(nums[0],p.ans[1],vals[0])&&cerca(nums[1],p.ans[0],vals[1])))}else ok=nums.every((v,i)=>cerca(v,p.ans[i],vals[i]));
 ACT.int++;const e=EST(),u=e.u[ACT.u]=e.u[ACT.u]||{ok:0,racha:0,mejor:0};
 if(ok){if(!ACT.resuelto){ACT.resuelto=true;if(!ACT.visto){u.ok++;u.racha++;u.mejor=Math.max(u.mejor,u.racha)}saveR()}msg.className='pr-msg bien';msg.textContent=ACT.visto?'Correcto. La próxima, intenta sin mirar la solución.':['¡Correcto!','¡Exacto!','Q.E.D.','¡Muy bien!'][ri(0,3)]+(u.racha>2&&!ACT.visto?` Llevas ${u.racha} seguidos.`:'');V.querySelector('.pr-sol').hidden=false;pintaMarcador()}
 else{u.racha=0;saveR();msg.className='pr-msg mal';msg.textContent=ACT.int===1?'Todavía no. Revisa tus cuentas o pide una pista.':ACT.int===2?'Casi: mira la pista y vuelve a intentar.':'Revisa la solución paso a paso; con ella el próximo sale.';pintaMarcador()}}
function pintaMarcador(){const el=V.querySelector('.pr-marc');if(!el||!ACT)return;const u=EST().u[ACT.u]||{ok:0,racha:0,mejor:0};el.textContent=`Resueltos: ${u.ok} · Racha: ${u.racha} · Mejor racha: ${u.mejor}`}
function identHTML(){const e=EST();return `<div class="ident-lista">${IDENT.map(d=>`<details class="ident" data-id="${d.id}"><summary><span class="ident-t">${esc(d.txt)}</span><span class="tag">${d.nivel}</span>${e.dem[d.id]?'<span class="ident-ok" aria-label="Demostrada">✓</span>':''}</summary>
 <div class="ident-in"><p>Demuestra que es verdadera para todo x donde ambos lados existen.</p><div class="btns"><button type="button" class="btn ghost" data-id-pista>Pista</button><button type="button" class="btn ghost" data-id-sol>Ver demostración</button><button type="button" class="btn ghost" data-id-num>Comprobar con números</button></div>
 <div class="pr-pista" hidden><p class="hj-lab">Pista</p><p>${esc(d.pista)}</p></div><div class="pr-sol" hidden><p class="hj-lab">Demostración</p><ol>${d.pasos.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div><p class="pr-msg" aria-live="polite"></p>
 <label class="chk"><input type="checkbox" data-id-dem ${e.dem[d.id]?'checked':''}> La demostré en mi cuaderno</label></div></details>`).join('')}</div>
 <div class="pr-card"><p class="hj-lab">Comprobador de identidades</p><p>Escribe dos expresiones en x y la app las compara en muchos valores al azar. Usa sen, cos, tan, sec, csc, cot, √ o raiz, ^ para potencias y π.</p>
 <form class="ident-libre" data-libre><label>Lado izquierdo<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-izq value="sen(x)^2"></label><label>Lado derecho<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-der value="(1-cos(2x))/2"></label><button class="btn coral" type="submit">Comparar</button></form><p class="pr-msg" data-libre-msg aria-live="polite"></p>
 <p class="note">Una comprobación con números convence, pero no demuestra: para demostrar hay que razonar para todo x.</p></div>`}
const msgIguales=(r)=>r.ok===true?`Coinciden en los ${r.n} valores de x que probé. Muy probablemente es una identidad; ahora toca demostrarla.`:r.ok===false?`No son iguales: con x = ${r.x.toLocaleString('es-CL',{maximumFractionDigits:4})}, el lado izquierdo da ${r.a.toLocaleString('es-CL',{maximumFractionDigits:6})} y el derecho ${r.b.toLocaleString('es-CL',{maximumFractionDigits:6})}.`:'No pude evaluar las expresiones en ningún punto: revisa que estén bien escritas.';
async function viewEstudio(id){const back=PREV&&!PREV.startsWith('#/estudio')&&!PREV.startsWith('#/aprende')?PREV:(R.modo==='dominada'?'#/p/'+curLogro():'#/');
 const cab=(t,lead,atras,txt)=>`<header class="band board"><div class="wrap"><p style="margin:0 0 6px"><a href="${atras}" class="back">← ${txt}</a></p><h1>${esc(t)}</h1>${lead?`<p class="lead">${esc(lead)}</p>`:''}</div></header>`;
 const u=UNIDADES.find(x=>x.id===id);
 if(!u){document.title='Estudio';const e=EST();
  V.innerHTML=cab('Estudio','Ejercicios para practicar con calma: cada uno se genera al azar, trae una pista y su solución paso a paso. Tú eliges el nivel.','#/aprende','Aprende')+`<section class="band"><div class="wrap"><div class="ap-cards">${UNIDADES.map(x=>{const s=e.u[x.id];const n=x.identidad?Object.keys(e.dem).length:(s?s.ok:0);return `<a class="ap-card" href="#/estudio/${x.id}"><b>${esc(x.nombre)}</b><span>${esc(x.corto)}</span><span class="est-n">${x.identidad?`${n} de ${IDENT.length} demostradas`:n?`${n} ${n===1?'resuelto':'resueltos'}`:'Sin empezar'}</span></a>`}).join('')}</div>
  <p class="note" style="margin-top:18px">Las respuestas aceptan fracciones (3/4), decimales con coma (0,75) y raíces (√2/2 o raiz(2)/2).</p></div></section>${footer}`;applyEstilo();return}
 document.title=u.nombre;
 V.innerHTML=cab(u.nombre,u.corto,'#/estudio','Estudio')+`<section class="band"><div class="wrap est">
  <details class="est-teo" open><summary>Lo esencial</summary><ul>${u.teoria.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>
  ${u.identidad?identHTML():`<div class="est-ctl"><div class="seg2" role="group" aria-label="Nivel">${['Básico','Medio','Desafío'].map((n,i)=>`<button type="button" data-nivel="${i+1}" aria-pressed="${(ACT&&ACT.u===u.id?ACT.l:1)===i+1}">${n}</button>`).join('')}</div><p class="pr-marc note"></p></div><div data-prob></div>`}
  </div></section>${footer}`;applyEstilo();
 const pinta=()=>{const c=V.querySelector('[data-prob]');if(c){c.innerHTML=probHTML();pintaMarcador()}};
 if(!u.identidad){if(!ACT||ACT.u!==u.id)nuevoProblema(u,1);pinta()}
 V.onclick=e=>{const t=e.target;
  const nv=t.closest('[data-nivel]');if(nv){nuevoProblema(u,+nv.dataset.nivel);V.querySelectorAll('[data-nivel]').forEach(b=>b.setAttribute('aria-pressed',b===nv));pinta();return}
  if(t.closest('[data-pr-otro]')){nuevoProblema(u,ACT.l);pinta();V.querySelector('[data-ans]').focus({preventScroll:true});return}
  if(t.closest('[data-pr-pista]')){V.querySelector('.pr-card .pr-pista').hidden=false;return}
  if(t.closest('[data-pr-sol]')){ACT.visto=true;V.querySelector('.pr-card .pr-sol').hidden=false;return}
  const id2=t.closest('.ident');if(id2){const d=IDENT.find(x=>x.id===id2.dataset.id);
   if(t.closest('[data-id-pista]')){id2.querySelector('.pr-pista').hidden=false;return}
   if(t.closest('[data-id-sol]')){id2.querySelector('.pr-sol').hidden=false;return}
   if(t.closest('[data-id-num]')){const r=iguales(d.l,d.r);const m=id2.querySelector('.pr-msg');m.className='pr-msg '+(r.ok?'bien':'mal');m.textContent=msgIguales(r);return}}};
 V.onchange=e=>{const c=e.target.closest('[data-id-dem]');if(c){const d=c.closest('.ident').dataset.id,es=EST();if(c.checked)es.dem[d]=today();else delete es.dem[d];saveR();const s=c.closest('.ident').querySelector('summary');const k=s.querySelector('.ident-ok');if(c.checked&&!k)s.insertAdjacentHTML('beforeend','<span class="ident-ok" aria-label="Demostrada">✓</span>');if(!c.checked&&k)k.remove()}};
 V.onsubmit=e=>{e.preventDefault();const f=e.target;if(f.matches('[data-pr]'))revisar(f);else if(f.matches('[data-libre]')){const m=V.querySelector('[data-libre-msg]');try{const r=iguales(f.querySelector('[data-izq]').value,f.querySelector('[data-der]').value);m.className='pr-msg '+(r.ok?'bien':'mal');m.textContent=msgIguales(r)}catch(err){m.className='pr-msg mal';m.textContent=err.message}}}}
window.TDHEstudio={compilar,numero,iguales,UNIDADES,IDENT};

/* La dominada carga su programa en segundo plano: al estar lista, se refresca el inicio */
const waitDom=setInterval(()=>{if(window.TDHDom&&TDHDom.ready()){clearInterval(waitDom);const h=location.hash||'#/';if((h==='#/'||h==='#')&&R.modo==='completa')viewHome()}},300);
setTimeout(()=>clearInterval(waitDom),15000);
applyEstilo();route();
/* las frases llegan aparte: al tenerlas, la dominada repinta su Hoy con la pista de la mente */
tema().then(()=>{if(window.TDHDom&&TDHDom.ready()&&$('hoy')&&$('hoy').innerHTML)TDHDom.refresh()});
}
