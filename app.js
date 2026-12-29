{
const SB=window.SABOR||{id:'fernanda',ns:'tdh-'},MATE=SB.mate!==false,NS=SB.ns||'tdh-';
/* El Templo del Hierro (web): inicio, biblioteca, configuración y vista de programas de fuerza.
   La Primera dominada vive en dominada.js y se muestra en #v-dom; aquí se integra como complemento. */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const V=$('v-app'),VD=$('v-dom');
const DOM='primera-dominada';
const LIFTS={sentadilla:'Sentadilla',banca:'Press banca',peso_muerto:'Peso muerto',press_militar:'Press militar'};
const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const store=(k,v)=>TDHGuarda.set(k,v);
const REG=NS+'templo-v1';
let R=Object.assign({activos:[],perfil:{maxes:{},paso:2.5}},load(REG)||{});
TDHGuarda.vio(REG);
const saveR=()=>{store(REG,R);window.TDHLogros&&window.TDHLogros()};
const fkey=id=>NS+'fuerza-'+id;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const kgf=n=>(+n).toLocaleString('es-CL',{maximumFractionDigits:2});
let IDX=null;const PC={};
async function indice(){if(!IDX){const r=await fetch('programas/indice.json');if(!r.ok)throw 0;IDX=await r.json()}return IDX}
let TH=null;async function tema(){if(!TH){try{const r=await fetch(SB.tema||'temas/pizarra-matematica.json');TH=r.ok?await r.json():{frases:[]}}catch(e){TH={frases:[]}}}return TH}
async function prog(id){if(!PC[id]){const r=await fetch('programas/'+id+'.json');if(!r.ok)throw 0;PC[id]=await r.json()}return PC[id]}

/* ---------- estilo ---------- */
const ILL0=`<svg viewBox="0 0 240 180" aria-hidden="true"><text x="14" y="28" fill="var(--on-board)" style="font-family:Caveat,cursive" font-size="25">φ = (1 + √5) / 2 ≈ 1,618</text><rect x="14" y="40" width="88" height="88" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="102" y="40" width="55" height="55" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="124" y="95" width="33" height="33" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="102" y="106" width="22" height="22" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="102" y="95" width="11" height="11" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><rect x="113" y="95" width="11" height="11" fill="none" stroke="var(--on-board)" stroke-opacity=".55" stroke-width="1.6"/><text x="58.0" y="91.0" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="22">8</text><text x="129.5" y="74.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="22">5</text><text x="140.5" y="118.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="14">3</text><text x="113.0" y="121.0" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="14">2</text><text x="107.5" y="104.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="9">1</text><text x="118.5" y="104.5" text-anchor="middle" fill="var(--on-board)" fill-opacity=".55" style="font-family:Caveat,cursive" font-size="9">1</text><path d="M14,128 A88,88 0 0 1 102,40 A55,55 0 0 1 157,95 A33,33 0 0 1 124,128 A22,22 0 0 1 102,106 A11,11 0 0 1 113,95 A11,11 0 0 1 124,106" fill="none" stroke="var(--acc-b)" stroke-width="3.2" stroke-linecap="round"/><text x="14" y="160" fill="var(--on-board)" fill-opacity=".8" style="font-family:Caveat,cursive" font-size="19">1, 1, 2, 3, 5, 8, 13, …</text><ellipse cx="203" cy="166" rx="28" ry="4" fill="var(--on-board-soft)"/><path d="M187 124 C187 98 219 98 219 124" fill="none" stroke="var(--on-board)" stroke-width="7" stroke-linecap="round"/><circle cx="203" cy="138" r="26" fill="var(--petal)" stroke="var(--on-board)" stroke-width="2.6"/><circle cx="195" cy="136" r="2.6" fill="var(--on-board)"/><circle cx="211" cy="136" r="2.6" fill="var(--on-board)"/><path d="M197 144 Q203 149 209 144" fill="none" stroke="var(--on-board)" stroke-width="2.4" stroke-linecap="round"/><text x="203" y="90" text-anchor="middle" fill="var(--acc-b)" style="font-family:Caveat,cursive" font-size="20">x = 1 ✓</text></svg>`;
const ILL=MATE?ILL0:`<svg viewBox="0 0 108 108" aria-hidden="true"><g transform="translate(54 54) scale(1.05) translate(-54 -54)"><path d="M38.4,78.6L69.6,78.6 M42,74.4L66,74.4 M46.8,72L46.8,46.8 M54,72L54,46.8 M61.2,72L61.2,46.8 M44.4,44.4L63.6,44.4 M42,41L66,41" stroke="var(--on-board)" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M28.8,35.5L79.2,35.5" stroke="var(--acc-b)" stroke-width="2.6" stroke-linecap="round"/><path fill="var(--on-board)" d="M31.2,28.5h2.2a1.2,1.2 0,0 1,1.2 1.2v11.6a1.2,1.2 0,0 1,-1.2 1.2h-2.2a1.2,1.2 0,0 1,-1.2 -1.2v-11.6a1.2,1.2 0,0 1,1.2 -1.2z M74.6,28.5h2.2a1.2,1.2 0,0 1,1.2 1.2v11.6a1.2,1.2 0,0 1,-1.2 1.2h-2.2a1.2,1.2 0,0 1,-1.2 -1.2v-11.6a1.2,1.2 0,0 1,1.2 -1.2z"/></g></svg>`;
const TICK=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--acc-b)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const NOTA=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 C36 5 44 13 43 24 C42 36 33 43 22 43 C11 42 5 34 5 23 C6 13 14 6 27 6" fill="none" stroke="var(--acc-b)" stroke-width="2.6" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="var(--acc-b)" style="font-family:Caveat,cursive" font-weight="700" font-size="21">7,0</text></svg>`;
const QEDG=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="12" width="24" height="24" rx="3" fill="var(--acc-b)"/></svg>`;
if(R.estilo==='tierno'){R.estilo='cuaderno';saveR()}
if(MATE&&!R.pixel1){R.estilo='pixel';R.pixel1=1;saveR()}
const ESTILOS=MATE?['pixel','pizarra','cuaderno','acuarela','jardin']:['tiza'];
const LUCES=[['claro','Claro'],['oscuro','Oscuro'],['auto','Como el teléfono']];
const luz=()=>['claro','oscuro','auto'].includes(R.luz)?R.luz:'claro';
const estilo=()=>ESTILOS.includes(R.estilo)?R.estilo:(MATE?'pixel':'tiza');
const ACENTOS=[['','Original',null],['terracota','Terracota','#b0553d'],['salvia','Salvia','#4d7759'],['ciruela','Ciruela','#8a4a7c'],['tinta','Tinta','#2f5d9a']];
const trato=()=>['f','m','n'].includes(R.trato)?R.trato:'n';
const g=(f,m,n)=>({f,m,n})[trato()];
/* estilo «pixel»: la franja de arriba es un paisaje en pixel art (día o noche según la luz) */
const PXCAB={};function pxCabecera(){const de=document.documentElement;if(estilo()!=='pixel'){de.style.removeProperty('--pxboard');return}
 const noche=getComputedStyle(de).colorScheme.trim()==='dark'||(luz()==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)||luz()==='oscuro';const k=noche?'n':'d';
 if(!PXCAB[k]){const W=480,H=80,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const cA=noche?'#2a2140':'#ffe9ee',cB=noche?'#4a3868':'#fff4ea';
  for(let y=0;y<H;y++)for(let X=0;X<W;X++){const t=y/(H-1)*5,b=Math.floor(t),f=t-b,th=BAYER[y%4][X%4]/16;x.fillStyle=mezcla(cA,cB,Math.min(1,(f>th?b+1:b)/5));x.fillRect(X,y,1,1)}
  let sd=11;const ran=()=>(sd=sd*16807%2147483647)/2147483647;
  if(noche){for(let i=0;i<40;i++){x.fillStyle=ran()<.3?'#fff4c0':'#e8e0ff';x.fillRect(Math.floor(ran()*W),Math.floor(ran()*44),1,1)}x.fillStyle='#fff1c4';for(let y=-5;y<=5;y++)for(let X=-5;X<=5;X++)if(X*X+y*y<=27)x.fillRect(406+X,18+y,1,1);x.fillStyle=mezcla('#2a2140','#4a3868',.3);for(let y=-5;y<=5;y++)for(let X=-5;X<=5;X++)if(X*X+y*y<=20)x.fillRect(409+X,16+y,1,1)}
  else{x.fillStyle='#fff3c4';for(let y=-6;y<=6;y++)for(let X=-6;X<=6;X++)if(X*X+y*y<=38)x.fillRect(408+X,22+y,1,1);[[30,24],[150,18],[260,28],[340,20]].forEach(([a,b])=>{x.fillStyle='#ffffff';x.fillRect(a,b,18,3);x.fillRect(a+4,b-2,10,2);x.fillRect(a+2,b+3,22,2)})}
  const cerro=(base,amp,fr,ph,col)=>{x.fillStyle=col;for(let X=0;X<W;X++){const h=Math.round(base-amp*(Math.sin(X/fr+ph)*.6+Math.sin(X/(fr*.43)+ph*2)*.4));x.fillRect(X,h,1,H-h)}};
  cerro(58,8,28,1,noche?'#3a2e56':'#f3c6d6');cerro(66,6,20,3,noche?'#2e2546':'#e7aec4');cerro(74,3,14,5,noche?'#251d3a':'#cf8fab');
  [[150,70],[162,72],[20,72],[34,73],[300,71],[312,73],[440,72]].forEach(([a,b])=>{x.fillStyle=noche?'#1d1630':'#8d5a7c';x.fillRect(a,b-6,5,6);x.fillRect(a+1,b-9,3,3);x.fillStyle=noche?'#2a2140':'#a86e90';x.fillRect(a,b-6,2,5)});
  PXCAB[k]='url('+c.toDataURL()+')'}
 de.style.setProperty('--pxboard',PXCAB[k])}
function applyEstilo(){try{pxCabecera()}catch(_){}document.querySelectorAll('#v-app [data-respaldo]').forEach(c=>{if(!c.innerHTML)c.innerHTML=respaldoHTML()});const t=estilo(),de=document.documentElement;de.dataset.estilo=t;de.dataset.luz=luz();if(R.acento)de.dataset.acento=R.acento;else delete de.dataset.acento;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(de).getPropertyValue('--board').trim().startsWith('#')?getComputedStyle(de).getPropertyValue('--board').trim():(t==='pizarra'?'#22332d':t==='jardin'?'#fdeae6':t==='acuarela'?'#eaf0e5':'#fbf8f1');document.querySelectorAll('[data-estilos]').forEach(c=>c.innerHTML=estilosHTML()+acentosHTML()+lucesHTML());document.querySelectorAll('[data-personal]').forEach(c=>{if(!c.innerHTML)c.innerHTML=personalHTML()});document.querySelectorAll('[data-acertijos]').forEach(c=>c.innerHTML=MATE?acertHTML()+hojaAjHTML():'')}
function estilosHTML(){if(!MATE)return '';const t=estilo(),b=(e,sw,ic,l)=>`<button type="button" class="estilo" data-e="${e}" aria-pressed="${t===e}"><span class="sw ${sw}">${ic}</span>${l}</button>`;return b('pixel','sw-x','','Pixel')+b('pizarra','sw-p','<svg viewBox="0 0 20 20" width="18" height="18"><path d="M3 14 L7 14 L7 10 L11 10 L11 6 L17 6" fill="none" stroke="#ff7a5c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>','Pizarra')+b('cuaderno','sw-c','<svg viewBox="0 0 20 20" width="20" height="20"><path d="M4 10.5 L8.5 15 L16.5 5" fill="none" stroke="#c8372d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>','Cuaderno')+b('acuarela','sw-a','<svg viewBox="0 0 20 20" width="20" height="20"><path d="M6 17 C7 11 10 7 15 4 M8 12 C5 11 4 9 4.5 7 C7 7.5 8 9.5 8 12Z M10 9 C12 9.5 14 8.5 14.5 6.5" fill="none" stroke="#4d7759" stroke-width="1.8" stroke-linecap="round"/></svg>','Acuarela')+b('jardin','sw-j','','Jardín')}
function lucesHTML(){const v=luz();return `<div class="luces" role="group" aria-label="Luz">${LUCES.map(([k,l])=>`<button type="button" class="acento" data-luz="${k}" aria-pressed="${v===k}">${l}</button>`).join('')}</div>`}
function acentosHTML(){if(!MATE)return '';const v=R.acento||'';return `<div class="acentos" role="group" aria-label="Color de acento">${ACENTOS.map(([k,l,c])=>`<button type="button" class="acento" data-acento="${k}" aria-pressed="${v===k}"><i style="background:${c||'radial-gradient(circle at 35% 35%,#fff 0 18%,transparent 19%),linear-gradient(135deg,#d94a2f,#b0553d)'}"></i>${l}</button>`).join('')}</div>`}
function personalHTML(){return `<label class="campo">Tu nombre<input type="text" data-nombre maxlength="30" autocomplete="given-name" placeholder="Opcional" value="${esc(R.nombre||'')}"></label><p class="campo-l">Cómo te hablo</p><div class="seg2" data-tratos>${[['f','En femenino'],['m','En masculino'],['n','Neutro']].map(([v,l])=>`<button type="button" data-trato="${v}" aria-pressed="${trato()===v}">${l}</button>`).join('')}</div><p class="note" style="margin:8px 0 0">Se usa en los saludos y en las figuras de los ejercicios.</p>`}
function setEstilo(t){R.estilo=t;saveR();applyEstilo();window.TDHDom&&TDHDom.refresh()}
document.addEventListener('click',e=>{const b=e.target.closest('.estilo[data-e]');if(b)setEstilo(b.dataset.e);
 const lz=e.target.closest('[data-luz]');if(lz&&lz.tagName==='BUTTON'){R.luz=lz.dataset.luz;saveR();applyEstilo();window.TDHDom&&TDHDom.refresh();return}
 const ac=e.target.closest('.acento[data-acento]');if(ac){R.acento=ac.dataset.acento||undefined;saveR();applyEstilo();window.TDHDom&&TDHDom.refresh()}
 const tr=e.target.closest('[data-trato]');if(tr){R.trato=tr.dataset.trato;saveR();document.querySelectorAll('[data-trato]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.trato===R.trato));window.TDHDom&&TDHDom.refresh();pintaBienv()}});
document.addEventListener('change',e=>{const n=e.target.closest('input[data-nombre]');if(n){R.nombre=n.value.trim();saveR();document.querySelectorAll('input[data-nombre]').forEach(x=>{if(x!==n)x.value=R.nombre});pintaBienv()}});
let TAB=null; // pestaña abierta: al volver a la app se parte siempre en Hoy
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
/* serie de respaldo (l.tope): esa parte del máximo del día, con los kilos que la persona anotó en ese ejercicio */
function kgTope(l,top,st){if(l.tope==null||l.kg!=null||l.pct!=null||!(+top>0))return null;const s=+st.paso||2.5;return Math.round(l.tope*top/s)*s}
const topeTxt=(l,top,st)=>{const v=kgTope(l,top,st);return v?kgf(v)+' kg':Math.round(l.tope*100)+' % del máximo del día'};
function warm(work,step){if(!work||work<=20+step)return[];const out=[[20,10]];[[.4,5],[.6,3],[.8,1]].forEach(([p,r])=>{const w=Math.round(work*p/step)*step;if(w>20&&w<=work-step&&!out.some(x=>x[0]===w))out.push([w,r])});return out}
/* descanso que pide la nota del programa («descanso 45–60 s»); 0 si dice «sin descanso» */
const descansoDe=e=>{const t=[e.nota,...e.series.map(l=>l.nota)].filter(Boolean).join(' · ');if(/sin descanso/i.test(t))return 0;const m=t.match(/descanso (\d+)(?:[–-](\d+))? ?s\b/i);return m?+(m[2]||m[1]):null};
const neutro=s=>s.replace(/^Sentada\b/,'En posición sentada').replace(/^Acostada atravesada\b/,'Con la espalda alta cruzada');
function lineText(l){return `${l.series} × ${l.reps}${l.amrap?'+':''}`}
const dkey=d=>d.semana+'-'+d.dia;
function totalsF(p,st){const ds=daysOf(p,st);return{t:ds.length,d:ds.filter(d=>st.done[dkey(d)]).length}}
function curWeekF(p,st){const wl=weekList(daysOf(p,st));for(const w of wl)if(w.days.some(d=>!st.done[dkey(d)]))return w.w;return wl[wl.length-1].w}
function weekIntensity(w){let s=0,n=0;w.days.forEach(d=>d.ejercicios.forEach(e=>{if(!e.base)return;e.series.forEach(l=>{if(l.pct!=null){s+=l.pct*l.series*l.reps;n+=l.series*l.reps}})}));return n?s/n:null}

/* ---------- vistas ---------- */
function show(app){VD.hidden=app;V.hidden=!app}
let PREV=null,ULTP=null;
function route(){
 const h=location.hash||'#/';
 if(!h.startsWith('#/'))return; // anclas internas (fichas de la dominada)
 document.body.classList.remove('timing');V.onclick=V.onchange=V.oninput=V.onsubmit=null;delete V.dataset.tab;
 const [hp,qs]=h.split('?');const [,a,b,c]=hp.split('/');const Q=new URLSearchParams(qs||'');
 setTimeout(applyEstilo,0);
 if(a!=='cuaderno'&&a!=='modo'&&a!=='aprende'&&a!=='estudio'&&a!=='ajustes')PREV=h;
 if(a==='p'&&b!==ULTP){TAB=null;ULTP=b}
 if(!MATE&&['cuaderno','aprende','estudio'].includes(a)){location.replace('#/');return}
 if(a==='modo')return viewModo();
 if(a==='ajustes')return viewAjustes();
 if(!R.modo&&!a)return viewModo();
 if(R.modo==='dominada'&&!a){location.replace('#/p/'+curLogro());return}
 if(a==='p'&&isLogro(b)){if(window.TDHDom&&TDHDom.current()!==b)TDHDom.load(b);const bk=VD.querySelector('.back');if(bk)bk.style.visibility=R.modo==='dominada'?'hidden':'';if((load(keyOf(b))||{}).started&&R.ult!==b){R.ult=b;saveR()}if(!R.activos.includes(b)){R.activos.push(b);saveR()}show(false);document.title=LOGROS[b].nombre;window.TDHDom&&TDHDom.refresh();applyEstilo();scrollTo(0,0);return}
 show(true);scrollTo(0,0);
 if(a==='p'&&b)return viewF(decodeURIComponent(b));
 if(a==='cuaderno')return viewCuaderno();
 if(a==='aprende')return viewAprende(b,c);
 if(a==='estudio')return viewEstudio(b,c);
 if(a==='c'&&b)return viewC(decodeURIComponent(b),Q.get('comp')==='1');
 return viewHome();
}
addEventListener('hashchange',route);

function pintaBienv(){const h=document.querySelector('#v-app .bv-h1');if(h)h.textContent=R.nombre?`${g('Bienvenida','Bienvenido','Te damos la bienvenida')}, ${R.nombre}`:'El Templo del Hierro'}
function viewModo(){
 show(true);scrollTo(0,0);document.title='El Templo del Hierro';
 V.innerHTML=`<header class="band board"><div class="wrap hero-t"><div><p class="hand" style="margin:0 0 6px;opacity:.8">Hecho por Carlos</p><h1 class="bv-h1"></h1><p class="lead">${MATE?'Programas de fuerza y dominadas, semana a semana.':'Tu entrenamiento de fuerza, con los mismos programas de la app Android.'} Configúrala en dos pasos; todo se puede cambiar después.</p></div><div class="ill">${ILL}</div></div></header>
 <section class="band"><div class="wrap bienv">${instalarHTML('bienvenida')}
 <div class="paso"><h2><span class="pn">1</span>Tú</h2><div data-personal></div></div>
 <div class="paso"><h2><span class="pn">2</span>Cómo quieres usarla</h2><p class="note" style="margin:0 0 10px">Toca una para entrar.</p><div class="modos">
 <button type="button" class="modo" data-m="completa"><span class="cat">Todo</span><b>La app completa</b><span>Powerlifting, fuerza, culturismo y la dominada: los programas de la app con kilos calculados desde tus máximos.</span></button>
 <button type="button" class="modo" data-m="dominada"><span class="cat">Simple</span><b>Solo dominadas</b><span>De cero a tu primera dominada, y después de una a cinco. Sin nada más en la pantalla.</span></button>
 </div>${R.modo?`<p class="note" style="margin-top:16px">Ahora usas: ${R.modo==='dominada'?'solo dominadas':'la app completa'}.</p>`:''}</div>
 <details class="paso ver-estilo" ${R.modo?'open':''}><summary>Cambiar cómo se ve <span class="note">(opcional)</span></summary><p class="note" style="margin:0">${MATE?'El estilo, el color y la luz cambian al tiro.':'Claro, oscuro o como el teléfono: cambia al tiro.'}</p><div class="estilos" data-estilos></div></details>
 </div></section>${footer}`;applyEstilo();pintaBienv();
 V.querySelectorAll('.modo').forEach(btn=>btn.onclick=()=>{R.modo=btn.dataset.m;const lg=curLogro();if(R.modo==='dominada'&&!R.activos.includes(lg))R.activos.push(lg);saveR();const h=R.modo==='dominada'?'#/p/'+lg:'#/';if(location.hash===h)route();else location.hash=h});
}
function header(title,lead,extra=''){return `<header class="band board"><div class="wrap"><p style="margin:0 0 6px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px"><a href="#/" class="back">← Programas</a><a class="aj-btn" href="#/ajustes">Ajustes</a></p><h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}${extra}</div></header>`}
const footer=`<footer class="band"><div class="wrap"><span>Hecho por Carlos · El Templo del Hierro</span><span class="hand">∎</span></div></footer>`;

/* todos los ajustes de la app en un solo lugar */
function viewAjustes(){show(true);scrollTo(0,0);document.title='Ajustes';const back=PREV||(R.modo==='dominada'?'#/p/'+curLogro():'#/');
 const gr=(t,c,ab)=>`<details class="aj-g"${ab?' open':''}><summary>${t}</summary><div>${c}</div></details>`;
 let copia=null;try{copia=JSON.parse(localStorage.getItem('copia-'+NS)||'null')}catch(e){}
 V.innerHTML=`<header class="band board"><div class="wrap"><p style="margin:0 0 6px"><a href="${esc(back)}" class="back">← Volver</a></p><h1>Ajustes</h1></div></header><section class="band"><div class="wrap aj">
 ${gr('Tú','<div data-personal></div>',true)}${gr('Apariencia','<div class="estilos" data-estilos></div>',true)}
 ${MATE?gr('Descansos y cuaderno','<div data-acertijos></div>',false):''}
 ${gr('Respaldo y datos',`<div data-respaldo></div>${copia?`<p class="note">Antes de tu última restauración (${esc(copia.f)}) quedó una copia.</p><button type="button" class="btn ghost" data-bk-deshacer>Volver a como estaba antes</button>`:''}`,true)}
 ${gr('Qué ves en la app',`<p class="note" style="margin:0 0 10px">Ahora usas ${R.modo==='dominada'?'solo las dominadas':'la app completa'}. Al cambiar no se pierde nada.</p><a class="btn ghost" href="#/modo">Cambiar</a>`,false)}
 ${instalada()||!esMovil?'':gr('Instalar en el teléfono',instalarHTML('ajustes'),false)}
 </div></section>${footer}`;applyEstilo()}

async function viewHome(){
 document.title='El Templo del Hierro';
 V.innerHTML=`<header class="band board"><div class="wrap hero-t"><div><p class="hand" style="margin:0 0 6px;opacity:.8;display:flex;justify-content:space-between;align-items:center;gap:8px">Hecho por Carlos<a class="aj-btn" href="#/ajustes">Ajustes</a></p><h1>El Templo del Hierro</h1><p class="lead">Elige un programa, anota tus máximos y sigue el plan semana a semana. Puedes sumarle las dominadas a cualquiera.</p></div><div class="ill">${ILL}</div></div></header>
 <section class="band"><div class="wrap"><h2>Tus programas</h2><div id="h-mine" class="cards"><p class="note">Cargando…</p></div>${MATE?`<p class="btns" style="margin:16px 0 0"><a class="btn ghost" href="#/cuaderno">Tu cuaderno · ${R.hojas.length} ${R.hojas.length===1?'hoja':'hojas'}</a> <a class="btn ghost" href="#/estudio">Estudia</a></p>`:''}</div></section>
 <section class="band" style="padding-top:0"><div class="wrap"><h2>Biblioteca</h2><label class="campo" style="max-width:420px">Buscar<input type="search" id="h-bus" placeholder="Nombre o tipo de programa" autocomplete="off"></label><div id="h-lib"><p class="note">Cargando…</p></div></div></section>${footer}`;applyEstilo();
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
  return `<details class="lib"${ci<1?' open':''}><summary><b>${esc(c)}</b><span class="note">${items.length}</span></summary>${items.map(x=>`<a class="lrow" href="#/c/${esc(x.id)}"><span><b>${esc(x.nombre)}</b><span class="note">${esc(x.lema)}</span></span><span class="meta">${esc(x.semanas)} sem · ${esc(x.diasPorSemana)} días</span></a>`).join('')}</details>`}).join('');
 const plano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 $('h-bus').oninput=e=>{const q=plano(e.target.value.trim());$('h-lib').querySelectorAll('details.lib').forEach((d,i)=>{let n=0;const cat=plano(d.querySelector('summary b').textContent);d.querySelectorAll('.lrow').forEach(r=>{const ve=!q||cat.includes(q)||plano(r.textContent).includes(q);r.hidden=!ve;if(ve)n++});d.hidden=!n;d.open=q?true:i===0})};if($('h-bus').value)$('h-bus').oninput({target:$('h-bus')});

}

/* repartos que en versiones viejas del programa rompían su orden (el test antes de la descarga). Corregidos en la app 0.46.2:
   solo se bloquean si el teléfono, sin conexión, todavía tiene guardada la versión vieja */
const SIN_DIAS={smolovjr_bp:[2,[2,5,6]],smolovjr_sq:[2,[2,5,6]],bulgaro:[3,[2]],'5x5':[3,[2]]};const noDias=(p,n)=>{const x=SIN_DIAS[p.id];return !!x&&p.version<x[0]&&x[1].includes(+n)};
/* cada día es una sesión completa: con menos días se hacen menos, no se juntan */
const SUELTOS=['smolovjr_bp','smolovjr_sq','5x5'];
const sinRed=()=>navigator.onLine===false?'Ese programa todavía no está guardado en este teléfono. Ábrelo una vez con conexión.':'Ese programa no está disponible.';
async function viewC(id,wantComp=false){
 if(isLogro(id)){TDHApp.startLogro(id);return}
 let p;try{p=await prog(id)}catch(e){V.innerHTML=header('No encontrado',sinRed())+footer;return}
 document.title=p.nombre;
 const st=load(fkey(id));const started=!!(st&&st.started);
 const dias=st?st.dias:p.diasPorSemana,paso=st?st.paso:(R.perfil.paso||2.5),comp=st&&st.comp?{...st.comp}:{on:false,dias:[]};if(wantComp&&!comp.on){comp.on=true;comp.dias=[]}
 const mx=Object.assign({},R.perfil.maxes,st?st.maxes:{});
 V.innerHTML=header(esc(p.nombre),esc(p.lema))+`<section class="band"><div class="wrap cfg">
 <p class="desc">${esc(p.descripcion)}</p>
 <p class="note">${p.semanas} semanas: ${p.etiquetasSemana.map(esc).join(' · ')}</p>
 ${p.maximos.length?`<h3>Tus máximos (1RM)</h3><p class="note">El peso que levantas una vez con buena técnica. Los kilos de cada serie salen de aquí.</p><div class="mx">${p.maximos.map(k=>`<label class="lg">${LIFTS[k]} <input type="number" inputmode="decimal" min="0" step="0.5" id="c-${k}" value="${mx[k]??''}"> kg</label>`).join('')}</div>`:`<p class="note">Este programa se guía por esfuerzo (RPE): eliges el peso según cómo se siente.</p>`}
 <h3>Días por semana</h3><div class="seg" id="c-dias">${[2,3,4,5,6].map(n=>`<button type="button" data-v="${n}" aria-pressed="${n==dias}" ${started||noDias(p,n)?'disabled':''}>${n}${n==p.diasPorSemana?' (original)':''}</button>`).join('')}</div>
 ${started?'<p class="note">Ya empezaste: para cambiar los días, quítalo y vuelve a empezarlo.</p>':`<p class="note">Con otra cantidad de días se reparten o juntan las sesiones conservando el volumen.${SUELTOS.includes(id)?' En este programa, con menos días quedan las sesiones más pesadas de cada semana.':''}</p>`}
 <h3>Redondeo de kilos</h3><div class="seg" id="c-paso">${[1.25,2.5,5].map(n=>`<button type="button" data-v="${n}" aria-pressed="${n==paso}">${kgf(n)} kg</button>`).join('')}</div>
 <h3>Complemento</h3><p class="note" style="margin:0 0 4px">Las dominadas van dentro de un programa a la vez.</p><label class="chk"><input type="checkbox" id="c-comp" ${comp.on?'checked':''}> Sumar las dominadas (${esc(LOGROS[curLogro()].nombre)})</label>
 <div id="c-cdias" ${comp.on?'':'hidden'}><p class="note">Elige 2 o 3 días. Se hace al inicio de esos días. El remo y el curl quedan opcionales.</p><div class="seg" id="c-cd"></div></div>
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
  TDHGuarda.persiste();saveR();ULTP=id;TAB=window.TDHPestana||'hoy';location.hash='#/p/'+encodeURIComponent(id)};
 let cr=false;if($('c-rm'))$('c-rm').onclick=()=>{if(!cr){cr=true;$('c-rm').textContent='¿Seguro? Se borra su progreso. Toca otra vez';setTimeout(()=>{cr=false;if($('c-rm'))$('c-rm').textContent='Quitar de mis programas'},5000);return}
  try{localStorage.removeItem(fkey(id))}catch(e){}R.activos=R.activos.filter(x=>x!==id);saveR();location.hash='#/'};
}

async function viewF(id){
 let p;try{p=await prog(id)}catch(e){V.innerHTML=header('No encontrado',sinRed())+footer;return}
 const st=load(fkey(id));if(!st){location.hash='#/c/'+encodeURIComponent(id);return}
 document.title=p.nombre;const th=await tema();let mo=0;curF={p,st,id};TDHGuarda.vio(fkey(id));if(st.started&&R.ult!==id){R.ult=id;saveR()}
 if(st.comp&&st.comp.on&&window.TDHDom&&TDHDom.current()!==curLogro())await TDHDom.load(curLogro());
 const ds=daysOf(p,st),wl=weekList(ds);
 if(st.sel==null||!wl.some(w=>w.w===st.sel))st.sel=curWeekF(p,st);
 const save=()=>store(fkey(id),st);
 V.innerHTML=header(esc(p.nombre),`${esc(p.categoria)} · ${st.dias} días por semana · <a href="#/c/${encodeURIComponent(id)}" class="back">Máximos y días</a>`)+
 `<div class="band tabsb"><div class="wrap" id="f-tabs"></div></div><section class="band" data-pane="hoy"><div class="wrap" id="f-hoy"></div></section><section class="band" data-pane="programa"><div class="wrap"><div class="weeks" id="f-weeks" role="tablist" aria-label="Semanas"></div><div id="f-week"></div></div></section>
 <section class="band" data-pane="programa" style="padding-top:0"><div class="wrap"><details class="aj-g"><summary>Planilla y recordatorios</summary><div><div class="tools"><button class="btn" id="f-xl">Descargar Excel del programa</button></div><p class="msg" id="f-msg" style="min-height:1.5em"></p><div data-recordar></div></div></details></div></section>
 <section class="band" data-pane="progreso"><div class="wrap"><h2>Tu progreso</h2><div class="stat" id="f-stat" style="margin:0 0 18px"></div><h3 style="margin:0 0 8px;font-size:18px">Intensidad de cada semana</h3><div class="board fig-c"><div class="fig" id="f-fig" style="min-height:190px" role="img" aria-label="Intensidad media de cada semana"></div></div><div class="tools" style="margin-top:22px"><button class="btn ghost" data-share-resumen>Compartir mi resumen</button>${MATE?'<a class="btn ghost" href="#/cuaderno">Tu cuaderno</a>':''}</div></div></section>${footer}`;applyEstilo();
 const stat=()=>{const r=totalsF(p,st),cw=curWeekF(p,st),lab=p.etiquetasSemana[cw-1]||'';$('f-stat').innerHTML=`<div><b>${r.d} / ${r.t}</b><span>sesiones hechas</span></div><div><b>Semana ${cw}</b><span>${esc(lab)}</span></div>${p.maximos.map(k=>`<div><b>${kgf(st.maxes[k])} kg</b><span>${LIFTS[k].toLowerCase()}</span></div>`).join('')}`};
 const fig=$('f-fig');
 const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;const vals=wl.map(weekIntensity),mxv=Math.max(...vals.filter(v=>v!=null),.01),mn=Math.min(...vals.filter(v=>v!=null),mxv)-.08;
  const m={l:4,r:4,t:22,b:24},bw=(W-m.l-m.r)/wl.length,cw=curWeekF(p,st);
  fig.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${wl.map((w,i)=>{const v=vals[i];const h=v==null?6:Math.max(6,(H-m.t-m.b)*(v-mn)/(mxv-mn));const x=m.l+i*bw+3,y=H-m.b-h;const done=w.days.every(d=>st.done[dkey(d)]);
   return `<rect x="${x}" y="${y}" width="${Math.max(2,bw-6)}" height="${h}" rx="3" fill="${done?'var(--acc-b)':'var(--on-board)'}" fill-opacity="${done?1:(w.w===cw?.55:.22)}"/>${bw>34&&v!=null?`<text x="${x+(bw-6)/2}" y="${y-6}" text-anchor="middle" font-size="12" fill="var(--on-board)" fill-opacity=".8">${Math.round(v*100)}%</text>`:''}${bw>26?`<text x="${x+(bw-6)/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="var(--on-board)" fill-opacity=".7">${w.w}</text>`:''}`}).join('')}</svg>`};
 new ResizeObserver(draw).observe(fig);
 /* las dominadas van dentro de la sesión: mismas tarjetas, mismos campos y una sola casilla para cerrar todo */
 const domDia=d=>!!(st.comp&&st.comp.on&&st.comp.dias.includes(d.dia)&&window.TDHDom&&TDHDom.ready());
 const domToca=d=>domDia(d)&&!st.done[dkey(d)]&&d===ds.slice().sort((x,y)=>x.semana-y.semana||x.dia-y.dia).find(x=>domDia(x)&&!st.done[dkey(x)])&&!!TDHDom.next();
 const conDom=d=>domToca(d)&&!(st.sinDom||{})[dkey(d)];
 const sueltaDom=k=>{const x=(st.dom||{})[k];if(!x)return;delete st.dom[k];if(TDHDom.current()===x.p)TDHDom.unmark(x.id)};
 function domBloque(d){const k=dkey(d),h=(st.dom||{})[k],nom=esc(LOGROS[curLogro()].nombre);if(h)return `<p class="hoy-nota" style="margin:0"><b>Dominadas hechas ✓</b> ${esc(h.t||'')}</p>`;if(!domDia(d)||st.done[k])return '';
  if(!domToca(d))return TDHDom.next()?`<p class="note" style="margin:0">Parte con las dominadas que toquen ese día.</p>`:`<p class="note" style="margin:0">Completaste ${nom} ∎</p>`;
  const n=TDHDom.next(),no=(st.sinDom||{})[k];return `<details class="compb" ${no?'':'open'}><summary>Primero: ${nom}</summary><p class="note" style="margin:6px 0">${esc(n.title)} · <a href="#/p/${curLogro()}">ver el plan</a></p>${no?'':TDHDom.ejercicios(n.i,n.j)}<label class="chk"><input type="checkbox" data-sindom="${k}" ${no?'checked':''}> Hoy no hago las dominadas</label></details>`}
 function dayHTML(d){const k=dkey(d),lg=st.log[k]||{};let firstBase=true;
   const compBlock=domBloque(d);
   return `<div class="day ${st.done[k]?'done':''}"><h4><span>Día ${d.dia} · ${esc(d.titulo)}</span>${st.done[k]?'<span class="hand" style="color:var(--coral)">∎</span>':''}</h4>${compBlock}
   ${d.ejercicios.map((e,ei)=>{const ws=e.series.map(l=>kgFor(l,e,st));let wu='';if(e.base&&ws[0]&&firstBase){firstBase=false;const ww=warm(ws[0],+st.paso||2.5);if(ww.length)wu=`<p class="note wu2">Calentamiento: ${ww.map(([w,r])=>kgf(w)+'×'+r).join(' · ')}</p>`}
    const fi=p.fichas&&p.fichas[e.nombre];const rest=descansoDe(e)??(e.base?(e.series.some(l=>(l.pct||0)>=.85)?240:180):90);
    return `<div class="ex fx"><div class="exh"><b>${esc(e.nombre)}</b>${e.grupo?`<span class="tag">Superserie ${esc(e.grupo)}</span>`:''}</div>${e.nota?`<p class="note" style="margin:0">${esc(e.nota)}</p>`:''}${wu}
    <div class="lines">${e.series.map((l,li)=>`<div class="ln"><span class="sxr">${lineText(l)}</span><span class="pc">${l.pct!=null?Math.round(l.pct*100)+' %':''}</span><b class="kg"${ws[li]==null&&l.tope!=null?` data-tope="${li}"`:''}>${ws[li]!=null?kgf(ws[li])+' kg':(l.tope!=null?topeTxt(l,lg[ei],st):(l.rpe!=null?'RPE '+kgf(l.rpe):''))}</b>${l.nota?`<span class="lnote">${esc(l.nota)}</span>`:''}</div>`).join('')}</div>
    <div class="row2">${rest?`<button type="button" class="rest" data-rest="${rest}" data-name="${esc(e.nombre)}">⏱ Descanso ${rest%60?rest+' s':rest/60+' min'}</button>`:''}<label class="lg"><input type="number" inputmode="decimal" min="0" step="0.5" data-flog="${k}|${ei}" value="${esc(lg[ei]??'')}" aria-label="${esc(e.nombre)}: ${e.series.some(l=>l.tope!=null)?'kilos de tu máximo del día':'kilos usados'}"> ${e.series.some(l=>l.tope!=null)?'kg de tu máximo del día':'kg usados'}</label></div>
    ${fi?`<details class="ficha"><summary>Cómo se hace</summary>${fi.claves?`<p><b>${fi.claves.map(esc).join(' · ')}</b></p>`:''}<ol>${fi.pasos.map(x=>`<li>${esc(neutro(x))}</li>`).join('')}</ol>${fi.errores.length?`<p class="note">Errores comunes:</p><ul>${fi.errores.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</details>`:''}</div>`}).join('')}
   <label class="chk"><input type="checkbox" data-fdone="${k}" ${st.done[k]?'checked':''}> Sesión hecha${conDom(d)?', con las dominadas':''}</label>
   <input type="text" class="fnote" data-fnote="${k}" placeholder="Notas (cómo te sentiste, RPE real…)" aria-label="Notas de la sesión" value="${esc(st.notes[k]||'')}"></div>`}
 // Ciclo siguiente: el mismo programa desde la semana 1 con los máximos más altos (+2,5 kg de partida, corregibles). Lo hecho queda en st.ciclos.
 function sugerido(k){const mx=+st.maxes[k]||0,w=wl[wl.length-1];let b=0;w.days.forEach(d=>d.ejercicios.forEach((e,ei)=>{const v=+(st.log[dkey(d)]||{})[ei];if(e.base===k&&e.series.some(l=>+l.reps===1)&&v>b)b=v}));return b>=mx*.9?b:mx+2.5}
 function cicloHTML(){return `<div class="cfg"><h3>Ciclo siguiente</h3>${p.maximos.length?`<p class="note">Con estos máximos se calculan los kilos nuevos. Son el mejor kilaje que anotaste en la última semana o, si no anotaste, 2,5 kg más que antes. Corrígelos si hace falta.</p><div class="mx">${p.maximos.map(k=>`<label class="lg">${LIFTS[k]} <input type="number" inputmode="decimal" min="0" step="0.5" id="n-${k}" value="${sugerido(k)}"> kg</label>`).join('')}</div><p class="note">Antes: ${p.maximos.map(k=>`${LIFTS[k].toLowerCase()} ${kgf(st.maxes[k])} kg`).join(' · ')}.</p>`:`<p class="note">Este programa se guía por esfuerzo: parte con un poco más de peso que la vez anterior.</p>`}<p class="msg" id="n-msg" style="min-height:1.5em"></p><button type="button" class="btn coral" data-ciclo>Partir el ciclo siguiente</button></div>`}
 function nuevoCiclo(){const mx={};for(const k of p.maximos){const v=+($('n-'+k).value||0);if(!(v>0)){$('n-msg').textContent=`Falta tu máximo de ${LIFTS[k].toLowerCase()}.`;$('n-'+k).focus();return}mx[k]=v}
  (st.ciclos=st.ciclos||[]).push({desde:st.started,hasta:today(),maxes:st.maxes,done:st.done,log:st.log,notes:st.notes,ton:st.ton||0});
  Object.assign(st,{maxes:Object.assign({},st.maxes,mx),done:{},log:{},notes:{},dom:{},sinDom:{},sel:null,started:null,ton:0});st.sel=curWeekF(p,st);
  save();Object.assign(R.perfil.maxes,mx);saveR();viewF(id);scrollTo(0,0)}
 function renderHoyF(){const el=$('f-hoy');if(!el)return;const r=totalsF(p,st),nx=ds.slice().sort((x,y)=>x.semana-y.semana||x.dia-y.dia).find(d=>!st.done[dkey(d)]),hh=hojaHoy(id),lab=d=>`Semana ${d.semana} · Día ${d.dia}`;
  const hecho=!!(hh&&st.done[hh.k]);let h=hoyTop(r.d,r.t,!nx,hecho)+(noDias(p,st.dias)?`<p class="hoy-nota"><b>Ojo con el orden.</b> Con ${st.dias} días, este programa queda mal repartido: hay días de máximo antes de la descarga. Cuando puedas, vuelve a empezarlo con ${p.diasPorSemana} días.</p>`:'');
  if(hecho){const hd=ds.find(x=>dkey(x)===hh.k);h+=`<div class="hoy-ok"><svg class="hoy-tick" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h2>Hoy ya entrenaste</h2><p>${esc(hh.t||'')}</p><div class="btns">${verHoja(hh)}<button type="button" class="btn ghost" data-reabrir="${hh.k}">Reabrir la sesión de hoy</button></div></div></div>${hd?`<details class="hoy-next"><summary>Ver o corregir lo de hoy</summary><div class="days one">${dayHTML(hd)}</div></details>`:''}`;if(nx)h+=`<details class="hoy-next"><summary>La próxima sesión: ${lab(nx)}</summary><div class="days one">${dayHTML(nx)}</div></details>`;else h+=cicloHTML()}
  else if(nx)h+=`<h2 class="hoy-h">${lab(nx)}</h2><p class="sub" style="margin-bottom:0">${esc(nx.titulo)}${p.etiquetasSemana[nx.semana-1]?' · '+esc(p.etiquetasSemana[nx.semana-1]):''}</p><div class="days one">${dayHTML(nx)}</div>${teaserHTML()}`;
  else h+='<div class="hoy-ok"><svg class="hoy-tick" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h2>Programa terminado</h2><p>Hiciste todas las sesiones. Parte el ciclo siguiente o elige otro programa desde el inicio.</p></div></div>'+cicloHTML();
  el.innerHTML=h+(avisoBk()||instalarHTML('hoy'))}
 function renderTab(){const t=tabDe(!!st.started||Object.keys(st.done).length>0);V.dataset.tab=t;$('f-tabs').innerHTML=tabsHTML(t);if(t==='hoy'){$('f-week').innerHTML='';$('f-weeks').innerHTML='';renderHoyF()}else{$('f-hoy').innerHTML='';if(t==='progreso'){$('f-week').innerHTML='';$('f-weeks').innerHTML='';draw()}else renderWeek()}}
 function renderWeek(){
  $('f-weeks').innerHTML=wl.map(w=>`<button role="tab" aria-selected="${w.w===st.sel}" data-w="${w.w}" class="${w.w===st.sel?'on':''} ${w.days.every(d=>st.done[dkey(d)])?'ok':''}">Sem ${w.w}${p.etiquetasSemana[w.w-1]?' · '+esc(p.etiquetasSemana[w.w-1]):''}</button>`).join('');
  const w=wl.find(x=>x.w===st.sel);
  const fr=th.frases&&th.frases.length?th.frases[(st.sel-1+mo)%th.frases.length]:null;
  $('f-week').innerHTML=(fr?`<div class="mx">${fr.frase?`<p class="quote">“${esc(fr.frase)}”</p>`:''}<p class="who">${esc(fr.quien)}${fr.frase&&fr.atribuida?' · frase atribuida':''}</p><p class="fact"><b>¿Sabías que…?</b> ${esc(fr.dato)}</p><div class="mx-acc"><a class="more" href="#/aprende/m/${(st.sel-1+mo)%th.frases.length}">Leer más</a><button type="button" class="more" id="f-more">Otro dato →</button></div></div>`:'')+`<div class="days">${w.days.map(d=>plegado(id+dkey(d),`Día ${d.dia} · ${esc(d.titulo)}`,!!st.done[dkey(d)],d===(w.days.find(x=>!st.done[dkey(x)])||w.days[0]),dayHTML(d))).join('')}</div>`;
  const wb=$('f-weeks'),b=wb.querySelector('.on');if(b){const l=b.offsetLeft-wb.offsetLeft;if(l<wb.scrollLeft||l+b.offsetWidth>wb.scrollLeft+wb.clientWidth)wb.scrollLeft=l-16}
 }
 stat();renderTab();{const r=totalsF(p,st);fillRecordar({id,nombre:p.nombre,dias:st.dias,restantes:r.t-r.d})}
 V.onclick=e=>{const t=e.target;
  if(t.id==='f-more'){mo++;renderWeek();return}
  const wbtn=t.closest('#f-weeks button');if(wbtn){st.sel=+wbtn.dataset.w;save();renderWeek();return}
  const r=t.closest('.rest');if(r&&window.TDHTimer){TDHTimer(+r.dataset.rest,r.dataset.name);return}
  
  if(t.closest('[data-ciclo]')){nuevoCiclo();return}
  const ra=t.closest('[data-reabrir]');if(ra){sueltaDom(ra.dataset.reabrir);delete st.done[ra.dataset.reabrir];st.ton=tonDe(p,st);save();stat();renderTab();draw();return}
  const vt=t.closest('[data-vtab]');if(vt){TAB=vt.dataset.vtab;renderTab();scrollTo(0,0);return}};
 V.onchange=e=>{const t=e.target;
  if(t.dataset.sindom){st.sinDom=st.sinDom||{};if(t.checked)st.sinDom[t.dataset.sindom]=1;else delete st.sinDom[t.dataset.sindom];save();renderTab();return}
  if(t.dataset.fdone){const dD=ds.find(x=>dkey(x)===t.dataset.fdone);if(t.checked&&dD&&conDom(dD)){const pd=curLogro(),n=TDHDom.next(),i=TDHDom.markNext();if(i){st.dom=st.dom||{};st.dom[t.dataset.fdone]={p:pd,id:i,t:n.title}}}else if(!t.checked)sueltaDom(t.dataset.fdone);if(!st.started)st.started=today();if(t.checked)st.done[t.dataset.fdone]=today();else delete st.done[t.dataset.fdone];st.ton=tonDe(p,st);save();if(t.checked){const w=wl.find(x=>x.days.some(d=>dkey(d)===t.dataset.fdone));const dd=daysOf(p,st).find(x=>dkey(x)===t.dataset.fdone);let kg=0;if(dd)dd.ejercicios.forEach(e=>e.series.forEach(l=>{const v=kgFor(l,e,st);if(v)kg+=v*l.series*(+l.reps||0)}));TDHFin(w&&w.days.every(d=>st.done[dkey(d)])?'semana':'sesion',{p:id,k:t.dataset.fdone,t:dd?`${p.nombre} · semana ${dd.semana}, día ${dd.dia}`:p.nombre,kg:Math.round(kg)})}stat();renderTab();draw();return}
  if(t.dataset.flog){const [k,ei]=t.dataset.flog.split('|');st.log[k]=st.log[k]||{};if(t.value==='')delete st.log[k][ei];else st.log[k][ei]=+t.value;if(!st.started)st.started=today();save();const ex=t.closest('.ex'),se=ds.find(x=>dkey(x)===k)?.ejercicios[ei]?.series;if(ex&&se)ex.querySelectorAll('[data-tope]').forEach(b=>{b.textContent=topeTxt(se[+b.dataset.tope],st.log[k][ei],st)})}};
 V.oninput=e=>{const t=e.target;if(t.dataset.flog&&(t.value===''||+t.value>=0)){const [k,ei]=t.dataset.flog.split('|');st.log[k]=st.log[k]||{};if(t.value==='')delete st.log[k][ei];else st.log[k][ei]=+t.value;if(!st.started)st.started=today();save();return}
  if(t.dataset.fnote){st.notes[t.dataset.fnote]=t.value;save()}};
 $('f-xl').onclick=async()=>{const msg=x=>$('f-msg').textContent=x;msg('Preparando planilla…');
  try{if(!window.XLSX)await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='xlsx.full.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
   const rows=[['Semana','Etapa','Día','Sesión','Ejercicio','Series','Reps','%','Kg','RPE','Nota','Kg usados','Hecho']];
   ds.forEach(d=>d.ejercicios.forEach((e,ei)=>e.series.forEach((l,li)=>rows.push([d.semana,p.etiquetasSemana[d.semana-1]||'',d.dia,d.titulo,e.nombre,l.series,l.reps+(l.amrap?'+':''),l.pct!=null?Math.round(l.pct*100):'',kgFor(l,e,st)??kgTope(l,st.log[dkey(d)]?.[ei],st)??'',l.rpe??'',[e.nota,l.nota].filter(Boolean).join(' · '),li===0?(st.log[dkey(d)]?.[ei]??''):'',li===0&&ei===0&&st.done[dkey(d)]?'Sí':'']))));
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
 const cu=document.querySelector('[data-cuad]');if(cu)cu.hidden=!MATE;
 const cur=TDHDom.current(),otro=cur==='primera-dominada'?'de-1-a-5':'primera-dominada',os=load(keyOf(otro));
 const nav=cur==='primera-dominada'&&sum&&sum.qed&&!(os&&os.started)?`<p style="margin:0"><b>Siguiente paso:</b> ya puedes hacer una dominada. El corolario te lleva a cinco seguidas.</p><div class="btns"><button type="button" class="btn coral" data-start-logro="de-1-a-5">Corolario: de una a cinco →</button></div>`:os&&(os.started||os.qed)?`<p class="note" style="margin:0">${cur==='primera-dominada'?`Ya empezaste el corolario: <a href="#/p/de-1-a-5">ir a De una a cinco →</a>`:`<a href="#/p/primera-dominada">Ver tu primera dominada${os.qed?' ∎':''}</a>`}</p>`:'';
 if(R.modo!=='completa'){el.innerHTML=nav+(TDHDom.modo()==='complemento'&&!(sum&&sum.qed)?'<p style="margin:0">Si tu rutina de pesas está en la app, puedes llevar todo junto en una sola sesión.</p><div class="btns"><button type="button" class="btn ghost" data-a-completa>Sumarla a una rutina de la app</button></div>':'');return}
 const host=compHost(),modo=TDHDom.modo();
 const name=id=>{const m=IDX&&IDX.programas.find(x=>x.id===id);return m?m.nombre:id};
 if(host){el.innerHTML=nav+`<p><b>Va dentro de ${esc(name(host.id))}</b>, al inicio de los días ${host.st.comp.dias.join(' y ')}.${modo==='completa'?' Como allá ya trabajas espalda y brazos, elige arriba «complemento» y el remo y el curl quedan opcionales.':''}</p><div class="btns"><a class="btn" href="#/p/${encodeURIComponent(host.id)}">Abrir ${esc(name(host.id))}</a><a class="btn ghost" href="#/c/${encodeURIComponent(host.id)}">Cambiar días</a></div>`;if(!IDX)indice().then(()=>TDHApp.domRendered()).catch(()=>{});return}
 if(modo!=='complemento'){el.innerHTML=nav;return}
 const fz=R.activos.filter(id=>!isLogro(id)&&load(fkey(id)));
 el.innerHTML=nav+`<p><b>¿A qué rutina de la app la sumas?</b> Así aparece al inicio de los días que elijas, junto a tus kilos.</p><div class="btns">${fz.map(id=>`<a class="btn" href="#/c/${encodeURIComponent(id)}?comp=1">${esc(name(id))}</a>`).join('')}<a class="btn ghost" href="#/">Elegir una rutina de la biblioteca</a></div><p class="note">Si tu rutina de pesas no está en la app, sigue así: haz estos ejercicios al inicio de tu día de espalda.</p>`;
 if(!IDX)indice().then(()=>TDHApp.domRendered()).catch(()=>{})}};

/* ---------- programas de dominadas (logros) ---------- */
const LOGROS={'primera-dominada':{nombre:'Primera dominada',lema:'De cero a tu primera dominada, por fases',sem:'3 a 9'},'de-1-a-5':{nombre:'De una a cinco dominadas',lema:'Corolario: de tu primera a cinco seguidas',sem:'3 a 9'}};
const isLogro=id=>Object.prototype.hasOwnProperty.call(LOGROS,id);
const keyOf=id=>id==='primera-dominada'?NS+'primera-dominada-v2':NS+'logro-'+id;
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
/* revisa cada dato del respaldo antes de tocar nada: formas y tipos conocidos; lo demás se descarta */
const esObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
function sanea(k,txt){let v;try{v=JSON.parse(txt)}catch(e){return null}if(!esObj(v))return null;
 const mapa=(m,f)=>{const r={};if(esObj(m))for(const [a,b] of Object.entries(m)){if(!/^[a-z0-9-]{1,40}$/i.test(a))continue;const c=f(b);if(c!==undefined)r[a]=c}return r};
 const num=x=>x!==''&&x!=null&&isFinite(x)&&+x>=0?+x:undefined,fecha=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)?x:null,texto=x=>typeof x==='string'?x.slice(0,2000):undefined;
 const base=()=>{v.done=mapa(v.done,x=>x===true||fecha(x)?x:undefined);v.notes=mapa(v.notes,texto);v.log=mapa(v.log,o=>esObj(o)?mapa(o,num):undefined);v.started=fecha(v.started)};
 if(k===NS+'primera-dominada-v2'||k.startsWith(NS+'logro-')){if(v.v!==2)return null;base();if(!esObj(v.a))return null;v.a=mapa(v.a,texto);v.qed=fecha(v.qed);v.checks=mapa(v.checks,x=>esObj(x)?{c:String(x.c||''),neg:num(x.neg)??null,date:fecha(x.date)}:undefined);
  if(v.weeks!=null&&!(Array.isArray(v.weeks)&&v.weeks.length<200&&v.weeks.every(w=>esObj(w)&&Number.isInteger(w.p)&&w.p>=0&&w.p<9&&Number.isInteger(w.k)&&w.k>=0&&w.k<9)))return null;if(v.started&&!v.weeks)return null;return v}
 if(k.startsWith(NS+'fuerza-')){base();v.maxes=mapa(v.maxes,num);v.dias=[2,3,4,5,6].includes(+v.dias)?+v.dias:null;if(!v.dias)return null;v.paso=num(v.paso)||2.5;if(!esObj(v.comp)||!Array.isArray(v.comp.dias))v.comp={on:false,dias:[]};return v}
 if(k===REG){v.activos=Array.isArray(v.activos)?v.activos.filter(x=>typeof x==='string'&&/^[\w-]+$/.test(x)):[];if(!esObj(v.perfil))v.perfil={maxes:{},paso:2.5};v.perfil.maxes=mapa(v.perfil.maxes,num);if(v.hojas&&!Array.isArray(v.hojas))delete v.hojas;return v}
 if(k===NS+'primera-dominada-v1')return v;return null}
let BKP=null;
function pideRestaurar(o){const ok={};let n=0;Object.entries(o.datos||{}).forEach(([k,t])=>{if(typeof t!=='string'||!k.startsWith(NS))return;const v=sanea(k,t);if(v){ok[k]=v;if(v.done&&k!==NS+'primera-dominada-v1')n+=Object.keys(v.done).length}});
 if(!Object.keys(ok).length){bkMsg(Object.keys(o.datos||{}).some(k=>/^td[ht]-/.test(k)&&!k.startsWith(NS))?'Ese respaldo es de la otra versión de la app. Restáuralo en la que lo creó.':'Ese archivo no trae datos que se puedan restaurar. No se cambió nada.');return}
 BKP=ok;const h=sesionesTotal(),f=/^\d{4}-\d\d-\d\d$/.test(o.fecha)?fechaL(o.fecha):'fecha desconocida';
 document.querySelectorAll('[data-bk-msg]').forEach(x=>{x.innerHTML=`<span class="bk-conf"><b>Respaldo del ${esc(f)}, con ${n} ${n===1?'sesión':'sesiones'}.</b> Ahora tienes ${h}. Al restaurar, se reemplaza lo de este teléfono.</span><span class="btns" style="margin-top:8px"><button type="button" class="btn coral" data-bk-si>Restaurar</button><button type="button" class="btn ghost" data-bk-cancel>Cancelar</button></span>`})}
const datosGuardados=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(NS))d[k]=localStorage.getItem(k)}return d};
document.addEventListener('click',e=>{
 if(e.target.closest('[data-bk-cancel]')){BKP=null;bkMsg('No se cambió nada.');return}
 if(e.target.closest('[data-bk-si]')&&BKP){const antes=datosGuardados();try{localStorage.setItem('copia-'+NS,JSON.stringify({f:today(),d:antes}))}catch(x){}
  try{Object.entries(BKP).forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)));bkMsg('Respaldo restaurado. Recargando…');setTimeout(()=>location.reload(),700)}catch(x){Object.entries(antes).forEach(([k,v])=>{try{localStorage.setItem(k,v)}catch(y){}});bkMsg('No hay espacio en el teléfono para restaurar. No se cambió nada.')}BKP=null;return}
 if(e.target.closest('[data-bk-deshacer]')){try{const c=JSON.parse(localStorage.getItem('copia-'+NS)||'null');if(c&&c.d){Object.keys(datosGuardados()).forEach(k=>localStorage.removeItem(k));Object.entries(c.d).forEach(([k,v])=>localStorage.setItem(k,v));localStorage.removeItem('copia-'+NS);location.reload()}}catch(x){}}});
function bkMsg(t){document.querySelectorAll('[data-bk-msg]').forEach(x=>x.textContent=t)}
const respaldoHTML=()=>`<p class="note" style="margin:0 0 10px">Todo tu progreso vive en este teléfono. Guarda un archivo de respaldo (por ejemplo en iCloud, Drive o tus archivos) y restáuralo si cambias de teléfono.</p><div class="tools"><button type="button" class="btn ghost" data-bk-save>Guardar respaldo</button><button type="button" class="btn ghost" data-bk-load>Restaurar desde archivo</button></div><p class="msg" data-bk-msg aria-live="polite" style="min-height:1.5em;margin:8px 0 0"></p>`;
async function entregar(blob,nombre,titulo){const f=new File([blob],nombre,{type:blob.type});
 if(navigator.canShare&&navigator.canShare({files:[f]})&&/iPhone|iPad|iPod|Android/.test(navigator.userAgent)){try{await navigator.share({files:[f],title:titulo});return 'ok'}catch(e){if(e&&e.name==='AbortError')return 'cancel'}}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=nombre;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return 'ok'}
document.addEventListener('click',async e=>{
 if(e.target.closest('[data-bk-save]')){const datos={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(NS+''))datos[k]=localStorage.getItem(k)}Object.assign(datos,TDHGuarda.mem);
  const blob=new Blob([JSON.stringify({app:'templo-web',v:1,fecha:today(),datos},null,1)],{type:'application/json'});
  const r=await entregar(blob,'Templo respaldo '+today()+'.json','Respaldo El Templo del Hierro');bkMsg(r==='ok'?'Respaldo listo. Guárdalo en un lugar seguro.':'');if(r==='ok'){R.bk={f:today(),n:sesionesTotal()};saveR();const av=e.target.closest('.bk-aviso');if(av)av.innerHTML='<p>Respaldo listo. Guárdalo en un lugar seguro, fuera de este teléfono.</p>'}return}
 if(e.target.closest('[data-bk-no]')){R.bkNo=Date.now();saveR();e.target.closest('.bk-aviso').remove();return}
 if(e.target.closest('[data-bk-load]')){let inp=$('bk-file');if(!inp){inp=document.createElement('input');inp.type='file';inp.id='bk-file';inp.accept='.json,application/json';inp.hidden=true;document.body.appendChild(inp);
   inp.addEventListener('change',async()=>{const f=inp.files&&inp.files[0];inp.value='';if(!f)return;try{const o=JSON.parse(await f.text());if(!o||o.app!=='templo-web'||!o.datos)throw 0;pideRestaurar(o)}catch(err){bkMsg('Ese archivo no es un respaldo de El Templo del Hierro.')}})}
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
 await entregar(blob,'Entrenar '+RCTX.nombre+'.ics','Recordatorios');msg(`Listo: ${n} sesiones. Abre el archivo para sumarlas a tu calendario.`)});

/* ---------- hitos con números con historia ---------- */
const HITOS_S0={1:'Primera sesión registrada. Todo teorema empieza con una primera línea.',2:'Sesión 2: el único número primo par.',5:'Sesión 5: primo, Fibonacci y la cantidad de sólidos platónicos.',6:'Sesión 6: el primer número perfecto, porque 1 + 2 + 3 = 6.',7:'Sesión 7: primo, y además 2³ − 1, un primo de Mersenne.',8:'Sesión 8: Fibonacci y cubo perfecto, 2³.',10:'Sesión 10: un número triangular, 1 + 2 + 3 + 4.',12:'Sesión 12: el primer número abundante: sus divisores 1, 2, 3, 4 y 6 suman 16, más que él.',13:'Sesión 13: primo y Fibonacci a la vez.',16:'Sesión 16: 2⁴ = 4². Es el único caso en que intercambiar base y exponente distintos da lo mismo.',21:'Sesión 21: Fibonacci y triangular, 1 + 2 + … + 6.',25:'Sesión 25: 3² + 4² = 5², el triángulo de Pitágoras más famoso.',28:'Sesión 28: el segundo número perfecto, 1 + 2 + 4 + 7 + 14.',34:'Sesión 34: otro número de Fibonacci.',36:'Sesión 36: cuadrado y triangular a la vez: 6² y 1 + 2 + … + 8.',42:'Sesión 42: según la Guía del autoestopista galáctico, la respuesta a todo.',55:'Sesión 55: Fibonacci y triangular, como el 21.',64:'Sesión 64: 2⁶, las casillas de un tablero de ajedrez.',89:'Sesión 89: Fibonacci, y además primo.',100:'Sesión 100: 1³ + 2³ + 3³ + 4³ = 100.',144:'Sesión 144: 12². Fuera del 1, es el único número de Fibonacci que es un cuadrado.'};
const HITOS_T0={1000:'Ya moviste una tonelada en total.',1729:'1.729 kg: el número del taxi de Ramanujan, el menor que es suma de dos cubos de dos maneras.',2718:'2.718 kg: las primeras cifras de e, el número de Euler.',3141:'3.141 kg: las primeras cifras de π.',6174:'6.174 kg: la constante de Kaprekar. Toma cuatro cifras no todas iguales, ordénalas de mayor a menor y de menor a mayor, réstalas y repite: siempre llegas a 6174.',10000:'Diez toneladas: 10⁴ kg.',65536:'65.536 kg: 2¹⁶.',100000:'Cien toneladas: 10⁵ kg.'};
const HITOS_S=MATE?HITOS_S0:{1:'Primera sesión registrada. Así empieza todo.',5:'Cinco sesiones: ya es costumbre.',10:'Diez sesiones. La constancia ya se nota.',25:'25 sesiones de trabajo honesto.',50:'50 sesiones. Esto ya es parte de tu semana.',100:'100 sesiones. Pocos llegan aquí.',200:'200 sesiones. Respeto.'};
const HITOS_T=MATE?HITOS_T0:{1000:'Una tonelada movida en total.',5000:'Cinco toneladas en total.',10000:'Diez toneladas: un camión cargado.',25000:'25 toneladas en total.',50000:'50 toneladas en total.',100000:'Cien toneladas movidas.'};
function sesionesTotal(){let n=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k)continue;if(k===NS+'primera-dominada-v2'||k.startsWith(NS+'logro-')||k.startsWith(NS+'fuerza-')){const s=load(k);if(s&&s.done)n+=Object.keys(s.done).length}}return n}
function tonTotal(){let t=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(NS+'fuerza-')){const s=load(k);if(s){if(s.ton)t+=s.ton;(s.ciclos||[]).forEach(c=>t+=c.ton||0)}}}return t}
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
 y+=50;c.font=`italic 800 42px ${P.font}`;c.fillText(MATE?'Demostración.':'Logrado.',L,y);y+=62;c.font=`400 38px ${P.font}`;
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
 m.setAttribute('aria-label',titulo);$('sh-x').onclick=()=>{m.hidden=true};$('sh-x').focus({preventScroll:true});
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
/* lo último que se entrenó de cada programa: así Hoy sabe que ya entrenaste, con o sin cuaderno */
function registra(c){if(!c)return;R.reg=R.reg||{};R.reg[c.p]={f:today(),p:c.p,k:c.k,t:c.t};saveR()}
const verHoja=h=>MATE&&h.n?`<button type="button" class="btn" data-ver-hoja="${h.n}">Ver la hoja ${h.n}</button>`:'';
window.TDHFin=async(kind,ctx)=>{registra(ctx);if(!MATE){TDHAnimo(kind);return}const h=ctx?hojaNueva(ctx,kind==='semana'):null;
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
 V.innerHTML=`<header class="band board"><div class="wrap"><p style="margin:0 0 6px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px"><a href="${back}" class="back">← Volver</a><a class="aj-btn" href="#/ajustes">Ajustes</a></p><h1>Tu cuaderno</h1><p class="lead">Una hoja por cada sesión que terminas. Cada una trae su número, una mente de la matemática y algo para pensar.</p>
 <div class="stat" id="cu-stat"><div><b>${H.length}</b><span>${H.length===1?'hoja':'hojas'}</span></div><div><b>${des} de ${total}</b><span>mentes desbloqueadas</span></div><div><b>${racha()}</b><span>semanas seguidas</span></div></div></div></header>
 <section class="band"><div class="wrap cuad"><div><h2>Calendario</h2><p class="sub">Cada día entrenado muestra el número de su hoja.</p><div class="cal">${cal}</div></div>
 <div><h2>Hojas</h2>${H.length?`<div class="minis">${H.slice().reverse().map(h=>{const m=menteDe(h.n);return `<button type="button" class="mini" data-hoja="${h.n}"><span class="hand">${h.n}</span><span class="mf">${esc(h.f?fechaL(h.f):'Antes del cuaderno')}</span>${m?`<span class="mm">${esc(m.quien)}</span>`:''}</button>`}).join('')}</div>`:'<p class="note">Todavía no hay hojas. Marca una sesión como hecha y aparece la primera.</p>'}</div></div></section>
 <section class="band" style="padding-top:0"><div class="wrap"><h2>Mentes del cuaderno</h2><p class="sub"><a class="link" href="#/aprende">Todo para aprender →</a> ${des===total?'Colección completa. Las hojas que vienen repasan a estas mismas mentes.':`Cada hoja desbloquea una. Te faltan ${total-des}.`}</p><div class="mentes">${mentes().map((m,i)=>i<des?`<a class="mt" href="#/aprende/m/${i}"><b>${esc(m.quien)}</b><span>hoja ${i+1}</span></a>`:`<span class="mt lock"><b>?</b><span>hoja ${i+1}</span></span>`).join('')}</div>${hojaAjHTML()}</div></section>${footer}`;applyEstilo();
 V.onclick=e=>{const b=e.target.closest('[data-hoja]');if(b){const h=R.hojas[+b.dataset.hoja-1];if(h)abrirHoja(h,true)}}}

/* ---------- pestañas Hoy / Programa ---------- */
const tabDe=(started,fija=true)=>{if(TAB)return TAB;const t=window.TDHPestana||(started?'hoy':'programa');if(fija)TAB=t;return t};
const tabsHTML=t=>`<nav class="vtabs" aria-label="Vista">${[['hoy','Hoy'],['programa','Plan'],['progreso','Progreso']].map(([k,l])=>`<button type="button" data-vtab="${k}"${t===k?' aria-current="page"':''}>${l}</button>`).join('')}${MATE?'<a href="#/estudio">Estudia</a>':''}</nav>`;
/* días del plan plegados: queda abierto el que toca, y se respeta lo que la persona abre o cierra */
const PLEG={};
const plegado=(k,t,ok,ab,html)=>`<details class="dia-p" data-pleg="${esc(k)}"${(PLEG[k]??ab)?' open':''}><summary><span>${t}</span>${ok?'<span class="note">Hecha ✓</span>':''}</summary>${html}</details>`;
document.addEventListener('click',e=>{const s=e.target.closest('.dia-p>summary');if(s){const d=s.parentNode;PLEG[d.dataset.pleg]=!d.open}
 if(e.target.closest('[data-a-completa]')){R.modo='completa';saveR();location.hash='#/'}});
/* aviso de respaldo: desde la 4.ª sesión, y de nuevo cada 28 días si hubo sesiones nuevas */
function avisoBk(){const n=sesionesTotal(),b=R.bk;if(n<4||(R.bkNo&&Date.now()-R.bkNo<14*864e5))return'';if(b&&(Math.abs(n-b.n)<4||Date.now()-new Date(b.f+'T12:00')<28*864e5))return'';
 return `<div class="inst-card inst-mini bk-aviso"><p>Llevas <b>${n} sesiones</b> y ${b?'tu último respaldo ya tiene unas semanas':'solo están guardadas en este teléfono'}.</p><button type="button" class="btn" data-bk-save>Guardar respaldo</button><button type="button" class="link" data-bk-no>Más tarde</button></div>`}
const ultimaDe=pid=>[...R.hojas.filter(h=>h.f&&h.p===pid).map(h=>h.f),((R.reg||{})[pid]||{}).f].filter(Boolean).sort().pop()||null;
function hojaHoy(pid){for(let i=R.hojas.length-1;i>=0;i--){const h=R.hojas[i];if(h.f!==today())break;if(h.p===pid)return h}const r=(R.reg||{})[pid];return r&&r.f===today()?r:null}
function teaserHTML(){if(!MATE)return '';const n=R.hojas.length+1,m=menteDe(n),nueva=n<=mentes().length;
 return `<div class="hoy-teaser">${circ(n)}<p><b>Al terminar arrancas la hoja ${n}.</b> ${m?(nueva?`Trae una mente nueva. Pista: su nombre empieza con «${esc([...m.quien][0])}».`:`Vuelve ${esc(m.quien)}, con un número nuevo.`):''}</p></div>`}
const hoyFecha=()=>new Date().toLocaleDateString('es-CL',{weekday:'long',day:'numeric',month:'long'});
Object.assign(window.TDHApp,{tab:tabDe,setTab:t=>{TAB=t},hojaHoy,avisoBk,registra,verHoja,plegado,ultima:ultimaDe,hojaMuda:c=>{registra(c);if(MATE)hojaNueva(c,false)},teaser:teaserHTML,tabs:tabsHTML});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ver-hoja]');if(b){const h=R.hojas[+b.dataset.verHoja-1];if(h)tema().then(()=>abrirHoja(h,true))}});

/* ---------- Hoy: saludo, cuidado y planta ---------- */
function saludo(){const hr=new Date().getHours(),s=hr<5?'Buenas noches':hr<12?'Buenos días':hr<20?'Buenas tardes':'Buenas noches';return R.nombre?`${s}, ${R.nombre}`:s}
const CUIDA_PRE=['La constancia le gana al apuro.','Hoy no tiene que ser perfecto: tiene que ser hecho.','Técnica primero, números después.','Escucha a tu cuerpo: cansancio sí, dolor no.','Una sesión a la vez. Así se demuestran los teoremas largos.'];
const CUIDA_POST=['Ahora: agua, algo rico y dormir bien. La fuerza se construye descansando.','Lo más importante de hoy ya está hecho. El resto es descansar.','Tus músculos crecen mientras descansas. Date ese regalo.','Mañana puedes notar los músculos: es normal y se pasa.'];
const diaN=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)};
function cuidado(hecho){if(hecho)return CUIDA_POST[diaN()%CUIDA_POST.length];
 const l=[...R.hojas.map(h=>h.f),...Object.values(R.reg||{}).map(r=>r.f)].filter(Boolean).sort().pop();
 if(!R.hojas.length&&!l&&!sesionesTotal())return 'Primera sesión: tómala con calma y fíjate en la técnica. Lo demás llega solo.';
 if(l){const [y,m,d]=l.split('-').map(Number),dias=Math.round((new Date().setHours(12,0,0,0)-new Date(y,m-1,d,12))/864e5);
  if(dias===1)return 'Entrenaste ayer. Si sientes el cuerpo cargado, descansar hoy también es parte del plan.';
  if(dias>=7)return `Volver también es parte del plan. ${g('Bienvenida de vuelta','Bienvenido de vuelta','Qué bueno verte de nuevo')}: hoy, suave y con buena técnica.`}
 return CUIDA_PRE[diaN()%CUIDA_PRE.length]}
function planta(d,t,flor){const n=Math.max(0,Math.min(d,16)),H=40+56*Math.min(1,t?d/t:0),top=104-H,nueva=R.hojas.length&&R.hojas[R.hojas.length-1].f===today();
 let lv='';for(let i=0;i<n;i++){const y=100-(i+1)*(H/(n+1)),s=i%2?1:-1,len=10+Math.min(6,i*.5);
  lv+=`<path class="${nueva&&i===n-1?'nueva':''}" d="M40 ${y} q ${s*len*.55} ${-len*.75} ${s*len} ${-len*.25} q ${-s*len*.45} ${len*.6} ${-s*len} ${len*.25}Z" fill="var(--leaf)" fill-opacity=".85" stroke="var(--leaf)" stroke-width="1" style="transform-origin:40px ${y}px"/>`}
 const cima=flor?[0,72,144,216,288].map(r=>`<ellipse cx="40" cy="${top-7}" rx="5" ry="9" fill="var(--acc-b)" fill-opacity=".9" transform="rotate(${r} 40 ${top})"/>`).join('')+`<circle cx="40" cy="${top}" r="4" fill="var(--sun)"/>`:`<ellipse cx="40" cy="${top-3}" rx="3.6" ry="6" fill="var(--acc-b)" fill-opacity=".85"/>`;
 return `<svg class="planta" viewBox="0 0 80 140" role="img" aria-label="Tu planta: ${d} ${d===1?'hoja':'hojas'}, una por sesión"><path d="M40 104 C ${38} ${104-H*.4} ${43} ${104-H*.7} 40 ${top}" fill="none" stroke="var(--leaf)" stroke-width="2.4" stroke-linecap="round"/>${lv}${cima}<path d="M24 106 L56 106 L52 132 Q40 136 28 132Z" fill="var(--petal)" stroke="var(--ink)" stroke-opacity=".35" stroke-width="1.4"/><path d="M22 104 L58 104" stroke="var(--ink)" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></svg>`}
function hoyTop(d,t,flor,hecho){return `<div class="hoy-top"><div><p class="hoy-hola">${esc(saludo())}</p><p class="hoy-k">${esc(hoyFecha())} · ${d} de ${t} sesiones hechas</p><p class="hoy-cuida">${esc(cuidado(hecho))}</p></div>${MATE?planta(d,t,flor):anillo(d,t)}</div>`}
function anillo(d,t){const p=t?Math.min(1,d/t):0,r=30,C=2*Math.PI*r;return `<svg class="planta anillo" viewBox="0 0 80 80" role="img" aria-label="${Math.round(p*100)} % del programa"><circle cx="40" cy="40" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="40" cy="40" r="${r}" fill="none" stroke="var(--coral)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${Math.round(p*100)}%</text></svg>`}
Object.assign(window.TDHApp,{hoyTop,trato});

/* ---------- instalar en la pantalla de inicio ---------- */
const esIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const esMovil=esIOS||/Android|Mobile/.test(navigator.userAgent);
const instalada=()=>!!(navigator.standalone||matchMedia('(display-mode: standalone)').matches);
let BIP=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;document.querySelectorAll('[data-inst-go]').forEach(b=>b.hidden=false)});
addEventListener('appinstalled',()=>{document.querySelectorAll('.inst-card').forEach(c=>c.remove())});
const COMPARTIR='<svg class="ic-share" viewBox="0 0 20 24" aria-label="Compartir"><path d="M10 15 V2 M5.5 6.5 L10 2 L14.5 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10 H3.5 V22 H16.5 V10 H14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
/* en iOS, el botón Compartir cambia de lugar según la versión y el navegador; dentro de Instagram y similares no se puede instalar */
const uaN=navigator.userAgent,enApp=esIOS&&(/Instagram|FBAN|FBAV|FB_IAB|WhatsApp|Line\/|TikTok|musical_ly/.test(uaN)||!/Safari\//.test(uaN)),enChrome=/CriOS|FxiOS|EdgiOS/.test(uaN);
const COPIAR='<button type="button" class="btn ghost" data-copia-link>Copiar enlace</button>';
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copia-link]');if(!b)return;const u=location.origin+location.pathname;try{await navigator.clipboard.writeText(u);b.textContent='Enlace copiado'}catch(x){prompt('Copia este enlace:',u)}});
function instalarHTML(lugar){if(!esMovil||instalada())return'';if(lugar==='hoy'&&R.instNo&&Date.now()-R.instNo<7*864e5)return'';
 const no=lugar==='hoy'?'<button type="button" class="link" data-inst-no>Ahora no</button>':'';
 if(lugar==='hoy')return `<div class="inst-card inst-mini"><p>${enApp?'Para instalarla, abre este enlace en <b>Safari</b>.':esIOS?`Agrégala a tu inicio: ${enChrome?'':'<b>···</b> → '}${COMPARTIR} <b>Compartir</b> → <b>«Agregar a inicio»</b>.`:'Instálala: menú ⋮ → <b>«Instalar app»</b>.'}</p>${!esIOS&&BIP?'<button type="button" class="btn coral" data-inst-go>Instalar</button>':''}${enApp?COPIAR:''}${no}</div>`;
 if(enApp)return `<div class="inst-card"><p class="inst-t">Ábrela en Safari</p><p>Estás viendo la página dentro de otra app y desde aquí no se puede instalar. Copia el enlace y pégalo en Safari.</p>${COPIAR}</div>`;
 if(esIOS)return `<div class="inst-card"><p class="inst-t">Tenla a un toque, como una app</p><ol><li>${enChrome?`Toca ${COMPARTIR} <b>Compartir</b>, arriba junto a la dirección.`:`Toca ${COMPARTIR} <b>Compartir</b>. Si no lo ves, toca primero los tres puntitos <b>···</b> de abajo.`}</li><li>Baja por la lista y elige <b>«Agregar a inicio»</b>. Si no aparece, toca <b>«Ver más»</b>. Si pregunta, deja activado <b>«Abrir como app web»</b>.</li><li>Ábrela desde el ícono nuevo.</li></ol><p class="note">Mejor antes de anotar: la app de la pantalla de inicio guarda su progreso aparte. En Safari sin instalar, el iPhone puede borrar lo guardado si pasas varios días sin abrir la página.</p>${COPIAR}${no}</div>`;
 return `<div class="inst-card"><p class="inst-t">Instálala en tu teléfono</p><p>Queda con su ícono y funciona sin internet.</p><div class="btns"><button type="button" class="btn coral" data-inst-go ${BIP?'':'hidden'}>Instalar</button>${no}</div><p class="note" ${BIP?'hidden':''}>En el menú ⋮ del navegador, elige «Instalar app» o «Agregar a la pantalla de inicio».</p></div>`}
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
function herrHTML(id){const h=HERR[id];if(!h)return'';return `<div class="tool" data-tool="${id}"><p class="hj-lab">Pruébalo</p><div class="tool-in">${h.c.map(([k,l,d],i)=>`<label>${esc(l)}<input type="${d<0||id==='coordenadas'?'text':'number'}" inputmode="${d<0||id==='coordenadas'?'text':'decimal'}" data-tin="${i}" value="${d}"></label>`).join('')}</div><p class="tool-out" aria-live="polite"></p></div>`}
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
const NOMBRES=['cosec','cotg','raiz','sqrt','sen','sin','cos','tan','sec','csc','cot','abs','log','exp','tg','ln','pi','e','x','n'];
const FN={sen:Math.sin,sin:Math.sin,cos:Math.cos,tan:Math.tan,tg:Math.tan,sec:t=>1/Math.cos(t),csc:t=>1/Math.sin(t),cosec:t=>1/Math.sin(t),cot:t=>1/Math.tan(t),cotg:t=>1/Math.tan(t),raiz:Math.sqrt,sqrt:Math.sqrt,ln:Math.log,log:Math.log10,abs:Math.abs,exp:Math.exp};
function compilar(src){
 let s0=String(src).toLowerCase().replace(/\s+/g,'');
 s0=s0.includes(',')?s0.replace(/\.(?=\d{3}(?!\d))/g,'').replace(/,/g,'.'):s0.replace(/(^|[^\d.])([1-9]\d{0,2}(?:\.\d{3})+)(?![\d.])/g,(m,p,n)=>p+n.replace(/\./g,''));
 const s=s0.replace(/[·×∙]/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/ˣ/g,'^x').replace(/ⁿ/g,'^n').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/π/g,'pi').replace(/[θα]/g,'x').replace(/√/g,'raiz');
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
  if(k.t==='id'){if(k.v==='x'||k.v==='n')return x=>x;if(k.v==='pi')return ()=>Math.PI;return ()=>Math.E}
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
   const r=ri(2,7),z=ri(2,7),t=r+z;return{q:`Una bolsa tiene ${r} bolitas rojas y ${z} azules. Sacas dos, una después de otra, sin devolver la primera. ¿Cuál es la probabilidad de que las dos sean rojas?`,ins:['P'],ans:[r*(r-1)/(t*(t-1))],pista:'Multiplica la probabilidad de que la primera sea roja por la de que la segunda también lo sea, sabiendo que ya sacaste una roja.',pasos:[`Primera roja: ${r}/${t}.`,`Segunda roja, quedando ${r-1} rojas de ${t-1}: ${r-1}/${t-1}.`,`P = ${r}/${t} · ${r-1}/${t-1} = ${fr(r*(r-1),t*(t-1))}.`]}}},
 {id:'combinatoria',grupo:'mas',nombre:'Combinatoria',corto:'Contar sin contar uno por uno',
  teoria:['Principio multiplicativo: si una elección tiene m opciones y otra tiene n, juntas tienen m · n.','Permutaciones: n objetos distintos se ordenan de n! = n · (n − 1) · … · 1 formas.','Combinaciones: elegir k de n sin importar el orden: C(n, k) = n! / (k! (n − k)!).','Con letras repetidas: se divide por el factorial de cada repetición. BANANA: 6! / (3! · 2!) = 60.'],
  gen(l){const R3=Math.random();
   if(l===1){if(R3<.34){const n=ri(4,8);return{q:`¿De cuántas formas distintas se pueden ordenar ${n} libros en una repisa?`,ins:['formas'],ans:[factl(n)],pista:`El primer lugar tiene ${n} opciones, el segundo ${n-1}, y así hasta el último.`,pasos:[`Es una permutación de ${n} objetos: ${n}!.`,`${n}! = ${prodTxt(n,1)} = ${nf(factl(n))}.`]}}
    if(R3<.67){const n=ri(6,12),k=ri(2,4);return{q:`En un curso de ${n} personas hay que elegir una comisión de ${k}, sin cargos. ¿Cuántas comisiones distintas se pueden formar?`,ins:['comisiones'],ans:[comb(n,k)],pista:'En una comisión sin cargos el orden no importa: es una combinación.',pasos:[`C(${n}, ${k}) = ${n}! / (${k}! · ${n-k}!).`,`= (${prodTxt(n,n-k+1)}) / (${prodTxt(k,1)}) = ${nf(perm(n,k))} / ${nf(factl(k))} = ${nf(comb(n,k))}.`]}}
    const n=ri(5,10);return{q:`En una carrera corren ${n} personas. ¿De cuántas formas distintas puede quedar el podio (primero, segundo y tercero)?`,ins:['formas'],ans:[perm(n,3)],pista:'Aquí el orden sí importa: oro, plata y bronce son lugares distintos.',pasos:[`El primer lugar tiene ${n} opciones, el segundo ${n-1} y el tercero ${n-2}.`,`${n} · ${n-1} · ${n-2} = ${nf(perm(n,3))}.`]}}
   if(l===2){if(R3<.5){const w=['BANANA','PAPAYA','OSORNO','PELOTA','CHILE','ARRAYAN','MANZANA','CANELA','ALAMEDA','PATAGONIA'][ri(0,9)],c={};[...w].forEach(x=>c[x]=(c[x]||0)+1);const rep=Object.entries(c).filter(([,v])=>v>1),den=rep.reduce((a,[,v])=>a*factl(v),1),A=factl(w.length)/den;
     return{q:`¿Cuántas palabras distintas (tengan o no sentido) se pueden formar ordenando todas las letras de ${w}?`,ins:['palabras'],ans:[A],pista:rep.length?'Cuenta como si todas las letras fueran distintas y después divide por las formas de ordenar las letras repetidas.':'Las letras son todas distintas: es una permutación simple.',pasos:[`${w} tiene ${w.length} letras${rep.length?': '+rep.map(([x,v])=>`la ${x} se repite ${v} veces`).join(', '):', todas distintas'}.`,rep.length?`${w.length}! / (${rep.map(([,v])=>v+'!').join(' · ')}) = ${nf(factl(w.length))} / ${nf(den)} = ${nf(A)}.`:`${w.length}! = ${nf(A)}.`]}}
    const k=ri(3,5),rep=Math.random()<.5,A=rep?10**k:perm(10,k);return{q:`¿Cuántos códigos de ${k} dígitos (del 0 al 9) hay ${rep?'si los dígitos se pueden repetir':'si ningún dígito se repite'}?`,ins:['códigos'],ans:[A],pista:rep?'Cada posición tiene 10 opciones, sin importar las otras.':'La primera posición tiene 10 opciones, la segunda 9…',pasos:[rep?`10 opciones en cada una de las ${k} posiciones: 10${sup(k)}.`:`10 · 9 · … (${k} factores) = ${prodTxt(10,11-k)}.`,`= ${nf(A)}.`]}}
   const T=ri(0,3);
   if(T===0){const m=ri(3,7),n=ri(3,7);return{q:`En una cuadrícula de ${m} × ${n} cuadrados vas de la esquina inferior izquierda a la superior derecha por las líneas, solo hacia la derecha o hacia arriba. ¿Cuántos caminos hay?`,ins:['caminos'],ans:[comb(m+n,m)],pista:`Todo camino tiene ${m} pasos a la derecha y ${n} hacia arriba. Elige en qué lugares van los pasos a la derecha.`,pasos:[`Cada camino es un orden de ${m} D y ${n} A: ${m+n} pasos.`,`Basta elegir dónde van las D: C(${m+n}, ${m}) = ${nf(comb(m+n,m))}.`]}}
   if(T===1){const n=ri(6,15);return{q:`¿Cuántas diagonales tiene un polígono convexo de ${n} lados?`,ins:['diagonales'],ans:[n*(n-3)/2],pista:'Desde cada vértice sale una diagonal a cada vértice que no es él mismo ni sus dos vecinos.',pasos:[`Desde cada vértice salen ${n} − 3 = ${n-3} diagonales.`,`${n} · ${n-3} = ${n*(n-3)}, pero así cada diagonal se cuenta dos veces.`,`${n*(n-3)} / 2 = ${n*(n-3)/2}.`]}}
   if(T===2){const n=ri(4,8);return{q:`¿De cuántas formas se pueden sentar ${n} personas alrededor de una mesa redonda, si solo importa quién queda al lado de quién (girar la mesa no cuenta como distinto)?`,ins:['formas'],ans:[factl(n-1)],pista:'Fija a una persona en un asiento: las demás se ordenan respecto de ella.',pasos:[`Fijamos a una persona; las otras ${n-1} se ordenan en fila: (${n} − 1)!.`,`${n-1}! = ${nf(factl(n-1))}.`]}}
   const n=ri(5,12);return{q:`Un conjunto tiene ${n} elementos. ¿Cuántos subconjuntos tiene, contando el vacío y el conjunto completo?`,ins:['subconjuntos'],ans:[2**n],pista:'Para formar un subconjunto, cada elemento decide si entra o no.',pasos:[`Cada uno de los ${n} elementos tiene 2 opciones: está o no está.`,`2${sup(n)} = ${nf(2**n)}.`]}}},
 {id:'modular',grupo:'mas',nombre:'Aritmética modular',corto:'Restos, ciclos e inversos',
  teoria:['a ≡ b (mod m) significa que a y b dejan el mismo resto al dividir por m.','Los restos se pueden sumar y multiplicar: el resto de un producto es el resto del producto de los restos.','Las potencias se repiten en ciclos: los últimos dígitos de 2ⁿ son 2, 4, 8, 6, 2, 4…','Si p es primo y a no es múltiplo de p, existe un inverso: un b con a · b ≡ 1 (mod p).'],
  gen(l){if(l===1){const m=ri(3,13),a=ri(50,999),q=Math.floor(a/m),r=a%m;return{q:`¿Qué resto deja ${nf(a)} al dividirlo por ${m}?`,ins:['resto'],ans:[r],pista:`Busca el mayor múltiplo de ${m} que no se pasa de ${nf(a)}.`,pasos:[`${nf(a)} = ${m} · ${q} + ${r}.`,`El resto es ${r}, que está entre 0 y ${m-1}.`]}}
   if(l===2){if(Math.random()<.5){const a=ri(2,9),n=ri(20,2030),cic=[];let v=a%10;while(!cic.includes(v)){cic.push(v);v=v*a%10}const ini=cic.indexOf(v),L=cic.length-ini,res=n-1<ini?cic[n-1]:cic[ini+((n-1-ini)%L)];
     return{q:`¿Cuál es el último dígito de ${a}^${n}?`,ins:['dígito'],ans:[res],pista:`Escribe los últimos dígitos de ${a}¹, ${a}², ${a}³… hasta que se repitan.`,pasos:[`Últimos dígitos de las potencias de ${a}: ${cic.join(', ')}, y se repite.`,`El ciclo tiene largo ${L}, y ${n} = ${L} · ${Math.floor((n-1)/L)} + ${(n-1)%L+1}: corresponde al lugar ${(n-1)%L+1} del ciclo.`,`El último dígito es ${res}.`]}}
    const p=[3,5,7,11,13][ri(0,4)],b=ri(2,6),n=ri(30,500),cic=[];let v=b%p;while(!cic.includes(v)){cic.push(v);v=v*b%p}const L=cic.length,res=cic[(n-1)%L];
    return{q:`¿Qué resto deja ${b}^${n} al dividirlo por ${p}?`,ins:['resto'],ans:[res],pista:`Calcula los restos de ${b}¹, ${b}², ${b}³… al dividir por ${p} hasta que vuelva a aparecer uno.`,pasos:[`Restos de las potencias de ${b} módulo ${p}: ${cic.join(', ')}, y se repite.`,`El ciclo tiene largo ${L}, y ${n} = ${L} · ${Math.floor((n-1)/L)} + ${(n-1)%L+1}.`,`Corresponde al lugar ${(n-1)%L+1} del ciclo: el resto es ${res}.`]}}
   const p=[7,11,13,17,19,23][ri(0,5)],a=ri(2,p-1);let inv=1;while(a*inv%p!==1)inv++;
   if(Math.random()<.5)return{q:`Encuentra el inverso de ${a} módulo ${p}: el número b entre 1 y ${p-1} tal que ${a} · b ≡ 1 (mod ${p}).`,ins:['b'],ans:[inv],mod:p,pista:`Prueba con los múltiplos de ${a}: ¿cuál deja resto 1 al dividir por ${p}?`,pasos:[`${a} · ${inv} = ${a*inv} = ${p} · ${(a*inv-1)/p} + 1.`,`Entonces ${a} · ${inv} ≡ 1 (mod ${p}): el inverso es ${inv}.`]};
   const c=ri(1,p-1),x=inv*c%p;return{q:`Resuelve ${a}x ≡ ${c} (mod ${p}). Da la solución entre 0 y ${p-1}.`,ins:['x'],ans:[x],mod:p,pista:`Multiplica ambos lados por el inverso de ${a} módulo ${p}.`,pasos:[`El inverso de ${a} módulo ${p} es ${inv}, porque ${a} · ${inv} = ${a*inv} ≡ 1.`,`Multiplicamos por ${inv}: x ≡ ${c} · ${inv} = ${c*inv} ≡ ${x} (mod ${p}).`,`Comprueba: ${a} · ${x} = ${a*x} ≡ ${c} (mod ${p}). ✓`]}}},
 {id:'complejos',grupo:'mas',nombre:'Números complejos',corto:'i² = −1 y la fórmula de De Moivre',
  teoria:['i es un número con i² = −1. Un complejo es a + bi, con parte real a y parte imaginaria b.','Se multiplican como polinomios, usando i² = −1: (a + bi)(c + di) = (ac − bd) + (ad + bc)i.','Para dividir, se amplifica por el conjugado del denominador: el conjugado de c + di es c − di.','Módulo: |a + bi| = √(a² + b²). Forma polar: r(cos θ + i sen θ).','De Moivre: [r(cos θ + i sen θ)]ⁿ = rⁿ(cos nθ + i sen nθ).'],
  gen(l){const ins=['parte real','parte imaginaria'];
   if(l===1){const a=riNo0(-6,6),b=riNo0(-6,6),c=riNo0(-6,6),d=riNo0(-6,6);
    if(Math.random()<.35){const sum=Math.random()<.5;return{q:`Calcula (${cx(a,b)}) ${sum?'+':'−'} (${cx(c,d)}).`,ins,ans:sum?[a+c,b+d]:[a-c,b-d],pista:'Suma (o resta) por separado las partes reales y las imaginarias.',pasos:[`Parte real: ${pn(a)} ${sum?'+':'−'} ${pn(c)} = ${nf(sum?a+c:a-c)}.`,`Parte imaginaria: ${pn(b)} ${sum?'+':'−'} ${pn(d)} = ${nf(sum?b+d:b-d)}.`]}}
    return{q:`Calcula (${cx(a,b)}) · (${cx(c,d)}).`,ins,ans:[a*c-b*d,a*d+b*c],pista:'Multiplica término a término, como en (x + y)(z + w), y reemplaza i² por −1.',pasos:[`Término a término: ${pn(a)} · ${pn(c)} + ${pn(a)} · ${pn(d)}i + ${pn(b)}i · ${pn(c)} + ${pn(b)} · ${pn(d)} i².`,`= ${nf(a*c)} + ${pn(a*d+b*c)}i + ${pn(b*d)} · (−1).`,`= ${cx(a*c-b*d,a*d+b*c)}.`]}}
   if(l===2){if(Math.random()<.4){const T=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[7,24,25],[9,12,15]][ri(0,5)],a=T[0]*(Math.random()<.5?-1:1),b=T[1]*(Math.random()<.5?-1:1);return{q:`Calcula el módulo |${cx(a,b)}|.`,ins:['módulo'],ans:[T[2]],pista:'El módulo es la distancia al origen: √(a² + b²).',pasos:[`|${cx(a,b)}| = √(${pn(a)}² + ${pn(b)}²) = √(${a*a} + ${b*b}) = √${T[2]**2} = ${T[2]}.`]}}
    const c=riNo0(-4,4),d=riNo0(-4,4),a=riNo0(-6,6),b=riNo0(-6,6),N=c*c+d*d,re=a*c+b*d,im=b*c-a*d;
    return{q:`Calcula (${cx(a,b)}) / (${cx(c,d)}). Puedes responder con fracciones.`,ins,ans:[re/N,im/N],ansTxt:[fr(re,N),fr(im,N)],pista:`Amplifica arriba y abajo por el conjugado del denominador, ${cx(c,-d)}.`,pasos:[`Abajo: (${cx(c,d)})(${cx(c,-d)}) = ${pn(c)}² + ${pn(d)}² = ${N}.`,`Arriba: (${cx(a,b)})(${cx(c,-d)}) = ${cx(re,im)}.`,`Resultado: ${fr(re,N)} ${im<0?'−':'+'} ${fr(Math.abs(im),N)} i.`]}}
   if(Math.random()<.4){const n=ri(10,999),k=n%4,v=[[1,0],[0,1],[-1,0],[0,-1]][k];return{q:`Calcula i^${n}.`,ins,ans:v,pista:'Las potencias de i se repiten cada 4: i, −1, −i, 1.',pasos:['i¹ = i, i² = −1, i³ = −i, i⁴ = 1, y se repite.',`${n} = 4 · ${Math.floor(n/4)} + ${k}, así que i^${n} = i^${k} = ${['1','i','−1','−i'][k]}.`]}}
   const n=ri(2,12);let re=1,im=0;for(let j=0;j<n;j++)[re,im]=[re-im,re+im];
   return{q:`Calcula (1 + i)^${n} usando la forma polar.`,ins,ans:[re,im],pista:'1 + i tiene módulo √2 y ángulo 45°. Usa la fórmula de De Moivre.',pasos:['1 + i = √2 (cos 45° + i sen 45°).',`De Moivre: (1 + i)^${n} = (√2)^${n} (cos ${45*n}° + i sen ${45*n}°).`,`(√2)^${n} = ${n%2?`${nf(2**((n-1)/2))}√2`:nf(2**(n/2))}, y el ángulo ${45*n}° equivale a ${45*n%360}°.`,`Resultado: ${cx(re,im)}.`]}}},
 {id:'limites',grupo:'mas',nombre:'Límites',corto:'Acercarse sin llegar',
  teoria:['lím f(x) cuando x → a es el valor al que se acerca f(x) cuando x se acerca a a, sin importar lo que pase justo en a.','Si al reemplazar sale 0/0, hay que simplificar: factorizar, racionalizar o usar un límite conocido.','Cuando x → ∞, en un cociente de polinomios mandan los términos de mayor grado.','Límites notables: sen x / x → 1 cuando x → 0, y (1 + 1/x)ˣ → e cuando x → ∞.'],
  gen(l){if(l===1){const a=riNo0(-6,6),b=ri(-6,6);return{q:`Calcula el límite cuando x → ${nf(a)} de (${poli([1,b-a,-a*b])}) / (${poli([1,-a])}).`,ins:['límite'],ans:[a+b],pista:`Al reemplazar x = ${nf(a)} sale 0/0: factoriza el numerador; uno de sus factores es (${poli([1,-a])}).`,pasos:[`${poli([1,b-a,-a*b])} = (${poli([1,-a])})(${poli([1,b])}).`,`Se simplifica (${poli([1,-a])}), que no es cero mientras x ≠ ${nf(a)}: queda ${poli([1,b])}.`,`Reemplazando: ${nf(a)} ${sg(b)} = ${nf(a+b)}.`]}}
   if(l===2){if(Math.random()<.5){const p=riNo0(-6,6),s=ri(1,6),q=ri(-9,9),t=ri(1,9),grado=Math.random()<.75;const num=grado?poli([p,q,ri(-5,5)]):poli([p,q]),A=grado?p/s:0;
     return{q:`Calcula el límite cuando x → ∞ de (${num}) / (${poli([s,0,t])}).`,ins:['límite'],ans:[A],ansTxt:[grado?fr(p,s):'0'],pista:'Divide arriba y abajo por x², la mayor potencia del denominador.',pasos:[`Dividiendo por x², los términos con x en el denominador tienden a 0.`,grado?`Queda ${nf(p)} / ${s} = ${fr(p,s)}.`:`El numerador tiende a 0 y el denominador a ${s}: el límite es 0.`]}}
    const k=riNo0(-6,6),m=ri(1,6);return{q:`Calcula el límite cuando x → 0 de sen(${k}x) / (${m===1?'':m}x).`,ins:['límite'],ans:[k/m],ansTxt:[fr(k,m)],pista:`Escríbelo como (${fr(k,m)}) · sen(${k}x) / (${k}x) y usa que sen u / u → 1.`,pasos:[`sen(${k}x) / (${m===1?'':m}x) = (${k}/${m}) · sen(${k}x) / (${k}x).`,`Con u = ${k}x, u → 0 y sen u / u → 1.`,`El límite es ${fr(k,m)}.`]}}
   if(Math.random()<.5){const a=ri(1,6);return{q:`Calcula el límite cuando x → 0 de (√(x + ${a*a}) − ${a}) / x.`,ins:['límite'],ans:[1/(2*a)],ansTxt:[fr(1,2*a)],pista:`Racionaliza: amplifica por √(x + ${a*a}) + ${a}.`,pasos:[`Arriba: (√(x + ${a*a}) − ${a})(√(x + ${a*a}) + ${a}) = x + ${a*a} − ${a*a} = x.`,`Queda x / (x(√(x + ${a*a}) + ${a})) = 1 / (√(x + ${a*a}) + ${a}).`,`Con x = 0: 1 / (${a} + ${a}) = ${fr(1,2*a)}.`]}}
   const k=ri(2,5);return{q:`Calcula el límite cuando x → ∞ de (1 + ${k}/x)^x. Puedes escribir e.`,ins:['límite'],ans:[Math.exp(k)],ansTxt:[`e${sup(k)}`],pista:`Cambia de variable: x = ${k}u.`,pasos:[`Con x = ${k}u: (1 + ${k}/x)^x = [(1 + 1/u)^u]^${k}.`,`Como (1 + 1/u)^u → e, el límite es e${sup(k)} ≈ ${nf(Math.round(Math.exp(k)*100)/100)}.`]}}},
 {id:'derivadas',grupo:'mas',nombre:'Derivadas',corto:'Pendientes, reglas y la recta tangente',expr:true,
  teoria:['La derivada f′(x) es la pendiente de la recta tangente al gráfico en x.','Potencia: (xⁿ)′ = n xⁿ⁻¹. Constantes: (c)′ = 0. Se deriva término a término.','Producto: (fg)′ = f′g + fg′. Cociente: (f/g)′ = (f′g − fg′)/g².','Cadena: (f(g(x)))′ = f′(g(x)) · g′(x). Por ejemplo, (sen 3x)′ = 3 cos 3x.','(sen x)′ = cos x, (cos x)′ = −sen x, (eˣ)′ = eˣ, (ln x)′ = 1/x.','Responde con una expresión en x: por ejemplo 3x^2 − 2cos(x).'],
  gen(l){if(l===1){let c;do c=[ri(-4,4),ri(-6,6),ri(-9,9),ri(-9,9)];while(!c[0]&&!c[1]);if(Math.random()<.4)c=[ri(1,3),0,...c.slice(1)];const d=c.slice(0,-1).map((k,i)=>k*(c.length-1-i));
    return{q:`Deriva f(x) = ${poli(c)}.`,ins:['f′(x)'],ans:[polAsc(d)],ansTxt:[poli(d)],expr:true,graf:[polAsc(c),polAsc(d)],pista:'Deriva cada término con (xⁿ)′ = n xⁿ⁻¹; la constante desaparece.',pasos:[...c.slice(0,-1).map((k,i)=>{const e=c.length-1-i;return k?`(${poli([k,...Array(e).fill(0)])})′ = ${poli([k*e,...Array(e-1).fill(0)])}`:''}).filter(Boolean).map(s=>s+'.'),`f′(x) = ${poli(d)}.`]}}
   const k=ri(2,5),a=ri(2,4),b=riNo0(-5,5),n=ri(2,5),q=ri(1,9);
   const B=l===2?[
    [`sen(${k}x)`,`sin(${k}*x)`,`${k}cos(${k}x)`,`${k}*cos(${k}*x)`,'Regla de la cadena: la derivada de lo de adentro multiplica.',[`(sen u)′ = cos u · u′, con u = ${k}x y u′ = ${k}.`,`f′(x) = ${k} cos(${k}x).`]],
    [`e^(${k}x)`,`e^(${k}*x)`,`${k}e^(${k}x)`,`${k}*e^(${k}*x)`,'La derivada de eᵘ es eᵘ · u′.',[`(eᵘ)′ = eᵘ · u′, con u = ${k}x.`,`f′(x) = ${k}e^(${k}x).`]],
    [`(${a}x ${sg(b)})^${n}`,`(${a}*x+(${b}))^${n}`,`${n*a}(${a}x ${sg(b)})^${n-1}`,`${n*a}*(${a}*x+(${b}))^${n-1}`,'Regla de la cadena: baja el exponente y multiplica por la derivada de lo de adentro.',[`(uⁿ)′ = n uⁿ⁻¹ · u′, con u = ${a}x ${sg(b)} y u′ = ${a}.`,`f′(x) = ${n} · ${a} (${a}x ${sg(b)})^${n-1} = ${n*a}(${a}x ${sg(b)})^${n-1}.`]],
    ['x · eˣ','x*e^x','eˣ(1 + x)','e^x*(1+x)','Regla del producto con f = x y g = eˣ.',['(x eˣ)′ = 1 · eˣ + x · eˣ.','f′(x) = eˣ(1 + x).']],
    ['x² sen x','x^2*sin(x)','2x sen x + x² cos x','2*x*sin(x)+x^2*cos(x)','Regla del producto con f = x² y g = sen x.',['(x² sen x)′ = 2x · sen x + x² · cos x.']],
    [`ln(x² + ${q})`,`ln(x^2+${q})`,`2x / (x² + ${q})`,`2*x/(x^2+${q})`,'La derivada de ln u es u′ / u.',[`(ln u)′ = u′ / u, con u = x² + ${q} y u′ = 2x.`,`f′(x) = 2x / (x² + ${q}).`]]][ri(0,5)]:[
    [`x / (x² + ${q})`,`x/(x^2+${q})`,`(${q} − x²) / (x² + ${q})²`,`(${q}-x^2)/(x^2+${q})^2`,'Regla del cociente: (f/g)′ = (f′g − fg′)/g².',[`f = x, f′ = 1; g = x² + ${q}, g′ = 2x.`,`(1 · (x² + ${q}) − x · 2x) / (x² + ${q})².`,`f′(x) = (${q} − x²) / (x² + ${q})².`]],
    [`sen²(${k}x)`,`sin(${k}*x)^2`,`${2*k} sen(${k}x) cos(${k}x)`,`${2*k}*sin(${k}*x)*cos(${k}*x)`,'Cadena dos veces: primero el cuadrado, después el seno, después el interior.',[`(u²)′ = 2u u′, con u = sen(${k}x) y u′ = ${k} cos(${k}x).`,`f′(x) = ${2*k} sen(${k}x) cos(${k}x), que también es ${k} sen(${2*k}x).`]],
    [`e^(x²)`,`e^(x^2)`,`2x e^(x²)`,`2*x*e^(x^2)`,'La derivada de eᵘ es eᵘ · u′, con u = x².',['(eᵘ)′ = eᵘ · u′, con u = x² y u′ = 2x.','f′(x) = 2x e^(x²).']],
    [`x³ ln(x² + 1)`,`x^3*ln(x^2+1)`,`3x² ln(x² + 1) + 2x⁴ / (x² + 1)`,`3*x^2*ln(x^2+1)+2*x^4/(x^2+1)`,'Producto, y dentro del logaritmo, cadena.',['(x³)′ = 3x²; (ln(x² + 1))′ = 2x / (x² + 1).','f′(x) = 3x² ln(x² + 1) + x³ · 2x / (x² + 1) = 3x² ln(x² + 1) + 2x⁴ / (x² + 1).']]][ri(0,3)];
   if(l===3&&Math.random()<.4){const p=ri(1,4),A=ri(-3,3),c=[1,0,-3*p*p,ri(-5,5)];const m=3*A*A-3*p*p,y0=A**3-3*p*p*A+c[3];return{q:`Para f(x) = ${poli(c)}, encuentra la recta tangente en x = ${nf(A)}: y = mx + b.`,ins:['m','b'],ans:[m,y0-m*A],graf:[polAsc(c),`${m}*x+(${y0-m*A})`],pista:'La pendiente es f′ evaluada en el punto; la recta pasa por (a, f(a)).',pasos:[`f′(x) = 3x² − ${3*p*p}, así que m = f′(${nf(A)}) = ${nf(m)}.`,`f(${nf(A)}) = ${nf(y0)}: la recta pasa por (${nf(A)}, ${nf(y0)}).`,`b = ${nf(y0)} − ${pn(m)} · ${pn(A)} = ${nf(y0-m*A)}.`,`Recta tangente: y = ${poli([m,y0-m*A])}.`]}}
   return{q:`Deriva f(x) = ${B[0]}.`,ins:['f′(x)'],ans:[B[3]],ansTxt:[B[2]],expr:true,graf:[B[1],B[3]],pista:B[4],pasos:B[5]}}},
 {id:'desigualdades',grupo:'mas',nombre:'Desigualdades',corto:'Inecuaciones y la desigualdad de las medias',
  teoria:['Se puede sumar lo mismo a ambos lados. Al multiplicar o dividir por un número negativo, la desigualdad se da vuelta.','(x − r₁)(x − r₂) < 0, con r₁ < r₂, se cumple justo entre las raíces; > 0, afuera.','Desigualdad de las medias: si a, b ≥ 0, (a + b)/2 ≥ √(ab), con igualdad solo si a = b.','Para x > 0: ax + b/x ≥ 2√(ab), con igualdad cuando ax = b/x.'],
  gen(l){if(l===1){const a=riNo0(-6,6),b=ri(-12,12),c=ri(-15,15),t=(c-b)/a,may=a>0,ans=may?Math.ceil(t)-1:Math.floor(t)+1;
    return{q:`¿Cuál es el ${may?'mayor':'menor'} número entero x que cumple ${poli([a,b])} < ${nf(c)}?`,ins:['x'],ans:[ans],pista:a<0?'Ojo: al dividir por un número negativo, la desigualdad cambia de sentido.':'Despeja x y piensa qué enteros quedan.',pasos:[b?`${b>0?'Restamos':'Sumamos'} ${nf(Math.abs(b))}: ${poli([a,0])} < ${nf(c-b)}.`:'',a!==1?`Dividimos por ${a}${a<0?' (negativo: se da vuelta)':''}: x ${may?'<':'>'} ${fr(c-b,a)}${Number.isInteger(t)?'':' ≈ '+nf(Math.round(t*100)/100)}.`:'',`El ${may?'mayor':'menor'} entero que cumple es ${nf(ans)}.`].filter(Boolean)}}
   if(l===2){let r1=ri(-8,6),r2=r1+ri(2,9);const le=Math.random()<.5,dentro=Math.random()<.6;const c=[1,-(r1+r2),r1*r2];
    if(dentro){const n=le?r2-r1+1:r2-r1-1;return{q:`¿Cuántos números enteros cumplen ${poli(c)} ${le?'≤':'<'} 0?`,ins:['cantidad'],ans:[n],pista:'Factoriza y piensa dónde el producto es negativo.',pasos:[`${poli(c)} = (${poli([1,-r1])})(${poli([1,-r2])}).`,`El producto es negativo entre las raíces ${r1} y ${r2}${le?', y vale 0 en ellas':''}.`,`Enteros desde ${le?r1:r1+1} hasta ${le?r2:r2-1}: son ${n}.`]}}
    return{q:`Las soluciones de ${poli(c)} > 0 son x < a o x > b. Encuentra a y b.`,ins:['a','b'],ans:[r1,r2],pista:'Factoriza: el producto es positivo cuando los dos factores tienen el mismo signo.',pasos:[`${poli(c)} = (${poli([1,-r1])})(${poli([1,-r2])}).`,`Es positivo fuera de las raíces: x < ${r1} o x > ${r2}.`]}}
   const a=ri(1,5),x0=ri(1,6),b=a*x0*x0;return{q:`Para x > 0, ¿cuál es el valor mínimo de ${a===1?'':a}x + ${b}/x, y en qué x se alcanza?`,ins:['mínimo','x'],ans:[2*a*x0,x0],pista:'Usa la desigualdad de las medias con los dos términos.',pasos:[`Por la desigualdad de las medias: ${a===1?'':a}x + ${b}/x ≥ 2√(${a===1?'':a}x · ${b}/x) = 2√${a*b} = ${2*a*x0}.`,`La igualdad se da cuando ${a===1?'':a}x = ${b}/x, o sea x² = ${x0*x0}, x = ${x0}.`,`El mínimo es ${2*a*x0}, en x = ${x0}.`]}}},
 {id:'sumatorias',grupo:'mas',nombre:'Sumas e inducción',corto:'Encontrar la fórmula y demostrarla',expr:true,
  teoria:['Una suma con un patrón se puede escribir como fórmula en n. 1 + 2 + … + n = n(n + 1)/2.','Inducción: se prueba el caso n = 1 y que si vale para n, vale para n + 1. Como una fila de dominós.','Progresión aritmética: Sₙ = n(a₁ + aₙ)/2. Geométrica: Sₙ = a₁(rⁿ − 1)/(r − 1).','Responde con una expresión en n, por ejemplo n(n + 1)/2. En «Demostraciones para ordenar» hay pruebas por inducción.'],
  gen(l){if(l===1){const a=ri(1,9),d=ri(2,6);return{q:`Encuentra una fórmula para la suma de los primeros n términos: ${a} + ${a+d} + ${a+2*d} + ${a+3*d} + …`,ins:['S(n)'],ans:[`n*(2*${a}+(n-1)*${d})/2`],ansTxt:[`n(${d}n ${sg(2*a-d)})/2`],expr:true,pista:'Es una progresión aritmética: usa Sₙ = n(a₁ + aₙ)/2.',pasos:[`a₁ = ${a}, d = ${d}, así que aₙ = ${a} + (n − 1) · ${d} = ${poli([d,a-d],'n')}.`,`Sₙ = n(${a} + ${poli([d,a-d],'n')})/2 = n(${poli([d,2*a-d],'n')})/2.`,`Comprueba con n = 2: ${a} + ${a+d} = ${2*a+d}, y la fórmula da 2(${2*d+2*a-d})/2 = ${2*a+d}. ✓`]}}
   if(l===2){const a=ri(1,3),r=ri(2,5);return{q:`Encuentra una fórmula para ${a} + ${a*r} + ${a*r*r} + ${a*r**3} + … (n términos).`,ins:['S(n)'],ans:[`${a}*(${r}^n-1)/(${r}-1)`],ansTxt:[`${a===1?'':a}(${r}ⁿ − 1)${r-1===1?'':'/'+(r-1)}`],expr:true,pista:'Es geométrica: identifica la razón r y usa Sₙ = a₁(rⁿ − 1)/(r − 1).',pasos:[`a₁ = ${a}, r = ${r}.`,`Sₙ = ${a}(${r}ⁿ − 1)/(${r} − 1)${r-1===1?` = ${a===1?'':a}(${r}ⁿ − 1)`:''}.`,`Comprueba con n = 2: ${a} + ${a*r} = ${a+a*r}. ✓`]}}
   const B=[['1 · 2 + 2 · 3 + 3 · 4 + …','n*(n+1)*(n+2)/3','n(n + 1)(n + 2)/3','Calcula las primeras sumas (2, 8, 20, 40) y compáralas con productos de tres consecutivos.'],
    ['1/(1 · 2) + 1/(2 · 3) + 1/(3 · 4) + …','n/(n+1)','n/(n + 1)','Escribe 1/(k(k + 1)) = 1/k − 1/(k + 1): casi todo se cancela.'],
    ['1² + 2² + 3² + …','n*(n+1)*(2*n+1)/6','n(n + 1)(2n + 1)/6','La fórmula es un polinomio de grado 3. Calcula 1, 5, 14, 30 y busca el patrón con n(n + 1).'],
    ['1³ + 2³ + 3³ + …','(n*(n+1)/2)^2','(n(n + 1)/2)²','Calcula 1, 9, 36, 100: son cuadrados. ¿De qué números?'],
    ['1/(1 · 3) + 1/(3 · 5) + 1/(5 · 7) + …','n/(2*n+1)','n/(2n + 1)','1/((2k − 1)(2k + 1)) = (1/2)(1/(2k − 1) − 1/(2k + 1)).']][ri(0,4)];
   return{q:`Encuentra una fórmula para la suma de los primeros n términos de ${B[0]}`,ins:['S(n)'],ans:[B[1]],ansTxt:[B[2]],expr:true,pista:B[3],pasos:[`Sₙ = ${B[2]}.`,'Compruébala con n = 1, 2 y 3.','Para demostrarla para todo n, usa inducción: supón que vale para n y suma el término n + 1.']}}},
 {id:'tusdatos',grupo:'tuyo',privado:true,nombre:'Tu entrenamiento en números',corto:'Porcentajes, sucesiones y logaritmos con tus propios datos',
  teoria:['Estos ejercicios usan lo que anotas al entrenar. Mientras no haya datos, usan unos de ejemplo y lo dicen.','Porcentaje: parte / total · 100.','Ritmo promedio de una sucesión: (último − primero) / (número de pasos).','Crecimiento de un r % por semana: a · (1 + r/100)ⁿ. Para despejar n se usan logaritmos.'],
  gen(l){const D=misDatos(),pre=(l===1?D.real:D.serieReal)?'Con tus datos: ':'Con datos de ejemplo (cuando entrenes y anotes, uso los tuyos): ';
   if(l===1){if(Math.random()<.5){const P=D.d/D.t*100;return{q:`${pre}llevas ${D.d} de ${D.t} sesiones del programa. ¿Qué porcentaje llevas? Redondea a un decimal.`,ins:['%'],ans:[P],tol:.051,ansTxt:[nf(Math.round(P*10)/10)+' %'],pista:'Porcentaje = parte / total · 100.',pasos:[`${D.d} / ${D.t} · 100 = ${nf(Math.round(P*1000)/1000)}…`,`Redondeado: ${nf(Math.round(P*10)/10)} %.`]}}
    const f=D.t-D.d,s=Math.ceil(f/D.dias);return{q:`${pre}te faltan ${f} sesiones y entrenas ${D.dias} días por semana. ¿Cuántas semanas te faltan, como mínimo, para terminar?`,ins:['semanas'],ans:[s],pista:'Divide y piensa qué pasa si sobra algo: una semana a medias también cuenta.',pasos:[`${f} / ${D.dias} = ${nf(Math.round(f/D.dias*100)/100)}.`,`Hay que redondear hacia arriba: ${s} semanas.`]}}
   const S=D.serie,a=S[0],b=S[S.length-1],n=S.length;
   if(l===2){const r=(b-a)/(n-1);if(Math.random()<.5)return{q:`${pre}tu ${D.nombre.toLowerCase()} pasó de ${nf(a)} a ${nf(b)} ${D.u} en ${n} anotaciones. ¿Cuánto subió en promedio por anotación? Redondea a dos decimales.`,ins:[D.u],ans:[r],tol:.006,pista:`Entre ${n} anotaciones hay ${n-1} pasos.`,pasos:[`Subida total: ${nf(b)} − ${nf(a)} = ${nf(b-a)}.`,`Pasos: ${n} − 1 = ${n-1}.`,`Promedio: ${nf(b-a)} / ${n-1} ≈ ${nf(Math.round(r*100)/100)} ${D.u} por anotación.`]};
    const m=S.reduce((x,y)=>x+y,0)/n;return{q:`${pre}tus anotaciones de ${D.nombre.toLowerCase()} son ${S.map(nf).join(', ')} (${D.u}). ¿Cuál es el promedio? Redondea a dos decimales.`,ins:['promedio'],ans:[m],tol:.006,pista:'Suma todo y divide por la cantidad de datos.',pasos:[`Suma: ${nf(S.reduce((x,y)=>x+y,0))}.`,`Promedio: ${nf(S.reduce((x,y)=>x+y,0))} / ${n} ≈ ${nf(Math.round(m*100)/100)}.`]}}
   const base=Math.max(b,1),meta=Math.round(base*ri(2,3)),r=ri(3,8),w=Math.ceil(Math.log(meta/base)/Math.log(1+r/100));
   return{q:`${pre}si tu ${D.nombre.toLowerCase()} (${nf(base)} ${D.u}) creciera un ${r} % cada semana, ¿en cuántas semanas llegarías por primera vez a ${nf(meta)} ${D.u}?`,ins:['semanas'],ans:[w],pista:`Resuelve ${nf(base)} · ${nf(1+r/100)}ⁿ ≥ ${nf(meta)} con logaritmos.`,pasos:[`${nf(base)} · ${nf(1+r/100)}ⁿ ≥ ${nf(meta)}, o sea ${nf(1+r/100)}ⁿ ≥ ${nf(Math.round(meta/base*1000)/1000)}.`,`n ≥ ln(${nf(Math.round(meta/base*1000)/1000)}) / ln(${nf(1+r/100)}) ≈ ${nf(Math.round(Math.log(meta/base)/Math.log(1+r/100)*100)/100)}.`,`El primer entero que sirve es ${w} semanas.`,'Ojo: el cuerpo no crece en porcentaje fijo para siempre; es un modelo para jugar.']}}}];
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
/* utilidades de las unidades nuevas */
const factl=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const perm=(n,k)=>{let r=1;for(let i=0;i<k;i++)r*=n-i;return r};
const comb=(n,k)=>Math.round(perm(n,k)/factl(k));
const prodTxt=(a,b)=>{const t=[];for(let i=a;i>=b;i--)t.push(i);return t.length>6?`${t[0]} · ${t[1]} · … · ${t[t.length-1]}`:t.join(' · ')};
const cx=(a,b)=>{if(!b)return nf(a);const bi=Math.abs(b)===1?'i':nf(Math.abs(b))+'i';return a?`${nf(a)} ${b<0?'−':'+'} ${bi}`:(b<0?'−':'')+bi};
const polAsc=c=>{const g=c.length-1;const t=c.map((k,i)=>k?`(${k})*x^${g-i}`:'').filter(Boolean);return t.length?t.join('+'):'0'};
function misDatos(){const ej={real:false,serieReal:false,d:7,t:24,dias:3,serie:[12,15,15,18,21,24],nombre:'Colgada activa',u:'s'};let s=null;try{s=window.TDHDom&&TDHDom.ready()?TDHDom.summary():null}catch(e){}
 if(!s||!s.started||!s.d)return ej;const m=s.metric,serie=m&&m.serie&&m.serie.length>=2?m.serie.slice(-8):null;
 return{real:true,serieReal:!!serie,d:s.d,t:s.t,dias:s.dias||3,serie:serie||ej.serie,nombre:serie?m.nombre:ej.nombre,u:serie?m.unidad:ej.u}}
const fdate=s=>{if(!s)return'';const [y,m,dd]=s.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('es-CL',{day:'numeric',month:'long'})};
const DE=()=>window.TDHDatosEstudio||{olimpiada:[],puzzles:[],rutas:[]};
const addDays=(s,n)=>{const [y,m,d]=s.split('-').map(Number),t=new Date(y,m-1,d+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
/* ---------- Para tu clase: detective de errores y escape room ---------- */
const NOMBRES_AL=['Martín','Josefa','Benjamín','Antonia','Tomás','Isidora','Vicente','Florencia','Matías','Catalina','Agustín','Trinidad'];
const sgn=n=>n<0?'− '+nf(-n):'+ '+nf(n);
/* Cada caso: enunciado, pasos de un alumno con un solo error (el primero que hay que encontrar), por qué está mal y cómo debió ser.
   ok: pares [expresión, valor] que la prueba automática comprueba; mal: [expresión, valor que el alumno obtuvo] que NO debe calzar. */
const DETECTIVE=[
 {tema:'Álgebra',gen(){const a=ri(2,9),x=ri(1,9),b=ri(2,15),c=a*x+b;return{q:`Resuelve ${a}x + ${b} = ${c}.`,pasos:[`${a}x + ${b} = ${c}`,`${a}x = ${c} + ${b}`,`${a}x = ${c+b}`,`x = ${fr(c+b,a)}`],mal:1,por:`Al pasar el + ${b} al otro lado cambia de signo: hay que restarlo, no sumarlo.`,bien:[`${a}x = ${c} − ${b} = ${c-b}`,`x = ${c-b} / ${a} = ${x}`],ok:[[`${a}*${x}+${b}`,c]],mal_:[`${a}*(${c+b}/${a})+${b}`,c]}}},
 {tema:'Álgebra',gen(){const a=ri(2,6),b=ri(2,9),x=ri(1,9),c=a*(x+b);return{q:`Resuelve ${a}(x + ${b}) = ${c}.`,pasos:[`${a}(x + ${b}) = ${c}`,`${a}x + ${b} = ${c}`,`${a}x = ${c-b}`,`x = ${fr(c-b,a)}`],mal:1,por:`El ${a} multiplica a los dos términos del paréntesis, también al ${b}.`,bien:[`${a}x + ${a*b} = ${c}`,`${a}x = ${c-a*b}`,`x = ${x}`],ok:[[`${a}*(${x}+${b})`,c]],mal_:[`${a}*((${c}-${b})/${a}+${b})`,c]}}},
 {tema:'Álgebra',gen(){const a=ri(2,7),k=ri(2,9);return{q:`Calcula (x + ${a})² cuando x = ${k}.`,pasos:[`(x + ${a})² = x² + ${a}²`,`= ${k}² + ${a*a}`,`= ${k*k} + ${a*a}`,`= ${k*k+a*a}`],mal:0,por:'El cuadrado de una suma no es la suma de los cuadrados: falta el doble producto, 2 · x · a.',bien:[`(x + ${a})² = x² + ${2*a}x + ${a*a}`,`Con x = ${k}: ${k*k} + ${2*a*k} + ${a*a} = ${(k+a)**2}`,`También: (${k} + ${a})² = ${k+a}² = ${(k+a)**2}`],ok:[[`(${k}+${a})^2`,(k+a)**2]],mal_:[`(${k}+${a})^2`,k*k+a*a]}}},
 {tema:'Álgebra',gen(){const a=ri(2,6);let k;do k=ri(1,8);while(k*(a-1)===a);return{q:`Simplifica (x + ${a}) / ${a} y evalúa en x = ${k}.`,pasos:[`(x + ${a}) / ${a}`,`= x  (se cancela el ${a})`,`Con x = ${k}: ${k}`],mal:1,por:`Solo se puede cancelar un factor que multiplica a todo el numerador. Aquí el ${a} está sumado, no multiplicado.`,bien:[`(x + ${a}) / ${a} = x/${a} + 1`,`Con x = ${k}: ${fr(k,a)} + 1 = ${fr(k+a,a)}`],ok:[[`(${k}+${a})/${a}`,(k+a)/a]],mal_:[`(${k}+${a})/${a}`,k]}}},
 {tema:'Álgebra',gen(){const k=ri(2,9);return{q:`Resuelve x² = ${k}x.`,pasos:[`x² = ${k}x`,`Divido ambos lados por x: x = ${k}`,`La única solución es x = ${k}`],mal:1,por:'Dividir por x supone que x no es cero, y así se pierde la solución x = 0.',bien:[`x² − ${k}x = 0`,`x(x − ${k}) = 0`,`x = 0 o x = ${k}`],ok:[[`0^2-${k}*0`,0],[`${k}^2-${k}*${k}`,0]]}}},
 {tema:'Álgebra',gen(){const k=ri(2,6),b=ri(1,6);return{q:`Evalúa −x² + ${b}x cuando x = −${k}.`,pasos:[`−x² + ${b}x con x = −${k}`,`= (−${k})² + ${b} · (−${k})`,`= ${k*k} − ${b*k}`,`= ${k*k-b*k}`],mal:1,por:`−x² significa −(x²): primero se eleva al cuadrado y después se cambia el signo. Da −${k*k}, no ${k*k}.`,bien:[`= −(−${k})² + ${b} · (−${k})`,`= −${k*k} − ${b*k}`,`= ${-k*k-b*k}`],ok:[[`-(-${k})^2+${b}*(-${k})`,-k*k-b*k]],mal_:[`-(-${k})^2+${b}*(-${k})`,k*k-b*k]}}},
 {tema:'Potencias y raíces',gen(){const T=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]][ri(0,4)];return{q:`Calcula √(${T[0]}² + ${T[1]}²).`,pasos:[`√(${T[0]}² + ${T[1]}²) = √${T[0]}² + √${T[1]}²`,`= ${T[0]} + ${T[1]}`,`= ${T[0]+T[1]}`],mal:0,por:'La raíz de una suma no es la suma de las raíces. Primero hay que sumar lo de adentro.',bien:[`√(${T[0]*T[0]} + ${T[1]*T[1]}) = √${T[2]*T[2]}`,`= ${T[2]}`],ok:[[`raiz(${T[0]}^2+${T[1]}^2)`,T[2]]],mal_:[`raiz(${T[0]}^2+${T[1]}^2)`,T[0]+T[1]]}}},
 {tema:'Potencias y raíces',gen(){const b=ri(2,5);let m,n;do{m=ri(2,5);n=ri(2,5)}while(m*n===m+n);return{q:`Calcula ${b}${sup(m)} · ${b}${sup(n)} como una sola potencia.`,pasos:[`${b}${sup(m)} · ${b}${sup(n)} = ${b}^(${m} · ${n})`,`= ${b}${sup(m*n)}`],mal:0,por:'Al multiplicar potencias de igual base, los exponentes se suman, no se multiplican.',bien:[`${b}${sup(m)} · ${b}${sup(n)} = ${b}^(${m} + ${n}) = ${b}${sup(m+n)}`,`= ${nf(b**(m+n))}`],ok:[[`${b}^${m}*${b}^${n}`,b**(m+n)]],mal_:[`${b}^${m}*${b}^${n}`,b**(m*n)]}}},
 {tema:'Potencias y raíces',gen(){const b=ri(2,5),n=ri(2,3);return{q:`Calcula ${b}^(−${n}).`,pasos:[`${b}^(−${n}) = −${b}${sup(n)}`,`= −${b**n}`],mal:0,por:'Un exponente negativo no hace negativo el número: indica el recíproco.',bien:[`${b}^(−${n}) = 1 / ${b}${sup(n)}`,`= 1/${b**n}`],ok:[[`${b}^(-${n})`,1/b**n]],mal_:[`${b}^(-${n})`,-(b**n)]}}},
 {tema:'Fracciones y porcentajes',gen(){let a,b,c,d;do{a=ri(1,5);b=ri(2,7);c=ri(1,5);d=ri(2,7)}while(b===d);return{q:`Suma ${a}/${b} + ${c}/${d}.`,pasos:[`${a}/${b} + ${c}/${d} = (${a} + ${c}) / (${b} + ${d})`,`= ${a+c}/${b+d}`,`= ${fr(a+c,b+d)}`],mal:0,por:'Las fracciones no se suman numerador con numerador y denominador con denominador: hay que llevarlas a un denominador común.',bien:[`= (${a} · ${d} + ${c} · ${b}) / (${b} · ${d})`,`= ${a*d+c*b}/${b*d}`,`= ${fr(a*d+c*b,b*d)}`],ok:[[`${a}/${b}+${c}/${d}`,(a*d+c*b)/(b*d)]],mal_:[`${a}/${b}+${c}/${d}`,(a+c)/(b+d)]}}},
 {tema:'Fracciones y porcentajes',gen(){const r=[10,20,25,50][ri(0,3)],P=ri(2,20)*1000,s=P*(1+r/100),f=s*(1-r/100);return{q:`Un producto cuesta $${nf(P)}. Sube un ${r} % y después baja un ${r} %. ¿Cuánto cuesta al final?`,pasos:[`Sube ${r} %: ${nf(P)} · ${nf(1+r/100)} = ${nf(s)}`,`Baja ${r} %: vuelve a $${nf(P)}, porque los porcentajes se compensan`,`Cuesta $${nf(P)}`],mal:1,por:`El ${r} % de bajada se calcula sobre el precio nuevo, que es mayor; por eso baja más de lo que subió.`,bien:[`Baja ${r} %: ${nf(s)} · ${nf(1-r/100)} = ${nf(f)}`,`Cuesta $${nf(f)}, menos que al principio`],ok:[[`${P}*${1+r/100}*${1-r/100}`,f]],mal_:[`${P}*${1+r/100}*${1-r/100}`,P]}}},
 {tema:'Logaritmos',gen(){const m=ri(2,6),v=2**m;return{q:`Calcula log₂(${v} + ${v}).`,pasos:[`log₂(${v} + ${v}) = log₂ ${v} + log₂ ${v}`,`= ${m} + ${m}`,`= ${2*m}`],mal:0,por:'El logaritmo de una suma no es la suma de los logaritmos. Esa propiedad vale para el producto: log(a · b) = log a + log b.',bien:[`${v} + ${v} = ${2*v} = 2${sup(m+1)}`,`log₂ ${2*v} = ${m+1}`],ok:[[`log(${v}+${v})/log(2)`,m+1]],mal_:[`log(${v}+${v})/log(2)`,2*m]}}},
 {tema:'Logaritmos',gen(){const b=[2,3,10][ri(0,2)],m=ri(2,4),n=ri(1,3),A=b**m,B=b**n;return{q:`Calcula log${b===10?'':sub(b)}(${nf(A)}) / log${b===10?'':sub(b)}(${nf(B)}).`,pasos:[`log(${nf(A)}) / log(${nf(B)}) = log(${nf(A)} − ${nf(B)})`,`= log(${nf(A-B)})`],mal:0,por:'No existe una propiedad que convierta un cociente de logaritmos en el logaritmo de una resta. La que existe es log(a / b) = log a − log b, que es otra cosa.',bien:[`log${b===10?'':sub(b)}(${nf(A)}) = ${m} y log${b===10?'':sub(b)}(${nf(B)}) = ${n}`,`El cociente es ${m} / ${n} = ${fr(m,n)}`],ok:[[`log(${A})/log(${B})`,m/n]]}}},
 {tema:'Desigualdades',gen(){const a=ri(2,6),q=ri(1,6),c=a*q;return{q:`Resuelve −${a}x < ${c}.`,pasos:[`−${a}x < ${c}`,`x < ${c} / (−${a})`,`x < −${q}`],mal:1,por:'Al dividir (o multiplicar) por un número negativo, la desigualdad cambia de sentido.',bien:[`x > ${c} / (−${a})`,`x > −${q}`],ok:[[`-${a}*(-${q}+1)`,-a*(1-q)]]}}},
 {tema:'Trigonometría',gen(){const C=[['sen 60°','sen(2 · 30°)','sen 30° = 1/2','2 · sen 30°','2 · 1/2 = 1','2 · sen 30° · cos 30° = 2 · 1/2 · √3/2','√3/2','sin(pi/3)',Math.sqrt(3)/2,1],['sen 90°','sen(2 · 45°)','sen 45° = √2/2','2 · sen 45°','2 · √2/2 = √2','2 · sen 45° · cos 45° = 2 · √2/2 · √2/2','1','sin(pi/2)',1,Math.SQRT2]][ri(0,1)];return{q:`Calcula ${C[0]} sabiendo que ${C[2]}.`,pasos:[`${C[0]} = ${C[1]}`,`${C[1]} = ${C[3]}`,`= ${C[4]}`],mal:1,por:'sen 2x no es 2 sen x. La fórmula del ángulo doble es sen 2x = 2 sen x cos x.'+(C[9]>1?' Además, un seno nunca puede ser mayor que 1.':''),bien:[`${C[1]} = ${C[5]}`,`= ${C[6]}`],ok:[[C[7],C[8]]],mal_:[C[7],C[9]]}}},
 {tema:'Probabilidad',gen(){const E=[['sale par',3],['sale mayor que 4',2],['sale un 6',1],['sale múltiplo de 3',2]],i=ri(0,3);let j;do j=ri(0,3);while(j===i);const A=E[i],Bv=E[j];return{q:`Lanzas dos dados. ¿Cuál es la probabilidad de que el primero ${A[0]} y el segundo ${Bv[0]}?`,pasos:[`P(primero ${A[0]}) = ${A[1]}/6`,`P(segundo ${Bv[0]}) = ${Bv[1]}/6`,`P(las dos cosas) = ${A[1]}/6 + ${Bv[1]}/6 = ${fr(A[1]+Bv[1],6)}`],mal:2,por:'Para que pasen las dos cosas (dados independientes) se multiplican las probabilidades; se suman cuando basta que pase una o la otra y no pueden pasar juntas.',bien:[`P = ${A[1]}/6 · ${Bv[1]}/6 = ${A[1]*Bv[1]}/36 = ${fr(A[1]*Bv[1],36)}`],ok:[[`${A[1]}/6*${Bv[1]}/6`,A[1]*Bv[1]/36]],mal_:[`${A[1]}/6*${Bv[1]}/6`,(A[1]+Bv[1])/6]}}},
 {tema:'Derivadas',gen(){const a=ri(2,5),b=riNo0(-6,6),n=ri(2,5);return{q:`Deriva f(x) = (${a}x ${sgn(b)})${sup(n)}.`,pasos:[`f′(x) = ${n}(${a}x ${sgn(b)})${sup(n-1)}`],mal:0,por:`Falta la regla de la cadena: hay que multiplicar por la derivada de lo de adentro, que es ${a}.`,bien:[`f′(x) = ${n} · (${a}x ${sgn(b)})${sup(n-1)} · ${a}`,`= ${n*a}(${a}x ${sgn(b)})${sup(n-1)}`],deriv:[`(${a}*x+(${b}))^${n}`,`${n*a}*(${a}*x+(${b}))^${n-1}`,`${n}*(${a}*x+(${b}))^${n-1}`]}}},
 {tema:'Derivadas',gen(){const k=ri(2,6);return{q:`Deriva f(x) = x² · sen(${k}x).`,pasos:[`f′(x) = (x²)′ · (sen ${k}x)′`,`= 2x · ${k} cos(${k}x)`,`= ${2*k}x cos(${k}x)`],mal:0,por:'La derivada de un producto no es el producto de las derivadas. Regla del producto: (fg)′ = f′g + fg′.',bien:[`f′(x) = 2x · sen(${k}x) + x² · ${k} cos(${k}x)`],deriv:[`x^2*sin(${k}*x)`,`2*x*sin(${k}*x)+${k}*x^2*cos(${k}*x)`,`${2*k}*x*cos(${k}*x)`]}}}
];
const TEMAS_DET=[...new Set(DETECTIVE.map(d=>d.tema))];
function casoDetective(temas){const L=DETECTIVE.filter(d=>!temas||!temas.length||temas.includes(d.tema));const d=L[ri(0,L.length-1)],c=d.gen();c.tema=d.tema;c.quien=NOMBRES_AL[ri(0,NOMBRES_AL.length-1)];return c}
/* escape room: candados con respuestas enteras de las unidades elegidas */
const UNI_ESCAPE=['lineales','cuadraticas','sistemas','logaritmos','trigonometria','sucesiones','combinatoria','modular','complejos','limites','desigualdades'];
function armaEscape(us,l,n){const out=[],vistos=new Set(),codigos=new Set();for(let k=0;out.length<n&&k<n*400;k++){const u=UNIDADES.find(x=>x.id===us[(out.length+k)%us.length]);if(!u)continue;let p;try{p=u.gen(l)}catch(e){continue}
  if(p.expr||p.mod||!p.ans.every(v=>Number.isInteger(+(+v).toFixed(9))&&Math.abs(v)<1e5))continue;const ans=p.ans.map(v=>Math.round(v));const cod=(p.orden===false?[...ans].sort((a,b)=>a-b):ans).join('|');if(vistos.has(p.q)||(codigos.has(cod)&&k<n*200))continue;vistos.add(p.q);codigos.add(cod);out.push({u,p,ans})}
 if(out.length<n&&l>1)armaEscape(us,l-1,n*2).forEach(k=>{if(out.length<n&&!vistos.has(k.p.q)){vistos.add(k.p.q);out.push(k)}});
 return out}
const CANDADO=ab=>`<svg class="cand${ab?' ok':''}" viewBox="0 0 24 30" aria-hidden="true"><path d="${ab?'M7 13 V8.5 a5 5 0 0 1 9.6 -1.9':'M7 13 V8.5 a5 5 0 0 1 10 0 V13'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="3" y="13" width="18" height="15" rx="3.5" fill="currentColor"/><circle cx="12" cy="20" r="2" fill="var(--bg)"/></svg>`;
const finalCod=L=>L.map(k=>String(Math.abs(k.ans[0])).slice(-1)).join('');

/* Escenas del escape room: un fondo ilustrado y seis objetos con candado (uno por capítulo de la historia) */
const SK='stroke="#2a2433" stroke-width="2" stroke-linejoin="round"';
const ICON={
 puerta:ab=>ab?`<rect x="-12" y="-20" width="24" height="38" rx="2" fill="#1d1622" ${SK}/><path d="M-12 -20 L3 -15 L3 23 L-12 18Z" fill="#8a5a3c" ${SK}/><rect x="-14" y="-24" width="28" height="4" fill="#fff3c4" opacity=".7"/>`:`<rect x="-12" y="-20" width="24" height="38" rx="2" fill="#8a5a3c" ${SK}/><path d="M-4 -20 V18 M4 -20 V18" stroke="#6b4630" stroke-width="1"/><path d="M-12 -12 h4 M-12 10 h4" stroke="#2a2433" stroke-width="2.4"/><circle cx="7" cy="1" r="2.2" fill="#f2c14e" stroke="#2a2433" stroke-width=".8"/><path d="M-10 -20 Q0 -24 10 -20" stroke="#a7774a" stroke-width="1.2" fill="none"/>`,
 cofre:ab=>`<rect x="-17" y="-3" width="34" height="18" rx="2" fill="#b07a3a" ${SK}/><path d="M-11 -3 V15 M11 -3 V15" stroke="#c8963e" stroke-width="3"/><path d="M-17 4 h34" stroke="#5e3b26" stroke-width="1.5"/>`+(ab?`<path d="M-17 -3 L-13 -21 L21 -16 L17 -3Z" fill="#c98f4c" ${SK}/><circle cx="0" cy="-6" r="7" fill="#fff3c4" opacity=".8"/>`:`<path d="M-17 -3 Q0 -17 17 -3Z" fill="#c98f4c" ${SK}/><rect x="-3" y="-3" width="6" height="7" fill="#f2c14e" ${SK}/>`),
 armario:ab=>ab?`<rect x="-13" y="-22" width="26" height="42" fill="#2a2433" ${SK}/><path d="M-13 -22 L-24 -18 L-24 22 L-13 20Z M13 -22 L24 -18 L24 22 L13 20Z" fill="#6f8f9c" ${SK}/><rect x="-9" y="-14" width="18" height="5" fill="#f1e2b8"/><rect x="-9" y="-4" width="18" height="5" fill="#e48aa0"/>`:`<rect x="-13" y="-22" width="26" height="42" fill="#6f8f9c" ${SK}/><path d="M0 -22 v42" stroke="#2a2433" stroke-width="2"/><circle cx="-3" cy="0" r="1.6" fill="#2a2433"/><circle cx="3" cy="0" r="1.6" fill="#2a2433"/>`,
 tablero:ab=>`<rect x="-14" y="-15" width="28" height="28" rx="2" fill="#9aa3ad" ${SK}/>`+(ab?`<circle cx="0" cy="-1" r="8" fill="#f2c14e"/><circle cx="0" cy="-1" r="13" fill="#f2c14e" opacity=".3"/>`:`<path d="M2 -10 L-5 1 L0 1 L-2 9 L6 -3 L1 -3Z" fill="#2a2433"/>`),
 escalera:ab=>`<path d="M-18 18 h9 v-9 h9 v-9 h9 v-9 h9 v-9" fill="none" stroke="${ab?'#f2c14e':'#cfd6de'}" stroke-width="4" stroke-linejoin="round"/><path d="M-18 18 h36 v-36" fill="none" stroke="#2a2433" stroke-width="1.5" opacity=".5"/>`,
 pergamino:ab=>ab?`<rect x="-20" y="-11" width="40" height="22" fill="#f1e2b8" ${SK}/><path d="M-14 -4 h28 M-14 1 h22 M-14 6 h25" stroke="#8a5a3c" stroke-width="1.4"/><circle cx="-20" cy="0" r="4" fill="#d8c08a" ${SK}/><circle cx="20" cy="0" r="4" fill="#d8c08a" ${SK}/>`:`<rect x="-14" y="-8" width="28" height="16" rx="7" fill="#f1e2b8" ${SK}/><path d="M-3 -8 v16" stroke="#bf4d68" stroke-width="3"/>`,
 astrolabio:ab=>`<circle r="15" fill="#c8963e" ${SK}/><circle r="10" fill="#e8c27a" stroke="#2a2433" stroke-width="1.4"/><path d="M-10 0 h20 M0 -10 v20" stroke="#8a5a3c" stroke-width="1"/><path d="M0 0 L${ab?'9 -7':'-2 -11'}" stroke="#2a2433" stroke-width="2.4" stroke-linecap="round"/>${ab?'<circle r="19" fill="none" stroke="#f2c14e" stroke-width="2" opacity=".6"/>':''}`,
 estatua:ab=>`<rect x="-12" y="8" width="24" height="12" fill="#b9b2a8" ${SK}/><ellipse cx="0" cy="-2" rx="7" ry="11" fill="#d7d1c8" ${SK}/><circle cx="0" cy="-17" r="5" fill="#d7d1c8" ${SK}/>`+(ab?'<rect x="-10" y="11" width="20" height="6" fill="#1d1622"/><rect x="-5" y="12" width="10" height="4" fill="#f2c14e"/>':''),
 palanca:ab=>`<rect x="-14" y="8" width="28" height="10" rx="2" fill="#7b5a3a" ${SK}/><path d="M0 9 L${ab?'14 -14':'-14 -14'}" stroke="#cfd6de" stroke-width="4" stroke-linecap="round"/><circle cx="${ab?14:-14}" cy="-14" r="4.5" fill="#bf4d68" ${SK}/>`,
 engranaje:ab=>`<g class="${ab?'gira':''}"><path d="${Array.from({length:8},(_,k)=>{const a=k*Math.PI/4;return `M${(Math.cos(a)*11).toFixed(1)} ${(Math.sin(a)*11).toFixed(1)} L${(Math.cos(a)*17).toFixed(1)} ${(Math.sin(a)*17).toFixed(1)}`}).join(' ')}" stroke="#a7774a" stroke-width="6"/><circle r="12" fill="#a7774a" ${SK}/><circle r="4" fill="#2a2433"/></g>`,
 cajon:ab=>`<rect x="-16" y="-14" width="32" height="28" fill="#8a5a3c" ${SK}/>`+(ab?`<rect x="-13" y="-2" width="30" height="11" fill="#b07a3a" ${SK}/><rect x="-6" y="-6" width="12" height="5" fill="#f1e2b8" ${SK}/>`:`<rect x="-13" y="-4" width="26" height="11" fill="#b07a3a" ${SK}/><rect x="-4" y="0" width="8" height="3" fill="#f2c14e"/>`),
 vitrina:ab=>`<rect x="-14" y="-18" width="28" height="34" fill="${ab?'#1d1622':'#bfe3ef'}" opacity="${ab?1:.75}" ${SK}/><g transform="translate(0 0) scale(.55)">${'<circle r="12" fill="#a7774a" stroke="#2a2433" stroke-width="3"/><circle r="4" fill="#2a2433"/>'}</g>${ab?'':'<path d="M-9 -12 l6 -4" stroke="#fff" stroke-width="2"/>'}`,
 puertaFinal:ab=>ab?`<path d="M-20 28 V-14 A20 20 0 0 1 20 -14 V28Z" fill="#fff3c4" ${SK}/><circle cy="-2" r="16" fill="#fff" opacity=".6"/><path d="M-20 28 V-14 L-32 -10 V32Z" fill="#6b4630" ${SK}/>`:`<path d="M-20 28 V-14 A20 20 0 0 1 20 -14 V28Z" fill="#6b4630" ${SK}/><path d="M0 -33 V28" stroke="#3f2a1d" stroke-width="2"/><circle cx="-5" cy="6" r="2.4" fill="#f2c14e"/><circle cx="5" cy="6" r="2.4" fill="#f2c14e"/>`
};
const CAND_G=()=>`<g class="cand-g"><path class="arco" d="M7 13 V8.5 a5 5 0 0 1 10 0 V13" fill="none" stroke="#2a2433" stroke-width="3" stroke-linecap="round"/><rect x="3" y="13" width="18" height="15" rx="3.5" fill="#f2c14e" stroke="#2a2433" stroke-width="2"/><circle cx="12" cy="20" r="2" fill="#2a2433"/></g>`;
const CAND_SVG='<svg viewBox="-1 -1 10 11" shape-rendering="crispEdges" aria-hidden="true"><g class="arco"><rect x="2" y="0" width="1" height="1" fill="#b8c0cc"/><rect x="3" y="0" width="1" height="1" fill="#b8c0cc"/><rect x="4" y="0" width="1" height="1" fill="#b8c0cc"/><rect x="5" y="0" width="1" height="1" fill="#e8eef6"/><rect x="1" y="1" width="1" height="1" fill="#b8c0cc"/><rect x="6" y="1" width="1" height="1" fill="#b8c0cc"/><rect x="1" y="2" width="1" height="1" fill="#b8c0cc"/><rect x="6" y="2" width="1" height="1" fill="#b8c0cc"/><rect x="1" y="3" width="1" height="1" fill="#b8c0cc"/><rect x="6" y="3" width="1" height="1" fill="#b8c0cc"/></g><rect x="0" y="4" width="1" height="1" fill="#f9d77e"/><rect x="1" y="4" width="1" height="1" fill="#f9d77e"/><rect x="2" y="4" width="1" height="1" fill="#f9d77e"/><rect x="3" y="4" width="1" height="1" fill="#f9d77e"/><rect x="4" y="4" width="1" height="1" fill="#f9d77e"/><rect x="5" y="4" width="1" height="1" fill="#f9d77e"/><rect x="6" y="4" width="1" height="1" fill="#f9d77e"/><rect x="7" y="4" width="1" height="1" fill="#f9d77e"/><rect x="0" y="5" width="1" height="1" fill="#f2c14e"/><rect x="1" y="5" width="1" height="1" fill="#f2c14e"/><rect x="2" y="5" width="1" height="1" fill="#f2c14e"/><rect x="3" y="5" width="1" height="1" fill="#5a3a4a"/><rect x="4" y="5" width="1" height="1" fill="#5a3a4a"/><rect x="5" y="5" width="1" height="1" fill="#f2c14e"/><rect x="6" y="5" width="1" height="1" fill="#f2c14e"/><rect x="7" y="5" width="1" height="1" fill="#d8a23e"/><rect x="0" y="6" width="1" height="1" fill="#f2c14e"/><rect x="1" y="6" width="1" height="1" fill="#f2c14e"/><rect x="2" y="6" width="1" height="1" fill="#f2c14e"/><rect x="3" y="6" width="1" height="1" fill="#5a3a4a"/><rect x="4" y="6" width="1" height="1" fill="#5a3a4a"/><rect x="5" y="6" width="1" height="1" fill="#f2c14e"/><rect x="6" y="6" width="1" height="1" fill="#f2c14e"/><rect x="7" y="6" width="1" height="1" fill="#d8a23e"/><rect x="0" y="7" width="1" height="1" fill="#f2c14e"/><rect x="1" y="7" width="1" height="1" fill="#f2c14e"/><rect x="2" y="7" width="1" height="1" fill="#f2c14e"/><rect x="3" y="7" width="1" height="1" fill="#5a3a4a"/><rect x="4" y="7" width="1" height="1" fill="#f2c14e"/><rect x="5" y="7" width="1" height="1" fill="#f2c14e"/><rect x="6" y="7" width="1" height="1" fill="#f2c14e"/><rect x="7" y="7" width="1" height="1" fill="#d8a23e"/><rect x="0" y="8" width="1" height="1" fill="#d8a23e"/><rect x="1" y="8" width="1" height="1" fill="#d8a23e"/><rect x="2" y="8" width="1" height="1" fill="#d8a23e"/><rect x="3" y="8" width="1" height="1" fill="#d8a23e"/><rect x="4" y="8" width="1" height="1" fill="#d8a23e"/><rect x="5" y="8" width="1" height="1" fill="#d8a23e"/><rect x="6" y="8" width="1" height="1" fill="#d8a23e"/><rect x="7" y="8" width="1" height="1" fill="#d8a23e"/><rect x="-1" y="3" width="10" height="7" fill="none" stroke="#5a3a4a" stroke-width="1" transform="translate(.5 .5) scale(1)" /></svg>';
const ICON_MINI='<svg viewBox="0 0 20 12" aria-hidden="true"><circle cx="5" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 6 h10 M15 6 v4 M18 6 v3" stroke="currentColor" stroke-width="2"/></svg>';
const estrellas=(n,sem)=>{let s='',v=sem;for(let k=0;k<n;k++){v=v*16807%2147483647;const x=v%360;v=v*16807%2147483647;const y=v%120;v=v*16807%2147483647;s+=`<circle class="tit" cx="${x}" cy="${y}" r="${(v%3)/2+.6}" fill="#fff" style="animation-delay:${(v%40)/10}s"/>`}return s};
const ESCENAS={
 observatorio:{fondo:`<defs><linearGradient id="cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b3e"/><stop offset="1" stop-color="#47306a"/></linearGradient></defs><rect width="360" height="230" fill="url(#cie)"/>${estrellas(60,7)}<circle cx="300" cy="36" r="16" fill="#f5ecd2"/><circle cx="294" cy="31" r="14" fill="#1a2550" opacity=".35"/><path d="M0 200 Q90 170 180 182 T360 176 V230 H0Z" fill="#141a2e"/><rect x="120" y="96" width="120" height="96" fill="#2e3550"/><path d="M120 96 A60 60 0 0 1 240 96Z" fill="#3c4566"/><path d="M174 40 h12 v56 h-12z" fill="#141a2e"/><path d="M180 70 L232 34" stroke="#cfd6de" stroke-width="7" stroke-linecap="round"/>`,
  obj:[{n:'La primera puerta',ic:'puerta',x:46,y:178,item:'Llave de la sala'},{n:'La caja metálica',ic:'cofre',x:150,y:186,item:'Llave pequeña'},{n:'El armario de los mapas',ic:'armario',x:212,y:160,item:'Carta antigua'},{n:'El tablero eléctrico',ic:'tablero',x:142,y:128,item:'Interruptor de la cúpula'},{n:'La escalera',ic:'escalera',x:96,y:120,item:'Linterna'},{n:'La puerta del pasillo',ic:'puerta',x:268,y:186,item:'Placa de la puerta'}],puerta:[322,178]},
 biblioteca:{fondo:`<defs><linearGradient id="are" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe9c9"/><stop offset="1" stop-color="#e6bd84"/></linearGradient></defs><rect width="360" height="230" fill="url(#are)"/><path d="M0 206 H360 V230 H0Z" fill="#c4935a"/>${[20,110,200,290].map(x=>`<rect x="${x}" y="40" width="14" height="166" fill="#efd9ae" stroke="#b58a55"/><path d="M${x+14} 70 A31 31 0 0 1 ${x+76} 70" fill="none" stroke="#b58a55" stroke-width="3"/>`).join('')}${[40,130,220].map(x=>`<g>${Array.from({length:3},(_,r)=>`<rect x="${x}" y="${88+r*30}" width="52" height="3" fill="#8a5a3c"/>${Array.from({length:8},(_,b)=>`<rect x="${x+2+b*6}" y="${72+r*30}" width="5" height="16" fill="${['#bf4d68','#6f8f9c','#7fa37a','#c8963e','#8a4a7c'][(b+r)%5]}" opacity=".85"/>`).join('')}`).join('')}</g>`).join('')}<circle cx="330" cy="22" r="12" fill="#fff3c4" opacity=".8"/>`,
  obj:[{n:'El pergamino atado',ic:'pergamino',x:66,y:192,item:'Pergamino'},{n:'El astrolabio',ic:'astrolabio',x:156,y:60,item:'Astrolabio'},{n:'El cofre del estante',ic:'cofre',x:154,y:190,item:'Lámpara y mapa'},{n:'El pasillo',ic:'puerta',x:246,y:184,item:'Llave del pasillo'},{n:'La estatua',ic:'estatua',x:66,y:52,item:'Tablilla de números'},{n:'La puerta del patio',ic:'puerta',x:246,y:56,item:'Llave del patio'}],puerta:[322,176]},
 maquina:{fondo:`<defs><linearGradient id="tal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3b3a"/><stop offset="1" stop-color="#4a3b2e"/></linearGradient></defs><rect width="360" height="230" fill="url(#tal)"/><path d="M0 204 H360 V230 H0Z" fill="#2a211a"/>${[[60,60,26],[110,40,16],[290,70,30],[250,30,14]].map(([x,y,r],k)=>`<g class="gira${k%2?' inv':''}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#8c6a45" stroke-width="${r/3}" stroke-dasharray="${(r/3).toFixed(1)} ${(r/4).toFixed(1)}"/><circle cx="${x}" cy="${y}" r="${r*.6}" fill="#5c4a37"/></g>`).join('')}<rect x="120" y="96" width="120" height="96" rx="6" fill="#6b5a46" stroke="#2a2433" stroke-width="2"/>${Array.from({length:5},(_,k)=>`<rect x="${132+k*20}" y="108" width="12" height="44" fill="#d9cfb8" opacity=".9"/>${Array.from({length:4},(_,j)=>`<circle cx="${138+k*20}" cy="${116+j*10}" r="2" fill="#2a2433"/>`).join('')}`).join('')}`,
  obj:[{n:'La primera palanca',ic:'palanca',x:44,y:184,item:'Palanca'},{n:'La caja de cambios',ic:'engranaje',x:156,y:176,item:'Freno de engranajes'},{n:'El cajón de herramientas',ic:'cajon',x:96,y:130,item:'Tarjeta de Ada'},{n:'La puerta del depósito',ic:'puerta',x:262,y:182,item:'Llave del depósito'},{n:'La vitrina',ic:'vitrina',x:206,y:176,item:'Engranaje de repuesto'},{n:'La tapa de la máquina',ic:'tablero',x:180,y:72,item:'Código de la tapa'}],puerta:[322,176]}
};

/* Presentación animada del escape room: Clara, la protagonista, llega al lugar y queda encerrada.
   Es una línea de tiempo de pasos que cambian clases del SVG; el CSS hace el movimiento. «Saltar» la corta. */
const CHICA=`<g class="chica"><g class="pierna pi"><path d="M-2 -18 L-4 0" stroke="#2a2433" stroke-width="4.2" stroke-linecap="round"/></g><g class="pierna pd"><path d="M2 -18 L4 0" stroke="#3b3245" stroke-width="4.2" stroke-linecap="round"/></g><rect x="-11" y="-33" width="5" height="12" rx="2" fill="#6f8f9c" stroke="#2a2433" stroke-width="1.2"/><rect x="-7" y="-35" width="14" height="19" rx="5" fill="#bf4d68" stroke="#2a2433" stroke-width="1.4"/><g class="brazo"><path d="M2 -31 L9 -22" stroke="#bf4d68" stroke-width="4" stroke-linecap="round"/><circle cx="9.5" cy="-21.5" r="2" fill="#e8b896"/></g><path class="cola" d="M-6 -46 Q-15 -45 -12 -34" stroke="#4a2c22" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cy="-43" r="7.5" fill="#e8b896" stroke="#2a2433" stroke-width="1.2"/><path d="M-7.5 -43 Q-7 -52 1 -51 Q9 -51 7.5 -45 Q2 -48 -7.5 -43Z" fill="#4a2c22"/><circle cx="3.5" cy="-43" r="1.1" fill="#2a2433"/><path d="M2 -39 q2 1.6 4 0" stroke="#2a2433" stroke-width="1" fill="none"/></g>`;
const CINE={
 observatorio:{nombre:'Clara',x0:-30,x1:118,suelo:200,pasos:[
  {t:0,sub:'Noche despejada en el cerro. Clara llega al observatorio con su curso.',on:['camina']},
  {t:4600,sub:'Mira hacia arriba: una estrella fugaz cruza el cielo.',off:['camina'],on:['fugaz','mira']},
  {t:8200,sub:'Y justo entonces… ¡clac! Las puertas se cierran solas.',on:['portazo','candados','salta']},
  {t:11600,sub:'En la pared hay una nota: «Quien calcula bien, encuentra el camino de vuelta».',off:['salta'],on:['nota']},
  {t:16400,fin:true}]},
 biblioteca:{nombre:'Clara',x0:150,x1:118,suelo:206,pasos:[
  {t:0,sub:'Clara abre un libro antiguo… y la página empieza a brillar.',on:['remolino']},
  {t:4200,sub:'Un remolino de luz la lleva a Alejandría, a la biblioteca donde enseñó Hipatia.',on:['aparece']},
  {t:8000,sub:'Pero la gran puerta se sella con un golpe seco. Cada sala tiene su candado.',off:['remolino'],on:['portazo','candados','salta']},
  {t:11600,sub:'Sobre una mesa, una tablilla: «Las respuestas abren el camino».',off:['salta'],on:['nota']},
  {t:16400,fin:true}]},
 maquina:{nombre:'Clara',x0:-30,x1:110,suelo:204,pasos:[
  {t:0,sub:'Clara entra a un taller lleno de engranajes y tarjetas perforadas.',on:['camina']},
  {t:4600,sub:'Toca una palanca de la máquina de Babbage… y todo empieza a girar cada vez más rápido.',off:['camina'],on:['rapido','vapor','mira']},
  {t:8400,sub:'¡Clac! El taller se cierra. La máquina solo se detiene con los códigos correctos.',on:['portazo','candados','salta']},
  {t:11800,sub:'Entre las tarjetas aparece una frase de Ada Lovelace: «La máquina puede hacer todo lo que sepamos ordenarle que haga».',off:['salta'],on:['nota']},
  {t:16800,fin:true}]}
};
function cinematica(H,listo){armaEscena(H);const C=CINE[H.id]||CINE.observatorio,ES=ESCENAS[H.id]||ESCENAS.observatorio,vel=+(window.TDHCineVel||1);let timers=[],fin=false;
 V.innerHTML=`<section class="cine esc-${H.id}"><div class="esc-barra"><a href="#/estudio/escape" class="esc-salir">← Salir</a><b>${esc(H.t)}</b><button type="button" class="esc-saltar" data-cine-saltar>Saltar ⏭</button></div>
  <div class="cine-escena"><svg viewBox="0 0 360 230" role="img" aria-label="Presentación: ${esc(H.t)}">${ES.fondo}
   <line class="fx-fugaz" x1="40" y1="30" x2="64" y2="40" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
   <g transform="translate(140 150)"><g class="fx-remolino">${[34,24,14].map((r,k)=>`<circle r="${r}" fill="none" stroke="${['#f2c14e','#e48aa0','#fff'][k]}" stroke-width="3" stroke-dasharray="10 8"/>`).join('')}</g></g>
   <g class="fx-vapor">${[0,1,2,3].map(k=>`<circle cx="${150+k*20}" cy="96" r="7" fill="#fff" opacity=".5" style="animation-delay:${k*.4}s"/>`).join('')}</g>
   ${ES.obj.map(o=>`<g transform="translate(${o.x} ${o.y})">${ICON[o.ic](false)}<g class="fx-cand" transform="translate(13 10) scale(.55)">${CAND_G()}</g></g>`).join('')}
   <g transform="translate(${ES.puerta[0]} ${ES.puerta[1]})">${ICON.puertaFinal(false)}<g class="fx-cand" transform="translate(10 6) scale(.8)">${CAND_G()}</g></g>
   <g class="fx-prota" style="transform:translate(${C.x0}px,${C.suelo}px) scale(1.55)"><g class="salto-g">${CHICA}</g></g>
   ${C.villano?`<g transform="translate(${C.vx} ${C.vy})"><g class="fx-villano"><g transform="scale(1.55)">${C.villano}</g>${[[-14,-20],[10,-34],[-6,-50],[16,-12]].map(([x,y],k)=>`<circle class="humo" cx="${x}" cy="${y}" r="${12+k*2}" fill="#e9e4f1" style="animation-delay:${k*.08}s"/>`).join('')}</g></g>`:''}
   ${EXTRA_FX}<rect class="fx-flash" width="360" height="230" fill="#ff3b3b"/></svg>
   <div class="cine-nota" aria-hidden="true"></div></div>
  <div class="cine-sub" aria-live="polite"></div>
  <div class="cine-titulo" hidden><p class="cine-kick">Escape room matemático</p><h2>${esc(H.t)}</h2><p>${esc(H.lema)}</p><div class="btns"><button type="button" class="btn coral" data-cine-jugar>¡A jugar!</button><button type="button" class="btn ghost" data-cine-otra>Ver de nuevo</button></div></div></section>`;applyEstilo();
 const S=V.querySelector('.cine'),sub=V.querySelector('.cine-sub'),prota=V.querySelector('.fx-prota'),nota=V.querySelector('.cine-nota');
 const termina=()=>{if(fin)return;fin=true;timers.forEach(clearTimeout);S.classList.add('acabo');V.querySelector('.cine-titulo').hidden=false;V.querySelector('[data-cine-saltar]').hidden=true};
 const corre=()=>{fin=false;timers.forEach(clearTimeout);timers=[];S.className='cine esc-'+H.id;V.querySelector('.cine-titulo').hidden=true;V.querySelector('[data-cine-saltar]').hidden=false;prota.style.transition='none';prota.style.transform=`translate(${C.x0}px,${C.suelo}px) scale(1.55)`;void prota.offsetWidth;nota.textContent='';
  C.pasos.forEach(p=>timers.push(setTimeout(()=>{if(!document.body.contains(S))return;if(p.fin){termina();return}
   (p.off||[]).forEach(c=>S.classList.remove(c));(p.on||[]).forEach(c=>S.classList.add(c));sub.textContent=p.sub;
   if((p.on||[]).includes('camina')){prota.style.transition=`transform ${(C.dur||2.6)/vel}s linear`;prota.style.transform=`translate(${C.x1}px,${C.suelo}px) scale(1.55)`}
   if((p.on||[]).includes('aparece')){prota.style.transition='none';prota.style.transform=`translate(${C.x1}px,${C.suelo}px) scale(1.55)`}
   if((p.on||[]).includes('nota')){const m=p.sub.match(/«([^»]+)»/);nota.textContent=m?m[1]:''}},p.t/vel)))};
 corre();
 V.onclick=ev=>{const t=ev.target;if(t.closest('[data-cine-saltar]')){termina();return}if(t.closest('[data-cine-otra]')){corre();return}if(t.closest('[data-cine-jugar]')){timers.forEach(clearTimeout);listo()}};
 V.onsubmit=null}

/* El Conde Cálculo (vampiro tierno, inventado) y la criatura de Frankenstein (novela de 1818), dibujados aquí. */
const CONDE=`<g class="conde"><path d="M-15 0 L-9 -34 Q0 -40 9 -34 L15 0Z" fill="#7a1f2b" stroke="#2a2433" stroke-width="1.4"/><path d="M-11 0 L-6 -32 Q0 -36 6 -32 L11 0Z" fill="#1d1622"/><path d="M-3 -18 L-3 0 M3 -18 L3 0" stroke="#2a2433" stroke-width="3.6" stroke-linecap="round"/><path d="M-6 -32 L0 -27 L6 -32" fill="#fff" stroke="#2a2433" stroke-width="1"/><path d="M-3 -30 L3 -30 L0 -27Z" fill="#bf4d68"/><path d="M-12 -33 L-15 -44 L-6 -36Z M12 -33 L15 -44 L6 -36Z" fill="#7a1f2b" stroke="#2a2433" stroke-width="1"/><circle cy="-42" r="7.5" fill="#e9e4f1" stroke="#2a2433" stroke-width="1.2"/><path d="M-7.5 -43 Q-6 -51 0 -46 Q6 -51 7.5 -43 Q6 -50 0 -51 Q-6 -50 -7.5 -43Z" fill="#1d1622"/><circle cx="-2.6" cy="-42" r="1" fill="#2a2433"/><circle cx="2.6" cy="-42" r="1" fill="#2a2433"/><path d="M-2.5 -38.5 q2.5 2 5 0" stroke="#2a2433" stroke-width="1" fill="none"/><path d="M-1.6 -38 l.6 1.6 l.6 -1.6 M1 -38 l.6 1.6 l.6 -1.6" fill="#fff" stroke="#2a2433" stroke-width=".5"/><circle cx="-5" cy="-39.5" r="1.4" fill="#e48aa0" opacity=".6"/><circle cx="5" cy="-39.5" r="1.4" fill="#e48aa0" opacity=".6"/></g>`;
const CRIATURA=`<g class="criatura"><path d="M-7 -20 L-8 0 M7 -20 L8 0" stroke="#3b3245" stroke-width="6" stroke-linecap="round"/><rect x="-13" y="-46" width="26" height="28" rx="6" fill="#7b5a3a" stroke="#2a2433" stroke-width="1.4"/><rect x="-9" y="-40" width="7" height="7" fill="#a7774a" stroke="#2a2433" stroke-width=".8" stroke-dasharray="1.5 1"/><rect x="3" y="-30" width="6" height="6" fill="#6f8f9c" stroke="#2a2433" stroke-width=".8" stroke-dasharray="1.5 1"/><path d="M-13 -42 L-19 -24 M13 -42 L19 -24" stroke="#7b5a3a" stroke-width="6" stroke-linecap="round"/><circle cx="-19.5" cy="-23" r="3.6" fill="#a9c0a0" stroke="#2a2433" stroke-width="1"/><circle cx="19.5" cy="-23" r="3.6" fill="#a9c0a0" stroke="#2a2433" stroke-width="1"/><rect x="-10" y="-66" width="20" height="21" rx="7" fill="#a9c0a0" stroke="#2a2433" stroke-width="1.3"/><path d="M-11 -60 Q-12 -70 -4 -69 Q0 -73 5 -69 Q12 -70 11 -60 Q6 -65 0 -63 Q-6 -65 -11 -60Z" fill="#3b3245"/><path d="M-6 -57 h5 M-4.5 -58.5 v3" stroke="#2a2433" stroke-width=".8"/><circle cx="-4" cy="-54" r="1.3" fill="#2a2433"/><circle cx="4" cy="-54" r="1.3" fill="#2a2433"/><path d="M-4 -49.5 q4 3 8 0" stroke="#2a2433" stroke-width="1.2" fill="none"/><circle cx="-6.5" cy="-51" r="1.6" fill="#e48aa0" opacity=".5"/><circle cx="6.5" cy="-51" r="1.6" fill="#e48aa0" opacity=".5"/></g>`;
Object.assign(ESCENAS,{
 castillo:{fondo:`<defs><linearGradient id="noc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1030"/><stop offset="1" stop-color="#4a2a5a"/></linearGradient></defs><rect width="360" height="230" fill="url(#noc)"/>${estrellas(40,11)}<circle cx="292" cy="44" r="24" fill="#f6e7b0"/><path d="M0 204 Q100 186 200 196 T360 190 V230 H0Z" fill="#160d1e"/><path d="M110 200 V96 h14 v-14 h8 v14 h8 v-14 h8 v14 h10 V70 l14 -22 l14 22 V96 h10 v-14 h8 v14 h8 v-14 h8 v14 h14 V200Z" fill="#2a1b36" stroke="#120a19" stroke-width="2"/><path d="M172 48 l14 -22 l14 22" fill="#3d2a4c"/>${[[136,120],[206,120],[174,96],[150,150],[214,150]].map(([x,y])=>`<rect x="${x}" y="${y}" width="9" height="13" rx="4" fill="#f2c14e" opacity=".85"/>`).join('')}`,
  obj:[{n:'La puerta del vestíbulo',ic:'puerta',x:46,y:180,item:'Candelabro'},{n:'El cofre del comedor',ic:'cofre',x:120,y:190,item:'Copa de plata'},{n:'El ropero del conde',ic:'armario',x:196,y:166,item:'Llave verdadera'},{n:'El libro de tapas negras',ic:'pergamino',x:150,y:132,item:'Página de acertijos'},{n:'La armadura',ic:'estatua',x:240,y:128,item:'Escudo grabado'},{n:'La escalera de la torre',ic:'escalera',x:84,y:124,item:'Vela encendida'}],puerta:[322,178]},
 laboratorio:{fondo:`<defs><linearGradient id="lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22262e"/><stop offset="1" stop-color="#3a3340"/></linearGradient></defs><rect width="360" height="230" fill="url(#lab)"/>${Array.from({length:7},(_,r)=>Array.from({length:10},(_,c)=>`<rect x="${c*38+(r%2?19:0)-10}" y="${r*26}" width="36" height="24" fill="none" stroke="#ffffff10"/>`).join('')).join('')}<rect x="282" y="18" width="52" height="40" fill="#101830" stroke="#5c4a37" stroke-width="4"/><path d="M308 18 V58 M282 38 H334" stroke="#5c4a37" stroke-width="2"/><path d="M0 206 H360 V230 H0Z" fill="#1d1a20"/><rect x="190" y="178" width="66" height="8" fill="#6b5a46"/><path d="M196 186 v20 M250 186 v20" stroke="#6b5a46" stroke-width="4"/><path d="M60 206 V120" stroke="#9aa3ad" stroke-width="3"/>${[0,1,2,3].map(k=>`<ellipse cx="60" cy="${130+k*16}" rx="${12-k}" ry="4" fill="none" stroke="#c8963e" stroke-width="2.4"/>`).join('')}<circle cx="60" cy="116" r="6" fill="#c8d6e8"/>${[[100,70,'#7fd1a0'],[116,70,'#e48aa0'],[132,70,'#6f8fd8'],[148,70,'#f2c14e']].map(([x,y,c])=>`<path d="M${x} ${y} h6 v6 l5 12 h-16 l5 -12z" fill="${c}" opacity=".85" stroke="#2a2433" stroke-width="1"/>`).join('')}<rect x="94" y="88" width="64" height="3" fill="#6b5a46"/>`,
  obj:[{n:'La palanca del generador',ic:'palanca',x:30,y:186,item:'Palanca de bronce'},{n:'El tablero de los fusibles',ic:'tablero',x:104,y:128,item:'Fusible'},{n:'El baúl de Víctor',ic:'cofre',x:142,y:192,item:'Cuaderno de Víctor'},{n:'El cajón de las notas',ic:'cajon',x:186,y:130,item:'Llave de la vitrina'},{n:'La vitrina de frascos',ic:'vitrina',x:244,y:120,item:'Frasco con número'},{n:'La puerta del sótano',ic:'puerta',x:276,y:186,item:'Llave del sótano'}],puerta:[326,176]}
});
Object.assign(CINE,{
 castillo:{nombre:'Clara',x0:-30,x1:70,suelo:204,villano:CONDE,vx:236,vy:200,pasos:[
  {t:0,sub:'Una noche de tormenta, Clara corre a refugiarse en un castillo.',on:['camina','lluvia']},
  {t:4600,sub:'Un rayo ilumina las torres… y una nube de murciélagos sale volando.',off:['camina'],on:['rayo','murcielagos','mira']},
  {t:8400,sub:'¡Plaf! La puerta se cierra detrás de ella. Hay candados por todas partes.',off:['rayo'],on:['portazo','candados','salta']},
  {t:11800,sub:'De una nube de humo aparece el Conde Cálculo: «Bienvenida. Aquí no se muerde: aquí se calcula».',off:['salta'],on:['villano','nota']},
  {t:17200,fin:true}]},
 laboratorio:{nombre:'Clara',x0:-30,x1:120,suelo:204,villano:CRIATURA,vx:222,vy:178,pasos:[
  {t:0,sub:'Tormenta en el laboratorio de Víctor Frankenstein. Clara entra empapada.',on:['camina','lluvia']},
  {t:4600,sub:'Un rayo cae en el pararrayos y la máquina se llena de chispas.',off:['camina'],on:['rayo','chispas','mira']},
  {t:8400,sub:'Sobre la mesa, la criatura abre los ojos y se sienta… ¡clac!, la puerta se cierra.',off:['rayo'],on:['villano','portazo','candados']},
  {t:12200,sub:'Pero no da miedo: habla bajito. «¿Me… enseñas… matemáticas?»',on:['nota']},
  {t:17200,fin:true}]}
});

/* Piezas para armar escenas: íconos extra, decorados de fondo y personajes con sombrero. */
Object.assign(ICON,{
 reloj:ab=>`<circle r="15" fill="#f4ede1" ${SK}/><circle r="11" fill="none" stroke="#c8963e" stroke-width="2"/><path d="M0 0 V-9 M0 0 L${ab?'8 0':'6 5'}" stroke="#2a2433" stroke-width="2.2" stroke-linecap="round"/>${ab?'<circle r="19" fill="none" stroke="#f2c14e" stroke-width="2" opacity=".6"/>':''}`,
 mapa:ab=>`<path d="M-18 -10 L-6 -14 L6 -10 L18 -14 V12 L6 16 L-6 12 L-18 16Z" fill="#f1e2b8" ${SK}/><path d="M-6 -14 V12 M6 -10 V16" stroke="#c8963e" stroke-width="1.2"/><path d="M-12 4 q6 -8 12 -2 t10 -4" stroke="#8a5a3c" stroke-width="1.4" fill="none" stroke-dasharray="2 2"/><path d="M8 -4 l4 4 m0 -4 l-4 4" stroke="#bf4d68" stroke-width="2"/>${ab?'<circle cx="10" cy="-2" r="7" fill="#f2c14e" opacity=".4"/>':''}`,
 botella:ab=>`<path d="M-4 -20 h8 v8 l6 6 v22 h-20 v-22 l6 -6z" fill="#bfe3ef" opacity=".85" ${SK}/><rect x="-5" y="-24" width="10" height="5" fill="${ab?'none':'#8a5a3c'}" ${ab?'':SK}/><rect x="-7" y="-2" width="14" height="10" fill="#f1e2b8" stroke="#2a2433" stroke-width="1"/>${ab?'<path d="M0 -26 q4 -6 0 -10" stroke="#fff" stroke-width="2" fill="none"/>':''}`,
 ancla:ab=>`<path d="M0 -16 V14 M-14 4 Q-12 16 0 16 Q12 16 14 4 M-7 -6 H7" stroke="${ab?'#f2c14e':'#9aa3ad'}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cy="-19" r="4" fill="none" stroke="${ab?'#f2c14e':'#9aa3ad'}" stroke-width="3"/>`,
 timon:ab=>`<g class="${ab?'gira':''}"><circle r="12" fill="none" stroke="#8a5a3c" stroke-width="4"/>${Array.from({length:8},(_,k)=>{const a=k*Math.PI/4;return `<path d="M0 0 L${(Math.cos(a)*18).toFixed(1)} ${(Math.sin(a)*18).toFixed(1)}" stroke="#8a5a3c" stroke-width="3" stroke-linecap="round"/>`}).join('')}<circle r="4" fill="#c8963e" ${SK}/></g>`,
 farol:ab=>`<path d="M0 -26 V-18" stroke="#2a2433" stroke-width="2"/><circle cy="-27" r="3" fill="none" stroke="#c8963e" stroke-width="2"/><path d="M-11 -18 h22 l-4 4 h-14z" fill="#c8963e" ${SK}/><path d="M-8 -14 h16 l-2 22 h-12z" fill="${ab?'#f9d77e':'#9fb4c4'}" ${SK}/><path d="M0 -14 V8 M-7 -3 H7" stroke="#c8963e" stroke-width="1.6"/><path d="M-11 8 h22" stroke="#2a2433" stroke-width="3"/>${ab?'<circle cy="-4" r="16" fill="#f2c14e" opacity=".3"/>':''}`,
 tetera:ab=>`<ellipse cy="2" rx="14" ry="11" fill="#e48aa0" ${SK}/><path d="M13 -2 q9 -4 8 -12" stroke="#2a2433" stroke-width="3" fill="none"/><path d="M-13 -2 q-8 2 -6 9" stroke="#2a2433" stroke-width="2.5" fill="none"/><rect x="-6" y="-12" width="12" height="4" rx="2" fill="#bf4d68" ${SK}/>${ab?'<path d="M22 -16 q3 -5 0 -9 M18 -16 q3 -5 0 -9" stroke="#fff" stroke-width="1.6" fill="none"/>':''}`,
 espejo:ab=>`<ellipse rx="12" ry="17" fill="${ab?'#fff3c4':'#bfe3ef'}" stroke="#c8963e" stroke-width="4"/><path d="M-5 -9 l6 -4" stroke="#fff" stroke-width="2"/><rect x="-3" y="17" width="6" height="6" fill="#c8963e"/>`
});
/* decorados: cada uno devuelve SVG para el fondo de 360 × 230 */
const DECO={
 estrellas:()=>estrellas(50,5),luna:()=>`<circle cx="300" cy="38" r="18" fill="#f6e7b0"/>`,sol:()=>`<circle cx="300" cy="40" r="20" fill="#f9d77e"/><circle cx="300" cy="40" r="30" fill="#f9d77e" opacity=".3"/>`,
 nubes:()=>[[60,40],[180,26],[250,56]].map(([x,y])=>`<g fill="#fff" opacity=".8"><ellipse cx="${x}" cy="${y}" rx="22" ry="9"/><ellipse cx="${x+14}" cy="${y-6}" rx="14" ry="9"/></g>`).join(''),
 mar:()=>`<path d="M0 150 Q30 142 60 150 T120 150 T180 150 T240 150 T300 150 T360 150 V230 H0Z" fill="#3c7fa8" opacity=".9"/><path d="M0 164 Q30 156 60 164 T120 164 T180 164 T240 164 T300 164 T360 164" stroke="#bfe3ef" stroke-width="2" fill="none" opacity=".7"/>`,
 fondoMar:()=>Array.from({length:12},(_,k)=>`<circle class="burbuja" cx="${(k*53)%360}" cy="${200-(k*37)%160}" r="${2+k%4}" fill="#bfe3ef" opacity=".5" style="animation-delay:${k*.4}s"/>`).join('')+`<path d="M0 214 Q40 200 80 212 T160 210 T240 214 T360 208 V230 H0Z" fill="#c9b27a"/>`+[30,96,330].map(x=>`<path d="M${x} 214 q-6 -18 0 -34 q6 -14 0 -26" stroke="#4f8a5b" stroke-width="4" fill="none"/>`).join(''),
 dunas:()=>`<path d="M0 170 Q90 140 180 168 T360 160 V230 H0Z" fill="#e6bd84"/><path d="M0 196 Q120 176 240 198 T360 192 V230 H0Z" fill="#d4a05e"/>`,
 cueva:()=>`<path d="M0 0 H360 V230 H0Z M30 230 Q20 90 110 50 Q180 20 250 50 Q340 90 330 230Z" fill="#2a2026" fill-rule="evenodd"/>`+[[60,40],[140,18],[230,24],[300,46]].map(([x,y])=>`<path d="M${x} ${y} l6 22 l6 -22z" fill="#3d3038"/>`).join(''),
 bosque:()=>[20,70,250,300,340].map((x,k)=>`<path d="M${x} 200 l-18 0 l18 -${60+k*8} l18 ${60+k*8}z" fill="#2f4f3a" opacity=".9"/>`).join(''),
 ladrillos:()=>Array.from({length:7},(_,r)=>Array.from({length:10},(_,c)=>`<rect x="${c*38+(r%2?19:0)-10}" y="${r*26}" width="36" height="24" fill="none" stroke="#ffffff12"/>`).join('')).join(''),
 estantes:()=>[40,130,220].map(x=>`<g>${Array.from({length:3},(_,r)=>`<rect x="${x}" y="${64+r*30}" width="52" height="3" fill="#6b4630"/>${Array.from({length:8},(_,b)=>`<rect x="${x+2+b*6}" y="${48+r*30}" width="5" height="16" fill="${['#bf4d68','#6f8f9c','#7fa37a','#c8963e','#8a4a7c'][(b+r)%5]}" opacity=".85"/>`).join('')}`).join('')}</g>`).join(''),
 molinos:()=>[[110,96],[250,110]].map(([x,y],k)=>`<path d="M${x-12} ${y+70} L${x-8} ${y} h16 l4 ${70}z" fill="#efe3c8" stroke="#2a2433" stroke-width="1.5"/><path d="M${x-10} ${y} l10 -10 l10 10z" fill="#8a5a3c"/><g class="gira${k?' inv':''}" style="transform-origin:${x}px ${y+6}px">${[0,90,180,270].map(a=>`<rect x="${x-3}" y="${y-36}" width="6" height="36" fill="#f4ede1" stroke="#2a2433" stroke-width="1.2" transform="rotate(${a} ${x} ${y+6})"/>`).join('')}</g>`).join(''),
 barco:()=>`<path d="M20 120 H340 L320 160 H40Z" fill="#6b4630" stroke="#2a2433" stroke-width="2"/><path d="M180 120 V20" stroke="#5c4a37" stroke-width="5"/><path d="M184 26 Q240 60 184 104Z" fill="#f4ede1" stroke="#2a2433" stroke-width="1.5"/>`,
 columnas:()=>[30,120,240,330].map(x=>`<rect x="${x-8}" y="40" width="16" height="160" fill="#efe6d4" stroke="#b9ab8f"/><rect x="${x-12}" y="34" width="24" height="8" fill="#e3d7bf"/>`).join('')+`<rect x="0" y="26" width="360" height="10" fill="#e3d7bf"/>`,
 laberinto:()=>Array.from({length:5},(_,k)=>`<rect x="${20+k*24}" y="${20+k*14}" width="${320-k*48}" height="${150-k*28}" fill="none" stroke="#b9ab8f" stroke-width="5" stroke-dasharray="${60+k*10} 22"/>`).join(''),
 castillo:()=>`<path d="M110 200 V96 h14 v-14 h8 v14 h8 v-14 h8 v14 h10 V70 l14 -22 l14 22 V96 h10 v-14 h8 v14 h8 v-14 h8 v14 h14 V200Z" fill="#2a1b36" stroke="#120a19" stroke-width="2"/>${[[136,120],[206,120],[174,96]].map(([x,y])=>`<rect x="${x}" y="${y}" width="9" height="13" rx="4" fill="#f2c14e" opacity=".85"/>`).join('')}`,
 ciudad:()=>`<path d="M0 200 V140 h30 v-30 h24 v40 h20 v-60 h28 v50 h26 v-24 h30 v44 h22 v-70 h26 v60 h30 v-36 h24 v46 h22 v-30 h28 V200Z" fill="#2c2f45" opacity=".9"/>`+Array.from({length:14},(_,k)=>`<rect x="${10+k*25}" y="${150+(k%3)*12}" width="5" height="7" fill="#f2c14e" opacity=".7"/>`).join(''),
 reloj:()=>`<rect x="160" y="30" width="40" height="150" fill="#5c4a37" stroke="#2a2433" stroke-width="2"/><circle cx="180" cy="62" r="16" fill="#f4ede1" stroke="#2a2433" stroke-width="2"/><path d="M180 62 V50 M180 62 L189 66" stroke="#2a2433" stroke-width="2"/>`,
 islaFlotante:()=>`<path d="M60 70 H300 L250 110 H110Z" fill="#9aa3ad" stroke="#2a2433" stroke-width="2"/><path d="M70 70 Q180 40 290 70" fill="#7fa37a"/>`+[[110,58],[180,46],[250,58]].map(([x,y])=>`<rect x="${x-8}" y="${y-16}" width="16" height="16" fill="#efe3c8" stroke="#2a2433" stroke-width="1"/><path d="M${x-10} ${y-16} l10 -8 l10 8z" fill="#bf4d68"/>`).join(''),
 telon:()=>`<path d="M0 0 H60 Q40 100 60 230 H0Z M360 0 H300 Q320 100 300 230 H360Z" fill="#8a1f2b"/><path d="M0 0 H360 V18 Q180 34 0 18Z" fill="#a8323d"/><g transform="translate(180 40)"><path d="M-30 0 h60 l-10 14 h-40z" fill="#c8963e"/>${[-24,-12,0,12,24].map(x=>`<circle cx="${x}" cy="18" r="3" fill="#fff3c4"/>`).join('')}</g>`,
 palmeras:()=>[[40,150],[320,140]].map(([x,y])=>`<path d="M${x} 200 Q${x+6} ${y+20} ${x} ${y}" stroke="#8a5a3c" stroke-width="6" fill="none"/>${[-60,-20,20,60,100].map(a=>`<path d="M${x} ${y} q${Math.cos(a*Math.PI/180)*18} -14 ${Math.cos(a*Math.PI/180)*34} ${Math.abs(a)/6}" stroke="#4f8a5b" stroke-width="5" fill="none"/>`).join('')}`).join(''),
 baldosas:()=>`<path d="M140 230 L170 120 H190 L220 230Z" fill="#f2c14e" opacity=".85"/>${[150,170,190,210].map(y=>`<path d="M${150-((y-150)/4)} ${y} H${210+((y-150)/4)}" stroke="#c8963e" stroke-width="1.5"/>`).join('')}<path d="M150 116 l10 -40 l10 20 l10 -30 l10 30 l10 -20 l10 40z" fill="#4f9a6b" stroke="#2a2433" stroke-width="1.5"/>`,
 volcan:()=>`<path d="M60 200 L170 60 h24 L300 200Z" fill="#4a3b3a"/><path d="M170 60 q12 -10 24 0" fill="#e0603a"/><path d="M178 58 q-6 -20 6 -34 q10 16 2 34" fill="#9aa3ad" opacity=".6"/>`,
 niebla:()=>`<g class="niebla">${[150,175,195].map((y,k)=>`<ellipse cx="${80+k*90}" cy="${y}" rx="120" ry="14" fill="#fff" opacity=".18"/>`).join('')}</g>`,
 escritorio:()=>`<rect x="150" y="150" width="110" height="10" fill="#6b4630"/><path d="M156 160 v44 M254 160 v44" stroke="#6b4630" stroke-width="5"/><path d="M175 150 l8 -16 h14 l8 16" fill="#3b3245"/><rect x="220" y="134" width="12" height="16" fill="#c8963e"/><path d="M80 30 h60 v50 h-60z" fill="#f2c14e" opacity=".25" stroke="#5c4a37" stroke-width="3"/>`,
 fogata:()=>`<path d="M170 206 l10 -6 l10 6 z" fill="#6b4630"/><path class="llama" d="M180 200 q-10 -12 0 -28 q10 16 0 28" fill="#f2c14e"/>`
};
/* personajes: humanoides con sombrero, de frente a Clara (mirando a la izquierda) */
function PJ(o){if(o.tipo==='gato')return `<g class="pj-gato"><ellipse cy="-24" rx="16" ry="13" fill="#a07ab8" stroke="#2a2433" stroke-width="1.4"/><path d="M-14 -32 l-2 -12 l9 6 M14 -32 l2 -12 l-9 6" fill="#a07ab8" stroke="#2a2433" stroke-width="1.4"/><path d="M-10 -22 q10 10 20 0" stroke="#2a2433" stroke-width="1.6" fill="#fff"/><circle cx="-6" cy="-28" r="2.2" fill="#f2c14e" stroke="#2a2433"/><circle cx="6" cy="-28" r="2.2" fill="#f2c14e" stroke="#2a2433"/><path d="M-6 -36 h12 M-8 -18 h16" stroke="#7a5a92" stroke-width="2" opacity=".6"/></g>`;
 if(o.tipo==='loro')return `<g><ellipse cy="-18" rx="8" ry="12" fill="#4f9a6b" stroke="#2a2433" stroke-width="1.3"/><circle cy="-32" r="7" fill="#e0603a" stroke="#2a2433" stroke-width="1.3"/><path d="M-6 -33 l-6 3 l6 2z" fill="#f2c14e" stroke="#2a2433" stroke-width="1"/><circle cx="-2" cy="-34" r="1.3" fill="#2a2433"/><path d="M2 -10 l6 12 M-2 -6 l0 8" stroke="#3c7fa8" stroke-width="4" stroke-linecap="round"/></g>`;
 if(o.tipo==='fantasma')return `<g class="pj-fantasma"><path d="M-14 0 V-30 a14 14 0 0 1 28 0 V0 l-5 -5 l-5 5 l-4 -5 l-5 5 l-4 -5z" fill="#f4f1fb" stroke="#2a2433" stroke-width="1.3" opacity=".95"/><circle cx="-5" cy="-30" r="2" fill="#2a2433"/><circle cx="5" cy="-30" r="2" fill="#2a2433"/><path d="M-3 -24 q3 2 6 0" stroke="#2a2433" stroke-width="1.2" fill="none"/><circle cx="-8" cy="-26" r="2" fill="#e48aa0" opacity=".5"/><circle cx="8" cy="-26" r="2" fill="#e48aa0" opacity=".5"/></g>`;
 const piel=o.piel||'#e8b896',ropa=o.ropa||'#3c7fa8',pelo=o.pelo||'#3b3245';
 const H={copa:`<rect x="-7" y="-60" width="14" height="12" fill="#1d1622"/><rect x="-11" y="-49" width="22" height="3" fill="#1d1622"/>`,cazador:`<path d="M-9 -48 Q0 -58 9 -48Z" fill="#a7774a" stroke="#2a2433" stroke-width="1"/><path d="M-11 -48 h22" stroke="#7b5a3a" stroke-width="2"/>`,yelmo:`<path d="M-9 -46 Q0 -60 9 -46Z" fill="#cfd6de" stroke="#2a2433" stroke-width="1.2"/><path d="M-12 -46 h24" stroke="#c8963e" stroke-width="3"/>`,corona:`<path d="M-8 -48 l2 -8 l4 5 l2 -7 l2 7 l4 -5 l2 8z" fill="#f2c14e" stroke="#2a2433" stroke-width="1"/>`,cuernos:`<path d="M-7 -49 q-8 -2 -8 -10 M7 -49 q8 -2 8 -10" stroke="#f4ede1" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,capitan:`<path d="M-9 -48 h18 v-5 h-18z" fill="#1d3a5c"/><path d="M-11 -48 h14" stroke="#1d1622" stroke-width="2.4"/><circle cy="-51" r="1.6" fill="#f2c14e"/>`,pirata:`<path d="M-13 -47 Q0 -58 13 -47 Q0 -52 -13 -47Z" fill="#1d1622"/>`,nemes:`<path d="M-10 -50 h20 l4 20 h-6 l-2 -14 h-12 l-2 14 h-6z" fill="#3c7fa8"/><path d="M-10 -46 h20 M-11 -42 h22 M-12 -38 h24" stroke="#f2c14e" stroke-width="1.6"/>`,mascara:`<path d="M-7 -46 h14 v8 h-14z" fill="#f4f1fb" stroke="#2a2433" stroke-width="1"/>`,turbante:`<ellipse cy="-50" rx="9.5" ry="5.5" fill="#f4ede1" stroke="#2a2433" stroke-width="1"/><circle cy="-53" r="1.8" fill="#bf4d68"/>`,bacia:`<path d="M-10 -47 Q0 -60 10 -47Z" fill="#c8963e" stroke="#2a2433" stroke-width="1"/><path d="M-12 -47 h24" stroke="#c8963e" stroke-width="2"/>`,ninguno:''}[o.sombrero||'ninguno'];
 return `<g class="pj"><path d="M-3 -18 L-4 0 M3 -18 L4 0" stroke="#2a2433" stroke-width="4" stroke-linecap="round"/>${o.capa?`<path d="M-13 0 L-9 -34 h18 L13 0Z" fill="${o.capa}" stroke="#2a2433" stroke-width="1.2"/>`:''}<rect x="-8" y="-36" width="16" height="20" rx="5" fill="${ropa}" stroke="#2a2433" stroke-width="1.3"/><path d="M-7 -31 L-12 -21" stroke="${ropa}" stroke-width="4" stroke-linecap="round"/><path d="M7 -31 L12 -21" stroke="${ropa}" stroke-width="4" stroke-linecap="round"/>${o.barba?`<path d="M-6 -38 q6 10 12 0" fill="${o.barba}"/>`:''}<circle cy="-43" r="7.5" fill="${piel}" stroke="#2a2433" stroke-width="1.2"/><path d="M-7.5 -44 Q-6 -52 0 -51 Q7 -52 7.5 -44 Q4 -48 -7.5 -44Z" fill="${pelo}"/><circle cx="-3" cy="-43" r="1.1" fill="#2a2433"/><circle cx="3" cy="-43" r="1.1" fill="#2a2433"/><path d="M-2.5 -39 q2.5 2 5 0" stroke="#2a2433" stroke-width="1" fill="none"/><circle cx="-5.5" cy="-40.5" r="1.5" fill="#e48aa0" opacity=".5"/><circle cx="5.5" cy="-40.5" r="1.5" fill="#e48aa0" opacity=".5"/>${H}</g>`}
/* convierte la ficha «e» de una historia en escena y presentación */
const SLOTS=[[46,180],[122,190],[200,168],[160,122],[250,122],[70,118]];
function armaEscena(h){const e=h.esc;if(!e||ESCENAS[h.id])return;
 ESCENAS[h.id]={fondo:`<defs><linearGradient id="g-${h.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e.cielo[0]}"/><stop offset="1" stop-color="${e.cielo[1]}"/></linearGradient></defs><rect width="360" height="230" fill="url(#g-${h.id})"/>${e.deco.map(d=>(DECO[d]||(()=>''))()).join('')}${e.suelo?`<path d="M0 206 H360 V230 H0Z" fill="${e.suelo}"/>`:''}`,
  obj:e.obj.map(([ic,n,item],k)=>({ic,n,item,x:SLOTS[k][0],y:SLOTS[k][1]})),puerta:[322,178]};
 const s=e.subs;CINE[h.id]={nombre:'Clara',x0:-30,x1:e.llega||110,suelo:204,dur:2.6,villano:e.pj?PJ(e.pj):null,vx:262,vy:e.pj&&e.pj.alto?196:200,pasos:[
  {t:0,sub:s[0],on:['camina',...(e.fx0?[e.fx0]:[])]},{t:2800,sub:s[1],off:['camina'],on:[e.fx||'fugaz','mira']},
  {t:5300,sub:s[2],on:['portazo','candados','salta']},{t:7500,sub:s[3],off:['salta'],on:(e.pj?['villano','nota']:['nota'])},{t:10000,fin:true}]}}

/* presentaciones de no más de 10 segundos */
Object.values(CINE).forEach(c=>{const f=c.pasos[c.pasos.length-1].t;if(f>10000){const k=10000/f;c.pasos.forEach(p=>p.t=Math.round(p.t*k))}c.dur=Math.min(c.dur||4.4,2.6)});
const EXTRA_FX=`<g class="fx-lluvia">${Array.from({length:40},(_,k)=>`<line x1="${(k*29)%370}" y1="${(k*53)%230}" x2="${(k*29)%370-6}" y2="${(k*53)%230+14}" stroke="#bfe3ef" stroke-width="1.4" style="animation-delay:${(k%10)/10}s"/>`).join('')}</g><g class="fx-rayo"><rect width="360" height="230" fill="#fff"/><path d="M250 0 L232 60 L250 60 L226 130" stroke="#fff6c4" stroke-width="5" fill="none"/></g><g class="fx-murci">${[[0,40],[30,62],[60,34],[90,56]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 0 q6 -8 12 0 q6 -8 12 0 q-6 2 -12 6 q-6 -4 -12 -6z" fill="#1d1622"/>`).join('')}</g><g class="fx-chispas">${[[180,110],[205,96],[160,90],[220,124],[190,80]].map(([x,y],k)=>`<path transform="translate(${x} ${y})" d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2Z" fill="#f2c14e" style="animation-delay:${k*.15}s"/>`).join('')}</g><g class="fx-destello"><circle cx="180" cy="110" r="40" fill="#fff3c4"/></g>`;
const CORTO=n=>{const t=n.replace(/^(El|La|Los|Las)\s+/,'');return (t.charAt(0).toUpperCase()+t.slice(1)).replace(/«|»/g,'')};
const ETQ=n=>CORTE(CORTO(n));
const CORTE=t=>t.length<=20?t:t.split(/ (?:de|del|con) /)[0].slice(0,20);

/* Generador de personajes en pixel art (16 × 40): cabeza grande, contorno oscuro, luz desde la izquierda.
   Clara y los demás salen de la misma receta con otros colores, peinados y sombreros. */
const OSC=(c,k)=>mezcla(c,'#000000',k),CLA=(c,k)=>mezcla(c,'#ffffff',k);
const CONTORNO='#5a3a4a';
/* Estilo «tierno»: personajes chibi (cabeza grande, cuerpo chico), ojos con brillo, mejillas y contorno ciruela */
function persona(o,frame){/* figura adulta: cabeza chica (unas 5 cabezas de alto), sombreado en tres tonos y contorno teñido */
 const W=18,oy=8,alto=o.grande?2:0,H=oy+43+alto,G=Array.from({length:H},()=>Array(W).fill(null)),Z=Array.from({length:H},()=>Array(W).fill(0));
 const set=(x,y,c,z=1)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H&&c){G[y][x]=c;Z[y][x]=z}};const fila=(y,a,b,c,z)=>{for(let x=a;x<=b;x++)set(x,y,c,z)};
 const piel=o.piel||'#f2cfb3',pelo=o.pelo||'#4a3a4a',ropa=o.ropa||'#6f8fae',int=o.interior||CLA(ropa,.55),pan=o.pantalon||'#3e3a52',zap=o.zapatos||'#4a3238',fem=o.figura==='f';
 const anda=frame==='paso1'?1:frame==='paso2'?-1:0,alegre=frame==='alegre',parpadea=frame==='parpadeo',cx=9,g=o.grande?1:0;
 /* zonas: 1 fondo (capa, pelo de atrás), 2 piernas, 3 cuerpo, 4 brazos, 5 cabeza, 6 pelo y sombrero */
 if(o.capa)for(let y=oy+11;y<=oy+37+alto;y++){const w=Math.round(5+g+(y-oy-11)*.12);fila(y,cx-w,cx+w-1,o.capa,1)}
 if(o.peinado==='cola'){[[1,-6,-4],[2,-7,-5],[3,-8,-6],[4,-8,-6],[5,-8,-6],[6,-8,-6],[7,-8,-7],[8,-8,-7],[9,-7,-6],[10,-7,-6],[11,-7,-7],[12,-6,-6]].forEach(([y,a,b])=>fila(oy+y,cx+a,cx+b,pelo,1));if(o.cinta){set(cx-6,oy+2,o.cinta,6);set(cx-7,oy+1,o.cinta,6);set(cx-5,oy+1,o.cinta,6)}}
 if(o.peinado==='largo')for(let y=oy+3;y<=oy+14;y++){fila(y,cx-5,cx-4,pelo,1);fila(y,cx+3,cx+4,pelo,1)}
 /* piernas largas */
 const top=oy+24+alto,fin=oy+39+alto;
 const pierna=(x0,alza,lado)=>{for(let y=top;y<=fin-alza;y++){const dx=alza&&y>fin-6?lado:0;fila(y,x0+dx,x0+2+dx,pan,2)}const dx=alza?lado:0;fila(fin+1-alza,x0-(lado<0?1:0)+dx,x0+2+(lado>0?1:0)+dx,zap,2);fila(fin+2-alza,x0-(lado<0?1:0)+dx,x0+2+(lado>0?1:0)+dx,OSC(zap,.25),2)};
 if(o.falda)for(let y=top-2;y<=top+9;y++){const w=4+Math.floor((y-top+2)/3);fila(y,cx-w,cx+w-1,o.falda,3)}
 pierna(cx-4,anda===1?1:0,-1);pierna(cx,anda===-1?1:0,1);
 /* torso: hombros, cintura y cadera */
 for(let y=oy+11;y<=top+1;y++){const k=y-oy-11;let w=k<1?4:fem?(k<6?5:k<10?4:5):5;w+=g;fila(y,cx-w,cx+w-1,ropa,3)}
 for(let y=oy+11;y<=oy+20;y++)fila(y,cx-1,cx,int,3);set(cx-2,oy+11,int,3);set(cx+1,oy+11,int,3);
 fila(top-1,cx-4-g,cx+3+g,OSC(ropa,.35),3);
 if(o.abrigo)for(let y=top;y<=oy+33+alto;y++){fila(y,cx-5-g,cx-3,ropa,3);fila(y,cx+2,cx+4+g,ropa,3)}
 if(o.parches){fila(oy+15,cx-4,cx-3,'#d9b45a',3);fila(oy+16,cx-4,cx-3,'#d9b45a',3);fila(oy+21,cx+2,cx+3,'#7f9fc0',3)}
 if(o.bolso){for(let k=0;k<12;k++)set(cx+3-k*.6,oy+11+k,'#6a4632',3);fila(oy+23,cx-6,cx-4,'#8a5a3c',3);fila(oy+24,cx-6,cx-4,'#8a5a3c',3)}
 /* brazos */
 const brazo=(x,arriba,dy)=>{if(arriba){for(let y=oy+3;y<=oy+12;y++)fila(y,x,x+1,ropa,4);fila(oy+1,x,x+1,piel,4);fila(oy+2,x,x+1,piel,4)}else{for(let y=oy+12;y<=oy+22+dy;y++)fila(y,x,x+1,ropa,4);fila(oy+23+dy,x,x+1,piel,4);fila(oy+24+dy,x,x+1,piel,4)}};
 brazo(cx-6-g,false,anda);brazo(cx+4+g+(alegre?1:0),alegre,-anda);
 /* cuello y cabeza */
 fila(oy+9,cx-1,cx,OSC(piel,.12),5);fila(oy+10,cx-1,cx,OSC(piel,.12),5);
 for(let y=0;y<=8;y++){const w=y===0||y===8?2:y===7?3:4;fila(oy+y,cx-w,cx+w-1,piel,5)}
 /* pelo */
 if(o.peinado!=='calvo'){fila(oy-1,cx-3,cx+2,pelo,6);fila(oy,cx-4,cx+3,pelo,6);fila(oy+1,cx-5,cx+4,pelo,6);fila(oy+2,cx-5,cx+4,pelo,6);
  if(fem||o.peinado==='cola'||o.peinado==='largo'){fila(oy+3,cx-5,cx-1,pelo,6);set(cx+3,oy+3,pelo,6);for(let y=oy+3;y<=oy+6;y++){set(cx-5,y,pelo,6);set(cx+4,y,pelo,6)}}
  else{set(cx-4,oy+3,pelo,6);set(cx+3,oy+3,pelo,6);set(cx-5,oy+3,pelo,6);set(cx+4,oy+3,pelo,6);set(cx-4,oy+4,pelo,6);set(cx+3,oy+4,pelo,6)}
  const br=o.peloL||CLA(pelo,.35);fila(oy,cx-2,cx-1,br,6);set(cx-3,oy+1,br,6)}
 /* cara sencilla: ojos de un píxel, cejas, boca */
 const oj=o.ojos||'#2e2230';
 if(parpadea){set(cx-2,oy+5,oj,5);set(cx+1,oy+5,oj,5)}
 else{set(cx-2,oy+4,oj,5);set(cx-2,oy+5,oj,5);set(cx+1,oy+4,oj,5);set(cx+1,oy+5,oj,5);if(fem){set(cx-3,oy+4,oj,5);set(cx+2,oy+4,oj,5)}}
 set(cx-3,oy+6,mezcla(piel,'#e07a8a',.2),5);set(cx+2,oy+6,mezcla(piel,'#e07a8a',.2),5);
 if(o.colmillos){set(cx-1,oy+7,'#8a3040',5);set(cx,oy+7,'#ffffff',5)}else if(alegre){set(cx-1,oy+7,'#b0505e',5);set(cx,oy+7,'#b0505e',5)}else{set(cx-1,oy+7,OSC(piel,.3),5);set(cx,oy+7,OSC(piel,.3),5)}
 if(o.barba){fila(oy+6,cx-4,cx-3,o.barba,6);fila(oy+6,cx+2,cx+3,o.barba,6);fila(oy+7,cx-3,cx-2,o.barba,6);fila(oy+7,cx+1,cx+2,o.barba,6);fila(oy+8,cx-2,cx+1,o.barba,6);fila(oy+9,cx-1,cx,o.barba,6)}
 if(o.costura){fila(oy+1,cx-1,cx+1,'#4f6a4a',6);set(cx,oy,'#4f6a4a',6);set(cx,oy+2,'#4f6a4a',6)}
 /* sombreros */
 const S=o.sombrero,ys=oy-1;
 if(S==='copa'){for(let y=ys-6;y<=ys;y++)fila(y,cx-3,cx+2,'#2e2434',6);fila(ys-1,cx-3,cx+2,'#9c3a50',6);fila(ys+1,cx-5,cx+4,'#2e2434',6)}
 if(S==='cazador'){for(let y=ys-1;y<=ys+1;y++)fila(y,cx-4,cx+3,'#9a7650',6);fila(ys+2,cx-5,cx+5,'#7a5a3c',6);set(cx-2,ys,'#7a5a3c',6)}
 if(S==='yelmo'||S==='bacia'){for(let y=ys-2;y<=ys+1;y++)fila(y,cx-3-(y-ys+2),cx+2+(y-ys+2),'#d9b45a',6);fila(ys+2,cx-6,cx+5,'#b08a3a',6)}
 if(S==='corona'){fila(ys,cx-3,cx+2,'#e8bf5a',6);[cx-3,cx,cx+2].forEach(a=>set(a,ys-1,'#e8bf5a',6));set(cx-1,ys,'#c0506a',6)}
 if(S==='cuernos'){[[cx-5,ys+1],[cx-6,ys],[cx-6,ys-1],[cx+4,ys+1],[cx+5,ys],[cx+5,ys-1]].forEach(([a,b])=>set(a,b,'#efe3cf',6))}
 if(S==='capitan'){for(let y=ys-1;y<=ys+1;y++)fila(y,cx-4,cx+3,'#2e4a72',6);fila(ys+2,cx-4,cx+5,'#1f3352',6);set(cx,ys,'#e8bf5a',6)}
 if(S==='nemes'){for(let y=ys-1;y<=ys+2;y++)fila(y,cx-5,cx+4,y%2?'#4f86bf':'#e8bf5a',6);for(let y=ys+3;y<=ys+12;y++){fila(y,cx-6,cx-5,y%2?'#4f86bf':'#e8bf5a',6);fila(y,cx+4,cx+5,y%2?'#4f86bf':'#e8bf5a',6)}}
 if(S==='turbante'){for(let y=ys-2;y<=ys+1;y++)fila(y,cx-5,cx+4,y%2?'#efe3cf':'#ddd0bc',6);set(cx,ys-1,'#c0506a',6)}
 if(S==='pirata'){for(let y=ys-1;y<=ys+1;y++)fila(y,cx-5,cx+4,'#2e2434',6);set(cx,ys,'#efe3cf',6)}
 /* sombreado: luz desde la izquierda, sombra en el borde derecho y entre piezas */
 const F=G.map(r=>r.slice());for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=G[y][x];if(!c||c==='#ffffff')continue;const d=G[y][x+1],i=G[y][x-1];
  if(!d||(Z[y][x+1]>Z[y][x]&&Z[y][x]>1))F[y][x]=OSC(c,.22);else if(x+2<W&&!G[y][x+2]&&Z[y][x]>2)F[y][x]=OSC(c,.1);else if(!i)F[y][x]=CLA(c,.14);
  if(Z[y][x]===4&&Z[y][x+1]===3&&G[y][x+1]===c)F[y][x]=OSC(c,.3);if(Z[y][x]===3&&Z[y][x-1]===4&&G[y][x-1]===c)F[y][x]=OSC(c,.18)}
 const cv=document.createElement('canvas');cv.width=W+2;cv.height=H+2;const x=cv.getContext('2d');
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){if(F[y][X])continue;const v=F[y][X-1]||F[y][X+1]||(F[y-1]&&F[y-1][X])||(F[y+1]&&F[y+1][X]);if(v){x.fillStyle=mezcla(v,'#2a1d2a',.72);x.fillRect(X+1,y+1,1,1)}}
 for(let y=0;y<H;y++)for(let X=0;X<W;X++)if(F[y][X]){x.fillStyle=F[y][X];x.fillRect(X+1,y+1,1,1)}
 return cv}
/* criaturas especiales: el dibujo chico agrandado al doble, con sombreado y contorno */
function agrandado(n){const S=SP[n],rows=S.f.quieta,P=S.p,W=Math.max(...rows.map(r=>r.length))*2,H=rows.length*2,G=Array.from({length:H},()=>Array(W).fill(null));
 /* Scale2x: agranda sin dejar escalones gruesos, así el píxel queda del mismo tamaño que el de los personajes */
 const px=(i,j)=>{const r=rows[j];if(!r)return null;const ch=r[i];return ch&&ch!=='.'&&P[ch]?P[ch]:null};
 rows.forEach((r,j)=>{for(let i=0;i<W/2;i++){const p=px(i,j),A=px(i,j-1),B=px(i+1,j),C=px(i-1,j),Dd=px(i,j+1);let e1=p,e2=p,e3=p,e4=p;
  if(C===A&&C!==Dd&&A!==B)e1=A;if(A===B&&A!==C&&B!==Dd)e2=B;if(Dd===C&&Dd!==B&&C!==A)e3=C;if(B===Dd&&B!==A&&Dd!==C)e4=Dd;
  G[j*2][i*2]=e1;G[j*2][i*2+1]=e2;G[j*2+1][i*2]=e3;G[j*2+1][i*2+1]=e4}});
 const cv=document.createElement('canvas');cv.width=W+2;cv.height=H+2;const x=cv.getContext('2d');
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){if(G[y][X])continue;if(G[y][X-1]||G[y][X+1]||(G[y-1]&&G[y-1][X])||(G[y+1]&&G[y+1][X])){x.fillStyle=CONTORNO;x.fillRect(X+1,y+1,1,1)}}
 for(let y=0;y<H;y++)for(let X=0;X<W;X++)if(G[y][X]){const der=!G[y][X+1];x.fillStyle=der?OSC(G[y][X],.2):G[y][X];x.fillRect(X+1,y+1,1,1)}return cv}
const CLARA={figura:'f',piel:'#f2cfb3',pelo:'#7a3e2e',peloL:'#b8684a',peinado:'cola',cinta:'#e8a0b4',ropa:'#b8495e',interior:'#efe3cf',pantalon:'#3e3a52',zapatos:'#5a3a30',ojos:'#2e2230',abrigo:true,bolso:true};
const PJX={conde:{piel:'#ece4f2',pelo:'#2a2234',peinado:'corto',ropa:'#3a3048',interior:'#efe3cf',capa:'#8e2a40',pantalon:'#2e2838',zapatos:'#1f1a26',ojos:'#8e2a40',colmillos:true,abrigo:true},
 criatura:{piel:'#a9c49c',pelo:'#2e2834',peinado:'corto',ropa:'#6e5a48',interior:'#c8a15a',pantalon:'#4a4250',zapatos:'#2e2834',parches:true,costura:true,abrigo:true,grande:true}};
const CACHE_P={};
const persona_c=fr=>CACHE_P['clara'+fr]||(CACHE_P['clara'+fr]=persona(CLARA,fr));
const PASTEL=c=>mezcla(c,'#efd8ff',.14);
const DESTELLOS=(x,tt,lista)=>lista.forEach(([a,b],k)=>{const f=(Math.floor(tt/220)+k)%4;if(f===3)return;const c=['#fff4e0','#ffd0e0','#fff8b0'][k%3];rect(x,c,a,b,1,1);if(f>0){rect(x,c,a-1,b,3,1);rect(x,c,a,b-1,1,3)}if(f===2){rect(x,c+'88',a-2,b,5,1);rect(x,c+'88',a,b-2,1,5)}});
function figura(spec,frame){const k=JSON.stringify(spec)+frame;if(CACHE_P[k])return CACHE_P[k];let cv;
 if(spec.tipo&&PJX[spec.tipo])cv=persona(PJX[spec.tipo],frame);else if(spec.tipo&&SP[spec.tipo])cv=agrandado(spec.tipo);
 else cv=persona({figura:spec.figura,falda:spec.falda,piel:spec.piel||'#f0c49c',pelo:spec.pelo||'#3b3245',peinado:spec.peinado||'corto',ropa:spec.ropa||'#3c7fa8',barba:spec.barba,sombrero:spec.sombrero,capa:spec.capa,abrigo:/^(#7b5a3a|#3b3245|#1d3a5c|#a7774a)$/.test(spec.ropa||'')},frame);
 return CACHE_P[k]=cv}
window.TDHPx={persona:(o,f)=>persona(o,f),figura:(s,f)=>figura(s,f),CLARA};
/* objetos de escena con la misma receta (puerta, cofre, candado) */
function objeto(tipo,abierto){const k='o2'+tipo+abierto;if(CACHE_P[k])return CACHE_P[k];
 /* tamaños a la escala de los personajes adultos: la puerta es más alta que Clara */
 const D={puerta:[26,58],cofre:[22,16],candado:[9,11]}[tipo],R=rejilla(D[0],D[1]);
 if(tipo==='puerta'){const W=26,H=58;for(let y=0;y<H;y++){const w=y<8?Math.round(Math.sqrt(64-(8-y)*(8-y))*1.6):13;R.fila(y,13-w,12+w,abierto?'#3a2a3a':'#8a5a3c')}
  if(abierto){for(let y=6;y<H;y++){const w=y<12?Math.round(Math.sqrt(36-(12-y)*(12-y))*1.4):9;R.fila(y,13-w,12+w,'#fff3c4')}for(let y=4;y<H;y++)R.fila(y,0,3,'#6b4630')}
  else{[6,13,19].forEach(c=>{for(let y=4;y<H-1;y++)R.set(c,y,'#6b4630')});[14,42].forEach(y=>R.fila(y,2,23,'#4a4f5a'));[14,42].forEach(y=>[4,21].forEach(c=>R.set(c,y,'#b9c0ca')));R.caja(20,29,2,3,'#f2c14e')}}
 if(tipo==='cofre'){const W=22,H=16;for(let y=0;y<H;y++){if(y===0)R.fila(y,3,18,'#c98f4c');else if(y<6)R.fila(y,1,20,'#c98f4c');else R.fila(y,0,21,'#a8723a')}R.fila(6,0,21,'#6b4630');[4,17].forEach(c=>{for(let y=1;y<H;y++)R.set(c,y,'#c8963e')});R.fila(H-1,0,21,'#7b5a3a');R.caja(10,5,2,3,'#f2c14e')}
 if(tipo==='candado'){const arco=abierto?[[2,0],[3,0],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3]]:[[2,0],[3,0],[4,0],[5,0],[6,0],[1,1],[1,2],[1,3],[7,1],[7,2],[7,3]];if(abierto)arco.push([1,1]);arco.forEach(([x,y])=>R.set(x,y,'#b9c0ca'));for(let y=4;y<11;y++)R.fila(y,0,8,y===4?'#f9d77e':'#f2c14e');R.caja(4,6,1,3,'#2a1f2e');R.set(3,6,'#2a1f2e');R.set(5,6,'#2a1f2e')}
 return CACHE_P[k]=pintaRejilla(R)}

/* Íconos de objetos en pixel art, con la misma receta de contorno y sombreado */
function rejilla(W,H){const G=Array.from({length:H},()=>Array(W).fill(null));const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H&&c)G[y][x]=c};
 return{G,W,H,set,fila:(y,a,b,c)=>{for(let x=a;x<=b;x++)set(x,y,c)},caja:(a,b,w,h,c)=>{for(let y=b;y<b+h;y++)for(let x=a;x<a+w;x++)set(x,y,c)},circulo:(cx,cy,r,c,r0=-1)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=x*x+y*y;if(d<=r*r+r*.8&&d>r0*r0+r0*.8)set(cx+x,cy+y,c)}}}}
function rejillaK(w,h,k){const W=Math.ceil(w*k),H=Math.ceil(h*k),G=Array.from({length:H},()=>Array(W).fill(null));const pon=(x,y,c)=>{if(x>=0&&x<W&&y>=0&&y<H&&c)G[y][x]=c};
 const blo=(x0,x1,y0,y1,c)=>{for(let y=Math.floor(y0*k);y<Math.max(Math.floor(y0*k)+1,Math.floor(y1*k));y++)for(let x=Math.floor(x0*k);x<Math.max(Math.floor(x0*k)+1,Math.floor(x1*k));x++)pon(x,y,c)};
 return{G,W,H,set:(x,y,c)=>blo(Math.round(x),Math.round(x)+1,Math.round(y),Math.round(y)+1,c),fila:(y,a,b,c)=>blo(a,b+1,y,y+1,c),caja:(a,b,w2,h2,c)=>blo(a,a+w2,b,b+h2,c),
  circulo:(cx,cy,r,c,r0=-1)=>{const X=(cx+.5)*k-.5,Y=(cy+.5)*k-.5,Rr=r*k,R0=r0<0?-1:r0*k;for(let y=Math.floor(Y-Rr-1);y<=Y+Rr+1;y++)for(let x=Math.floor(X-Rr-1);x<=X+Rr+1;x++){const d=(x-X)**2+(y-Y)**2;if(d<=Rr*Rr+Rr*.8&&(R0<0||d>R0*R0+R0*.8))pon(x,y,c)}}}}
function pintaRejilla(R){const{G,W,H}=R,F=G.map((r,y)=>r.map((c,x)=>c&&!G[y][x+1]?OSC(c,.2):(c&&!G[y][x-1]?CLA(c,.12):c)));const cv=document.createElement('canvas');cv.width=W+2;cv.height=H+2;const x=cv.getContext('2d');
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){if(F[y][X])continue;if(F[y][X-1]||F[y][X+1]||(F[y-1]&&F[y-1][X])||(F[y+1]&&F[y+1][X])){x.fillStyle=CONTORNO;x.fillRect(X+1,y+1,1,1)}}
 for(let y=0;y<H;y++)for(let X=0;X<W;X++)if(F[y][X]){x.fillStyle=F[y][X];x.fillRect(X+1,y+1,1,1)}return cv}
const ICPX={
 puerta:R=>{for(let y=0;y<20;y++){const w=y<4?Math.round(Math.sqrt(16-(4-y)*(4-y))*1.5):6;R.fila(y,6-w,5+w,'#8a5a3c')}[3,6,9].forEach(c=>{for(let y=2;y<19;y++)R.set(c,y,'#6b4630')});R.fila(6,1,10,'#4a4f5a');R.fila(14,1,10,'#4a4f5a');R.set(9,10,'#f2c14e')},
 armario:R=>{R.caja(0,0,14,20,'#5f7f8c');R.caja(1,1,6,18,'#7fa0ad');R.caja(7,1,6,18,'#7fa0ad');R.fila(0,0,13,'#4f6a78');R.set(5,10,'#f2c14e');R.set(8,10,'#f2c14e')},
 tablero:R=>{R.caja(0,0,14,14,'#8a939d');R.caja(2,2,10,10,'#3b4250');[[8,3],[7,4],[6,5],[5,6],[6,6],[7,6],[8,6],[7,7],[6,8],[5,9]].forEach(([x,y])=>R.set(x,y,'#f2c14e'))},
 escalera:R=>{for(let k=0;k<5;k++){R.caja(k*3,14-k*3,15-k*3,3,'#b0a7a0');R.fila(14-k*3,k*3,14,'#d6cfc7')}},
 pergamino:R=>{R.caja(2,1,12,8,'#f1e2b8');R.caja(0,0,3,10,'#d8c08a');R.caja(13,0,3,10,'#d8c08a');R.fila(3,4,11,'#a7774a');R.fila(5,4,9,'#a7774a');R.caja(7,1,2,8,'#bf4d68')},
 astrolabio:R=>{R.circulo(7,7,7,'#c8963e');R.circulo(7,7,5,'#e8c27a');R.fila(7,2,12,'#8a5a3c');for(let y=2;y<=12;y++)R.set(7,y,'#8a5a3c');R.set(9,4,'#2a1f2e');R.set(10,3,'#2a1f2e')},
 estatua:R=>{R.caja(1,15,12,5,'#9a938a');R.caja(3,6,8,9,'#c9c2b8');R.circulo(7,3,3,'#d7d1c8');R.fila(14,2,11,'#b0a99f')},
 palanca:R=>{R.caja(0,12,14,6,'#7b5a3a');for(let k=0;k<10;k++){R.set(5+k*.5,11-k,'#cfd6de');R.set(6+k*.5,11-k,'#cfd6de')}R.circulo(11,1,2,'#bf4d68')},
 engranaje:R=>{R.circulo(7,7,7,'#a7774a');for(let k=0;k<8;k++){const A=k*Math.PI/4;R.set(7+Math.cos(A)*7.6,7+Math.sin(A)*7.6,'#2a1f2e00')}R.circulo(7,7,5,'#c8955c');R.circulo(7,7,2,'#3b2f24')},
 cajon:R=>{R.caja(0,0,16,12,'#8a5a3c');R.caja(2,3,12,7,'#b07a3a');R.caja(6,5,4,2,'#f2c14e')},
 vitrina:R=>{R.caja(0,0,14,18,'#8a5a3c');R.caja(1,1,12,15,'#bfe3ef');R.circulo(7,9,3,'#a7774a');R.circulo(7,9,1,'#3b2f24');R.set(3,3,'#ffffff');R.set(4,2,'#ffffff')},
 reloj:R=>{R.circulo(7,7,7,'#c8963e');R.circulo(7,7,5,'#f4ede1');for(let y=3;y<=7;y++)R.set(7,y,'#2a1f2e');R.set(8,8,'#2a1f2e');R.set(9,9,'#2a1f2e')},
 mapa:R=>{R.caja(0,1,16,11,'#f1e2b8');R.caja(5,1,1,11,'#d8c08a');R.caja(10,1,1,11,'#d8c08a');[[2,8],[4,7],[6,7],[8,6],[10,6],[12,5]].forEach(([x,y])=>R.set(x,y,'#8a5a3c'));R.set(12,3,'#bf4d68');R.set(13,4,'#bf4d68');R.set(13,3,'#bf4d68');R.set(12,4,'#bf4d68')},
 botella:R=>{R.caja(3,0,4,2,'#8a5a3c');R.caja(3,2,4,3,'#9fd0e0');R.caja(1,5,8,11,'#9fd0e0');R.caja(2,8,6,4,'#f1e2b8');R.set(2,6,'#ffffff')},
 ancla:R=>{R.circulo(7,2,2,'#9aa3ad',0);for(let y=4;y<=14;y++)R.set(7,y,'#9aa3ad');R.fila(6,4,10,'#9aa3ad');for(let x=1;x<=13;x++){const y=Math.round(14-Math.sqrt(Math.max(0,36-(x-7)*(x-7)))*.6);R.set(x,y,'#9aa3ad');R.set(x,y+1,'#9aa3ad')}},
 timon:R=>{R.circulo(7,7,6,'#8a5a3c',4);for(let k=0;k<8;k++){const A=k*Math.PI/4;for(let r=0;r<=7;r++)R.set(7+Math.cos(A)*r,7+Math.sin(A)*r,'#a7774a')}R.circulo(7,7,2,'#c8963e')},
 farol:R=>{R.fila(0,4,5,'#c8963e');R.caja(1,2,8,2,'#c8963e');R.caja(2,4,6,9,'#f9d77e');R.caja(4,4,2,9,'#c8963e');R.caja(1,13,8,2,'#c8963e')},
 tetera:R=>{R.circulo(8,7,5,'#e48aa0');R.caja(5,1,6,2,'#bf4d68');R.fila(6,13,15,'#e48aa0');R.fila(5,15,15,'#e48aa0');R.fila(4,15,15,'#e48aa0');R.set(1,6,'#e48aa0');R.set(1,7,'#e48aa0');R.set(2,8,'#e48aa0')},
 espejo:R=>{for(let y=0;y<=16;y++){const w=Math.round(Math.sqrt(Math.max(0,1-((y-8)/8.5)**2))*5.5);R.fila(y,6-w,6+w,'#c8963e')}for(let y=2;y<=14;y++){const w=Math.round(Math.sqrt(Math.max(0,1-((y-8)/6.5)**2))*3.8);R.fila(y,6-w,6+w,'#bfe3ef')}R.set(4,5,'#ffffff');R.set(5,4,'#ffffff')}
};
const TAM_IC={puerta:[12,20],armario:[14,20],tablero:[14,14],escalera:[15,15],pergamino:[16,10],astrolabio:[15,15],estatua:[14,20],palanca:[14,18],engranaje:[15,15],cajon:[16,12],vitrina:[14,18],reloj:[15,15],mapa:[16,13],botella:[10,16],ancla:[15,17],timon:[15,15],farol:[10,15],tetera:[16,13],espejo:[13,17]};
function iconoPx(t){const k='ic|'+t;if(CACHE_P[k])return CACHE_P[k];if(t==='cofre')return objeto(t,false);const f=ICPX[t];if(!f)return objeto('cofre',false);const[w,h]=TAM_IC[t];const R=rejillaK(w,h,1.7);f(R);return CACHE_P[k]=pintaRejilla(R)}
/* escena del juego en pixel art: dibuja el fondo animado, los objetos, sus candados, una flecha sobre el que toca y a Clara */
const LUG=[[16,'s'],[44,'s'],[71,'s'],[16,'r'],[44,'r'],[71,'r']],REPISA=46;
const BRI=new WeakMap();function halo(im){if(BRI.has(im))return BRI.get(im);const W=im.width+4,H=im.height+4,c=document.createElement('canvas');c.width=W;c.height=H;const d=im.getContext('2d').getImageData(0,0,im.width,im.height).data,x=c.getContext('2d');x.fillStyle='#fff1a8';
 for(let y=0;y<im.height;y++)for(let X=0;X<im.width;X++)if(d[(y*im.width+X)*4+3]>0)x.fillRect(X,y,5,5);BRI.set(im,c);return c}
function escenaJuegoPx(cont,H,est){armaEscena(H);const e=H.esc||PXCONF[H.id]||PXCONF.observatorio,ES=ESCENAS[H.id]||ESCENAS.observatorio,pjs=e.pj||(PXCONF[H.id]||{}).pj;
 if(!cont.querySelector('canvas.px')){cont.innerHTML=`<div class="px-marco"><canvas class="px" width="${PXW}" height="${PXH}" role="img"></canvas><div class="px-capa"></div></div>`;}
 const cv=cont.querySelector('canvas.px'),capa=cont.querySelector('.px-capa'),x=cv.getContext('2d');x.imageSmoothingEnabled=false;
 const fondo=document.createElement('canvas');fondo.width=PXW;fondo.height=PXH;cieloPx(fondo.getContext('2d'),PASTEL(e.cielo[0]),PASTEL(e.cielo[1]));
 const n=est.objs.length;const pos=k=>{const[l,t]=LUG[k%LUG.length];const im=iconoPx(est.objs[k].ic);return{x:l-Math.round(im.width/2),y:t==='s'?SUELO-im.height+1:REPISA-im.height,im,cx:l,top:t==='s'?SUELO-im.height:REPISA-im.height}};
 const etiquetas=()=>{const k=est.i;capa.innerHTML=est.objs.map((o,j)=>{const p=pos(j);return `<button type="button" class="px-obj${j<est.i?' ok':j===k?' meta':''}" data-obj="${j}" style="left:${(p.cx/PXW*100).toFixed(2)}%;top:${((p.top+p.im.height/2)/PXH*100).toFixed(2)}%" aria-label="${esc(o.n)}${j<est.i?', abierto':j===k?', el que toca':', cerrado'}"></button>`}).join('')+`<p class="px-etq">${k<n?'Ahora: '+esc(est.objs[k].n):est.abierto?'¡Puerta abierta!':'Ahora: la puerta final'}</p>`};
 etiquetas();cont._etq=etiquetas;
 const t0=performance.now();
 const pinta=now=>{if(!document.body.contains(cv))return;const tt=now-t0;x.drawImage(fondo,0,0);(e.deco||[]).forEach(d=>PDECO[d]&&PDECO[d](x,tt));
  if(e.suelo){rect(x,e.suelo,0,SUELO,PXW,PXH-SUELO);rect(x,mezcla(e.suelo,'#ffffff',.12),0,SUELO,PXW,1)}else rect(x,'#00000033',0,SUELO,PXW,PXH-SUELO);
  /* repisa para los objetos de arriba */
  rect(x,'#6b4630',1,REPISA,84,3);rect(x,CONTORNO,1,REPISA+3,84,1);[6,42,78].forEach(a=>{rect(x,'#4a2f20',a,REPISA+4,2,4);rect(x,'#4a2f20',a+2,REPISA+4,1,2)});
  est.objs.forEach((o,j)=>{const p=pos(j);if(LUG[j%LUG.length][1]==='s'){rect(x,'#00000040',p.cx-p.im.width/2,SUELO,p.im.width,2)}
   if(j===est.i){x.globalAlpha=.45+.35*Math.abs(Math.sin(tt/400));x.drawImage(halo(p.im),p.x-2,p.y-2);x.globalAlpha=1}x.globalAlpha=j<est.i?.75:1;x.drawImage(p.im,p.x,p.y);x.globalAlpha=1;
   if(j>=est.i)x.drawImage(objeto('candado',false),p.x+p.im.width-9,p.y+p.im.height-12);
   else{const c=[[0,2],[1,3],[2,4],[3,3],[4,2],[5,1],[6,0]];c.forEach(([a,b])=>{rect(x,CONTORNO,p.x+p.im.width-7+a,p.y+b-1,2,3)});c.forEach(([a,b])=>rect(x,'#7fd1a0',p.x+p.im.width-7+a,p.y+b,1,1))}
   if(j===est.i){const b=Math.round(Math.abs(Math.sin(tt/250))*3);const ax=p.cx,ay=p.top-6-b;[[0,0,7],[1,1,5],[2,2,3],[3,3,1]].forEach(([dy,dx,w])=>{rect(x,CONTORNO,ax-dx-1,ay+dy-1,w+2,3);});[[0,0,7],[1,1,5],[2,2,3],[3,3,1]].forEach(([dy,dx,w])=>rect(x,'#f2c14e',ax-dx-3+3-0,ay+dy,w,1))}});
  const fin=est.i>=n,pa=objeto('puerta',est.abierto);rect(x,'#00000040',132,SUELO,28,2);x.drawImage(pa,132,SUELO-pa.height+1);if(!est.abierto)x.drawImage(objeto('candado',false),141,SUELO-34);
  if(fin&&!est.abierto){const b=Math.round(Math.abs(Math.sin(tt/250))*3);[[0,0,7],[1,1,5],[2,2,3],[3,3,1]].forEach(([dy,dx,w])=>{rect(x,CONTORNO,145-dx-1,SUELO-70+dy-1-b,w+2,3)});[[0,0,7],[1,1,5],[2,2,3],[3,3,1]].forEach(([dy,dx,w])=>rect(x,'#f2c14e',145-dx-3,SUELO-70+dy-b,w,1))}
  const cla=persona_c(Math.floor(tt/140)%24===0?'parpadeo':'quieta');rect(x,'#00000040',88,SUELO,15,2);x.drawImage(cla,86,SUELO-cla.height+2-Math.floor(tt/520)%2);DESTELLOS(x,tt,[[30,20],[120,26],[70,12]]);
  if(pjs){const im=figura(pjs,'quieta'),fl=['gato','fantasma','loro'].includes(pjs.tipo)?8+Math.round(Math.sin(tt/300)*2):0;x.save();x.translate(108+im.width,SUELO-im.height+2-fl);x.scale(-1,1);x.drawImage(im,0,0);x.restore()}
  if(e.fx0==='lluvia'||(PXCONF[H.id]||{}).fx0==='lluvia'){for(let k=0;k<40;k++){const X=(k*29+Math.floor(tt/16)*3)%PXW,Y=(k*41+Math.floor(tt/16)*5)%PXH;rect(x,'#bfe3ef55',X,Y,1,3)}}
  requestAnimationFrame(pinta)};requestAnimationFrame(pinta)}

/* letras de 3 × 5 para escribir en pizarras y teclados */
const FT={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001111','x':'000101010101000','+':'000010111010000','=':'000111000111000','?':'111001011000010','-':'000000111000000','·':'000000010000000','!':'010010010000010','/':'001001010100100','a':'000110011101111','b':'100100111101111','n':'000110101101101','√':'001001001101010','.':'000000000000010','(':'010100100100010',')':'010001001001010'};
function pxTexto(x,t,a,b,c){[...t].forEach((ch,k)=>{const f=FT[ch];if(!f)return;[...f].forEach((v,i)=>{if(v==='1')rect(x,c,a+k*4+i%3,b+Math.floor(i/3),1,1)})})}
/* la sala cerrada: la imagen de portada del escape room */
function salaPx(cv){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const fondo=document.createElement('canvas');fondo.width=PXW;fondo.height=PXH;const f=fondo.getContext('2d');
 /* pared con papel a rayas, más oscura arriba */
 for(let y=0;y<72;y++)for(let X=0;X<PXW;X++){const t=y/72,th=BAYER[y%4][X%4]/16,base=(t*3+th)>2.2?'#6a5680':(t*3+th)>1.2?'#5e4a74':'#514066';rect(f,X%12<2?mezcla(base,'#ffffff',.06):base,X,y,1,1)}
 rect(f,'#3a2c44',0,70,PXW,3);rect(f,'#8a7398',0,69,PXW,1);
 for(let y=73;y<PXH;y++)for(let X=0;X<PXW;X++){const fila=Math.floor((y-73)/5),off=fila%2?11:0;rect(f,(X+off)%22===0||(y-73)%5===0?'#6a4632':(y<78?'#9a6e50':'#8a6248'),X,y,1,1)}
 /* estante con libros */
 rect(f,CONTORNO,5,27,38,46);rect(f,'#7a5038',6,28,36,44);[38,52,66].forEach(y=>{rect(f,'#5a3a28',7,y,34,2)});let s=7;const ran=()=>(s=s*16807%2147483647)/2147483647;
 [[29,38],[40,52],[54,66]].forEach(([a,b])=>{let X=8;while(X<39){const w=2+Math.floor(ran()*2),h=b-a-2-Math.floor(ran()*4),c=['#c0506a','#4f86bf','#d9b45a','#6a9a72','#9a6abf','#efe3cf'][Math.floor(ran()*6)];if(X+w>40)break;rect(f,c,X,b-h,w,h);rect(f,mezcla(c,'#000000',.25),X+w-1,b-h,1,h);X+=w+(ran()<.2?2:0)}});
 /* pizarra con una ecuación */
 rect(f,CONTORNO,51,9,52,29);rect(f,'#8a5a3c',52,10,50,27);rect(f,'#2f4a40',54,12,46,23);pxTexto(f,'2x+3=11',57,15,'#e8f0e4');pxTexto(f,'x=?',57,24,'#f2c14e');rect(f,'#e8f0e4',90,33,4,1);
 /* puerta con cadenas */
 rect(f,CONTORNO,117,21,31,52);rect(f,'#8a5a3c',118,22,29,50);rect(f,'#6b4630',121,26,10,18);rect(f,'#6b4630',134,26,10,18);rect(f,'#6b4630',121,48,10,20);rect(f,'#6b4630',134,48,10,20);rect(f,'#a0704c',118,22,1,50);
 for(let k=0;k<26;k++){const a=119+k,b1=30+Math.round(k*1.4),b2=66-Math.round(k*1.4);[[a,b1],[a,b2]].forEach(([p,q])=>{rect(f,k%3===0?'#5a5f6a':'#b9c0ca',p,q,1,2)})}
 /* teclado */
 rect(f,CONTORNO,150,37,9,15);rect(f,'#4a4f5a',151,38,7,13);rect(f,'#1d2a24',152,39,5,4);for(let r=0;r<3;r++)for(let c=0;c<2;c++)rect(f,'#c8ccd4',152+c*3,44+r*2,2,1);
 /* cofre con candado */
 const co=objeto('cofre',false);f.drawImage(co,44,73-co.height+1);f.drawImage(objeto('candado',false),51,73-co.height-6);
 rect(f,'#00000030',46,73,18,2);rect(f,'#00000030',117,73,31,2);
 let t0=performance.now();const pinta=now=>{if(!document.body.contains(cv))return;const tt=now-t0;x.drawImage(fondo,0,0);
  /* lámpara y su luz */
  rect(x,'#2a1d2a',79,0,1,5);rect(x,CONTORNO,74,5,11,4);rect(x,'#d9b45a',75,6,9,2);for(let y=9;y<72;y++){const w=Math.round(4+(y-9)*.45);for(let X=79-w;X<=80+w;X++)if(BAYER[y%4][X%4]<3)rect(x,'#fff3c422',X,y,1,1)}
  /* reloj de pared */
  const rx=26,ry=14;x.drawImage(iconoPx('reloj'),rx-8,ry-8);const a=tt/1000*Math.PI/2;for(let r=1;r<=4;r++)rect(x,'#c0506a',Math.round(rx+Math.sin(a)*r),Math.round(ry-Math.cos(a)*r),1,1);
  /* candado grande que tiembla de a ratos */
  const sac=Math.floor(tt/90)%30<4?(Math.floor(tt/90)%2?1:-1):0,cd=objeto('candado',false);x.save();x.translate(128+sac,42);x.scale(1,1);x.drawImage(cd,0,0);x.restore();
  /* el teclado parpadea */
  if(Math.floor(tt/500)%2)pxTexto(x,'?',153,39,'#7fd1a0');
  /* Clara pensando */
  const cl=persona_c(Math.floor(tt/140)%26===0?'parpadeo':'quieta');rect(x,'#00000040',85,73,15,2);x.drawImage(cl,83,73-cl.height+2);
  const by=10-Math.round(Math.abs(Math.sin(tt/400))*2);rect(x,CONTORNO,98,by,11,10);rect(x,'#fff8ee',99,by+1,9,8);rect(x,'#fff8ee',97,by+10,2,2);rect(x,'#fff8ee',95,by+13,1,1);pxTexto(x,'?',102,by+2,'#c0506a');
  DESTELLOS(x,tt,[[112,18],[60,44],[150,30]]);requestAnimationFrame(pinta)};requestAnimationFrame(pinta)}
/* miniatura fija de cada historia: su cielo, su decorado, Clara y quien la espera */
function miniPx(cv,H){armaEscena(H);const e=H.esc||PXCONF[H.id]||PXCONF.observatorio,pjs=e.pj||(PXCONF[H.id]||{}).pj,x=cv.getContext('2d');x.imageSmoothingEnabled=false;
 cieloPx(x,PASTEL(e.cielo[0]),PASTEL(e.cielo[1]));(e.deco||[]).forEach(d=>{try{PDECO[d]&&PDECO[d](x,1200)}catch(_){}});
 if(e.suelo){rect(x,e.suelo,0,SUELO,PXW,PXH-SUELO);rect(x,mezcla(e.suelo,'#ffffff',.12),0,SUELO,PXW,1)}else rect(x,'#00000033',0,SUELO,PXW,PXH-SUELO);
 const pa=objeto('puerta',false);x.drawImage(pa,132,SUELO-pa.height+1);x.drawImage(objeto('candado',false),140,SUELO-34);
 const cl=persona_c('quieta');rect(x,'#00000040',56,SUELO,15,2);x.drawImage(cl,54,SUELO-cl.height+2);
 if(pjs){const im=figura(pjs,'quieta'),fl=['gato','fantasma','loro'].includes(pjs.tipo)?8:0;x.save();x.translate(92+im.width,SUELO-im.height+2-fl);x.scale(-1,1);x.drawImage(im,0,0);x.restore()}}
/* la oficina del detective: Clara con sombrero revisa una hoja con lupa */
function detectivePx(cv){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const W=cv.width,Hh=cv.height,cla=persona(Object.assign({},CLARA,{sombrero:'cazador'}),'quieta');
 const fondo=document.createElement('canvas');fondo.width=W;fondo.height=Hh;const f=fondo.getContext('2d');
 for(let y=0;y<Hh;y++)for(let X=0;X<W;X++){const th=BAYER[y%4][X%4]/16;rect(f,(y/Hh*2+th)>1.4?'#3e5a6a':'#35505f',X,y,1,1)}
 rect(f,CONTORNO,104,6,30,22);rect(f,'#e8dcc4',105,7,28,20);[[108,10,16],[108,14,20],[108,18,12],[108,22,18]].forEach(([a,b,w])=>rect(f,'#8a7a6a',a,b,w,1));rect(f,'#c0506a',126,17,5,1);rect(f,'#c0506a',126,19,5,1);
 rect(f,'#7a5038',0,46,W,Hh-46);rect(f,'#9a6e50',0,46,W,2);rect(f,'#5a3a28',0,Hh-2,W,2);
 rect(f,CONTORNO,34,36,40,12);rect(f,'#fff8ee',35,37,38,10);[[38,39,20],[38,42,28],[38,45,14]].forEach(([a,b,w])=>rect(f,'#7a6a80',a,b,w,1));rect(f,'#c0506a',60,44,8,2);
 rect(f,CONTORNO,10,38,8,10);rect(f,'#d9b45a',11,39,6,8);rect(f,'#efe3cf',12,36,1,3);
 const t0=performance.now();const pinta=now=>{if(!document.body.contains(cv))return;const tt=now-t0;x.drawImage(fondo,0,0);
  x.drawImage(cla,78,Hh-cla.height+14);
  const lx=Math.round(46+Math.sin(tt/900)*12),ly=40+Math.round(Math.cos(tt/700)*2);for(let a=0;a<6.3;a+=.18){rect(x,'#5a3a28',Math.round(lx+Math.cos(a)*5),Math.round(ly+Math.sin(a)*5),1,1)}for(let y=-4;y<=4;y++)for(let X=-4;X<=4;X++)if(X*X+y*y<=16&&BAYER[(y+8)%4][(X+8)%4]<5)rect(x,'#bfe3ef66',lx+X,ly+y,1,1);for(let k=0;k<5;k++)rect(x,'#5a3a28',lx+4+k,ly+4+k,2,2);
  requestAnimationFrame(pinta)};requestAnimationFrame(pinta)}
/* sala de clases: Clara anota en la pizarra (cabecera de olimpiada y demostraciones) */
function pizarraPx(cv,lineas,color){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const W=cv.width,Hh=cv.height,f=document.createElement('canvas');f.width=W;f.height=Hh;const g=f.getContext('2d');
 for(let y=0;y<Hh;y++)for(let X=0;X<W;X++){const th=BAYER[y%4][X%4]/16;rect(g,(y/Hh*2+th)>1.3?(color||'#6a5680'):mezcla(color||'#6a5680','#000000',.12),X,y,1,1)}
 rect(g,'#3a2c44',0,Hh-4,W,4);rect(g,CONTORNO,14,6,84,40);rect(g,'#8a5a3c',15,7,82,38);rect(g,'#2f4a40',17,9,78,34);lineas.forEach((t,k)=>pxTexto(g,t,21,12+k*8,k===lineas.length-1?'#f2c14e':'#e8f0e4'));rect(g,'#e8f0e4',84,42,5,1);
 const t0=performance.now();const pinta=now=>{if(!document.body.contains(cv))return;const tt=now-t0;x.drawImage(f,0,0);const cl=persona_c(Math.floor(tt/1600)%3===0?'alegre':Math.floor(tt/140)%26===0?'parpadeo':'quieta');x.drawImage(cl,108,Hh-cl.height+16);DESTELLOS(x,tt,[[140,10],[102,20]]);requestAnimationFrame(pinta)};requestAnimationFrame(pinta)}
window.addEventListener('hashchange',()=>{try{if(document.fullscreenElement&&!/\/escape\/juego/.test(location.hash))document.exitFullscreen().catch(()=>{})}catch(_){}});
/* ---------- Sonidos suaves (sintetizados, sin archivos) y logros ---------- */
let AUD=null;const NOTAS={clic:[[880,.04]],abre:[[523,.07],[659,.07],[784,.13]],mal:[[233,.09],[196,.14]],escape:[[523,.09],[659,.09],[784,.09],[1047,.09],[784,.07],[1047,.28]],logro:[[784,.07],[988,.07],[1319,.22]],pista:[[660,.06],[880,.08]]};
function sonido(t){if(R.sonido===false||!NOTAS[t])return;try{AUD=AUD||new(window.AudioContext||window.webkitAudioContext)();if(AUD.state==='suspended')AUD.resume();let at=AUD.currentTime+.01;
 NOTAS[t].forEach(([f,d])=>{const o=AUD.createOscillator(),g=AUD.createGain();o.type=t==='mal'?'triangle':'square';o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(t==='clic'?.025:.045,at+.01);g.gain.exponentialRampToValueAtTime(.0005,at+d);o.connect(g).connect(AUD.destination);o.start(at);o.stop(at+d+.02);at+=d*.9})}catch(_){}}
const sonBtn=()=>`<button type="button" class="son-btn" data-sonido aria-pressed="${R.sonido!==false}" aria-label="Sonido ${R.sonido!==false?'activado':'apagado'}" title="Sonido"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 8h3l4-3v10l-4-3H3z" fill="currentColor"/>${R.sonido!==false?'<path d="M13 7c1.2 1.6 1.2 4.4 0 6M15.5 5c2.2 2.8 2.2 7.2 0 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>':'<path d="M13 7l5 6M18 7l-5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'}</svg></button>`;
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-sonido]');if(!b)return;R.sonido=R.sonido===false;saveR();document.querySelectorAll('[data-sonido]').forEach(x=>x.outerHTML=sonBtn());sonido('clic')});
const MEDALLAS=[
 ['fuga1','Primera fuga','Escapar de una historia',e=>Object.keys(e.esc||{}).length>=1],
 ['fuga5',g('Exploradora','Explorador','Cinco fugas'),'Escapar de 5 historias distintas',e=>Object.keys(e.esc||{}).length>=5],
 ['hist3','Las tres de la historia','El observatorio, la biblioteca y la máquina',e=>['observatorio','biblioteca','maquina'].every(k=>(e.esc||{})[k])],
 ['lit10',g('Lectora','Lector','Diez lecturas'),'Escapar de 10 historias de la literatura',e=>Object.keys(e.esc||{}).filter(k=>!['observatorio','biblioteca','maquina'].includes(k)).length>=10],
 ['todas','Biblioteca completa','Escapar de las 23 historias',e=>Object.keys(e.esc||{}).length>=23],
 ['tres','Sin ayuda','Tres estrellas: sin pistas ni errores',e=>Object.values(e.esc||{}).some(v=>v.est>=3)],
 ['reloj','Contra el reloj','Escapar antes de que se acabe el reloj',e=>!!e.relojOk],
 ['det10','Ojo de detective','Resolver 10 casos del detective',e=>(e.det||0)>=10],
 ['det50',g('Inspectora','Inspector','Cincuenta casos'),'Resolver 50 casos del detective',e=>(e.det||0)>=50],
 ['ol5',g('Olímpica','Olímpico','Olimpiada'),'Resolver 5 problemas de olimpiada',e=>Object.keys(e.ol||{}).length>=5],
 ['ol20','Medalla de oro','Resolver los 20 problemas de olimpiada',e=>Object.keys(e.ol||{}).length>=20],
 ['qed','Q.E.D.','Ordenar 3 demostraciones',e=>Object.keys(e.pz||{}).length>=3]];
function medallaPx(cv,ok,k){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,cv.width,cv.height);const R2=rejilla(18,24),cs=[['#c0506a','#4f86bf'],['#6a9a72','#d9b45a'],['#9a6abf','#c0506a']][k%3];
 for(let y=0;y<9;y++){R2.fila(y,3+Math.floor(y/3),6+Math.floor(y/3),ok?cs[0]:'#b9b2c0');R2.fila(y,11-Math.floor(y/3),14-Math.floor(y/3),ok?cs[1]:'#cfc9d6')}
 R2.circulo(8,15,7,ok?'#e8b84a':'#c9c3cf');R2.circulo(8,15,5,ok?'#f6d77a':'#dcd7e1');if(ok){[[8,11],[7,13],[8,13],[9,13],[5,14],[6,14],[7,14],[8,14],[9,14],[10,14],[11,14],[6,15],[7,15],[8,15],[9,15],[10,15],[6,16],[7,16],[9,16],[10,16],[6,17],[10,17]].forEach(([a,b])=>R2.set(a,b,'#c98a2a'))}else{R2.caja(6,14,5,4,'#a9a2b2');R2.fila(12,7,9,'#a9a2b2');R2.set(6,13,'#a9a2b2');R2.set(10,13,'#a9a2b2')}
 x.drawImage(pintaRejilla(R2),0,0)}
function avisoLogro(L){sonido('logro');let t=document.querySelector('.logro-toast');if(!t){t=document.createElement('div');t.className='logro-toast';t.setAttribute('role','status');document.body.appendChild(t)}
 t.innerHTML=`<canvas width="20" height="26" class="px"></canvas><span><small>Logro nuevo</small><b>${esc(L[1])}</b></span>`;medallaPx(t.querySelector('canvas'),true,MEDALLAS.indexOf(L));t.classList.remove('ve');void t.offsetWidth;t.classList.add('ve');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('ve'),3600)}
window.TDHLogros=()=>{if(!MATE||!R.estudio)return;const e=R.estudio;e.logros=e.logros||{};const nuevos=MEDALLAS.filter(L=>!e.logros[L[0]]&&(()=>{try{return L[3](e)}catch(_){return false}})());if(!nuevos.length)return;nuevos.forEach(L=>e.logros[L[0]]=today());store(REG,R);avisoLogro(nuevos[nuevos.length-1])};
/* ---------- Presentaciones en pixel art: lienzo de 160 × 100 escalado sin suavizar ---------- */
const PXW=160,PXH=100,SUELO=86;
const hex=c=>{c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const mezcla=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
/* sprites: cada letra es un color de su paleta; el punto es transparente */
const SP={
 clara:{p:{h:'#4a2c22',s:'#f0c49c',e:'#2a2433',r:'#d0546e',R:'#9c3a55',w:'#fff4e0',b:'#6f8fae',B:'#4f6a85',p:'#3b3245',k:'#1d1622',m:'#e48aa0'},
  f:{quieta:["....hhhhh...","..hhhhhhhh..",".hhhhssssh..","hh.hssssss..","h..hsssess..","h...ssmsss..","h....sss....","...rrwwrr...","..brrrrrrr..","..bBrrrrrrs.","..bBrrrrr...","..bBrrrrr...","...RRRRRR...","...pppppp...","...pp..pp...","...pp..pp...","..kkk..kkk.."],
     paso1:["....hhhhh...","..hhhhhhhh..",".hhhhssssh..","hh.hssssss..","h..hsssess..","h...ssmsss..","h....sss....","...rrwwrr...","..brrrrrrr..","..bBrrrrrrs.","..bBrrrrr...","..bBrrrrr...","...RRRRRR...","...pppppp...","..pp....pp..",".pp......pp.",".kk......kk."],
     paso2:["....hhhhh...","..hhhhhhhh..",".hhhhssssh..","hh.hssssss..","h..hsssess..","h...ssmsss..","h....sss....","...rrwwrr...","..brrrrrrr..","..bBrrrrrrs.","..bBrrrrr...","..bBrrrrr...","...RRRRRR...","....pppp....","....pppp....","....pp.pp...","...kkk.kkk.."],
     alegre:["........s...","....hhhhs...","..hhhhhhhh..",".hhhhssssh..","hh.hssssss..","h..hsssess..","h...sswwss..","h....sss....","...rrwwrr...","..brrrrrrr..","..bBrrrrr...","..bBrrrrr...","...RRRRRR...","...pppppp...","...pp..pp...","...pp..pp...","..kkk..kkk.."]}},
 conde:{p:{h:'#1d1622',s:'#ece6f4',e:'#2a2433',c:'#1d1622',C:'#8e2433',w:'#ffffff',p:'#2a2433',k:'#120d16',m:'#e48aa0',f:'#ffffff'},
  f:{quieta:["....hhhh....","...hhhhhh...","...h.hhhh...","...ssssss...","...esssess..","...mssssm...","....sffs....","..CCwwwwCC..",".CCccccccCC.","CCcccccccsCC","CCcccccccCC.","CCcccccccCC.","CCcccccccCC.",".CCppppppCC.","..CppppppC..","...pp..pp...","..kkk..kkk.."]}},
 criatura:{p:{h:'#2f2a36',s:'#a9c4a2',S:'#7f9c79',e:'#2a2433',c:'#7b5a3a',C:'#5e4330',P:'#c8963e',Q:'#6f8fae',p:'#3b3245',k:'#1d1622',m:'#e48aa0'},
  f:{quieta:["...hhhhhhh....","..hhhhhhhhh...","..hsssssssh...","..sSsssssss...","..sseesseess..","..smsssssmss..","...sswwwss....","....sssss.....","..cccccccccc..",".ccPPcccccccc.","sccPPcccccQQcs","sccccccccQQccs","sccccccccccccs",".cccccccccccc.","..cccccccccc..","...pppppppp...","...ppp..ppp...","...ppp..ppp...","..kkkk..kkkk.."]}},
 gato:{p:{P:'#a07ab8',Q:'#7a5a92',Y:'#f2c14e',k:'#2a2433',w:'#ffffff'},
  f:{quieta:[".P..........P.",".PP........PP.",".PPPPPPPPPPPP.","PPPkYPPPPYkPPP","PPPPPPPPPPPPPP","PQPPPPPPPPPPQP","PPwwwwwwwwwwPP","PPPwkwkwkwwPPP",".PPPPPPPPPPPP.","..QPPPPPPPPQ..","..PP......PP.."]}},
 loro:{p:{G:'#4f9a6b',g:'#3a7a52',R:'#e0603a',Y:'#f2c14e',k:'#2a2433',B:'#3c7fa8'},
  f:{quieta:["..RRRR..","YYRkRR..","YRRRRR..","..RRRG..","..GGGGG.","..GgGGG.","..GgGGG.","..GGGgG.","...GGG..","...BBB..","...B.B..","..BB.BB."]}},
 fantasma:{p:{W:'#f4f1fb',w:'#d9d2ea',k:'#2a2433',m:'#e48aa0'},
  f:{quieta:["....WWWW....","..WWWWWWWW..",".WWWWWWWWWW.",".WWkWWWWkWW.",".WmWWWWWWmW.",".WWWWkkWWWW.","WWWWWWWWWWWW","WWWWWWWWWWWw","WWWWWWWWWWWw","WWWWWWWWWWWw","WwWWWwWWWwWw","W.WW.WWW.WW.","....W...W..."]}},
 humano:{p:{h:'#3b3245',s:'#f0c49c',e:'#2a2433',b:'#3b3245',c:'#3c7fa8',C:'#2a5f86',p:'#2a2433',k:'#1d1622',m:'#e48aa0'},
  f:{quieta:["....hhhh....","...hhhhhh...","...hsssss...","...sesssse..","...msssssm..","...ssbbss...","....bbbb....","...cccccc...","..cccccccc..","..sccCcccs..","...ccCccc...","...ccCccc...","...cccccc...","...pppppp...","...pp..pp...","...pp..pp...","..kkk..kkk.."]}},
 puerta:{p:{d:'#8a5a3c',D:'#6b4630',k:'#2a2433',y:'#f2c14e',a:'#5e3b26'},f:{cerrada:["..kkkkkk..",".kddddddk.","kddDddDddk","kddDddDddk","kddDddDddk","kddDddDddk","kddDddDddk","kddDddDydk","kddDddDydk","kddDddDddk","kddDddDddk","kddDddDddk","kddDddDddk","kddDddDddk","kddDddDddk","kkkkkkkkkk"],
  abierta:["..kkkkkk..",".kYYYYYYk.","kYYYYYYYYk","kYYYYYYYYk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kYYYYYYYdk","kkkkkkkkkk"]},p2:{Y:'#fff3c4'}},
 cofre:{p:{d:'#b07a3a',D:'#7b5a3a',y:'#c8963e',k:'#2a2433'},f:{cerrada:[".kkkkkkkk.","kddyddyddk","kkkkkkkkkk","kDDyDDyDDk","kDDyDDyDDk","kkkkkkkkkk"]}},
 candado:{p:{y:'#f2c14e',Y:'#c8963e',k:'#2a2433'},f:{cerrada:[".kkk.","k...k","kyyyk","kykyk","kYYYk"],abierta:[".kkk.","....k","kyyyk","kykyk","kYYYk"]}}
};
const SPC={};
function sprite(n,fr,pal){const k=n+'|'+fr+'|'+JSON.stringify(pal||{});if(SPC[k])return SPC[k];const S=SP[n],rows=S.f[fr]||S.f.quieta||S.f.cerrada,P=Object.assign({},S.p,S.p2||{},pal||{});
 const c=document.createElement('canvas');c.width=Math.max(...rows.map(r=>r.length));c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&P[ch]){x.fillStyle=P[ch];x.fillRect(i,j,1,1)}}));return SPC[k]=c}
const SOMB={copa:["....KKKK....","....KKKK....","....KKKK....","..KKKKKKKK.."],cazador:["....TTTT....","..TTTTTTTT.."],yelmo:["....YYYY....","..YYYYYYYY.."],bacia:["...YYYYYY...","..YYYYYYYY.."],corona:["...Y.Y.Y....","...YYYYY...."],cuernos:["..W......W..","..WW....WW..","...W....W..."],capitan:["...NNNNNN...","..NNNNYNNN..","..KKK......."],nemes:["...BBBBBB...","..BYYYYYYB.."],turbante:["....WWWW....","...WWRWWW...","..WWWWWWWW.."],pirata:["..KKKKKKKK..","...KKWKKK..."],ninguno:[]};
function personaje(spec){if(!spec)return null;if(spec.tipo&&SP[spec.tipo])return{img:sprite(spec.tipo,'quieta'),h:SP[spec.tipo].f.quieta.length,tipo:spec.tipo};
 const pal={h:spec.pelo||'#3b3245',c:spec.ropa||'#3c7fa8',C:mezcla(spec.ropa||'#3c7fa8','#000000',.25),s:spec.piel||'#f0c49c',b:spec.barba||(spec.piel||'#f0c49c')};
 const base=sprite('humano','quieta',pal),hat=SOMB[spec.sombrero||'ninguno']||[];if(!hat.length)return{img:base,h:base.height};
 const c=document.createElement('canvas');c.width=12;c.height=base.height+hat.length-1;const x=c.getContext('2d');x.drawImage(base,0,hat.length-1);const HP={K:'#1d1622',T:'#a7774a',Y:'#f2c14e',W:'#f4ede1',N:'#1d3a5c',B:'#3c7fa8',R:'#bf4d68'};
 hat.forEach((r,j)=>[...r].forEach((ch,i)=>{if(HP[ch]){x.fillStyle=HP[ch];x.fillRect(i,j,1,1)}}));return{img:c,h:c.height}}
/* fondo: cielo en bandas con trama, astros y siluetas */
function cieloPx(x,c1,c2,bandas=7){for(let y=0;y<PXH;y++)for(let X=0;X<PXW;X+=1){const t=y/(PXH-1)*(bandas-1),b=Math.floor(t),f=t-b,th=BAYER[y%4][X%4]/16;const k=(f>th?b+1:b)/(bandas-1);x.fillStyle=mezcla(c1,c2,Math.min(1,k));x.fillRect(X,y,1,1)}}
function rect(x,c,a,b,w,h){x.fillStyle=c;x.fillRect(a,b,w,h)}
const PDECO={
 estrellas:(x,t)=>{for(let k=0;k<46;k++){const X=(k*37+11)%PXW,Y=(k*53+7)%60;const on=Math.sin(t/400+k*1.7)>-.3;if(on)rect(x,k%5?'#ffffff':'#fff3c4',X,Y,1,1);if(k%11===0&&on){rect(x,'#ffffff88',X-1,Y,3,1);rect(x,'#ffffff88',X,Y-1,1,3)}}},
 luna:x=>{for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(i*i+j*j<=49)rect(x,i*i+j*j>36?'#e9d9a0':(i+j>3?'#e9dba8':'#f6ecc4'),130+i,16+j,1,1);rect(x,'#d8c88e',127,13,2,2);rect(x,'#d8c88e',133,19,2,1)},
 sol:(x,t)=>{for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=i*i+j*j;if(d<=42)rect(x,'#fbe08a',130+i,18+j,1,1);else if(d<=81&&(i+j+Math.floor(t/300))%3===0)rect(x,'#fbe08a88',130+i,18+j,1,1)}},
 nubes:(x,t)=>{[[20,14],[70,8],[110,22]].forEach(([a,b],k)=>{const X=Math.round((a+t/(180+k*60))%(PXW+40))-20;rect(x,'#ffffffdd',X,b,18,3);rect(x,'#ffffffdd',X+4,b-2,9,2);rect(x,'#ffffff99',X+2,b+3,14,1)})},
 mar:(x,t)=>{for(let X=0;X<PXW;X++){const h=Math.round(Math.sin(X/6+t/500)*1.5);rect(x,'#3c7fa8',X,66+h,1,PXH);if((X+Math.floor(t/120))%9===0)rect(x,'#bfe3ef',X,67+h,2,1)}},
 fondoMar:(x,t)=>{for(let k=0;k<14;k++){const X=(k*23)%PXW,Y=PXH-((t/30+k*13)%PXH);rect(x,'#bfe3ef99',X,Y,1,1)}for(let X=0;X<PXW;X+=14){const h=10+(X%5)*2;for(let j=0;j<h;j++)rect(x,'#4f8a5b',X+Math.round(Math.sin(j/3+t/600)*1.5),SUELO-j,1,1)}},
 dunas:x=>{for(let X=0;X<PXW;X++){rect(x,'#e6bd84',X,70+Math.round(Math.sin(X/22)*5),1,PXH);rect(x,'#d4a05e',X,80+Math.round(Math.sin(X/15+1)*3),1,PXH)}},
 cueva:x=>{for(let X=0;X<PXW;X++){const top=Math.round(10+Math.abs(Math.sin(X/9))*6+((X*7)%5));rect(x,'#2a2026',X,0,1,top);if(X%17===4)for(let j=0;j<9;j++)rect(x,'#3d3038',X,top+j,j<5?2:1,1)}for(let y=0;y<PXH;y++){const w=Math.max(0,14-y/6);rect(x,'#2a2026',0,y,w,1);rect(x,'#2a2026',PXW-w,y,w,1)}},
 bosque:x=>{[10,32,128,150].forEach((a,k)=>{for(let j=0;j<30+k*3;j++){const w=Math.floor(j/3);rect(x,'#2f4f3a',a-w,SUELO-30-k*3+j,w*2+1,1)}})},
 ladrillos:x=>{for(let y=0;y<SUELO;y+=6)for(let X=(y/6)%2?-6:0;X<PXW;X+=12){rect(x,'#ffffff0d',X,y,11,5);rect(x,'#00000022',X,y+5,12,1)}},
 estantes:x=>{[14,62,110].forEach(a=>{rect(x,'#6b4630',a,14,36,58);for(let r=0;r<3;r++){rect(x,'#4a2f20',a+2,16+r*19,32,16);for(let b=0;b<10;b++)rect(x,['#bf4d68','#6f8fae','#7fa37a','#c8963e','#8a4a7c'][(b+r)%5],a+3+b*3,19+r*19+(b%3),2,13-(b%3))}})},
 molinos:(x,t)=>{[[44,40],[118,46]].forEach(([a,b],k)=>{for(let j=0;j<SUELO-b;j++){const w=3+Math.floor(j/8);rect(x,'#efe3c8',a-w,b+j,w*2,1)}rect(x,'#8a5a3c',a-4,b-3,8,3);const ang=t/(k?500:420);for(let r=0;r<4;r++){const A=ang+r*Math.PI/2;for(let L=2;L<20;L++)rect(x,L%3?'#f4ede1':'#8a5a3c',Math.round(a+Math.cos(A)*L),Math.round(b+Math.sin(A)*L),2,2)}})},
 barco:x=>{for(let y=0;y<14;y++)rect(x,'#6b4630',8+y,58+y,PXW-16-y*2,1);rect(x,'#5c4a37',78,8,2,50);for(let y=0;y<34;y++)rect(x,'#f4ede1',80,12+y,Math.round(Math.sin(y/34*Math.PI)*18),1)},
 columnas:x=>{[10,52,108,150].forEach(a=>{rect(x,'#efe6d4',a-3,14,7,SUELO-14);rect(x,'#d8ccb3',a+2,14,1,SUELO-14);rect(x,'#e3d7bf',a-5,10,11,4)});rect(x,'#e3d7bf',0,6,PXW,4)},
 laberinto:x=>{for(let k=0;k<5;k++){const a=8+k*10,b=6+k*6;rect(x,'#b9ab8f',a,b,PXW-a*2,2);rect(x,'#b9ab8f',a,b,2,60-k*12);rect(x,'#b9ab8f',PXW-a-2,b+8,2,52-k*12)}},
 castillo:x=>{const c='#2a1b36';rect(x,c,46,30,68,SUELO-30);for(let a=46;a<114;a+=6)rect(x,c,a,26,4,4);rect(x,c,70,14,20,16);for(let j=0;j<10;j++)rect(x,c,80-j,4+j,j*2+1,1);[[54,40],[100,40],[78,20],[60,58],[96,58]].forEach(([a,b],k)=>{rect(x,'#f2c14e',a,b,3,5);rect(x,'#fff3c4',a+1,b+1,1,2)})},
 observatorio:x=>{rect(x,'#2e3550',52,40,56,SUELO-40);for(let j=0;j<20;j++){const w=Math.round(Math.sqrt(400-(20-j)*(20-j))*1.4);rect(x,'#3c4566',80-w,20+j,w*2,1)}rect(x,'#141a2e',77,18,6,22);for(let L=0;L<24;L++)rect(x,'#cfd6de',82+L,30-Math.round(L*.65),3,2)},
 ciudad:x=>{let X=0,k=0;while(X<PXW){const w=10+(k*7)%9,h=16+(k*13)%26;rect(x,'#2c2f45',X,SUELO-h,w,h);for(let j=SUELO-h+3;j<SUELO-3;j+=5)for(let i=X+2;i<X+w-2;i+=4)if((i+j+k)%3===0)rect(x,'#f2c14e',i,j,2,2);X+=w+1;k++}},
 islaFlotante:x=>{for(let j=0;j<16;j++)rect(x,'#9aa3ad',30+j*2,30+j,100-j*4,1);rect(x,'#7fa37a',30,28,100,3);[[50,20],[80,16],[110,20]].forEach(([a,b])=>{rect(x,'#efe3c8',a,b,8,8);rect(x,'#bf4d68',a-1,b-3,10,3)})},
 telon:x=>{for(let y=0;y<PXH;y++){const w=24-Math.round(Math.sin(y/PXH*Math.PI)*8);rect(x,'#8a1f2b',0,y,w,1);rect(x,'#8a1f2b',PXW-w,y,w,1);rect(x,'#a8323d',w-3,y,2,1);rect(x,'#a8323d',PXW-w+1,y,2,1)}rect(x,'#a8323d',0,0,PXW,6);rect(x,'#c8963e',66,10,28,3);for(let k=0;k<6;k++)rect(x,'#fff3c4',68+k*5,14,2,2)},
 palmeras:(x,t)=>{[[16,40],[146,36]].forEach(([a,b])=>{for(let j=b;j<SUELO;j++)rect(x,'#8a5a3c',a+Math.round(Math.sin(j/8)*2),j,2,1);for(let r=0;r<5;r++){const A=-2.6+r*0.6+Math.sin(t/700)*.05;for(let L=0;L<14;L++)rect(x,'#4f8a5b',Math.round(a+Math.cos(A)*L),Math.round(b+Math.sin(A)*L*.6+L*L*.03),2,1)}})},
 baldosas:x=>{for(let y=60;y<PXH;y++){const w=Math.round((y-60)*1.2)+6;rect(x,(y%4)?'#f2c14e':'#c8963e',80-w,y,w*2,1)}for(let j=0;j<22;j++)rect(x,'#4f9a6b',66+(j%3)*10,38+j,6+(j%2)*2,1);rect(x,'#4f9a6b',64,52,32,8);rect(x,'#7fd1a0',76,30,4,22)},
 volcan:x=>{for(let j=0;j<60;j++)rect(x,'#4a3b3a',80-j-6,26+j,j*2+12,1);rect(x,'#e0603a',74,26,12,2)},
 niebla:(x,t)=>{for(let k=0;k<3;k++){const y=62+k*7,X=Math.round(Math.sin(t/2000+k)*14)-10;rect(x,'#ffffff22',X,y,PXW+20,3)}},
 escritorio:x=>{rect(x,'#6b4630',70,66,50,4);rect(x,'#6b4630',72,70,3,16);rect(x,'#6b4630',115,70,3,16)},
 fogata:(x,t)=>{rect(x,'#6b4630',74,SUELO-2,12,2);const f=Math.floor(t/120)%3;rect(x,'#e0603a',77,SUELO-8+f,6,6-f);rect(x,'#f2c14e',79,SUELO-6+f,2,4-f)},
 reloj:x=>{rect(x,'#5c4a37',72,10,16,SUELO-10);rect(x,'#f4ede1',75,14,10,10);rect(x,'#2a2433',79,16,1,5);rect(x,'#2a2433',79,20,4,1)},
 engranajes:(x,t)=>{[[26,26,10],[48,16,6],[130,30,12],[112,12,6]].forEach(([a,b,r],k)=>{const A=t/(k%2?-700:600);for(let q=0;q<10;q++){const B=A+q*Math.PI/5;rect(x,'#8c6a45',Math.round(a+Math.cos(B)*r)-1,Math.round(b+Math.sin(B)*r)-1,3,3)}for(let j=-r+2;j<=r-2;j++)for(let i=-r+2;i<=r-2;i++)if(i*i+j*j<(r-2)*(r-2))rect(x,(i*i+j*j<9)?'#3b2f24':'#5c4a37',a+i,b+j,1,1)})},
 maquina:x=>{rect(x,'#6b5a46',52,40,56,SUELO-40);rect(x,'#2a2433',52,40,56,1);for(let k=0;k<5;k++){rect(x,'#d9cfb8',56+k*10,46,7,22);for(let j=0;j<4;j++)rect(x,'#2a2433',58+k*10,49+j*5,2,2)}},
 ventana:(x,t)=>{rect(x,'#5c4a37',122,8,28,22);rect(x,'#101830',124,10,24,18);rect(x,'#5c4a37',135,10,2,18);rect(x,'#5c4a37',124,18,24,2)},
 frascos:x=>{rect(x,'#6b4630',42,40,40,2);['#7fd1a0','#e48aa0','#6f8fd8','#f2c14e'].forEach((c,k)=>{rect(x,c,46+k*9,32,5,8);rect(x,'#2a2433',47+k*9,29,3,3)})},
 bobina:(x,t)=>{rect(x,'#9aa3ad',22,40,2,SUELO-40);for(let k=0;k<5;k++)rect(x,'#c8963e',17,44+k*7,12,2);rect(x,'#c8d6e8',20,36,6,5)}
};
const PXCONF={observatorio:{cielo:['#0d1b3e','#47306a'],deco:['estrellas','luna','observatorio'],suelo:'#141a2e',fx:'fugaz'},
 biblioteca:{cielo:['#fbe9c9','#e6bd84'],deco:['columnas','estantes'],suelo:'#c4935a',fx0:'remolino',fx:'destello'},
 maquina:{cielo:['#2d3b3a','#4a3b2e'],deco:['engranajes','maquina'],suelo:'#2a211a',fx:'chispas'},
 castillo:{cielo:['#1b1030','#4a2a5a'],deco:['estrellas','luna','castillo'],suelo:'#160d1e',fx0:'lluvia',fx:'rayo',fx2:'murcielagos',pj:{tipo:'conde'}},
 laboratorio:{cielo:['#22262e','#3a3340'],deco:['ladrillos','ventana','frascos','bobina'],suelo:'#1d1a20',fx0:'lluvia',fx:'rayo',fx2:'chispas',pj:{tipo:'criatura'}}};
const DIA={'#0d1b3e':'#8fc4ff','#1b1030':'#ffb38a','#22262e':'#8fa4c4','#1b2238':'#ffc89a','#2a2026':'#6b5a50','#3a1f2e':'#7fb4d8','#2a1420':'#5a2a40','#0f3550':'#4fa8d8','#3a2426':'#8a6a5a','#5a6270':'#c4d4e4','#3a2b4a':'#f2c890','#2d3b3a':'#6a8a80'};
const DESPEDIDA={observatorio:'¡Miren! El cielo se despejó justo a tiempo.',biblioteca:'Hipatia estaría orgullosa: ningún pergamino se perdió.',maquina:'La máquina se detuvo. Ada lo habría calculado igual.',castillo:'¡Bravo! Vuelvan cuando quieran: siempre tengo acertijos.',laboratorio:'¡Ya sé resolver! Gracias, Clara.',alicia:'Me voy por la cola. ¡Hasta la próxima!',minotauro:'¡Por fin sé salir! Gracias por la compañía.',esfinge:'Bien resuelto. El camino a Tebas es suyo.',alibaba:'Ahora sí: ¡ábrete, sésamo!',nautilus:'Subimos a la superficie. Buen viaje, Clara.',centro:'¡La salida estaba donde decían los números!',ochenta:'Justo a tiempo. Ni un minuto de más.',isla:'¡Piezas de a ocho! ¡Piezas de a ocho!',holmes:'Caso cerrado. Usted tiene talento.',quijote:'¡Vencimos a los gigantes, Sancho!',moby:'La ballena nos saluda desde lejos.',oz:'No hay lugar como el hogar… y el camino ya está abierto.',pinocho:'¡El tiburón bostezó! ¡Afuera!',laputa:'¿Eh? ¿Ya se van? Qué buena ecuación…',opera:'Que suene la orquesta: ¡salieron a tiempo!',hamlet:'Resuelto. Ya puedo descansar en paz.',robinson:'¡Un barco! ¡Nos vieron!',tom:'¡Ahí está el río! Becky, ¡salieron!'};
function cinePx(H,modo,listo,datos){armaEscena(H);const e=H.esc||PXCONF[H.id]||PXCONF.observatorio,C=CINE[H.id]||{pasos:[]},vel=+(window.TDHCineVel||1),pjs=e.pj||(PXCONF[H.id]||{}).pj,pj=pjs?{spec:pjs,vuela:['gato','fantasma','loro'].includes(pjs.tipo)}:null;
 const subs=C.pasos.filter(p=>p.sub).map(p=>p.sub),fx0=e.fx0||(PXCONF[H.id]||{}).fx0,fx=e.fx||(PXCONF[H.id]||{}).fx||'destello',fx2=(PXCONF[H.id]||{}).fx2;
 const intro=modo==='intro',dur=intro?10000:9000;
 V.innerHTML=`<section class="cine esc-${H.id}${intro?'':' outro'}"><div class="esc-barra"><a href="#/estudio/escape" class="esc-salir">← Salir</a><b>${esc(H.t)}</b><button type="button" class="esc-saltar" data-cine-saltar>Saltar ⏭</button></div>
  <div class="cine-escena"><canvas class="px" width="${PXW}" height="${PXH}" role="img" aria-label="${intro?'Presentación':'Final'}: ${esc(H.t)}"></canvas><div class="cine-nota" aria-hidden="true"></div><div class="cine-ban" hidden>¡Escaparon!</div></div>
  <div class="cine-sub" aria-live="polite"></div>
  <div class="cine-titulo" hidden>${intro?`<p class="cine-kick">Escape room matemático</p><h2>${esc(H.t)}</h2><p>${esc(H.lema)}</p><div class="btns"><button type="button" class="btn coral" data-cine-jugar>¡A jugar!</button><button type="button" class="btn ghost" data-cine-otra>Ver de nuevo</button></div>`:`<div class="btns"><button type="button" class="btn coral" data-cine-jugar>Ver resultado</button><button type="button" class="btn ghost" data-cine-otra>Ver de nuevo</button></div>`}</div></section>`;applyEstilo();
 const S=V.querySelector('.cine'),cv=V.querySelector('canvas.px'),x=cv.getContext('2d'),sub=V.querySelector('.cine-sub'),nota=V.querySelector('.cine-nota'),ban=V.querySelector('.cine-ban');x.imageSmoothingEnabled=false;
 const fondoBase=document.createElement('canvas');fondoBase.width=PXW;fondoBase.height=PXH;
 const objs=[[4,'puerta'],[36,'cofre'],[106,'cofre']];let t0=performance.now(),fin=false,raf=0,ultimo='';
 const ev=intro?[[0,subs[0]||'',['camina'].concat(fx0?[fx0]:[])],[2800,subs[1]||'',[fx,'mira'].concat(fx2?[fx2]:[])],[5300,subs[2]||'',['portazo','candados']],[7500,subs[3]||'',pj?['candados','villano','nota']:['candados','nota']]]
  :[[0,'Los candados se abren uno tras otro…',['candados','abre']],[1600,'La última puerta se abre de par en par.',['puerta','candados','abre']],[3000,H.fin||'',['villano','nota','puerta','candados','abre','alegre']],[5600,'Clara sale por la puerta, con su inventario lleno.',['sale','puerta','candados','abre','villano','dia']],[8000,'',['ban','puerta','candados','abre','dia']]];
 const cita=intro?((subs[3]||'').match(/«([^»]+)»/)||[])[1]||'':(DESPEDIDA[H.id]||'¡Lo lograron!');
 const pinta=T=>{const tt=intro?T:T;let estado=[];let sb='';ev.forEach(([at,s,cl])=>{if(tt>=at){estado=cl;sb=s}});
  S.className='cine esc-'+H.id+(intro?'':' outro')+' '+estado.join(' ');if(sb!==ultimo){sub.textContent=sb;ultimo=sb}
  nota.textContent=estado.includes('nota')?cita:'';ban.hidden=!estado.includes('ban');
  /* cielo (de noche a día en el final) */
  const dia=estado.includes('dia')?Math.min(1,(tt-5600)/1500):0;const c1=PASTEL(dia?mezcla(e.cielo[0],DIA[e.cielo[0]]||mezcla(e.cielo[0],'#ffffff',.4),dia):e.cielo[0]),c2=PASTEL(dia?mezcla(e.cielo[1],'#ffe9b8',dia*.6):e.cielo[1]);
  if(fondoBase.k!==c1+c2){cieloPx(fondoBase.getContext('2d'),c1,c2);fondoBase.k=c1+c2}
  x.drawImage(fondoBase,0,0);e.deco.forEach(d=>PDECO[d]&&PDECO[d](x,tt));
  if(e.suelo){rect(x,e.suelo,0,SUELO,PXW,PXH-SUELO);for(let X=0;X<PXW;X+=3)rect(x,mezcla(e.suelo,'#000000',.25),X+((X/3)%2),SUELO+2+(X%4),1,1);rect(x,mezcla(e.suelo,'#ffffff',.12),0,SUELO,PXW,1)}
  /* objetos con candados */
  const candOn=estado.includes('candados');const abre=estado.includes('abre');
  const sombra=(cx,w)=>{rect(x,'#00000040',cx-w,SUELO,w*2,2);rect(x,'#00000026',cx-w+2,SUELO+2,w*2-4,1)};
  objs.forEach(([ox,tipo],k)=>{const im=objeto(tipo,false);sombra(ox+im.width/2,im.width/2);x.drawImage(im,ox,SUELO-im.height+1);if(candOn){const t1=intro?tt-5300-k*180:tt-k*400;if(t1>0||!intro){const caido=abre&&t1>0;const dy=caido?Math.min(16,(t1/60)**1.6):0;x.globalAlpha=caido?Math.max(0,1-t1/900):1;x.drawImage(objeto('candado',caido),ox+(tipo==='puerta'?8:6),SUELO-im.height+(tipo==='puerta'?24:-4)+Math.round(dy)-(intro&&t1<200?Math.round(3*Math.sin(t1/200*Math.PI)):0));x.globalAlpha=1}}});
  const PX0=132,abiertaF=estado.includes('puerta'),pa=objeto('puerta',abiertaF);sombra(PX0+13,13);x.drawImage(pa,PX0,SUELO-pa.height+1);
  if(abiertaF){for(let j=0;j<14;j++)rect(x,'#fff3c41c',PX0-j*2,SUELO-2-Math.round(j*.8),14+j*2,1)}
  else if(candOn&&(!intro||tt>5900))x.drawImage(objeto('candado',false),PX0+8,SUELO-34);
  /* Clara */
  let cx,fr='quieta';if(intro){const p=Math.min(1,tt/2600);cx=Math.round(-18+p*70);if(p<1)fr=Math.floor(tt/150)%2?'paso1':'paso2'}else{cx=52;if(estado.includes('sale')){const p=Math.min(1,(tt-5600)/2000);cx=Math.round(52+p*83);fr=p<1?(Math.floor(tt/150)%2?'paso1':'paso2'):'quieta'}else if(estado.includes('alegre'))fr='alegre'}
  if(fr==='quieta'&&Math.floor(tt/140)%22===0)fr='parpadeo';const cla=persona_c(fr);let cy=SUELO-cla.height+2-(fr==='quieta'||fr==='parpadeo'?Math.floor(tt/520)%2:0);if(intro&&estado.includes('portazo')&&tt<5800)cy-=Math.round(Math.abs(Math.sin((tt-5300)/500*Math.PI))*5);if(!intro&&fr==='alegre')cy-=Math.round(Math.abs(Math.sin(tt/260))*3);
  const visible=!estado.includes('ban');if(visible){let al=1;if(!intro&&estado.includes('sale')){const p=(tt-5600)/2000;al=p>.85?Math.max(0,1-(p-.85)/.15):1}x.globalAlpha=al;sombra(cx+10,7);x.drawImage(cla,cx,cy);x.globalAlpha=1}
  /* personaje de la historia, mirando a Clara */
  if(pj&&estado.includes('villano')){const t1=intro?tt-7500:tt-3000;const s=Math.min(1,Math.max(0,t1/350));const im=figura(pj.spec,!intro&&!pj.spec.tipo?'alegre':'quieta');const w=im.width,h=im.height,vcx=intro?100:30,vx=vcx-Math.round(w/2),flot=pj.vuela?10+Math.round(Math.sin(tt/300)*2):0,vy=SUELO-h+2-flot-(!intro?Math.round(Math.abs(Math.sin(tt/240))*3):0);
   if(s<1){for(let k=0;k<16;k++){const A=k/16*Math.PI*2,r=4+t1/28;rect(x,'#e9e4f1',Math.round(vcx+Math.cos(A)*r),Math.round(SUELO-18+Math.sin(A)*r*.7),2,2)}}
   if(!pj.vuela)sombra(vcx,8);x.globalAlpha=s;if(intro){x.save();x.translate(vx+w,vy);x.scale(-1,1);x.drawImage(im,0,0);x.restore()}else x.drawImage(im,vx,vy);x.globalAlpha=1}
  DESTELLOS(x,tt,[[24,30],[60,22],[118,34],[150,18],[90,44]]);
  /* efectos */
  if(estado.includes('lluvia')||(intro&&fx0==='lluvia')){for(let k=0;k<60;k++){const X=(k*29+Math.floor(tt/16)*3)%PXW,Y=(k*41+Math.floor(tt/16)*5)%PXH;rect(x,'#bfe3ef88',X,Y,1,3)}}
  if(estado.includes('rayo')){const r=tt-2800;if(r<160||(r>260&&r<380)){rect(x,'#ffffffaa',0,0,PXW,PXH);let X=100;for(let y=0;y<46;y+=2){X+=((y*7)%5)-2;rect(x,'#fff6c4',X,y,2,2)}}}
  if(estado.includes('murcielagos')){const r=(tt-2800)/2600;for(let k=0;k<5;k++){const X=Math.round(-10+r*190-k*12),Y=Math.round(20+k*4+Math.sin(tt/90+k)*3),ala=Math.floor(tt/90+k)%2;rect(x,'#1d1622',X,Y,3,2);rect(x,'#1d1622',X-2,Y-(ala?1:-1),2,1);rect(x,'#1d1622',X+3,Y-(ala?1:-1),2,1)}}
  if(estado.includes('chispas')){for(let k=0;k<10;k++){if((Math.floor(tt/80)+k)%3)continue;rect(x,'#f2c14e',70+(k*13)%40,30+(k*17)%30,1,1);rect(x,'#fff3c4',70+(k*13)%40-1,30+(k*17)%30,3,1)}}
  if(estado.includes('fugaz')){const r=(tt-2800)/1400;if(r<1){for(let L=0;L<12;L++)rect(x,L<2?'#ffffff':'#ffffff66',Math.round(20+r*90-L*2),Math.round(8+r*30-L*.7),1,1)}}
  if(estado.includes('remolino')){const r=intro?tt:tt-2800;if(r<3000){for(let k=0;k<40;k++){const A=k*.5+r/200,R=(k%20)*1.2+r/150;rect(x,['#f2c14e','#e48aa0','#ffffff'][k%3],Math.round(80+Math.cos(A)*R),Math.round(50+Math.sin(A)*R*.7),2,2)}}}
  if(estado.includes('destello')||estado.includes('vapor')){const r=tt-2800;if(r<1800){for(let k=0;k<16;k++){const A=k/16*Math.PI*2,R=r/40;rect(x,estado.includes('vapor')?'#ffffff88':'#fff3c4',Math.round(80+Math.cos(A)*R),Math.round(48+Math.sin(A)*R*.6),2,2)}}}
  if(estado.includes('portazo')){const r=tt-5300;if(r<300){rect(x,'#ff3b3b55',0,0,PXW,PXH);cv.style.transform=`translate(${Math.round(Math.sin(r/30)*4)}px,0)`}else cv.style.transform=''}
  if(estado.includes('ban')){for(let k=0;k<40;k++){const X=(k*23)%PXW,Y=Math.round(((tt-8000)/14+k*31)%PXH);rect(x,['#f2c14e','#e48aa0','#7fd1a0','#6f8fd8'][k%4],X,Y,2,2)}}
 };
 const termina=()=>{if(fin)return;fin=true;cancelAnimationFrame(raf);pinta(dur-1);V.querySelector('.cine-titulo').hidden=false;V.querySelector('[data-cine-saltar]').hidden=true;S.classList.add('acabo')};
 const bucle=now=>{if(!document.body.contains(cv)||fin)return;const T=(now-t0)*vel;if(T>=dur){termina();return}pinta(T);raf=requestAnimationFrame(bucle)};
 const corre=()=>{fin=false;t0=performance.now();V.querySelector('.cine-titulo').hidden=true;V.querySelector('[data-cine-saltar]').hidden=false;raf=requestAnimationFrame(bucle)};corre();
 V.onclick=ev2=>{const t=ev2.target;if(t.closest('[data-cine-saltar]')){termina();return}if(t.closest('[data-cine-otra]')){cancelAnimationFrame(raf);corre();return}if(t.closest('[data-cine-jugar]')){cancelAnimationFrame(raf);fin=true;listo()}};V.onsubmit=null}

const EST=()=>{const ob=v=>v&&typeof v==='object'&&!Array.isArray(v);if(!ob(R.estudio))R.estudio={};const e=R.estudio;for(const k of['u','dem','tj','pz','ol','ru','esc','logros'])if(!ob(e[k]))e[k]={};if(!Array.isArray(e.rep))e.rep=[];e.rep=e.rep.filter(ob);if(!Number.isFinite(+e.det))e.det=0;else e.det=+e.det;if(e.escape&&!ob(e.escape))delete e.escape;if(ob(e.tjN)===false)e.tjN={n:0};return e};
let ACT=null;
function nuevoProblema(u,l){ACT={u:u.id,l,p:u.gen(l),int:0,visto:false}}
const menos=s=>esc(s).replace(/(^|[^\w])-(?=\d|√|\()/g,'$1−').replace(/\^\(([^()]{1,14})\)/g,'<sup>$1</sup>').replace(/\^([−-]?[\d.]+|[a-zπ])/g,'<sup>$1</sup>');
/* repaso espaciado: lo que costó vuelve en 1, 3, 7 y 14 días */
const INTERV=[1,3,7,14];
const pendientes=()=>EST().rep.filter(r=>r.d<=today());
function aRepaso(){const e=EST(),u=UNIDADES.find(x=>x.id===ACT.u);if(!u||u.privado||ACT.item)return;if(!e.rep.some(r=>r.p.q===ACT.p.q)){e.rep.push({u:ACT.u,l:ACT.l,p:ACT.p,c:0,d:addDays(today(),1)});if(e.rep.length>80)e.rep.shift();saveR()}}
function califica(bien){if(ACT.calif)return;ACT.calif=true;const it=ACT.item;if(!it){if(!bien)aRepaso();return}
 const e=EST(),k=e.rep.indexOf(it);if(k<0)return;if(bien){it.c++;if(it.c>=INTERV.length)e.rep.splice(k,1);else it.d=addDays(today(),INTERV[it.c])}else{it.c=0;it.d=addDays(today(),1)}saveR()}
function probHTML(rep){const p=ACT.p;return `<div class="pr-card"><p class="pr-q">${menos(p.q).replace(/\n/g,'<br>')}</p>${p.expr?'<p class="note" style="margin:0">Responde con una expresión: por ejemplo 3x^2 − 2cos(x).</p>':''}<form class="pr-in" data-pr>${p.ins.map((l,i)=>`<label>${esc(l)} =<input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-ans="${i}"${p.expr?' class="ancho"':''}></label>`).join('')}<div class="btns"><button class="btn coral" type="submit">Comprobar</button><button type="button" class="btn ghost" data-pr-pista>Pista</button><button type="button" class="btn ghost" data-pr-sol>Ver solución</button><button type="button" class="link" data-pr-otro>${rep?'Siguiente →':'Otro ejercicio →'}</button></div></form><p class="pr-msg" aria-live="polite"></p><div class="pr-pista" hidden><p class="hj-lab">Pista</p><p>${menos(p.pista)}</p></div><div class="pr-sol" hidden><p class="hj-lab">Solución paso a paso</p><ol>${p.pasos.map(s=>`<li>${menos(s)}</li>`).join('')}</ol>${p.graf?`<div class="graf" data-graf="${esc(JSON.stringify(p.graf))}"></div>`:''}</div></div>`}
function muestraSol(){const s=V.querySelector('.pr-card .pr-sol');s.hidden=false;const g=s.querySelector('[data-graf]');if(g&&!g.dataset.ok){g.dataset.ok=1;const [f,d]=JSON.parse(g.dataset.graf);try{grafica(g,[{f:compilar(f),n:'f(x)'},{f:compilar(d),n:ACT.p.ins[0]==='m'?'recta tangente':'f′(x)'}],-3,3)}catch(e){g.remove()}}}
function revisar(form){const p=ACT.p,vals=[...form.querySelectorAll('[data-ans]')].map(i=>i.value.trim()),msg=V.querySelector('.pr-msg');let ok;
 if(p.expr){try{if(vals.some(v=>!v))throw new Error('Escribe una respuesta.');const r=vals.map((v,i)=>iguales(v,p.ans[i]));if(r.some(x=>x.ok===null))throw new Error('No pude evaluar tu expresión: revisa que esté bien escrita.');ok=r.every(x=>x.ok)}catch(e){msg.className='pr-msg mal';msg.textContent=e.message;return}}
 else{let nums;try{nums=vals.map(v=>numero(v))}catch(e){msg.className='pr-msg mal';msg.textContent=e.message;return}
  const cerca=(v,a,s)=>p.mod?Math.abs(v-Math.round(v))<1e-9&&(((Math.round(v)-a)%p.mod)+p.mod)%p.mod===0:Math.abs(v-a)<=Math.max(p.tol||1e-6*(1+Math.abs(a)),decimales(s)>=2?0.5*10**-decimales(s):0);
  if(p.orden===false){ok=nums.length===2&&((cerca(nums[0],p.ans[0],vals[0])&&cerca(nums[1],p.ans[1],vals[1]))||(cerca(nums[0],p.ans[1],vals[0])&&cerca(nums[1],p.ans[0],vals[1])))}else ok=nums.every((v,i)=>cerca(v,p.ans[i],vals[i]))}
 ACT.int++;califica(ok&&!ACT.visto);const e=EST(),u=e.u[ACT.u]=e.u[ACT.u]||{ok:0,racha:0,mejor:0};
 if(ok){if(!ACT.resuelto){ACT.resuelto=true;if(!ACT.visto){u.ok++;u.racha++;u.mejor=Math.max(u.mejor,u.racha)}saveR()}msg.className='pr-msg bien';msg.textContent=ACT.visto?'Correcto. La próxima, intenta sin mirar la solución.':['¡Correcto!','¡Exacto!','Q.E.D.','¡Muy bien!'][ri(0,3)]+(ACT.item?(!EST().rep.includes(ACT.item)?' Este ya lo dominas: sale de la lista.':ACT.item.c>=1?` Vuelve en ${INTERV[ACT.item.c]} días.`:' Vuelve mañana para afianzarlo.'):(u.racha>2&&!ACT.visto?` Llevas ${u.racha} seguidos.`:''));muestraSol();pintaMarcador()}
 else{u.racha=0;saveR();msg.className='pr-msg mal';msg.textContent=ACT.int===1?'Todavía no. Revisa tus cuentas o pide una pista.'+(ACT.item?'':' Lo guardo para repasarlo mañana.'):ACT.int===2?'Casi: mira la pista y vuelve a intentar.':'Revisa la solución paso a paso; con ella el próximo sale.';pintaMarcador()}}
function pintaMarcador(){const el=V.querySelector('.pr-marc');if(!el||!ACT)return;const u=EST().u[ACT.u]||{ok:0,racha:0,mejor:0};el.textContent=`Resueltos: ${u.ok} · Racha: ${u.racha} · Mejor racha: ${u.mejor}`}
/* graficador en SVG, sin bibliotecas */
function pasoLindo(r){const p=10**Math.floor(Math.log10(r)),m=r/p;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*p}
function etiPi(k){if(!k)return'0';const s=k<0?'−':'',a=Math.abs(k);return s+(a%2?(a===1?'π/2':a+'π/2'):(a===2?'π':a/2+'π'))}
function grafica(el,F,x0,x1,conPi){const W=Math.max(260,el.clientWidth||320),H=Math.round(Math.min(420,Math.max(220,W*.62))),M={l:38,r:10,t:10,b:26},N=Math.min(900,W*2);
 const S=F.map(o=>{const P=[];for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N;let y;try{y=o.f(x)}catch(e){y=NaN}P.push([x,y])}return P});
 const ys=S.flat().map(p=>p[1]).filter(Number.isFinite).sort((a,b)=>a-b);if(!ys.length)throw new Error('No pude evaluar la función en ese rango.');
 const q=t=>ys[Math.min(ys.length-1,Math.floor(t*(ys.length-1)))];let lo=q(.03),hi=q(.97);if(hi-lo<1e-9){lo-=1;hi+=1}const pad=(hi-lo)*.12;let y0=lo-pad,y1=hi+pad;
 if(y0>0&&y0<(y1-y0)*.5)y0=-(y1-y0)*.04;if(y1<0&&-y1<(y1-y0)*.5)y1=(y1-y0)*.04;
 const sx=x=>M.l+(x-x0)/(x1-x0)*(W-M.l-M.r),sy=y=>M.t+(y1-y)/(y1-y0)*(H-M.t-M.b);let g='';
 const dy=pasoLindo((y1-y0)/6);for(let v=Math.ceil(y0/dy)*dy;v<=y1;v+=dy){const Y=sy(v).toFixed(1);g+=`<line class="g-grid" x1="${M.l}" x2="${W-M.r}" y1="${Y}" y2="${Y}"/><text class="g-t" x="${M.l-5}" y="${Y}" dy="4" text-anchor="end">${nf(+v.toPrecision(6))}</text>`}
 if(conPi){const k0=Math.ceil(x0/(Math.PI/2)),k1=Math.floor(x1/(Math.PI/2)),pasoK=(k1-k0)>10?2:1;for(let k=k0;k<=k1;k++){if(k%pasoK)continue;const X=sx(k*Math.PI/2).toFixed(1);g+=`<line class="g-grid" x1="${X}" x2="${X}" y1="${M.t}" y2="${H-M.b}"/><text class="g-t" x="${X}" y="${H-8}" text-anchor="middle">${etiPi(k)}</text>`}}
 else{const dx=pasoLindo((x1-x0)/(W<420?5:8));for(let v=Math.ceil(x0/dx)*dx;v<=x1+1e-9;v+=dx){const X=sx(v).toFixed(1);g+=`<line class="g-grid" x1="${X}" x2="${X}" y1="${M.t}" y2="${H-M.b}"/><text class="g-t" x="${X}" y="${H-8}" text-anchor="middle">${nf(+v.toPrecision(6))}</text>`}}
 if(y0<0&&y1>0)g+=`<line class="g-eje" x1="${M.l}" x2="${W-M.r}" y1="${sy(0).toFixed(1)}" y2="${sy(0).toFixed(1)}"/>`;if(x0<0&&x1>0)g+=`<line class="g-eje" x1="${sx(0).toFixed(1)}" x2="${sx(0).toFixed(1)}" y1="${M.t}" y2="${H-M.b}"/>`;
 const R_=y1-y0;S.forEach((P,j)=>{let d='',ant=null;P.forEach(([x,y])=>{const ok=Number.isFinite(y)&&y>y0-2*R_&&y<y1+2*R_;if(!ok){ant=null;return}if(ant!==null&&Math.abs(y-ant)>R_*1.5)ant=null;d+=(ant===null?'M':'L')+sx(x).toFixed(1)+' '+sy(y).toFixed(1);ant=y});g+=`<path class="g-f g${j+1}" d="${d}"/>`});
 const id='c'+Math.random().toString(36).slice(2,8);
 el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Gráfico de ${esc(F.map(o=>o.n).join(' y '))}"><defs><clipPath id="${id}"><rect x="${M.l}" y="${M.t}" width="${W-M.l-M.r}" height="${H-M.t-M.b}"/></clipPath></defs>${g.replace(/<path /g,`<path clip-path="url(#${id})" `)}</svg><p class="g-ley">${F.map((o,j)=>`<span class="g-s g${j+1}"></span>${esc(o.n)}`).join(' ')}</p>`}
function identHTML(){const e=EST();return `<div class="ident-lista">${IDENT.map(d=>`<details class="ident" data-id="${d.id}"><summary><span class="ident-t">${esc(d.txt)}</span><span class="tag">${d.nivel}</span>${e.dem[d.id]?'<span class="ident-ok" aria-label="Demostrada">✓</span>':''}</summary>
 <div class="ident-in"><p>Demuestra que es verdadera para todo x donde ambos lados existen.</p><div class="btns"><button type="button" class="btn ghost" data-id-pista>Pista</button><button type="button" class="btn ghost" data-id-sol>Ver demostración</button><button type="button" class="btn ghost" data-id-num>Comprobar con números</button><button type="button" class="btn ghost" data-id-graf>Ver gráfico</button></div>
 <div class="pr-pista" hidden><p class="hj-lab">Pista</p><p>${esc(d.pista)}</p></div><div class="pr-sol" hidden><p class="hj-lab">Demostración</p><ol>${d.pasos.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div><p class="pr-msg" aria-live="polite"></p><div class="graf" hidden></div>
 <label class="chk"><input type="checkbox" data-id-dem ${e.dem[d.id]?'checked':''}> La demostré en mi cuaderno</label></div></details>`).join('')}</div>
 <div class="pr-card"><p class="hj-lab">Comprobador de identidades</p><p>Escribe dos expresiones en x y la app las compara en muchos valores al azar. Usa sen, cos, tan, sec, csc, cot, √ o raiz, ^ para potencias y π.</p>
 <form class="ident-libre" data-libre><label>Lado izquierdo<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-izq value="sen(x)^2"></label><label>Lado derecho<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-der value="(1-cos(2x))/2"></label><button class="btn coral" type="submit">Comparar</button></form><p class="pr-msg" data-libre-msg aria-live="polite"></p>
 <p class="note">Una comprobación con números convence, pero no demuestra: para demostrar hay que razonar para todo x.</p></div>`}
const msgIguales=(r)=>r.ok===true?`Coinciden en los ${r.n} valores de x que probé. Muy probablemente es una identidad; ahora toca demostrarla.`:r.ok===false?`No son iguales: con x = ${r.x.toLocaleString('es-CL',{maximumFractionDigits:4})}, el lado izquierdo da ${r.a.toLocaleString('es-CL',{maximumFractionDigits:6})} y el derecho ${r.b.toLocaleString('es-CL',{maximumFractionDigits:6})}.`:'No pude evaluar las expresiones en ningún punto: revisa que estén bien escritas.';
const ansTxt=p=>p.ansTxt?p.ansTxt:p.ans.map(v=>typeof v==='string'?v:Number.isInteger(+v.toFixed(9))?nf(Math.round(v)):'≈ '+nf(Math.round(v*1e4)/1e4));
const unidadesGuia=()=>UNIDADES.filter(u=>u.gen&&!u.privado);
/* tarjetas: conceptos, mentes desbloqueadas e identidades */
function mazo(){const C=[],pri=s=>String(s||'').split(/(?<=[.!?])\s/)[0];
 (AP.conceptos||[]).forEach(c=>C.push({k:'c:'+c.id,f:c.nombre,fq:'¿Qué es? Explícalo con tus palabras.',b:`${c.corto}. ${pri(c.que)}`,ej:c.ejemplo}));
 mentes().slice(0,desbloq()).forEach(m=>{const a=AP.mentes[m.quien];if(a&&a.idea)C.push({k:'m:'+m.quien,f:a.nombre||m.quien,fq:'¿Qué idea suya recuerdas?',b:`${a.idea.titulo}. ${pri(a.idea.texto)}`,ej:a.anios?`${a.anios} · ${a.lugar||''}`:''})});
 IDENT.forEach(d=>{const [l,...r]=d.txt.split(' = ');C.push({k:'i:'+d.id,f:l+' = ?',fq:'Completa la identidad.',b:d.txt,ej:d.pista})});return C}
const TJI=[1,3,7,14,30,60];let COLA=null;
function armaCola(){const e=EST(),hoy=today(),M=mazo(),due=M.filter(c=>e.tj[c.k]&&e.tj[c.k].d<=hoy);if(!e.tjN||e.tjN.f!==hoy)e.tjN={f:hoy,n:0};const nuevas=M.filter(c=>!e.tj[c.k]).slice(0,Math.max(0,8-e.tjN.n));COLA=[...due,...nuevas.map(c=>Object.assign({nueva:true},c))];return M.length}
async function viewEstudio(id,sub){const back=PREV&&!PREV.startsWith('#/estudio')&&!PREV.startsWith('#/aprende')?PREV:(R.modo==='dominada'?'#/p/'+curLogro():'#/');
 const cab=(t,lead,atras,txt)=>`<header class="band board"><div class="wrap"><p style="margin:0 0 6px"><a href="${atras}" class="back">← ${txt}</a></p><h1>${esc(t)}</h1>${lead?`<p class="lead">${esc(lead)}</p>`:''}</div></header>`;
 const pagina=(t,lead,cuerpo,atras='#/estudio',txt='Estudia')=>{document.title=t;V.innerHTML=cab(t,lead,atras,txt)+`<section class="band"><div class="wrap est">${cuerpo}</div></section>${footer}`;applyEstilo()};
 const e=EST();V.onsubmit=null;
 if(id==='repaso')return vRepaso();if(id==='tarjetas')return vTarjetas();if(id==='graficar')return vGraf();if(id==='guia')return vGuia();
 if(id==='logros')return vLogros();if(id==='estilo')return vGaleria();if(id==='escape')return vEscape();if(id==='detective')return vDetective();if(id==='todo')id='';else if(!id)return vEstudia();if(id==='demostrar')return sub?vPuzzle(sub):vPuzzles();if(id==='retos')return sub?vReto(sub):vRetos();if(id==='rutas')return sub?vRuta(sub):vRutas();
 const u=UNIDADES.find(x=>x.id===id);
 if(!u){await aprende();document.title='Estudio';const rp=pendientes().length;let tjD=0;try{const hoy=today();tjD=Object.values(e.tj).filter(t=>t.d<=hoy).length}catch(_){}
  const tarj=x=>{const s=e.u[x.id];const n=x.identidad?Object.keys(e.dem).length:(s?s.ok:0);return `<a class="ap-card" href="#/estudio/${x.id}"><b>${esc(x.nombre)}</b><span>${esc(x.corto)}</span><span class="est-n">${x.identidad?`${n} de ${IDENT.length} demostradas`:n?`${n} ${n===1?'resuelto':'resueltos'}`:'Sin empezar'}</span></a>`};
  const otra=(h,t,c,n)=>`<a class="ap-card" href="${h}"><b>${t}</b><span>${c}</span>${n?`<span class="est-n">${n}</span>`:''}</a>`;
  const D=DE(),nPz=D.puzzles.filter(p=>e.pz[p.id]).length,nOl=D.olimpiada.filter(p=>e.ol[p.id]).length,nRu=D.rutas.filter(r=>{const s=e.ru[r.id]||{};return r.pasos.every((_,k)=>s[k])}).length;
  V.innerHTML=cab('Todo para estudiar','Todas las unidades, demostraciones, retos y herramientas en una sola lista.','#/estudio','Estudia')+`<section class="band"><div class="wrap">
  ${rp||tjD?`<a class="est-banner" href="#/estudio/${rp?'repaso':'tarjetas'}"><span>Para hoy</span><b>${[rp?`${rp} ${rp===1?'ejercicio':'ejercicios'} para repasar`:'',tjD?`${tjD} ${tjD===1?'tarjeta':'tarjetas'}`:''].filter(Boolean).join(' · ')}</b><span class="est-ir">Empezar →</span></a>`:''}
  <h2 class="est-h">Practicar</h2><p class="sub">Ejercicios al azar con pista y solución paso a paso, en tres niveles.</p><div class="ap-cards">${UNIDADES.filter(x=>!x.grupo&&!x.identidad).map(tarj).join('')}</div>
  <h3 class="est-h3">Para ir más lejos</h3><div class="ap-cards">${UNIDADES.filter(x=>x.grupo==='mas').map(tarj).join('')}</div>
  <h2 class="est-h">Demostrar</h2><div class="ap-cards">${UNIDADES.filter(x=>x.identidad).map(tarj).join('')}${otra('#/estudio/demostrar','Demostraciones para ordenar','Pon en orden los pasos de pruebas clásicas',`${nPz} de ${D.puzzles.length}`)}</div>
  <h2 class="est-h">Retos</h2><div class="ap-cards">${otra('#/estudio/retos','Problemas de olimpiada','Con pistas que se abren de a una',`${nOl} de ${D.olimpiada.length}`)}${UNIDADES.filter(x=>x.grupo==='tuyo').map(tarj).join('')}</div>
  <h2 class="est-h">Herramientas</h2><div class="ap-cards">${otra('#/estudio/repaso','Repaso','Lo que costó vuelve en 1, 3, 7 y 14 días',e.rep.length?`${e.rep.length} en la lista`:'')}${otra('#/estudio/tarjetas','Tarjetas','Conceptos, mentes e identidades para recordar','')}${otra('#/estudio/graficar','Graficador','Dibuja funciones y compáralas','')}${otra('#/estudio/guia','Hacer una guía','Hoja imprimible para tus clases, con pauta','')}${otra('#/estudio/escape','Escape room','Candados que se abren resolviendo','')}${otra('#/estudio/detective','Detective de errores','Encontrar el paso equivocado','')}</div>
  <h2 class="est-h">Leer</h2><div class="ap-cards">${otra('#/estudio/rutas','Rutas de lectura','Fichas en orden, con una pregunta en cada una',`${nRu} de ${D.rutas.length} completas`)}</div>
  <p class="note" style="margin-top:18px">Las respuestas aceptan fracciones (3/4), decimales con coma (0,75) y raíces (√2/2 o raiz(2)/2).</p></div></section>${footer}`;applyEstilo();return}
 document.title=u.nombre;
 V.innerHTML=cab(u.nombre,u.corto,'#/estudio','Estudia')+`<section class="band"><div class="wrap est">
  <details class="est-teo" open><summary>Lo esencial</summary><ul>${u.teoria.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>
  ${u.identidad?identHTML():`<div class="est-ctl"><div class="seg2" role="group" aria-label="Nivel">${['Básico','Medio','Desafío'].map((n,i)=>`<button type="button" data-nivel="${i+1}" aria-pressed="${(ACT&&ACT.u===u.id?ACT.l:1)===i+1}">${n}</button>`).join('')}</div><p class="pr-marc note"></p></div><div data-prob></div>`}
  </div></section>${footer}`;applyEstilo();
 const pinta=()=>{const c=V.querySelector('[data-prob]');if(c){c.innerHTML=probHTML();pintaMarcador()}};
 if(!u.identidad){const lv=+sub>=1&&+sub<=3?+sub:(ACT&&ACT.u===u.id?ACT.l:1);if(!ACT||ACT.u!==u.id||ACT.item||ACT.l!==lv)nuevoProblema(u,lv);pinta();V.querySelectorAll('[data-nivel]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.nivel===ACT.l))}
 V.onclick=ev=>{const t=ev.target;
  const nv=t.closest('[data-nivel]');if(nv){nuevoProblema(u,+nv.dataset.nivel);V.querySelectorAll('[data-nivel]').forEach(b=>b.setAttribute('aria-pressed',b===nv));pinta();return}
  if(t.closest('[data-pr-otro]')){nuevoProblema(u,ACT.l);pinta();V.querySelector('[data-ans]').focus({preventScroll:true});return}
  if(t.closest('[data-pr-pista]')){V.querySelector('.pr-card .pr-pista').hidden=false;return}
  if(t.closest('[data-pr-sol]')){ACT.visto=true;califica(false);muestraSol();return}
  const id2=t.closest('.ident');if(id2){const d=IDENT.find(x=>x.id===id2.dataset.id);
   if(t.closest('[data-id-pista]')){id2.querySelector('.pr-pista').hidden=false;return}
   if(t.closest('[data-id-sol]')){id2.querySelector('.pr-sol').hidden=false;return}
   if(t.closest('[data-id-num]')){const r=iguales(d.l,d.r);const m=id2.querySelector('.pr-msg');m.className='pr-msg '+(r.ok?'bien':'mal');m.textContent=msgIguales(r);return}
   if(t.closest('[data-id-graf]')){const g=id2.querySelector('.graf');g.hidden=false;grafica(g,[{f:compilar(d.l),n:'Lado izquierdo'},{f:compilar(d.r),n:'Lado derecho (punteado)'}],-2*Math.PI,2*Math.PI,true);return}}};
 V.onchange=ev=>{const c=ev.target.closest('[data-id-dem]');if(c){const d=c.closest('.ident').dataset.id,es=EST();if(c.checked)es.dem[d]=today();else delete es.dem[d];saveR();const s=c.closest('.ident').querySelector('summary');const k=s.querySelector('.ident-ok');if(c.checked&&!k)s.insertAdjacentHTML('beforeend','<span class="ident-ok" aria-label="Demostrada">✓</span>');if(!c.checked&&k)k.remove()}};
 V.onsubmit=ev=>{ev.preventDefault();const f=ev.target;if(f.matches('[data-pr]'))revisar(f);else if(f.matches('[data-libre]')){const m=V.querySelector('[data-libre-msg]');try{const r=iguales(f.querySelector('[data-izq]').value,f.querySelector('[data-der]').value);m.className='pr-msg '+(r.ok?'bien':'mal');m.textContent=msgIguales(r)}catch(err){m.className='pr-msg mal';m.textContent=err.message}}};

 function vEstudia(){const D=DE(),tier=[1,2,3].includes(e.tier)?e.tier:1,rp=pendientes().length,hoy=today(),tjD=Object.values(e.tj).filter(t=>t.d<=hoy).length;
  const U=id=>UNIDADES.find(x=>x.id===id),ESC=['lineales','cuadraticas','sistemas','logaritmos','trigonometria','sucesiones','probabilidad'],MAS=['combinatoria','modular','complejos','limites','derivadas','desigualdades','sumatorias'];
  const uni=(id,l)=>{const u=U(id),s=e.u[id];return `<a class="ap-card" href="#/estudio/${id}${u.identidad?'':'/'+l}"><b>${esc(u.nombre)}</b><span>${esc(u.corto)}</span><span class="est-n">${u.identidad?`${Object.keys(e.dem).length} de ${IDENT.length} demostradas`:s&&s.ok?`${s.ok} ${s.ok===1?'resuelto':'resueltos'}`:'Empezar'}</span></a>`};
  const otra=(h,t,c,n)=>`<a class="ap-card" href="${h}"><b>${t}</b><span>${c}</span>${n?`<span class="est-n">${n}</span>`:''}</a>`;
  const nPz=D.puzzles.filter(p=>e.pz[p.id]).length,nOl=D.olimpiada.filter(p=>e.ol[p.id]).length;
  const T={1:{t:'Básico',d:'Lo del colegio, paso a paso.',c:[...ESC.map(i=>uni(i,1)),uni('tusdatos',1)]},
   2:{t:'Medio',d:'Ejercicios más exigentes, identidades y los primeros temas de la universidad.',c:[...ESC.map(i=>uni(i,2)),uni('identidades'),...['combinatoria','modular','complejos'].map(i=>uni(i,1)),otra('#/estudio/demostrar','Demostraciones para ordenar','Pon en orden pruebas clásicas',`${nPz} de ${D.puzzles.length}`),uni('tusdatos',2)]},
   3:{t:'Avanzado',d:'Cálculo, complejos, inducción, demostraciones y olimpiada.',c:[...MAS.map(i=>uni(i,2)),otra('#/estudio/retos','Problemas de olimpiada','Con pistas que se abren de a una',`${nOl} de ${D.olimpiada.length}`),otra('#/estudio/demostrar','Demostraciones para ordenar','Pon en orden pruebas clásicas',`${nPz} de ${D.puzzles.length}`),uni('identidades'),...ESC.map(i=>uni(i,3)),uni('tusdatos',3)]}};
  const pinta=()=>{const k=[1,2,3].includes(e.tier)?e.tier:1;V.querySelectorAll('[data-tier]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tier===k));V.querySelector('[data-temas-t]').textContent='Temas · '+T[k].t;V.querySelector('[data-temas]').innerHTML=T[k].c.join('')};
  document.title='Estudia';
  V.innerHTML=cab('Estudia','Elige tu nivel y después el tema. Cada ejercicio trae pista y solución paso a paso, y todo funciona sin internet.',back,'Volver')+`<section class="band"><div class="wrap">
  ${rp||tjD?`<a class="est-banner" href="#/estudio/${rp?'repaso':'tarjetas'}"><span>Para hoy</span><b>${[rp?`${rp} ${rp===1?'ejercicio':'ejercicios'} para repasar`:'',tjD?`${tjD} ${tjD===1?'tarjeta':'tarjetas'}`:''].filter(Boolean).join(' · ')}</b><span class="est-ir">Empezar →</span></a>`:''}
${(()=>{const L=DE().escapes;if(!L.length)return '';return `<a class="esc-hero" href="#/estudio/escape"><div class="esc-hero-img"><canvas class="px" width="160" height="100" data-sala role="img" aria-label="Clara frente a una puerta con cadenas y un candado"></canvas></div><div class="esc-hero-txt"><span class="esc-hero-k">Escape room matemático</span><b>¿Logras salir de la sala?</b><ol class="esc-pasos"><li><i>1</i><span>Elige una de las ${L.length} historias.</span></li><li><i>2</i><span>Cada problema resuelto abre un candado.</span></li><li><i>3</i><span>Con todos los códigos se abre la puerta.</span></li></ol><span class="btn coral">Jugar ahora</span></div></a>`})()}
  <p class="esc-hero-mas"><a class="link" href="#/estudio/detective">Detective de errores →</a> <a class="link" href="#/estudio/guia">Hacer una guía →</a></p>
  <a class="logros-fila" href="#/estudio/logros"><span class="logros-mini">${MEDALLAS.slice(0,4).map((L,k)=>`<canvas class="px" width="20" height="26" data-med="${k}" aria-hidden="true"></canvas>`).join('')}</span><span><b>Logros</b> ${MEDALLAS.filter(L=>(e.logros||{})[L[0]]).length} de ${MEDALLAS.length}</span><span class="est-ir">Ver →</span></a>
  <h2 class="est-h">¿Qué nivel?</h2><div class="niv-sel" role="group" aria-label="Nivel">${[1,2,3].map(k=>`<button type="button" class="niv" data-tier="${k}" aria-pressed="${k===tier}"><b>${T[k].t}</b><span>${T[k].d}</span></button>`).join('')}</div>
  <h2 class="est-h" data-temas-t></h2><div class="ap-cards" data-temas></div>
  <h2 class="est-h">Para recordar y leer</h2><div class="ap-cards">${otra('#/estudio/repaso','Repaso','Lo que costó vuelve en 1, 3, 7 y 14 días',e.rep.length?`${e.rep.length} en la lista`:'')}${otra('#/estudio/tarjetas','Tarjetas','Conceptos, mentes e identidades','')}${otra('#/aprende','Aprende','Las mentes del cuaderno y los conceptos','')}${otra('#/estudio/rutas','Rutas de lectura','Fichas en orden, con preguntas','')}</div>
  <h2 class="est-h">Para tu clase</h2><p class="sub">Actividades para proyectar o imprimir, distintas cada vez y con su pauta.</p><div class="ap-cards">${otra('#/estudio/escape','Escape room','Una historia con candados que se abren resolviendo','')}${otra('#/estudio/detective','Detective de errores','Encontrar el paso equivocado y explicar por qué',e.det?`${e.det} resueltos`:'')}${otra('#/estudio/guia','Hacer una guía','Hoja de ejercicios con pauta','')}</div>
  <h2 class="est-h">Herramientas</h2><div class="ap-cards">${otra('#/estudio/graficar','Graficador','Dibuja funciones y compáralas','')}</div>
  <p style="margin-top:22px"><a class="link" href="#/estudio/todo">Ver todo junto →</a></p></div></section>${footer}`;applyEstilo();pinta();{const c=V.querySelector('[data-sala]');c&&salaPx(c)}V.querySelectorAll('.logros-mini [data-med]').forEach(c=>{const k=+c.dataset.med,L=MEDALLAS[k];medallaPx(c,!!(e.logros||{})[L[0]],k)});
  V.onclick=ev=>{const b=ev.target.closest('[data-tier]');if(!b)return;e.tier=+b.dataset.tier;saveR();pinta()}}

 function vDetective(){const temas=e.detT||[];let C=casoDetective(temas),malos=0,hecho=false;
  const filtro=()=>`<div class="chips-c" role="group" aria-label="Temas">${['Todos',...TEMAS_DET].map(t=>`<button type="button" class="chip-c${(t==='Todos'?!temas.length:temas.includes(t))?' on':''}" data-det-t="${esc(t)}" aria-pressed="${t==='Todos'?!temas.length:temas.includes(t)}">${esc(t)}</button>`).join('')}</div>`;
  pagina('Detective de errores','Cada caso es la solución de un alumno con un error escondido. Encuentra el primer paso que está mal y explica por qué.',`<div class="det-ofi"><canvas class="px" width="160" height="60" data-det-px aria-hidden="true"></canvas><p class="det-cont" data-det-n-res>${e.det?`${e.det} ${e.det===1?'caso resuelto':'casos resueltos'}`:'Primer caso'}</p></div>${filtro()}<div data-det></div>
   <details class="est-teo" style="margin-top:22px"><summary>Imprimir una hoja de casos para la clase</summary><form class="guia-form" data-det-hoja><label>Casos<input type="number" min="3" max="12" value="6" data-det-n></label><div class="btns"><button class="btn coral" type="submit">Armar la hoja</button></div></form></details><div data-g-out></div>`);
  {const c=V.querySelector('[data-det-px]');c&&detectivePx(c)}
  const pinta=()=>{malos=0;hecho=false;V.querySelector('[data-det]').innerHTML=`<div class="pr-card"><p class="note" style="margin:0">${esc(C.tema)}</p><p class="pr-q">${menos(C.q)}</p><p class="hj-lab">Así lo resolvió ${esc(C.quien)}</p><ol class="det-lista">${C.pasos.map((s,i)=>`<li><button type="button" class="pz-paso det-paso" data-det-p="${i}">${menos(s)}</button></li>`).join('')}</ol><p class="note" style="margin:0">Toca el paso donde está el error.</p><p class="pr-msg" aria-live="polite"></p><div class="det-piensa" hidden><p><b>Antes de mirar:</b> ¿qué regla se rompió en ese paso? Dilo en voz alta o escríbelo.</p><div class="btns"><button type="button" class="btn coral" data-det-exp>Ver la explicación</button></div></div><div class="pr-sol" hidden><p class="hj-lab">El error</p><p>${menos(C.por)}</p><p class="hj-lab" style="margin-top:8px">Así debió ser</p><ol>${C.bien.map(s=>`<li>${menos(s)}</li>`).join('')}</ol></div><div class="btns"><button type="button" class="btn ghost" data-det-ver>Ver dónde está</button><button type="button" class="link" data-det-otro>Otro caso →</button></div></div>`};pinta();
  const revela=bien=>{hecho=true;bien&&sonido('abre');const b=V.querySelectorAll('[data-det-p]')[C.mal];b.classList.add('det-mal');V.querySelector(bien?'.det-piensa':'.pr-sol').hidden=false;V.querySelector('[data-det-ver]').hidden=true;const m=V.querySelector('.pr-msg');
   if(bien){e.det=(e.det||0)+1;saveR();m.className='pr-msg bien';m.textContent=(malos?'¡Ahí está!':'¡Lo encontraste a la primera!')+` El error está en el paso ${C.mal+1}.`;const cn=V.querySelector('[data-det-n-res]');cn&&(cn.textContent=`${e.det} ${e.det===1?'caso resuelto':'casos resueltos'}`)}else{m.className='pr-msg';m.textContent=`El error está en el paso ${C.mal+1}.`}};
  V.onclick=ev=>{const t=ev.target;const f=t.closest('[data-det-t]');if(f){const v=f.dataset.detT;let T=e.detT||[];T=v==='Todos'?[]:T.includes(v)?T.filter(x=>x!==v):[...T,v];e.detT=T;saveR();temas.length=0;temas.push(...T);V.querySelectorAll('[data-det-t]').forEach(b=>{const on=b.dataset.detT==='Todos'?!T.length:T.includes(b.dataset.detT);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});C=casoDetective(T);pinta();return}
   const pb=t.closest('[data-det-p]');if(pb&&!hecho){const i=+pb.dataset.detP;if(i===C.mal){revela(true)}else{malos++;sonido('mal');pb.classList.add('det-ok');const m=V.querySelector('.pr-msg');m.className='pr-msg mal';m.textContent=i<C.mal?'Ese paso está bien. Sigue buscando más adelante.':'Ese paso sigue bien desde lo anterior: el error empezó antes.'}return}
   if(t.closest('[data-det-ver]')){revela(false);return}
   if(t.closest('[data-det-exp]')){V.querySelector('.det-piensa').hidden=true;V.querySelector('.pr-sol').hidden=false;return}
   if(t.closest('[data-det-otro]')){C=casoDetective(temas);pinta();return}
   if(t.closest('[data-g-imp]'))window.print()};
  V.onsubmit=ev=>{ev.preventDefault();const n=Math.max(3,Math.min(12,+V.querySelector('[data-det-n]').value||6)),L=[],vis=new Set();for(let k=0;L.length<n&&k<n*40;k++){const c=casoDetective(temas);if(vis.has(c.q))continue;vis.add(c.q);L.push(c)}
   V.querySelector('[data-g-out]').innerHTML=`<div class="btns no-print" style="margin:8px 0 16px"><button type="button" class="btn coral" data-g-imp>Imprimir o guardar como PDF</button></div><div class="guia"><article class="hoja"><h2>Detective de errores</h2><p class="hoja-sub">Cada solución tiene un error. Encuéntralo, explica por qué está mal y corrígelo.</p><p class="hoja-datos"><span>Nombre: ______________________</span><span>Curso: ________</span><span>Fecha: __________</span></p><ol class="hoja-ej">${L.map(c=>`<li><p>${menos(c.q)} <i>Así lo resolvió ${esc(c.quien)}:</i></p><ol class="hoja-pasos-l">${c.pasos.map(s=>`<li>${menos(s)}</li>`).join('')}</ol><p class="hoja-resp">Paso con error: ____ &emsp; ¿Por qué? ______________________________________</p><p class="hoja-resp">Corrección: ____________________________________________________</p></li>`).join('')}</ol></article>
    <article class="hoja pauta"><h2>Pauta · Detective de errores</h2><ol class="hoja-ej">${L.map(c=>`<li><p><b>Paso ${c.mal+1}.</b> ${menos(c.por)}</p><p class="hoja-pasos">${c.bien.map(menos).join(' · ')}</p></li>`).join('')}</ol></article></div>`;V.querySelector('.guia').scrollIntoView({behavior:'smooth'})}}

 function vEscape(){const D=DE(),G=Object.assign({tema:'observatorio',u:['lineales','sistemas','logaritmos','sucesiones'],l:'1',n:5,min:0},e.escape||{}),_g=(G=>{if(!Array.isArray(G.u))G.u=['lineales','sistemas','logaritmos','sucesiones'];G.eq=typeof G.eq==='string'?G.eq:'';G.n=Math.max(3,Math.min(6,+G.n||5));G.l=['1','2','3'].includes(String(G.l))?String(G.l):'1';G.min=[0,15,20,30,45].includes(+G.min)?+G.min:0})(G),U=UNI_ESCAPE.map(id=>UNIDADES.find(x=>x.id===id)).filter(Boolean);
  pagina('Escape room','Clara queda encerrada y cada candado se abre con la respuesta de un problema. Elige la historia, los temas y la dificultad; se juega en la pantalla o se imprime para la sala.',`<form class="guia-form" data-esc>
   <h2 class="esc-paso"><i>1</i>Elige la historia</h2>${[['','Historia de la matemática'],['lit','Inspiradas en la literatura']].map(([g,tt])=>`<p class="esc-grupo">${tt}</p><div class="esc-temas">${D.escapes.filter(x=>(x.grupo||'')===g).map(x=>`<label class="esc-tema"><input type="radio" name="esc-t" value="${x.id}" ${G.tema===x.id?'checked':''}><canvas class="px" width="160" height="100" data-mini="${x.id}" aria-hidden="true"></canvas><b>${esc(x.t)}</b><span>${esc(x.lema)}</span>${(e.esc||{})[x.id]?`<span class="esc-gan" aria-label="Ya escapaste: ${e.esc[x.id].est} de 3 estrellas">${'★'.repeat(e.esc[x.id].est)}<i>${'★'.repeat(3-e.esc[x.id].est)}</i> escapaste</span>`:''}</label>`).join('')}</div>`).join('')}
   <h2 class="esc-paso"><i>2</i>¿Qué se resuelve en los candados?</h2><fieldset><legend class="sr">Temas de los candados</legend><div class="guia-us">${U.map(u=>`<label class="chk"><input type="checkbox" value="${u.id}" ${G.u.includes(u.id)?'checked':''}> ${esc(u.nombre)}</label>`).join('')}</div></fieldset>
   <h2 class="esc-paso"><i>3</i>Dificultad y largo</h2><div class="guia-fila"><label>Nivel<select data-esc-l><option value="1">Básico</option><option value="2">Medio</option><option value="3">Desafío</option></select></label><label>Candados<input type="number" min="3" max="6" data-esc-n value="${G.n}"></label><label>Reloj<select data-esc-min>${[[0,'Sin límite'],[15,'15 min'],[20,'20 min'],[30,'30 min'],[45,'45 min']].map(([v,t])=>`<option value="${v}"${+G.min===v?' selected':''}>${t}</option>`).join('')}</select></label></div><p class="note" style="margin:4px 0 0">Con reloj, el tiempo corre hacia atrás: ideal para jugar en grupos en la sala.</p><label class="campo" style="margin-top:10px">Equipos (para proyectar, opcional)<input type="text" data-esc-eq maxlength="120" placeholder="Ej.: Rojo, Azul, Verde" value="${esc(G.eq||'')}"></label>
   <div class="btns esc-ir"><span class="esc-ir-t" data-esc-sel></span><button class="btn coral" type="submit" data-modo="jugar">Jugar</button><button class="btn ghost" type="submit" data-modo="proyectar">Proyectar</button><button class="btn ghost" type="submit" data-modo="imprimir">Imprimir</button></div></form><p class="pr-msg" data-g-msg aria-live="polite"></p><div data-g-out></div>`);
  V.querySelector('[data-esc-l]').value=G.l;
  V.querySelectorAll('[data-mini]').forEach(c=>{const h=D.escapes.find(x=>x.id===c.dataset.mini);try{h&&miniPx(c,h)}catch(_){}});
  const sel=()=>{const v=(V.querySelector('input[name=esc-t]:checked')||{}).value,h=D.escapes.find(x=>x.id===v);V.querySelector('[data-esc-sel]').textContent=h?h.t:''};sel();V.querySelector('[data-esc]').addEventListener('change',sel);
  const lee=()=>{const f=V.querySelector('[data-esc]');return{tema:(f.querySelector('input[name=esc-t]:checked')||{}).value||'observatorio',u:[...f.querySelectorAll('.guia-us input:checked')].map(i=>i.value),l:V.querySelector('[data-esc-l]').value,n:Math.max(3,Math.min(6,+V.querySelector('[data-esc-n]').value||5)),min:+V.querySelector('[data-esc-min]').value||0,eq:(V.querySelector('[data-esc-eq]').value||'').trim()}};
  V.onsubmit=ev=>{ev.preventDefault();const cfg=lee(),m=V.querySelector('[data-g-msg]');if(!cfg.u.length){m.className='pr-msg mal';m.textContent='Elige al menos un tema.';return}
   e.escape=cfg;saveR();const L=armaEscape(cfg.u,+cfg.l,cfg.n);if(L.length<cfg.n){m.className='pr-msg mal';m.textContent='Con esos temas y ese nivel no alcancé a armar todos los candados con códigos enteros. Prueba sumando otro tema.';return}m.textContent='';
   const H=D.escapes.find(x=>x.id===cfg.tema)||D.escapes[0];const md=ev.submitter&&ev.submitter.dataset.modo;md==='imprimir'?imprimir(H,L):jugar(H,L,md==='proyectar')};
  function imprimir(H,L){const fc=finalCod(L);
   V.querySelector('[data-g-out]').innerHTML=`<div class="btns no-print" style="margin:8px 0 16px"><button type="button" class="btn coral" data-g-imp>Imprimir o guardar como PDF</button></div><div class="guia">
    <article class="hoja"><h2>${esc(H.t)}</h2><p class="hoja-sub">Escape room matemático · ${L.length} candados y un candado final</p><p>${esc(H.intro)}</p><p class="note-h">Cómo se juega: abran los candados en orden. Cada código es la respuesta de un problema. Anoten todos los códigos: el último candado se abre con el último dígito de cada uno, en orden.</p><p class="hoja-datos"><span>Equipo: ______________________</span><span>Hora de inicio: ______</span></p></article>
    ${L.map((k,i)=>`<article class="hoja esc-c"><h3>Candado ${i+1}</h3><p><i>${esc(H.caps[i%H.caps.length])}</i></p><p>${menos(k.p.q).replace(/\n/g,'<br>')}</p><p class="hoja-resp">Código: ${k.p.ins.map(l=>esc(l)+' = ________').join('&emsp;')}</p></article>`).join('')}
    <article class="hoja esc-c"><h3>Candado final</h3><p><i>${esc(H.final)}</i></p><p class="hoja-resp">Código final: ${'□ '.repeat(L.length)}</p></article>
    <article class="hoja pauta"><h2>Pauta para la profesora · ${esc(H.t)}</h2><ol class="hoja-ej">${L.map(k=>`<li><p><b>${k.p.ins.map((l,j)=>esc(l)+' = '+nf(k.ans[j])).join('; ')}</b> <span class="hoja-pasos">(${esc(k.u.nombre)})</span></p><p class="hoja-pasos">${k.p.pasos.map(menos).join(' ')}</p></li>`).join('')}</ol><p><b>Código final: ${fc}</b> (último dígito de cada primer valor, en orden).</p><p class="hoja-pasos">Sugerencia: recorta cada candado y entrégalo en un sobre cuando el equipo muestre el código anterior.</p></article></div>`;
   V.querySelector('.guia').scrollIntoView({behavior:'smooth'});V.onclick=ev=>{if(ev.target.closest('[data-g-imp]'))window.print()}}
  function jugar(H,L,proy){if(proy){try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch(_){}}armaEscena(H);window.TDHEstudio&&(TDHEstudio._escape=L.map(k=>k.ans));try{history.replaceState(null,'','#/estudio/escape/juego')}catch(_){}scrollTo(0,0);cinePx(H,'intro',()=>{jugarJuego(H,L,proy);scrollTo(0,0)})}
  function jugarJuego(H,L,proy){const EQ=proy?((e.escape||{}).eq||'').split(/[,;]/).map(x=>x.trim()).filter(Boolean).slice(0,6):[],PT=EQ.map(()=>0);let verCod=false,i=0,pen=0,pistas=0,abierto=false,errores=0,tFin=null;const E=L.map(()=>0),lim=(+(e.escape||{}).min||0)*60;const t0=Date.now(),fc=finalCod(L),ES=ESCENAS[H.id]||ESCENAS.observatorio;
   window.TDHEstudio&&(TDHEstudio._escape=L.map(k=>k.ans));
   try{history.replaceState(null,'','#/estudio/escape/juego')}catch(_){}
   const montar=()=>{document.title=H.t;V.innerHTML=`<section class="esc-juego esc-${H.id}${proy?' esc-proy':''}"><div class="esc-barra"><a href="#/estudio/escape" class="esc-salir">← Salir</a><b>${esc(H.t)}</b><span class="esc-der">${sonBtn()}<span class="esc-reloj" aria-live="off">00:00</span></span></div>
    <div class="esc-escena" data-escena></div>${EQ.length?`<div class="proy-eq" data-eq aria-live="polite"></div>`:''}<div class="esc-inv" aria-label="Inventario"><span class="esc-inv-t">Inventario</span><span data-inv></span></div><div class="wrap est esc-panel" data-panel></div></section>`;applyEstilo()};montar();
   let reloj=V.querySelector('.esc-reloj');const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),seg=()=>tFin!=null?tFin:Math.floor((Date.now()-t0)/1000)+pen;
   const pon=()=>{if(!lim){reloj.textContent=mmss(seg());return}const r=lim-seg();reloj.textContent=r>=0?mmss(r):'+'+mmss(-r);reloj.classList.toggle('poco',r>=0&&r<120);reloj.classList.toggle('tarde',r<0);reloj.setAttribute('aria-label',r>=0?'Quedan '+mmss(r):'Tiempo cumplido')};pon();
   const tic=setInterval(()=>{if(tFin!=null||!document.body.contains(reloj)){clearInterval(tic);return}pon()},1000);
   const n=L.length,objs=ES.obj.slice(0,n);
   const EJ={objs,i:0,abierto:false};const escena=()=>{EJ.i=i;EJ.abierto=abierto;const c=V.querySelector('[data-escena]');if(!c.querySelector('canvas.px'))escenaJuegoPx(c,H,EJ);else c._etq()};
   const inv=()=>{V.querySelector('[data-inv]').innerHTML=objs.slice(0,i).map((o,k)=>`<span class="esc-item${k===i-1?' nuevo':''}">${ICON_MINI}${esc(o.item)}</span>`).join('')||'<span class="note">Vacío por ahora</span>'};
   const panel=()=>{const P=V.querySelector('[data-panel]');
    if(abierto){const tarde=lim&&seg()>lim,est=Math.max(1,(errores+pistas===0?3:errores+pistas<=2?2:1)-(tarde?1:0));P.innerHTML=`<div class="esc-fin"><div class="confeti" aria-hidden="true">${Array.from({length:36},(_,k)=>`<i style="left:${(k*37)%100}%;animation-delay:${(k%9)*.12}s;background:${['var(--coral)','#f2c14e','#7fa37a','#6f8fd8','#e48aa0'][k%5]}"></i>`).join('')}</div><p class="esc-fin-t">¡Escaparon!</p><p class="esc-estrellas" aria-label="${est} de 3 estrellas">${'★'.repeat(est)}<span>${'★'.repeat(3-est)}</span></p><p>${esc(H.fin)}</p><p class="esc-tiempo">Tiempo: ${mmss(seg())}${lim?` de ${lim/60} min${tarde?' (se pasaron)':''}`:''}${pen?` · incluye ${pen/60} min de pistas`:''}</p>${EQ.length?`<ol class="proy-rank">${EQ.map((t,k)=>[t,PT[k]]).sort((a,b)=>b[1]-a[1]).map(([t,p],k)=>`<li${k===0?' class="gana"':''}><b>${esc(t)}</b> ${p} ${p===1?'candado':'candados'}</li>`).join('')}</ol>`:''}<div class="btns"><button type="button" class="btn coral" data-esc-otra>Jugar otra vez</button></div><details class="esc-repaso"><summary>Repasar los ${n} problemas</summary><ol>${L.map((k,j)=>`<li><p>${menos(k.p.q).replace(/\n/g,'<br>')}</p><p><b>${k.p.ins.map((l,jj)=>esc(l)+' = '+nf(k.ans[jj])).join('; ')}</b>${E[j]?` · ${E[j]} ${E[j]===1?'intento fallido':'intentos fallidos'}`:''}</p><p class="note">${k.p.pasos.map(menos).join(' ')}</p></li>`).join('')}</ol></details></div>`;return}
    if(i<n){const k=L[i],o=objs[i];P.innerHTML=`${i===0?`<p class="esc-intro">${esc(H.intro)}</p>`:''}<div class="pr-card esc-lock"><div class="esc-lock-top"><div class="esc-cand">${CAND_SVG}</div><div><p class="hj-lab">Candado ${i+1} de ${n} · ${esc(o.n)}</p><p class="esc-cap">${esc(H.caps[i%H.caps.length])}</p></div></div><p class="pr-q">${menos(k.p.q).replace(/\n/g,'<br>')}</p><form class="pr-in" data-esc-c>${k.p.ins.map((l,j)=>`<label>${esc(l)} =<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-ans="${j}"></label>`).join('')}<div class="btns"><button class="btn coral" type="submit">Abrir</button><button type="button" class="btn ghost" data-esc-pista>Pista (+1 min)</button><button type="button" class="btn ghost" data-esc-sol hidden>Ver cómo se resuelve (+2 min)</button></div></form><p class="pr-msg" aria-live="polite"></p><div class="pr-pista" hidden><p class="hj-lab">Pista</p><p>${menos(k.p.pista)}</p></div><div class="pr-sol" hidden><p class="hj-lab">Cómo se resuelve</p><ol>${k.p.pasos.map(p=>`<li>${menos(p)}</li>`).join('')}</ol><p class="note">Ahora escriban el código para abrir el candado.</p></div></div>`}
    else P.innerHTML=`<div class="pr-card esc-lock"><div class="esc-lock-top"><div class="esc-cand grande">${CAND_SVG}</div><div><p class="hj-lab">La puerta final</p><p class="esc-cap">${esc(H.final)}</p></div></div><div class="esc-codigos">${L.map((k,j)=>`<span><small>${j+1}</small>${proy&&!verCod?'?':nf(k.ans[0])}</span>`).join('')}</div>${proy?`<p><button type="button" class="link" data-ver-cod>${verCod?'Tapar los códigos':'Mostrar los códigos (para la profesora)'}</button></p>`:''}<form class="pr-in" data-esc-c><label>Código =<input type="text" inputmode="numeric" autocomplete="off" data-ans="0" class="esc-teclas" maxlength="${n}"></label><div class="btns"><button class="btn coral" type="submit">Abrir la puerta</button></div></form><p class="pr-msg" aria-live="polite"></p></div>`};
   const eqs=()=>{const c=V.querySelector('[data-eq]');if(c)c.innerHTML=EQ.map((t,k)=>`<span class="eq"><b>${esc(t)}</b> ${PT[k]}</span>`).join('')};const todo=()=>{escena();inv();panel();eqs()};todo();
   const sacude=t=>{errores++;if(i<n){E[i]++;const bp=V.querySelector('[data-esc-pista]'),pp=V.querySelector('.pr-pista');if(E[i]>=2&&bp&&pp&&pp.hidden)bp.classList.add('llama');if(E[i]>=3){const bs=V.querySelector('[data-esc-sol]');bs&&(bs.hidden=false)}}const m=V.querySelector('.pr-msg');m.className='pr-msg mal';m.textContent=t;const c=V.querySelector('.esc-lock');c.classList.remove('sacude');void c.offsetWidth;c.classList.add('sacude')};
   const enlazar=()=>{V.onclick=ev=>{const t=ev.target;if(t.closest('[data-esc-pista]')){const pp=V.querySelector('.pr-pista');if(pp.hidden){sonido('pista');pp.hidden=false;pen+=60;pistas++;t.closest('[data-esc-pista]').classList.remove('llama')}return}
    if(t.closest('[data-esc-otra]')){vEscape();scrollTo(0,0);return}const pt=t.closest('[data-pto]');if(pt){const k=+pt.dataset.pto;if(k>=0){PT[k]++;sonido('clic')}V._sig&&V._sig();V._sig=null;return}if(t.closest('[data-ver-cod]')){verCod=!verCod;panel();return}if(t.closest('[data-esc-sol]')){const ps=V.querySelector('.pr-sol');if(ps.hidden){ps.hidden=false;pen+=120;pistas+=2;t.closest('[data-esc-sol]').hidden=true}return}
    if(t.closest('[data-obj]')){const p=V.querySelector('[data-panel]');p.scrollIntoView({behavior:'smooth',block:'start'})}};
   V.onsubmit=ev=>{ev.preventDefault();const f=ev.target;if(f.dataset.listo)return;const vals=[...f.querySelectorAll('[data-ans]')].map(x=>x.value.trim());
    if(i<n){const k=L[i];let v;try{v=vals.map(x=>numero(x))}catch(err){sacude(err.message);return}
     const ok=k.p.orden===false?(Math.abs(v[0]-k.ans[0])<1e-6&&Math.abs(v[1]-k.ans[1])<1e-6)||(Math.abs(v[0]-k.ans[1])<1e-6&&Math.abs(v[1]-k.ans[0])<1e-6):v.every((x,j)=>Math.abs(x-k.ans[j])<1e-6);
     if(!ok){sonido('mal');sacude(['El candado no cede.','Ese código no abre. Revisen la cuenta.','Casi… el candado sigue cerrado.'][ri(0,2)]);return}
     f.dataset.listo=1;sonido('abre');f.querySelector('button[type=submit]').disabled=true;V.querySelector('.esc-cand').classList.add('abre');const m=V.querySelector('.pr-msg');m.className='pr-msg bien';m.textContent=`¡Abierto! Encontraron: ${objs[i].item}.`;
     const sig=()=>{i++;todo();V.querySelector('[data-escena]').scrollIntoView({behavior:'smooth',block:'start'})};if(EQ.length){m.insertAdjacentHTML('afterend',`<div class="proy-quien"><p>¿Qué equipo lo abrió primero?</p><div class="btns">${EQ.map((t,k)=>`<button type="button" class="btn coral" data-pto="${k}">${esc(t)}</button>`).join('')}<button type="button" class="btn ghost" data-pto="-1">Ninguno</button></div></div>`);V.querySelector('.proy-quien').scrollIntoView({behavior:'smooth',block:'nearest'});V._sig=sig;return}setTimeout(sig,900);return}
    if(vals[0].replace(/\s/g,'')===fc){f.dataset.listo=1;sonido('escape');{const r=e.esc=e.esc||{},sg=seg(),est0=Math.max(1,(errores+pistas===0?3:errores+pistas<=2?2:1)-(lim&&sg>lim?1:0));r[H.id]={est:Math.max(est0,(r[H.id]||{}).est||0),t:Math.min(sg,(r[H.id]||{}).t||1e9),d:today()};if(lim&&sg<=lim)e.relojOk=1;saveR()}V.querySelector('.esc-cand').classList.add('abre');tFin=seg();setTimeout(()=>{abierto=true;scrollTo(0,0);cinePx(H,'outro',()=>{montar();V.querySelector('.esc-reloj').textContent=mmss(tFin);todo();enlazar();scrollTo(0,0)})},700)}else{sonido('mal');sacude('La puerta sigue cerrada. Revisen el orden de los dígitos.')}}};enlazar()}}
 function vRepaso(){const L=pendientes(),tot=e.rep.length;
  if(!L.length){const prox=e.rep.map(r=>r.d).sort()[0];return pagina('Repaso','Cuando un ejercicio te cuesta, o miras la solución, lo guardo aquí. Vuelve al día siguiente, después a los 3, a los 7 y a los 14 días.',`<div class="pr-card"><p class="pr-q">Nada pendiente para hoy.</p><p>${tot?`Tienes ${tot} ${tot===1?'ejercicio':'ejercicios'} en la lista; el próximo vuelve el ${fdate(prox)}.`:'Todavía no hay ejercicios en la lista. Aparecen solos cuando algo cuesta.'}</p><p><a class="btn ghost" href="#/estudio">Volver a Estudio</a></p></div>`)}
  const it=L[0],u=UNIDADES.find(x=>x.id===it.u);ACT={u:it.u,l:it.l,p:it.p,int:0,visto:false,item:it};
  pagina('Repaso',`${L.length===1?'Queda 1':'Quedan '+L.length} para hoy. Resuélvelo sin mirar la solución para que avance al siguiente intervalo.`,`<p class="note">${esc(u?u.nombre:'')} · ${['Básico','Medio','Desafío'][it.l-1]||''} · ${it.c?`repaso número ${it.c+1}`:'primer repaso'}</p><div data-prob>${probHTML(true)}</div>`);
  V.onclick=ev=>{const t=ev.target;if(t.closest('[data-pr-otro]')){if(!ACT.calif)califica(false);vRepaso();scrollTo(0,0);return}if(t.closest('[data-pr-pista]')){V.querySelector('.pr-pista').hidden=false;return}if(t.closest('[data-pr-sol]')){ACT.visto=true;califica(false);muestraSol()}};
  V.onsubmit=ev=>{ev.preventDefault();revisar(ev.target)}}

 async function vTarjetas(){await aprende();await tema();const total=armaCola();
  const pinta=()=>{const c=COLA[0];if(!c){const con=Object.values(e.tj).filter(t=>t.c>=2).length;V.querySelector('[data-tj]').innerHTML=`<div class="pr-card"><p class="pr-q">Listo por hoy.</p><p>Ya recuerdas bien ${con} de ${total} tarjetas. Mañana vuelven las que tocan y llegan nuevas.</p><p><a class="btn ghost" href="#/estudio">Volver a Estudio</a></p></div>`;return}
   V.querySelector('[data-tj]').innerHTML=`<p class="note">${COLA.length===1?'Queda 1':'Quedan '+COLA.length}${c.nueva?' · tarjeta nueva':''}</p><div class="tj-card"><p class="tj-f">${menos(c.f)}</p><p class="note">${esc(c.fq)}</p><div class="tj-b" hidden><p>${menos(c.b)}</p>${c.ej?`<p class="note">${menos(c.ej)}</p>`:''}</div><div class="btns"><button type="button" class="btn coral" data-tj-ver>Ver respuesta</button></div><div class="btns" data-tj-cal hidden><button type="button" class="btn ghost" data-tj-no>No me acordaba</button><button type="button" class="btn coral" data-tj-si>Me acordaba</button></div></div>`};
  pagina('Tarjetas','Primero intenta recordar; después mira la respuesta y sé honesta contigo. Las que recuerdas vuelven cada vez más espaciadas.','<div data-tj></div>');pinta();
  V.onclick=ev=>{const t=ev.target;if(t.closest('[data-tj-ver]')){V.querySelector('.tj-b').hidden=false;t.closest('.btns').hidden=true;V.querySelector('[data-tj-cal]').hidden=false;return}
   const si=t.closest('[data-tj-si]'),no=t.closest('[data-tj-no]');if(!si&&!no)return;const c=COLA.shift(),s=e.tj[c.k]||{c:0};if(c.nueva&&!e.tj[c.k])e.tjN.n++;
   if(si){s.c=Math.min((s.c||0)+(c.otra?0:1),TJI.length);s.d=addDays(today(),TJI[Math.max(0,s.c-1)])}else{s.c=0;s.d=addDays(today(),1);if(!c.otra)COLA.push(Object.assign({},c,{otra:true,nueva:false}))}
   e.tj[c.k]=s;saveR();pinta()}}

 function vGraf(){const R0=[['−2π a 2π',-2*Math.PI,2*Math.PI,true],['−10 a 10',-10,10],['−3 a 3',-3,3],['0 a 10',0,10]];
  const EJ=[['sen(x)','cos(x)',0,'Seno y coseno'],['x^2','2^x',2,'x² y 2ˣ'],['ln(x)','e^x',2,'ln x y eˣ'],['x^3-3x','3x^2-3',2,'Una función y su derivada'],['tan(x)','',0,'Tangente'],['sen(x)/x','',1,'sen x / x']];
  pagina('Graficador','Escribe una o dos funciones de x y compáralas. Sirve para ver identidades, derivadas y ecuaciones.',`<form class="ident-libre" data-gf><label>f(x)<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-gf-f value="sen(x)"></label><label>g(x) (opcional)<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-gf-g value="cos(x)"></label><label>Rango de x<select data-gf-r>${R0.map((r,i)=>`<option value="${i}">${r[0]}</option>`).join('')}</select></label><button class="btn coral" type="submit">Dibujar</button></form><p class="pr-msg" data-gf-msg aria-live="polite"></p><div class="graf" data-gf-out></div><p class="hj-lab" style="margin-top:14px">Ejemplos</p><div class="chips-c">${EJ.map((x,i)=>`<button type="button" class="chip-c" data-gf-ej="${i}">${esc(x[3])}</button>`).join('')}</div>`);
  const dib=()=>{const f=V.querySelector('[data-gf-f]').value.trim(),g=V.querySelector('[data-gf-g]').value.trim(),r=R0[+V.querySelector('[data-gf-r]').value],m=V.querySelector('[data-gf-msg]');try{const F=[{f:compilar(f),n:'f(x) = '+f}];if(g)F.push({f:compilar(g),n:'g(x) = '+g});grafica(V.querySelector('[data-gf-out]'),F,r[1],r[2],r[3]);m.textContent='';m.className='pr-msg'}catch(err){m.className='pr-msg mal';m.textContent=err.message}};
  dib();V.onsubmit=ev=>{ev.preventDefault();dib()};
  V.onclick=ev=>{const b=ev.target.closest('[data-gf-ej]');if(!b)return;const x=EJ[+b.dataset.gfEj];V.querySelector('[data-gf-f]').value=x[0];V.querySelector('[data-gf-g]').value=x[1];V.querySelector('[data-gf-r]').value=x[2];dib()}}

 function vGuia(){const G=e.guia||{u:['lineales','cuadraticas'],l:'1',n:10,t:'Guía de ejercicios',pauta:true},U=unidadesGuia();
  pagina('Hacer una guía','Elige unidades y nivel: la app arma una hoja para imprimir o guardar como PDF, y otra con la pauta resuelta.',`<form class="guia-form" data-guia>
   <fieldset><legend>Unidades</legend><div class="guia-us">${U.map(u=>`<label class="chk"><input type="checkbox" value="${u.id}" ${G.u.includes(u.id)?'checked':''}> ${esc(u.nombre)}</label>`).join('')}</div></fieldset>
   <div class="guia-fila"><label>Nivel<select data-g-l><option value="1">Básico</option><option value="2">Medio</option><option value="3">Desafío</option><option value="m">Mezcla</option></select></label><label>Ejercicios<input type="number" min="4" max="24" data-g-n value="${G.n}"></label></div>
   <label>Título<input type="text" data-g-t value="${esc(G.t)}"></label><label class="chk"><input type="checkbox" data-g-p ${G.pauta?'checked':''}> Incluir pauta con las soluciones</label>
   <div class="btns"><button class="btn coral" type="submit">Armar la guía</button></div></form><p class="pr-msg" data-g-msg aria-live="polite"></p><div data-g-out></div>`);
  V.querySelector('[data-g-l]').value=G.l;
  const arma=()=>{const f=V.querySelector('[data-guia]'),us=[...f.querySelectorAll('.guia-us input:checked')].map(i=>i.value),l=V.querySelector('[data-g-l]').value,n=Math.max(4,Math.min(24,+V.querySelector('[data-g-n]').value||10)),t=V.querySelector('[data-g-t]').value.trim()||'Guía de ejercicios',pauta=V.querySelector('[data-g-p]').checked,m=V.querySelector('[data-g-msg]');
   if(!us.length){m.className='pr-msg mal';m.textContent='Elige al menos una unidad.';return}m.textContent='';e.guia={u:us,l,n,t,pauta};saveR();
   const P=[],vistos=new Set();for(let k=0,int=0;P.length<n&&int<n*30;int++){const u=UNIDADES.find(x=>x.id===us[k%us.length]),lv=l==='m'?(k%3)+1:+l,p=u.gen(lv);if(vistos.has(p.q))continue;vistos.add(p.q);P.push({u,p});k++}
   const nom=[...new Set(P.map(x=>x.u.nombre))].join(' · ');
   V.querySelector('[data-g-out]').innerHTML=`<div class="btns no-print" style="margin:8px 0 16px"><button type="button" class="btn coral" data-g-imp>Imprimir o guardar como PDF</button><button type="button" class="btn ghost" data-g-otra>Otra versión</button></div>
    <div class="guia"><article class="hoja"><h2>${esc(t)}</h2><p class="hoja-sub">${esc(nom)}</p><p class="hoja-datos"><span>Nombre: ______________________</span><span>Curso: ________</span><span>Fecha: __________</span></p><ol class="hoja-ej">${P.map(({p})=>`<li><p>${menos(p.q)}</p><p class="hoja-resp">${p.ins.map(i=>esc(i)+' = ____________').join('&emsp;')}</p></li>`).join('')}</ol></article>
    ${pauta?`<article class="hoja pauta"><h2>Pauta · ${esc(t)}</h2><ol class="hoja-ej">${P.map(({p})=>`<li><p><b>${p.ins.map((i,j)=>esc(i)+' = '+menos(ansTxt(p)[j])).join('; ')}</b></p><p class="hoja-pasos">${p.pasos.map(menos).join(' ')}</p></li>`).join('')}</ol></article>`:''}</div>`;
   V.querySelector('.guia').scrollIntoView({behavior:'smooth',block:'start'})};
  V.onsubmit=ev=>{ev.preventDefault();arma()};V.onclick=ev=>{if(ev.target.closest('[data-g-imp]'))window.print();if(ev.target.closest('[data-g-otra]'))arma()}}

 function vPuzzles(){const D=DE();pagina('Demostraciones para ordenar','Los pasos de cada demostración están desordenados: tócalos en el orden correcto. En algunas sobra un paso que parece útil pero no lo es.',`<div class="det-ofi"><canvas class="px" width="160" height="60" data-piz aria-hidden="true"></canvas><p class="det-cont der">${Object.keys(e.pz).length} de ${D.puzzles.length} demostradas</p></div><div class="ap-cards">${D.puzzles.map(p=>`<a class="ap-card" href="#/estudio/demostrar/${p.id}"><b>${esc(p.t)}</b><span>${esc(p.enunciado)}</span>${e.pz[p.id]?'<span class="est-n">✓ Demostrada</span>':p.sobra?'<span class="est-n">Sobra un paso</span>':''}</a>`).join('')}</div>`);{const c=V.querySelector('[data-piz]');c&&pizarraPx(c,['√2=a/b','a·a=2·b·b','?'],'#4f6a7a')}}
 function vPuzzle(pid){const D=DE(),P=D.puzzles.find(x=>x.id===pid);if(!P)return vPuzzles();
  const pool=P.pasos.map((t,i)=>({t,i}));if(P.sobra)pool.push({t:P.sobra,i:-1});for(let i=pool.length-1;i>0;i--){const j=ri(0,i);[pool[i],pool[j]]=[pool[j],pool[i]]}const arm=[];
  pagina(P.t,P.enunciado,`<div class="pr-card"><p class="hj-lab">Tu demostración</p><ol class="pz-arm" data-pz-arm></ol><p class="hj-lab">Pasos para elegir${P.sobra?' · ojo: sobra uno':''}</p><div class="pz-pool" data-pz-pool></div>
   <div class="btns"><button type="button" class="btn coral" data-pz-rev>Revisar</button><button type="button" class="btn ghost" data-pz-pista>Pista</button><button type="button" class="btn ghost" data-pz-sol>Ver la demostración</button><button type="button" class="link" data-pz-reset>Empezar de nuevo</button></div>
   <p class="pr-msg" aria-live="polite"></p><div class="pr-pista" hidden><p class="hj-lab">Pista</p><p>${esc(P.pista)}</p></div><div class="pr-sol" hidden><p class="hj-lab">Demostración</p><ol>${P.pasos.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${P.sobra?`<p class="note">El paso que sobraba: «${esc(P.sobra)}»</p>`:''}</div></div>
   <nav class="ap-nav">${(k=>k>0?`<a class="btn ghost" href="#/estudio/demostrar/${D.puzzles[k-1].id}">← Anterior</a>`:'<span></span>')(D.puzzles.indexOf(P))}${(k=>k<D.puzzles.length-1?`<a class="btn ghost" href="#/estudio/demostrar/${D.puzzles[k+1].id}">Siguiente →</a>`:'')(D.puzzles.indexOf(P))}</nav>`);
  const pinta=()=>{V.querySelector('[data-pz-arm]').innerHTML=arm.length?arm.map((s,k)=>`<li><button type="button" class="pz-paso en" data-pz-q="${k}">${esc(s.t)}</button></li>`).join(''):'<li class="pz-vacio">Toca los pasos de abajo en el orden en que van.</li>';
   V.querySelector('[data-pz-pool]').innerHTML=pool.map((s,k)=>arm.includes(s)?'':`<button type="button" class="pz-paso" data-pz-a="${k}">${esc(s.t)}</button>`).join('')};pinta();
  const msg=V.querySelector('.pr-msg');
  V.onclick=ev=>{const t=ev.target;const a=t.closest('[data-pz-a]');if(a){arm.push(pool[+a.dataset.pzA]);msg.textContent='';pinta();return}
   const q=t.closest('[data-pz-q]');if(q){arm.splice(+q.dataset.pzQ,1);msg.textContent='';pinta();return}
   if(t.closest('[data-pz-reset]')){arm.length=0;msg.textContent='';pinta();return}
   if(t.closest('[data-pz-pista]')){V.querySelector('.pr-pista').hidden=false;return}
   if(t.closest('[data-pz-sol]')){V.querySelector('.pr-sol').hidden=false;return}
   if(t.closest('[data-pz-rev]')){let k=0;while(k<arm.length&&arm[k].i===k)k++;
    if(k===P.pasos.length&&arm.length===k){sonido('escape');e.pz[P.id]=e.pz[P.id]||today();saveR();msg.className='pr-msg bien';msg.textContent='¡Q.E.D.! La demostración está completa y en orden.';return}
    msg.className='pr-msg mal';const li=V.querySelectorAll('[data-pz-arm] li')[k];if(li)li.classList.add('pz-mal');
    msg.textContent=k===arm.length?(k?`Vas bien: los ${k} pasos están en orden. Sigue.`:'Elige el primer paso.'):arm[k].i===-1?`El paso ${k+1} no sirve para esta demostración: es el que sobra.`:k?`Los primeros ${k} pasos están bien; el paso ${k+1} no va ahí.`:'El primer paso no es ese.';if(k===arm.length)msg.className='pr-msg'}}}

 function vGaleria(){const D=DE(),cv=(w,h,a)=>`<canvas class="px gal-c" width="${w}" height="${h}" ${a}></canvas>`;
  const pjs=D.escapes.filter(h=>h.esc&&h.esc.pj);
  pagina('Galería de diseño','Todo lo que dibuja la app, en un solo lugar, para revisar el estilo antes de agregar historias o personajes. Las piezas y cómo se cambian están en docs/ESTILO_PIXEL.md.',`
   <h2 class="est-h">Clara</h2><div class="gal">${['quieta','paso1','paso2','alegre','parpadeo'].map(f=>`<figure>${cv(1,1,`data-g="clara" data-f="${f}"`)}<figcaption>${f}</figcaption></figure>`).join('')}</div>
   <h2 class="est-h">Personajes de las historias</h2><div class="gal">${pjs.map(h=>`<figure>${cv(1,1,`data-g="pj" data-h="${h.id}"`)}<figcaption>${esc(h.t)}</figcaption></figure>`).join('')}</div>
   <h2 class="est-h">Objetos</h2><div class="gal">${[...Object.keys(ICPX).map(k=>['ic',k]),['o','puerta|0'],['o','puerta|1'],['o','cofre|0'],['o','candado|0'],['o','candado|1']].map(([t,k])=>`<figure>${cv(1,1,`data-g="${t}" data-k="${k}"`)}<figcaption>${k.replace('|0','').replace('|1',' abierta')}</figcaption></figure>`).join('')}</div>
   <h2 class="est-h">Escenas</h2><div class="gal gal-esc">${D.escapes.map(h=>`<figure>${cv(160,100,`data-g="mini" data-h="${h.id}"`)}<figcaption>${esc(h.t)}</figcaption></figure>`).join('')}</div>
   <h2 class="est-h">Portadas</h2><div class="gal gal-esc"><figure>${cv(160,100,'data-g="sala"')}<figcaption>Escape room</figcaption></figure><figure>${cv(160,60,'data-g="det"')}<figcaption>Detective</figcaption></figure><figure>${cv(160,60,'data-g="piz"')}<figcaption>Olimpiada y demostraciones</figcaption></figure></div>
   <h2 class="est-h">Medallas</h2><div class="gal">${MEDALLAS.map((L,k)=>`<figure>${cv(20,26,`data-g="med" data-k="${k}"`)}<figcaption>${esc(L[1])}</figcaption></figure>`).join('')}</div>`);
  const pon=(c,im)=>{c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(im,0,0)};
  V.querySelectorAll('[data-g]').forEach(c=>{const g=c.dataset.g;try{
   if(g==='clara')pon(c,persona(CLARA,c.dataset.f));
   else if(g==='pj'){const h=D.escapes.find(x=>x.id===c.dataset.h);pon(c,figura(h.esc.pj,'quieta'))}
   else if(g==='ic')pon(c,iconoPx(c.dataset.k));
   else if(g==='o'){const[t,a]=c.dataset.k.split('|');pon(c,objeto(t,a==='1'))}
   else if(g==='mini')miniPx(c,D.escapes.find(x=>x.id===c.dataset.h));
   else if(g==='sala')salaPx(c);else if(g==='det')detectivePx(c);else if(g==='piz')pizarraPx(c,['2x+3=11','x=?'],'#6a5680');
   else if(g==='med')medallaPx(c,true,+c.dataset.k)}catch(_){}})}
 function vLogros(){const lg=e.logros||{},n=MEDALLAS.filter(L=>lg[L[0]]).length;
  pagina('Logros',`Llevas ${n} de ${MEDALLAS.length}. Se ganan jugando: escapando de historias, resolviendo casos del detective, problemas de olimpiada y demostraciones.`,`<div class="logros">${MEDALLAS.map((L,k)=>`<div class="logro${lg[L[0]]?' ok':''}"><canvas class="px" width="20" height="26" data-med="${k}" aria-hidden="true"></canvas><div><b>${esc(L[1])}</b><span>${esc(L[2])}</span>${lg[L[0]]?`<small>Ganado el ${fdate(lg[L[0]])}</small>`:''}</div></div>`).join('')}</div><p class="note" style="margin-top:16px">Sonidos: ${sonBtn()} (se apagan también desde el juego).</p><p class="note"><a class="link" href="#/estudio/estilo">Galería de diseño →</a></p>`);
  V.querySelectorAll('[data-med]').forEach(c=>medallaPx(c,!!lg[MEDALLAS[+c.dataset.med][0]],+c.dataset.med))}
 function vRetos(){const D=DE();pagina('Problemas de olimpiada','Problemas clásicos con respuesta numérica. Cada uno trae pistas que se abren de a una: intenta con la primera antes de pedir la siguiente.',`<div class="det-ofi"><canvas class="px" width="160" height="60" data-piz aria-hidden="true"></canvas><p class="det-cont der">${D.olimpiada.filter(p=>e.ol[p.id]).length} de ${D.olimpiada.length} resueltos</p></div><div class="ap-cards">${D.olimpiada.map((p,k)=>`<a class="ap-card" href="#/estudio/retos/${p.id}"><b>${k+1}. ${esc(p.t)}</b><span>${menos(p.q)}</span>${e.ol[p.id]?'<span class="est-n">✓ Resuelto</span>':''}</a>`).join('')}</div>`);{const c=V.querySelector('[data-piz]');c&&pizarraPx(c,['1·2·3···100','=100!','...000?'],'#6a5680')}}
 function vReto(pid){const D=DE(),k=D.olimpiada.findIndex(x=>x.id===pid),P=D.olimpiada[k];if(!P)return vRetos();let np=0,visto=false;
  pagina(`${k+1}. ${P.t}`,'',`<div class="pr-card"><p class="pr-q">${menos(P.q)}</p><form class="pr-in" data-ol><label>Respuesta =<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-ans="0"></label><div class="btns"><button class="btn coral" type="submit">Comprobar</button><button type="button" class="btn ghost" data-ol-p>Pista 1 de ${P.pistas.length}</button><button type="button" class="btn ghost" data-ol-s>Ver solución</button></div></form><p class="pr-msg" aria-live="polite"></p><div class="pr-pista" data-ol-ps hidden><p class="hj-lab">Pistas</p><ol></ol></div><div class="pr-sol" hidden><p class="hj-lab">Solución</p><ol>${P.sol.map(s=>`<li>${menos(s)}</li>`).join('')}</ol></div></div>
   <nav class="ap-nav">${k>0?`<a class="btn ghost" href="#/estudio/retos/${D.olimpiada[k-1].id}">← Anterior</a>`:'<a class="btn ghost" href="#/estudio/retos">← Todos</a>'}${k<D.olimpiada.length-1?`<a class="btn ghost" href="#/estudio/retos/${D.olimpiada[k+1].id}">Siguiente →</a>`:''}</nav>`,'#/estudio/retos','Problemas de olimpiada');
  const msg=V.querySelector('.pr-msg');
  V.onclick=ev=>{const t=ev.target;const b=t.closest('[data-ol-p]');if(b){const c=V.querySelector('[data-ol-ps]');c.hidden=false;if(np<P.pistas.length)c.querySelector('ol').insertAdjacentHTML('beforeend',`<li>${menos(P.pistas[np++])}</li>`);b.textContent=np<P.pistas.length?`Pista ${np+1} de ${P.pistas.length}`:'No hay más pistas';b.disabled=np>=P.pistas.length;return}
   if(t.closest('[data-ol-s]')){visto=true;V.querySelector('.pr-sol').hidden=false}};
  V.onsubmit=ev=>{ev.preventDefault();const s=V.querySelector('[data-ans]').value.trim();let v;try{v=numero(s)}catch(err){msg.className='pr-msg mal';msg.textContent=err.message;return}
   const ok=Math.abs(v-P.ans)<=Math.max(P.tol||1e-6*(1+Math.abs(P.ans)),decimales(s)>=2?0.5*10**-decimales(s):0);
   if(ok){sonido('abre');if(!e.ol[P.id]){e.ol[P.id]=today();saveR()}msg.className='pr-msg bien';msg.textContent=visto?'Correcto. Ahora intenta explicarlo sin mirar la solución.':np?`¡Correcto! Con ${np} ${np===1?'pista':'pistas'}.`:'¡Correcto, y sin pistas!';V.querySelector('.pr-sol').hidden=false}
   else{msg.className='pr-msg mal';msg.textContent=np<P.pistas.length?'Todavía no. ¿Abres una pista?':'Todavía no. Revisa la solución con calma.'}}}

 async function vRutas(){const D=DE();pagina('Rutas de lectura','Fichas de Aprende en un orden que cuenta una historia, con una pregunta en cada parada.',`<div class="ap-cards">${D.rutas.map(r=>{const s=e.ru[r.id]||{},n=r.pasos.filter((_,k)=>s[k]).length;return `<a class="ap-card" href="#/estudio/rutas/${r.id}"><b>${esc(r.t)}</b><span>${esc(r.intro)}</span><span class="est-n">${n===r.pasos.length?'✓ Completa':n?`${n} de ${r.pasos.length}`:`${r.pasos.length} paradas`}</span></a>`}).join('')}</div>`)}
 async function vRuta(rid){const D=DE(),r=D.rutas.find(x=>x.id===rid);if(!r)return vRutas();await aprende();await tema();const s=e.ru[r.id]=e.ru[r.id]||{},nd=desbloq(),M=mentes();
  const paso=(p,k)=>{let tit,cor,link,q,a;if(p.c){const c=(AP.conceptos||[]).find(x=>x.id===p.c)||{nombre:p.c,corto:''};tit=c.nombre;cor=c.corto;link=`<a class="link" href="#/aprende/c/${p.c}">Leer la ficha →</a>`;q=p.q;a=p.a}
   else{const j=M.findIndex(f=>f.quien===p.m),am=AP.mentes[p.m]||{};tit=am.nombre||p.m;cor=am.idea?am.idea.titulo:'';link=j>=0&&j<nd?`<a class="link" href="#/aprende/m/${j}">Leer su historia →</a>`:`<span class="note">Se desbloquea con tu hoja ${j+1} del cuaderno.</span>`;if(am.pregunta&&j<nd){q=am.pregunta.q;a=am.pregunta.a}}
   return `<li class="ru-paso${s[k]?' ok':''}"><p class="ru-t"><b>${esc(tit)}</b>${cor?` · ${esc(cor)}`:''}</p>${link}${q?`<div class="ru-q"><p>${menos(q)}</p><button type="button" class="link" data-ap-ans>Ver respuesta</button><p hidden>${menos(a)}</p></div>`:''}<label class="chk"><input type="checkbox" data-ru="${k}" ${s[k]?'checked':''}> Listo</label></li>`};
  pagina(r.t,r.intro,`<ol class="ru-lista">${r.pasos.map(paso).join('')}</ol>`,'#/estudio/rutas','Rutas de lectura');
  V.onchange=ev=>{const c=ev.target.closest('[data-ru]');if(!c)return;if(c.checked)s[c.dataset.ru]=1;else delete s[c.dataset.ru];saveR();c.closest('li').classList.toggle('ok',c.checked)}}
}
window.TDHEstudio={compilar,numero,iguales,UNIDADES,IDENT,grafica,mazo:()=>AP?mazo():[],DETECTIVE,armaEscape,finalCod,CINE,ESCENAS,ICON,armaEscena};

/* ---------- actualización automática: al volver a la app revisa si hay una versión nueva y se recarga sola ---------- */
const MIVER=(()=>{const s=document.querySelector('script[src*="app.js"]');const m=s&&s.src.match(/[?&]v=([^&#]+)/);return m?m[1]:null})();
const ocupado=()=>document.body.classList.contains('timing')||!!(document.activeElement&&document.activeElement.matches('input:not([type=checkbox]):not([type=radio]),textarea,select'))||!!document.querySelector('#qed:not([hidden]) .in,#hoja:not([hidden]) .hj-in,#share:not([hidden]) .sh-in,#nov')||(location.hash||'').startsWith('#/c/');
let revisando=false;
async function revisaVersion(){if(revisando||!MIVER||document.visibilityState!=='visible'||!navigator.onLine)return;revisando=true;
 try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=String((await r.json()).v||'');if(!v||v===MIVER)return;
  let ya=null;try{ya=sessionStorage.getItem(NS+'recarga')}catch(e){}if(ya===v)return;
  if(ocupado()){setTimeout(revisaVersion,60e3);return}
  try{sessionStorage.setItem(NS+'recarga',v)}catch(e){}
  location.reload()}catch(e){}finally{revisando=false}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')revisaVersion()});
addEventListener('pageshow',e=>{if(e.persisted)revisaVersion()});addEventListener('online',revisaVersion);
setTimeout(revisaVersion,3000);setInterval(revisaVersion,15*60e3);
window.TDHVersion={actual:()=>MIVER,revisar:revisaVersion};

/* La dominada carga su programa en segundo plano: al estar lista, se refresca el inicio */
/* otra pestaña guardó: releer lo de aquí y repintar */
function releeR(){let cambio=false;if(TDHGuarda.cambio(REG)){R=Object.assign({activos:[],perfil:{maxes:{},paso:2.5},hojas:[]},load(REG)||{});TDHGuarda.vio(REG);cambio=true}
 if(curF&&TDHGuarda.cambio(fkey(curF.id)))cambio=true;if(cambio&&!V.hidden&&/^(#\/?$|#\/p\/|#\/cuaderno|$)/.test(location.hash))route();else if(cambio&&V.hidden&&window.TDHDom)TDHDom.refresh()}
addEventListener('storage',e=>{if(e.key&&e.key.startsWith(NS))releeR()});let HOY0=today();
const vuelve=()=>{if(document.visibilityState!=='visible')return;releeR();if(HOY0!==today()){HOY0=today();if(!V.hidden&&location.hash.startsWith('#/p/'))route()}};
document.addEventListener('visibilitychange',vuelve);addEventListener('pageshow',vuelve);
/* diálogos: el foco no se sale, Escape cierra y al cerrar vuelve a donde estaba */
let FOCO=null;const dlgs=()=>[...document.querySelectorAll('#share:not([hidden]) .sh-in,#hoja:not([hidden]) .hj-in,#nov .nov-in,#qed:not([hidden]) .in')].pop();
document.addEventListener('focusin',e=>{if(!e.target.closest('#share,#hoja,#nov,#qed'))FOCO=e.target});
document.addEventListener('keydown',e=>{const d=dlgs();if(!d)return;if(e.key==='Escape'&&d.classList.contains('sh-in')){$('sh-x').click();return}if(e.key!=='Tab')return;
 const f=[...d.querySelectorAll('button,a[href],input,select')].filter(x=>!x.disabled&&x.getClientRects().length);if(!f.length)return;const i=f.indexOf(document.activeElement);
 if(i<0||e.shiftKey&&i===0||!e.shiftKey&&i===f.length-1){e.preventDefault();f[i<0||!e.shiftKey?0:f.length-1].focus()}});
new MutationObserver(()=>{if(dlgs()){abierto=true;return}if(abierto){abierto=false;const x=FOCO&&document.contains(FOCO)&&FOCO.getClientRects().length?FOCO:document.querySelector('[data-vtab][aria-current],.vtabs button');if(x&&(!document.activeElement||document.activeElement===document.body))x.focus({preventScroll:true})}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});var abierto=false;

const waitDom=setInterval(()=>{if(window.TDHDom&&TDHDom.ready()){clearInterval(waitDom);const h=location.hash||'#/';if((h==='#/'||h==='#')&&R.modo==='completa')viewHome()}},300);
setTimeout(()=>clearInterval(waitDom),15000);
applyEstilo();
/* al abrir la app se llega directo a la sesión del programa en curso */
if((!location.hash||location.hash==='#')&&R.modo==='completa'&&R.ult&&R.activos.includes(R.ult)&&(load(isLogro(R.ult)?keyOf(R.ult):fkey(R.ult))||{}).started)history.replaceState(null,'','#/p/'+R.ult);
route();
/* las frases llegan aparte: al tenerlas, la dominada repinta su Hoy con la pista de la mente */
tema().then(()=>{if(window.TDHDom&&TDHDom.ready()&&$('hoy')&&$('hoy').innerHTML)TDHDom.refresh()});
}
