{
const NS=(window.SABOR&&SABOR.ns)||'tdh-';
/* guardado compartido: si el teléfono no deja guardar, avisa y conserva lo escrito en memoria para el respaldo */
const MEM={},VISTO={};
window.TDHGuarda={mem:MEM,
 set(k,v){const t=JSON.stringify(v);try{localStorage.setItem(k,t);VISTO[k]=t;delete MEM[k];if(!Object.keys(MEM).length){const n=document.getElementById('nog');if(n)n.hidden=true}return true}catch(e){MEM[k]=t;const n=document.getElementById('nog');if(n)n.hidden=false;return false}},
 vio(k){try{VISTO[k]=localStorage.getItem(k)}catch(e){}},
 cambio(k){try{return !(k in MEM)&&k in VISTO&&localStorage.getItem(k)!==VISTO[k]}catch(e){return false}},
 persiste(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}};
let PROG,THEME,EX,ACC,PH,TEST,WU,Q,MATH,HILB,METRICS,TP,MAIN,DEF;
const rng=x=>Array.isArray(x)?x[0]+'–'+x[1]:x;
function fmt(d){if(d.texto)return d.texto;let t=d.series!=null?d.series+' × ':'';
 if(d.reps!=null)t+=rng(d.reps)+(d.bajadaSeg?' de '+d.bajadaSeg+' s':'');else if(d.seg!=null)t+=rng(d.seg)+' s';
 if(d.nota)t+=', '+d.nota;return t}
const restLab=s=>s>=60&&s%60===0?(s/60)+' min':s+' s';
const item=i=>[i.ejercicio,fmt(i.dosis),restLab(i.descansoSeg),i.dosis.detalle||'',i.dosis];
/* una serie menos: sesión liviana, semana suave y versión de cuidado */
function menos(e){const o=e[4];if(!o||!(o.series>1))return e;const n=o.series-1,d=Object.assign({},o,{series:n});if(d.texto){d.texto=d.texto.replace(/^\d+/,n);if(n===1)d.texto=d.texto.replace('escaleras','escalera')}return[e[0],fmt(d),e[2],e[3],d]}
function adapt(pg,th){
 PROG=pg;THEME=th;EX={};ACC=[];METRICS=[];
 for(const [k,e] of Object.entries(pg.ejercicios)){EX[k]={t:e.nombre,m:e.metrica?[e.metrica.unidad,e.metrica.etiqueta]:null,h:e.tecnica,a:e.alternativa,sub:e.sustituto,bandas:e.bandas||null,pasos:e.pasos||null,err:e.errores||'',diag:e.diagrama||null,fig:e.figura||k};
  if(e.accesorio)ACC.push(k);if(e.metrica&&e.metrica.grafico)METRICS[e.metrica.principal?'unshift':'push']([k,e.metrica.grafico,e.metrica.unidad])}
 MAIN=METRICS[0]?METRICS[0][0]:null;
 PH=pg.fases.map(f=>({id:f.id,n:f.nombre,d:f.descripcion,chk:f.chequeo||null,w:f.semanas.map(sem=>sem.map(item))}));
 TP=PH.length;TEST=pg.prueba.ejercicios.map(item);WU=pg.calentamiento||[];
 Q=pg.evaluacion.preguntas.map(q=>({k:q.id,t:q.texto,rol:q.rol,o:q.opciones.map(o=>[o.valor,o.texto])}));
 DEF={};pg.evaluacion.preguntas.forEach(q=>DEF[q.id]=q.defecto??q.opciones[0].valor);
 MATH=(th.frases||[]).map(x=>({w:x.quien+(x.frase&&x.atribuida?' · frase atribuida':''),q:x.frase,f:x.dato}));
 HILB=th.fraseFinal?{w:th.fraseFinal.quien,q:th.fraseFinal.frase,f:th.fraseFinal.dato}:(MATH[0]||{w:'',q:'',f:''});
}
const opt=id=>{const q=PROG.evaluacion.preguntas.find(x=>x.id===id);return q&&q.opciones.find(o=>o.valor===S.a[id])};
const role=r=>{const q=PROG.evaluacion.preguntas.find(x=>x.rol===r);return q?opt(q.id):null};


let KEY=NS+'primera-dominada-v2';
const keyOf=id=>id==='primera-dominada'?NS+'primera-dominada-v2':NS+'logro-'+id;
const fresh=()=>({v:2,prog:PROG?PROG.id:null,a:Object.assign({},DEF),weeks:null,started:null,done:{},notes:{},log:{},checks:{},sel:null,qed:null,metric:null});
let S;
function loadState(){KEY=keyOf(PROG.id);S=fresh();try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.v===2)S=Object.assign(fresh(),v);else if(PROG.id==='primera-dominada'){const o=JSON.parse(localStorage.getItem(NS+'primera-dominada-v1')||'null');if(o&&o.a){S.a=Object.assign(S.a,o.a);S.done=o.done||{};S.notes=o.notes||{}}}}catch(e){}if(!S.metric||!METRICS.find(m=>m[0]===S.metric))S.metric=MAIN;if(!S.checks||typeof S.checks!=='object')S.checks={};TDHGuarda.vio(KEY)}
const save=()=>TDHGuarda.set(KEY,S);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fdate=s=>{if(!s)return'';const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'})};
const msg=t=>{$('msg').textContent=t};

function level(a){let L=Infinity;PROG.evaluacion.preguntas.forEach(q=>{const o=q.opciones.find(x=>x.valor===a[q.id]);if(o&&o.faseMax)L=Math.min(L,o.faseMax)});return L===Infinity?1:Math.max(1,Math.min(L,PH.length))}
function gen(a){const L=level(a),W=[];for(let p=L-1;p<TP;p++)for(let k=0;k<PH[p].w.length;k++)W.push({p,k});W.push({p:TP,k:0});return W}
const locked=()=>!!S.started;
const tqTodo=()=>Q.every(q=>(S.tq||{})[q.k]);
/* sin responder todo y todavía en la primera semana: las preguntas siguen abiertas y el plan se ajusta */
const porRevisar=()=>locked()&&!S.tqok&&!tqTodo()&&curWeek(plan())===0;
const editando=()=>!locked()||!!S.edit||porRevisar();
const deFase=k=>PROG.evaluacion.preguntas.find(q=>q.id===k).opciones.some(o=>o.faseMax);
const abierta=k=>!locked()||(editando()&&(!deFase(k)||curWeek(plan())===0));
const plan=()=>locked()&&S.weeks?S.weeks:gen(S.a);
const nd=()=>{const o=role('diasPorSemana');return o?+o.valor:3};
const quita=()=>PROG.evaluacion.preguntas.some(q=>{const o=q.opciones.find(x=>x.valor===S.a[q.id]);return o&&o.quitaAccesorios});
/* la bajada pedida no supera el 70 % de la mejor bajada anotada (o la que declaró al partir); la primera colgada parte de lo que aguanta */
function marcaNeg(){let b=0;for(const id in S.log){const v=+S.log[id].neg;if(v>b)b=v}if(MAIN==='neg')for(const p in S.checks){const v=+(S.checks[p].neg||0);if(v>b)b=v}
 if(!b)PROG.evaluacion.preguntas.forEach(q=>{const o=opt(q.id);if(o&&o.marca&&o.marca.neg)b=o.marca.neg});return b}
function aMedida(e,w){const o=e[4];if(!o)return e;
 if(o.bajadaSeg){const b=marcaNeg(),t=b?Math.max(3,Math.round(b*.7)):0;if(t&&t<o.bajadaSeg){const d=Object.assign({},o,{bajadaSeg:t});return[e[0],fmt(d),e[2],`Ajustada a tu mejor bajada (${b} s). El plan apunta a ${o.bajadaSeg} s.`,d]}}
 if(e[0]==='colgada'&&w.p===0&&w.k===0&&!w.l){let c=0;PROG.evaluacion.preguntas.forEach(q=>{const x=opt(q.id);if(x&&x.marca&&x.marca.colgada)c=x.marca.colgada});if(c){const d=Object.assign({},o,{seg:c});return[e[0],fmt(d),e[2],'Si te sobra, aguanta un poco más en cada una.',d]}}
 return e}
function exOf(w){let ex=(w.p===TP?TEST:PH[w.p].w[w.k]).map(e=>aMedida(e,w));if(quita())ex=[...ex.filter(e=>!ACC.includes(e[0])),...ex.filter(e=>ACC.includes(e[0]))];return ex}
/* como complemento, remo y curl van al final y son opcionales */
const opc=k=>quita()&&ACC.includes(k);
const exName=k=>{const sb=EX[k].sub;return sb&&Object.entries(sb.si).every(([q,v])=>S.a[q]===v)?sb.nombre:EX[k].t};
function days(w){
 const ex=exOf(w);
 if(w.p===TP)return PROG.prueba.dias.map((d,j)=>({n:'Día '+(j+1),ex:d.dosis?ex.map(e=>d.dosis[e[0]]?[e[0],fmt(d.dosis[e[0]]),e[2],e[3],d.dosis[e[0]]]:e):ex,note:d.nota||''}));
 const sl=PROG.sesionLiviana,out=[];for(let d=0;d<(w.n||nd());d++){const lv=!!w.l||!!(sl&&d===sl.dia-1),q=(sl&&sl.quita)||[],x=lv?ex.filter(e=>!q.includes(e[0])).map(menos):ex;out.push({n:'Día '+(d+1),ex:x,lv,note:w.l?'Semana suave: una serie menos en cada ejercicio, para volver sin apuro.':lv?sl.nota:''})}return out;
}
/* versión suave de una sesión cuando el codo o el hombro vienen cargados */
function dia(W,i,j){const d=days(W[i])[j],c=PROG.cuidado;if(!d||!c||!(S.care||{})[i+'-'+j])return d;const x=d.ex.filter(e=>!c.quita.includes(e[0])&&exName(e[0])===EX[e[0]].t);return Object.assign({},d,{ex:d.lv?x:x.map(menos),care:true})}
/* mete una semana en el lugar i y corre lo anotado de ahí en adelante */
function meter(i,w){S.weeks.splice(i,0,w);for(const m of['done','notes','log','care','bnd']){const o=S[m];if(!o)continue;const r={};for(const k in o){const [a,b]=k.split('-').map(Number);r[(a>=i?a+1:a)+'-'+b]=o[k]}S[m]=r}}
/* saca n semanas desde i: lo anotado en ellas queda archivado y lo que sigue se corre a su lugar */
function sacar(i,n){S.weeks.splice(i,n);S.fuera=S.fuera||[];const arch={};for(const m of['done','notes','log','care','bnd']){const o=S[m];if(!o)continue;const r={};for(const k in o){const [a,b]=k.split('-').map(Number);if(a>=i&&a<i+n){(arch[m]=arch[m]||{})[k]=o[k]}else r[(a>=i+n?a-n:a)+'-'+b]=o[k]}S[m]=r}if(Object.keys(arch).length)S.fuera.push(Object.assign({f:today()},arch))}
const tieneAlgo=i=>['done','notes','log','bnd'].some(m=>Object.keys(S[m]||{}).some(k=>k.startsWith(i+'-')&&(typeof S[m][k]!=='object'||Object.keys(S[m][k]).length)&&S[m][k]!==''));
/* primera sesión por hacer; una prueba ya rendida no se repite si el plan sigue */
function pendiente(W){for(let i=0;i<W.length;i++){if(W[i].p===TP&&i<W.length-1&&weekOk(W,i))continue;const n=days(W[i]).length;for(let j=0;j<n;j++)if(!S.done[i+'-'+j])return[i,j]}return[-1,-1]}
function ultima(){const A=window.TDHApp,l=[S.last,S.ret,A&&A.ultima&&A.ultima(PROG.id),...Object.values(S.checks).map(c=>c.date)].filter(Boolean).sort();return l.pop()||null}
function pausa(){const u=ultima();if(!u||!S.started||S.qed||!Object.keys(S.done).length)return 0;const [y,m,d]=u.split('-').map(Number);return Math.round((new Date().setHours(12,0,0,0)-new Date(y,m-1,d,12))/864e5)}
function vuelta(W,i){const n=pausa();if(n<10||i<0)return'';const larga=n>=28&&W[i].p>0;
 return `<div class="panel" id="vuelta"><h4>Pasaron ${n} días: retoma con calma</h4><p>Lo que hiciste sigue anotado. ${larga?`Tras una pausa larga conviene una semana suave de la fase anterior, ${esc(PH[W[i].p-1].n)}.`:'Una semana suave, con una serie menos, ayuda a volver sin molestias.'}</p><div class="btns"><button type="button" class="btn coral" data-vuelta="suave">Partir con una semana suave</button>${i>0&&W[i-1].p<TP&&!W[i-1].l?'<button type="button" class="btn ghost" data-vuelta="rep">Repetir la última semana</button>':''}<button type="button" class="btn ghost" data-vuelta="igual">Seguir donde iba</button></div></div>`}
/* si un número anotado ya es la meta, se pregunta ahí mismo */
function metaHTML(id,k,v){const m=PROG.objetivo.metrica;return m&&!S.qed&&m.ejercicio===k&&+v>=m.alMenos?`<div class="panel meta" data-meta><p><b>${esc(m.pregunta)}</b></p><div class="btns"><button type="button" class="btn coral" data-logro="${id}">Sí, ¡salió!</button><button type="button" class="btn ghost" data-logro-no>Todavía no</button></div></div>`:''}
function lograr(id){const W=plan(),[i,j]=id.split('-').map(Number),nueva=!S.done[id];S.qed=today();S.last=S.qed;S.done[id]=true;save();
 if(nueva&&window.TDHApp&&TDHApp.hojaMuda)TDHApp.hojaMuda({p:PROG.id,k:id,t:`${PROG.titulo||PROG.nombre} · ${W[i].p===TP?'la prueba':'semana '+(i+1)}, día ${j+1}`});all();celebrate()}
function weekOk(W,i){const n=days(W[i]).length;let ok=0;for(let j=0;j<n;j++)if(S.done[i+'-'+j])ok++;return W[i].p===TP?ok>0:ok===n}
function curWeek(W){for(let i=0;i<W.length;i++)if(!weekOk(W,i))return i;return W.length-1}
function totals(W){let t=0,d=0;W.forEach((w,i)=>days(w).forEach((_,j)=>{t++;if(S.done[i+'-'+j])d++}));return{t,d}}
function best(k){let b=0;for(const id in S.log){const v=+S.log[id][k];if(v>b)b=v}if(k===MAIN)for(const p in S.checks){const v=+(S.checks[p].neg||0);if(v>b)b=v}return b}
const unit=(k,v)=>{const m=EX[k]&&EX[k].m;if(!m)return String(v);return m[0]==='s'?v+' s':m[0]==='kg'?v+' kg':v+' '+(+v===1?'dominada':'dominadas')};
function restSec(r){const m=r.match(/(\d+)\s*(min|s)/);return m?(+m[1])*(m[2]==='min'?60:1):60}

function lockIn(){if(!locked()){S.weeks=gen(S.a);S.started=today();S.grip=gripDe();TDHGuarda.persiste();if(PROG.novedad)S.nov=novId()}}

function renderQs(){
 const L=locked();
 const tq=S.tq||{};$('qs').innerHTML=Q.map(q=>`<div class="q"><span class="t">${q.t}</span><div class="seg">${q.o.map(([v,l])=>`<button type="button" data-k="${q.k}" data-v="${v}" aria-pressed="${(L||tq[q.k])&&S.a[q.k]===v}" ${abierta(q.k)?'':'disabled'}>${l}</button>`).join('')}</div></div>`).join('');
 $('hsub').textContent=porRevisar()?'Tu plan ya partió. Revisa que estas respuestas sean las tuyas: si cambias alguna, el plan se ajusta y lo anotado se queda.':L&&S.edit?(curWeek(plan())===0?'Cambia lo que necesites: el plan se ajusta y lo anotado se queda.':'Puedes cambiar los días, la banda y la forma de hacerlo. Lo anotado se queda.'):L?`Tu plan está en marcha desde el ${fdate(S.started)}.`:'Desde dónde partes. Hazlo con calma, después de calentar un poco los hombros.';
}
function renderResult(W){
 const p=PH[Math.min(W[0].p,TP-1)],mn=role('modo');
 const falta=locked()?0:Q.filter(q=>!(S.tq||{})[q.k]).length;
 $('result').innerHTML=`<span>${locked()?'Empezaste en':'Empiezas en'}</span><strong>Fase ${W[0].p+1} · ${p.n}</strong><span>${W.length} semanas · ${nd()} días por semana</span><span class="note">${mn&&mn.nota?mn.nota:p.d}</span>${locked()?(editando()?'<button type="button" class="btn empieza" id="qok">Listo, así está bien</button>':'<button type="button" class="link empieza" id="qedit">Cambiar mis respuestas</button>'):falta?`<span class="empieza">Te ${falta===1?'falta 1 respuesta':'faltan '+falta+' respuestas'} para armar tu plan.</span>`:'<button type="button" class="btn coral empieza" id="empezar">Empezar mi plan</button>'}`;
 const g=PROG.agarre,el=$('agarre');if(el)el.innerHTML=g?`<div class="q"><span class="t">Tu agarre en la barra</span><div class="tabs">${g.opciones.map(o=>`<button type="button" data-agarre="${o.valor}" aria-pressed="${gripDe()===o.valor}">${esc(o.texto)}</button>`).join('')}</div><p class="note" style="margin:6px 0 0">${esc(g.opciones.find(o=>o.valor===gripDe()).nota)}</p>${caminoHTML(g.camino)}</div>`:'';
}
/* plan nuevo: parte con el agarre más fácil, o con el que ya venía usando en la primera dominada */
function gripDe(){const g=PROG.agarre;if(!g)return undefined;if(S.grip||S.started)return S.grip||g.defecto;let h=null;if(PROG.id!=='primera-dominada')try{h=(JSON.parse(localStorage.getItem(NS+'primera-dominada-v2')||'{}')||{}).grip}catch(e){}
 return g.opciones.some(o=>o.valor===h)?h:(g.camino&&g.camino.recomendado)||g.defecto}
/* por qué conviene partir con el agarre más fácil */
function caminoHTML(c){return c?`<details class="camino" ${locked()?'':'open'}><summary>${esc(c.titulo)}</summary><p>${esc(c.texto)}</p><ol>${c.pasos.map(x=>{const [a,...b]=x.split(':');return `<li><b>${esc(a)}:</b>${esc(b.join(':'))}</li>`}).join('')}</ol><p>${esc(c.cierre)}</p></details>`:''}
function renderStat(W){
 const {t,d}=totals(W),cur=curWeek(W),bn=MAIN?best(MAIN):0,ml=METRICS[0];
 $('stat').innerHTML=S.qed?`<div><b>∎ Demostrado</b><span>el ${fdate(S.qed)}</span></div><div><b>${d} / ${t}</b><span>sesiones</span></div>`
 :`<div><b>${d} / ${t}</b><span>sesiones hechas</span></div><div><b>Semana ${cur+1}</b><span>de ${W.length}</span></div>${bn?`<div><b>${unit(MAIN,bn)}</b><span>${ml[1].toLowerCase()}</span></div>`:''}`;
}

function checkPanel(W,i){
 let b=i-1;while(b>0&&W[b].l)b--;if(b<0)return'';const pr=W[b];if(pr.l)return'';
 if(pr.p>=TP||pr.k!==PH[pr.p].w.length-1||!PH[pr.p].chk||!weekOk(W,b)||S.checks[pr.p])return'';
 for(let j=0;j<4;j++)if(S.done[i+'-'+j])return'';
 const ck=PH[pr.p].chk,nb=best(MAIN),thr=ck.saltarSiAlMenos,can=thr!=null&&pr.p+2<TP&&W[i]&&W[i].p===pr.p+1,um=EX[MAIN].m,ul=um[0]==='n'?'':' '+um[0];
 return `<div class="panel" id="chkp" data-p="${pr.p}" data-i="${i}"><h4>Fin de la fase ${PH[pr.p].n}</h4><p>${esc(ck.texto||'Un chequeo rápido antes de seguir.')}</p>
 <label class="lg" style="color:var(--ink)">${esc(ck.etiqueta||'Hoy')} <input type="number" inputmode="decimal" id="chkneg" placeholder="${nb?'mejor: '+nb:''}" style="width:104px" min="0" step="1">${ul}</label>
 <p class="note">${can?`Si llegas a ${unit(MAIN,thr)} o más, puedes saltarte la fase ${PH[pr.p+1].n}.`:'Elige cómo seguir.'}</p>
 <div class="btns"><button class="btn" data-c="go">Seguir con el plan</button><button class="btn ghost" data-c="rep">Me costó: repetir una semana</button>${can?`<button class="btn coral" data-c="skip" data-thr="${thr}">Avanzar: saltar a ${PH[pr.p+2].n}</button>`:''}</div></div>`;
}
function testPanel(W,i){
 const w=W[i];if(w.p!==TP||S.qed||!weekOk(W,i)||i!==W.length-1)return'';
 return `<div class="panel"><h4>Todavía no sale, y es normal</h4><p>${esc(PROG.prueba.siNoSale.texto)}</p><div class="btns"><button class="btn" id="morecasi">Sumar dos semanas y otra prueba</button></div></div>`;
}

function bandaHTML(W,id,k){const B=EX[k].bandas;if(!B||exName(k)!==EX[k].t)return'';const b=S.bnd||{},prev=[];for(let i=0;i<W.length;i++)for(let j=0;j<7;j++){const x=i+'-'+j;if(x!==id&&S.done[x]&&b[x])prev.push(b[x])}
 const u=prev[prev.length-1],sube=prev.length>1&&u===prev[prev.length-2]&&B.indexOf(u)<B.length-1;
 return `<label class="lg">Banda <select data-banda="${id}"><option value="">${u?'última: '+esc(u):'elige'}</option>${B.map(x=>`<option ${b[id]===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>${sube&&!b[id]?`<span class="det">Van dos sesiones con la ${esc(u)}. Si te salieron cómodas, prueba una más delgada.</span>`:''}`}
function careHTML(id,on){if(!PROG.cuidado||S.done[id])return'';const n=Object.keys(S.care||{}).length;
 return on?`<div class="hoy-nota" data-suave><b>Versión suave de hoy.</b> ${esc(PROG.cuidado.nota)}${n>1?' Ya lo marcaste otras veces: descansa tres o cuatro días antes de volver a la barra.':''} <button type="button" class="link" data-care="${id}">Volver a la sesión normal</button></div>`:`<button type="button" class="link" data-care="${id}">¿Codo u hombro cargado hoy?</button>`}
function exHTML(W,i,j){const d=dia(W,i,j);const id=i+'-'+j,lg=S.log[id]||{},ag=PROG.agarre,gr=gripDe(),pal=k=>ag&&gr!==ag.defecto&&ag.ejercicios.includes(k)?ag.opciones.find(o=>o.valor===gr).texto:'';return d.ex.map(([k,dose,rest,det])=>{const m=EX[k].m;return `<div class="ex"><a href="#t-${k}">${exName(k)}</a><span class="d${dose.length>16?' long':''}">${dose}</span>${opc(k)?'<span class="det"><span class="tag">Opcional</span> si ya lo hiciste en tu rutina, sáltalo</span>':''}${det?`<span class="det">${esc(det)}</span>`:''}${pal(k)?`<span class="det">${esc(pal(k))}</span>`:''}<div class="row2"><button type="button" class="rest" data-rest="${restSec(rest)}" data-name="${esc(exName(k))}">⏱ Descanso ${rest}</button>${m?`<label class="lg"><input type="number" inputmode="decimal" min="0" step="${m[0]==='kg'?'0.5':'1'}" data-log="${id}|${k}" value="${esc(lg[k]??'')}" aria-label="${esc(exName(k))}: ${m[1]}"> ${m[1]}</label>`:''}${bandaHTML(W,id,k)}</div>${metaHTML(id,k,lg[k])}</div>`}).join('')}
function dayCard(W,i,j,hoy){const w=W[i],d=dia(W,i,j);const id=i+'-'+j;return `<div class="day ${S.done[id]?'done':''}"><h4>${hoy?'Tu sesión':d.n}${S.done[id]?'<span class="hand" style="color:var(--coral)">∎</span>':''}</h4>
 <details class="wu"><summary>Calentamiento · 5 min</summary><ul>${WU.map(x=>`<li>${x}</li>`).join('')}</ul></details>${hoy&&w.p<TP?careHTML(id,d.care):''}
 ${exHTML(W,i,j)}
 ${d.note?`<p class="note" style="margin:4px 0 0">${d.note}</p>`:''}
 ${w.p===TP?`<label class="chk"><input type="checkbox" id="win" data-w="${id}" ${S.qed?'checked':''}> ${esc(PROG.objetivo.texto)}</label>`:''}
 <label class="chk"><input type="checkbox" data-id="${id}" ${S.done[id]?'checked':''}> Sesión hecha</label>
 <input type="text" data-n="${id}" aria-label="Notas de la sesión" placeholder="Notas (cómo te sentiste, qué costó…)" value="${esc(S.notes[id]||'')}"></div>`}
function renderWeeks(){
 const W=plan();
 if(S.sel==null||S.sel>=W.length)S.sel=curWeek(W);
 $('weeks').innerHTML=W.map((w,i)=>`<button role="tab" data-w="${i}" class="${i===S.sel?'on':''} ${weekOk(W,i)?'ok':''}" aria-selected="${i===S.sel}">${w.p===TP?'Prueba':'Semana '+(i+1)}</button>`).join('');
 const i=S.sel,w=W[i],q=w.p===TP||!MATH.length?HILB:MATH[(i+mo)%MATH.length];
 const title=w.p===TP?PROG.prueba.nombre:`Fase ${w.p+1} · ${PH[w.p].n}`+(w.l?' · semana suave':w.k?` · semana ${w.k+1}: un poco más`:'');
 const L=locked();
 $('week').innerHTML=checkPanel(W,i)+testPanel(W,i)+`<div class="wkhead"><h3>${title}</h3></div>${(q.q||q.f)?`<div class="mx">${q.q?`<p class="quote">“${q.q}”</p>`:''}<p class="who">${q.w}</p><p class="fact"><b>¿Sabías que…?</b> ${q.f}</p><div class="mx-acc">${w.p===TP||!MATH.length?'':`<a class="more" href="#/aprende/m/${(i+mo)%MATH.length}">Leer más</a>`}${w.p===TP||MATH.length<2?'':'<button type="button" class="more" id="more">Otro dato →</button>'}</div></div>`:''}
 <div class="days">${(()=>{const D=days(w),toca=Math.max(0,D.findIndex((_,j)=>!S.done[i+'-'+j])),pl=window.TDHApp&&TDHApp.plegado;return D.map((d,j)=>pl?pl(PROG.id+i+'-'+j,d.n+(d.lv?' · liviana':''),!!S.done[i+'-'+j],j===toca,dayCard(W,i,j)):dayCard(W,i,j)).join('')})()}</div>`;
 const wb=$('weeks'),b=wb.querySelector('.on');if(b){const l=b.offsetLeft-wb.offsetLeft,r=l+b.offsetWidth;if(l<wb.scrollLeft||r>wb.scrollLeft+wb.clientWidth)wb.scrollLeft=l-16}
}

/* figuras de tiza */
const C='var(--on-board)',K='var(--acc-b)';
const ln=(a,b,c,d,col)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"${col?` stroke="${col}"`:''}/>`;
const hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="none"/>`;
const bar=y=>`<line x1="14" y1="${y}" x2="86" y2="${y}" stroke-width="4"/>`;
const up=(x,y1,y2)=>`<path d="M${x},${y1} L${x},${y2} M${x-5},${y2+5} L${x},${y2} L${x+5},${y2+5}" stroke="${K}"/>`;
const dn=(x,y1,y2)=>`<path d="M${x},${y1} L${x},${y2} M${x-5},${y2-5} L${x},${y2} L${x+5},${y2-5}" stroke="${K}"/>`;
const HANG=bar(14)+hd(50,30)+ln(40,40,60,40)+ln(40,40,38,14)+ln(60,40,62,14)+ln(50,37,50,66)+ln(50,66,45,92)+ln(50,66,55,92);
const TOP=bar(24)+hd(50,15)+`<path d="M41,28 L32,36 L38,24 M59,28 L68,36 L62,24" fill="none"/>`+ln(41,28,59,28)+ln(50,22,50,54)+ln(50,54,46,84)+ln(50,54,54,84);
const MID=bar(18)+hd(50,30)+`<path d="M41,40 L29,38 L37,18 M59,40 L71,38 L63,18" fill="none"/>`+ln(41,40,59,40)+ln(50,37,50,68)+ln(50,68,46,94)+ln(50,68,54,94);
const FIG={
 colgada:HANG,
 escap:HANG+up(80,52,36),
 isoarr:TOP+`<text x="68" y="64" fill="${K}" stroke="none" font-family="Caveat" font-size="20">5 s</text>`,
 neg:TOP+dn(82,30,64),
 banda:MID+`<path d="M44,18 Q26,70 50,98 Q74,70 56,18" fill="none" stroke="${K}" stroke-dasharray="4 4"/>`,
 iso3:MID+ln(10,20,10,90,'var(--on-board-soft)')+`<circle cx="10" cy="24" r="3" fill="${K}" stroke="none"/><circle cx="10" cy="52" r="3" fill="${K}" stroke="none"/><circle cx="10" cy="80" r="3" fill="${K}" stroke="none"/>`,
 single:TOP+`<text x="62" y="68" fill="${K}" stroke="none" font-family="Caveat" font-size="24">x=1</text>`,
 media:MID+up(84,70,40),
 escalera:TOP+`<path d="M64,88 L64,78 L74,78 L74,66 L84,66 L84,54 L94,54" fill="none" stroke="${K}"/>`,
 remo:ln(6,96,94,96,'var(--on-board-soft)')+hd(20,44)+ln(28,47,68,47)+`<path d="M68,47 L50,70 L53,95 L38,95" fill="none"/>`+ln(32,47,42,84)+`<circle cx="42" cy="84" r="11" fill="none"/><circle cx="42" cy="84" r="2" fill="${C}"/>`+up(82,84,60),
 curl:hd(46,14)+ln(46,21,46,58)+ln(46,58,42,93)+ln(46,58,52,93)+ln(46,26,47,44)+ln(47,44,60,33)+`<rect x="56" y="27" width="10" height="8" rx="2" fill="none"/>`+`<path d="M72,52 Q80,38 70,26" fill="none" stroke="${K}"/>`,
 hollow:ln(2,80,98,80,'var(--on-board-soft)')+hd(22,50)+`<path d="M30,55 Q38,71 54,74 Q74,70 93,54" fill="none"/>`+ln(31,58,55,60)+dn(54,24,52)+`<path d="M30,61 L30,79 M93,59 L93,79" stroke="${K}" stroke-width="1.6" stroke-dasharray="2 3"/>`
};
/* remo Pendlay en dos posiciones, de perfil */
const cuerpoR=x=>hd(x+16,42)+ln(x+24,46,x+64,46)+`<path d="M${x+64},46 L${x+46},70 L${x+49},95 L${x+34},95" fill="none"/>`;
const disco=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${K}"/><circle cx="${x}" cy="${y}" r="2.6" fill="${K}" stroke="none"/>`;
const tx=(x,y,s,a)=>`<text x="${x}" y="${y}" fill="${C}" stroke="none" font-size="8" font-weight="600" text-anchor="${a||'middle'}" style="font-family:var(--font)">${s}</text>`;
const DIAG={remo:()=>`<svg class="diag" viewBox="0 0 200 128" role="img" aria-label="Remo Pendlay de perfil. Posición 1: torso paralelo al suelo, brazos estirados y barra en el suelo. Posición 2: la barra toca la parte baja del pecho, con los codos atrás y el torso quieto." fill="none" stroke="${C}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
 ${ln(4,97,92,97,'var(--on-board-soft)')}${ln(108,97,196,97,'var(--on-board-soft)')}
 ${cuerpoR(8)}${ln(36,46,46,84)}${disco(46,84)}<path d="M32,36 L72,36" stroke="${K}" stroke-width="1.6" stroke-dasharray="3 4"/>${tx(52,30,'espalda recta')}
 ${cuerpoR(112)}<path d="M140,46 L158,31 L154,56" fill="none"/>${disco(154,56)}<path d="M186,84 L186,56 M181,61 L186,56 L191,61" stroke="${K}"/>${tx(158,22,'codos atrás')}
 ${tx(48,112,'1. Barra en el suelo')}${tx(152,112,'2. Barra al pecho')}${tx(100,123,'y de vuelta al suelo en cada repetición')}</svg>`};
const CABEZA={colgada:[50,30,1],escap:[50,30,1],isoarr:[50,15,1],neg:[50,15,1],banda:[50,30,1],iso3:[50,30,1],single:[50,15,1],media:[50,30,1],escalera:[50,15,1],remo:[20,44,1],curl:[46,14,1],hollow:[22,50,-1]};
const cola=k=>{const c=CABEZA[k];if(!c)return'';const [x,y,s]=c;return `<path d="M${x+5*s},${y-5} C${x+16*s},${y-7} ${x+18*s},${y+5} ${x+13*s},${y+18}" stroke-width="3.4"/><circle cx="${x+8*s}" cy="${y-6}" r="2.4" fill="${K}" stroke="none"/>`};
const mujer=()=>!!(window.TDHApp&&TDHApp.trato&&TDHApp.trato()==='f');
const svgFig=k=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${FIG[k]||''}${mujer()?cola(k):''}</svg>`;
function renderTec(){$('tec').innerHTML=Object.entries(EX).map(([k,e])=>`<div class="card" id="t-${k}">${svgFig(e.fig)}<div><h4>${e.t}</h4><p>${e.h}</p>${e.pasos?'':e.a?`<p class="alt">${e.a}</p>`:''}</div>${e.pasos?`<details class="paso-a-paso"><summary>Paso a paso, con dibujo</summary>${DIAG[e.diag]?DIAG[e.diag]():''}<ol>${e.pasos.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${e.err?`<p>${esc(e.err)}</p>`:''}${e.a?`<p class="alt">${esc(e.a)}</p>`:''}</details>`:''}</div>`).join('')}

/* curva del encabezado */
function flower(x,y,s=1){s=Math.max(.7,s);return `<path d="M${x-7*s},${y} L${x-2*s},${y+5*s} L${x+8*s},${y-7*s}" fill="none" stroke="var(--acc-b)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}
const fig=$('fig');
function draw(){
 if(!PROG||!S)return;const W=plan(),Wd=fig.clientWidth,H=fig.clientHeight;if(!Wd||!H)return;
 const m={l:8,r:16,t:30,b:28},pw=Wd-m.l-m.r,ph=H-m.t-m.b,n=W.length;
 const x=i=>m.l+pw*i/n,y=lv=>m.t+ph*(1-lv/(TP+1));
 const pts=[];W.forEach((w,i)=>{const lv=w.p===TP?TP+1:w.p+1+w.k*(.9/PH[w.p].w.length);pts.push([x(i),y(lv)],[x(i+1),y(lv)])});
 const d='M'+pts.map(p=>p.join(',')).join(' L');
 const r=totals(W);
 let g='';for(let i=0;i<=n;i++)g+=`<line x1="${x(i)}" x2="${x(i)}" y1="${m.t}" y2="${m.t+ph}" stroke="var(--on-board)" stroke-opacity=".08"/>`;
 for(let l=1;l<=TP;l++)g+=`<line x1="${m.l}" x2="${m.l+pw}" y1="${y(l)}" y2="${y(l)}" stroke="var(--on-board)" stroke-opacity=".08"/>`;
 const cw=curWeek(W),cx=x(cw)+pw/n/2,cy=pts[cw*2][1];
 const tier=(document.documentElement.dataset.estilo||'pizarra')!=='pizarra';let fl='';if(tier)W.forEach((w,i)=>{if(weekOk(W,i)){const fx=(x(i)+x(i+1))/2,fy=pts[i*2][1]-14;fl+=flower(fx,fy,Math.min(1,pw/n/26))}});
 fig.innerHTML=`<svg viewBox="0 0 ${Wd} ${H}">${g}
 <line x1="${m.l}" x2="${m.l+pw}" y1="${y(TP+1)}" y2="${y(TP+1)}" stroke="var(--on-board)" stroke-dasharray="6 6" stroke-opacity=".6"/>
 <text x="${m.l+pw}" y="${y(TP+1)-10}" text-anchor="end" fill="var(--on-board)" font-family="Caveat" font-size="22">${esc(PROG.metaCurva||'Meta')}</text>
 <path d="${d}" fill="none" stroke="var(--on-board)" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>
 <path class="prog" d="${d}" fill="none" stroke="var(--acc-b)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${S.qed?0:1-r.d/r.t}"/>${fl}
 <circle cx="${S.qed?x(n):cx}" cy="${S.qed?y(TP+1):cy}" r="7" fill="var(--acc-b)" stroke="var(--board)" stroke-width="3"/>
 <text x="${m.l}" y="${H-6}" fill="var(--on-board)" fill-opacity=".7" font-size="13" style="font-family:var(--font)">semana 1</text>
 <text x="${m.l+pw}" y="${H-6}" text-anchor="end" fill="var(--on-board)" fill-opacity=".7" font-size="13" style="font-family:var(--font)">semana ${n}</text></svg>`;
}
new ResizeObserver(draw).observe(fig);

/* gráfico de progreso */
const ch=$('chart');
function series(k){const W=plan(),out=[];W.forEach((w,i)=>days(w).forEach((_,j)=>{const v=S.log[i+'-'+j]?.[k];if(v!==undefined&&v!=='')out.push({v:+v,lab:(w.p===TP?'P':'S'+(i+1))+'·D'+(j+1)})}));if(k===MAIN)for(const p in S.checks)if(S.checks[p].neg)out.push({v:+S.checks[p].neg,lab:'Chequeo'});return out}
function renderTabs(){$('mtabs').innerHTML=METRICS.map(([k,l])=>`<button type="button" data-m="${k}" aria-pressed="${S.metric===k}">${l}</button>`).join('')}
function drawChart(){
 if(!PROG||!S)return;
 if(!METRICS.length){ch.innerHTML='';return}
 const mt=METRICS.find(x=>x[0]===S.metric)||METRICS[0],sr=series(mt[0]),W=ch.clientWidth,H=ch.clientHeight;if(!W||!H)return;
 const pj=$('proj');if(pj)pj.innerHTML='';
 if(sr.length<1){ch.innerHTML=`<div class="empty">Anota tus ${mt[2]==='kg'?'kilos':mt[2]==='n'?'dominadas':'segundos'} de ${mt[1].toLowerCase()} en cada sesión y aquí verás la curva.</div>`;return}
 const P=PROG.proyeccion&&PROG.proyeccion.metrica===mt[0]?PROG.proyeccion:null;let fit=null,ext=sr.length-1;
 if(P&&sr.length>=3){const n=sr.length,xs=sr.map((_,i)=>i),ys=sr.map(s=>s.v),mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;let sxy=0,sxx=0,syy=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)**2;syy+=(ys[i]-my)**2});const a=sxx?sxy/sxx:0,b=my-a*mx,r2=syy?(sxy*sxy)/(sxx*syy):1;fit={a,b,r2};if(a>0&&ys[n-1]<P.meta){const xm=(P.meta-b)/a;if(xm>n-1&&xm<=n-1+Math.max(12,n*2)){fit.xm=xm;ext=Math.ceil(xm)}}}
 const m={l:44,r:56,t:24,b:34},pw=W-m.l-m.r,ph=H-m.t-m.b,max=Math.max(...sr.map(s=>s.v),P&&fit?P.meta:0)*1.15||1;
 const st=Math.max(1,Math.ceil(max/4/(mt[2]==='kg'?5:5))*5);
 const x=i=>m.l+(ext===0?pw/2:pw*i/ext),y=v=>m.t+ph*(1-v/max);
 let g='';for(let v=0;v<=max;v+=st)g+=`<line x1="${m.l}" x2="${m.l+pw}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${m.l-8}" y="${y(v)+4}" text-anchor="end" font-size="13" fill="var(--mut)">${v}</text>`;
 const d=sr.map((s,i)=>(i?'L':'M')+x(i)+','+y(s.v)).join(' ');
 const L=sr[sr.length-1],step=Math.max(1,Math.ceil(56/((pw/(ext||1))||56)));
 let xl='';sr.forEach((s,i)=>{if(i%step===0||i===sr.length-1)xl+=`<text x="${x(i)}" y="${H-10}" text-anchor="middle" font-size="12" fill="var(--mut)">${esc(s.lab)}</text>`});
 let tr='';if(fit){const x0=0,x1=fit.xm!=null?fit.xm:sr.length-1;tr=`<line x1="${x(x0)}" y1="${y(fit.b)}" x2="${x(x1)}" y2="${y(fit.a*x1+fit.b)}" stroke="var(--ink)" stroke-opacity=".45" stroke-width="2" stroke-dasharray="6 5"/>`;if(P)tr+=`<line x1="${m.l}" x2="${m.l+pw}" y1="${y(P.meta)}" y2="${y(P.meta)}" stroke="var(--coral)" stroke-opacity=".5" stroke-dasharray="2 4"/><text x="${m.l+4}" y="${y(P.meta)-6}" font-size="12" fill="var(--coral)">meta ${esc(unit(mt[0],P.meta))}</text>`;if(fit.xm!=null)tr+=`<circle cx="${x(fit.xm)}" cy="${y(P.meta)}" r="5" fill="none" stroke="var(--coral)" stroke-width="2"/>`;
  const nf=v=>(Math.round(v*100)/100).toLocaleString('es-CL'),sg=fit.b<0?' − ':' + ';if(pj)pj.innerHTML=`<p class="note" style="margin:10px 0 0"><b>Tendencia (mínimos cuadrados):</b> y = ${nf(fit.a)}x${sg}${nf(Math.abs(fit.b))} · r² = ${nf(fit.r2)}. ${fit.xm!=null?`A este ritmo llegarías a ${esc(P.texto)} en unos <b>${Math.max(1,Math.ceil(fit.xm-(sr.length-1)))} registros más</b>. Es una tendencia, no una promesa: el cuerpo no es lineal.`:fit.a<=0?'Por ahora la recta va plana: es normal que haya semanas así.':''}</p>`}
 ch.innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="paint-order:stroke">${g}${xl}${tr}<path d="${d}" fill="none" stroke="var(--coral)" stroke-width="3" stroke-linejoin="round"/>${sr.map((s,i)=>`<circle cx="${x(i)}" cy="${y(s.v)}" r="4" fill="var(--coral)"/>`).join('')}<text x="${x(sr.length-1)+10}" y="${y(L.v)+5}" font-size="15" font-weight="700" fill="var(--ink)">${L.v} ${mt[2]}</text></svg>`;
}
new ResizeObserver(drawChart).observe(ch);

let SECC='plan';
const curTab=()=>window.TDHApp&&TDHApp.tab?TDHApp.tab(!!S.started,!$('v-dom').hidden):'programa';
function renderPane(){const t=curTab(),v=$('v-dom');const tb=$('dom-tabs');if(tb&&window.TDHApp&&TDHApp.tabs)tb.innerHTML=TDHApp.tabs(t);if(t!=='programa')SECC='plan';const sc=t==='progreso'?'progreso':SECC;if(v){v.dataset.tab=t==='hoy'?'hoy':'programa';v.dataset.secc=sc;v.dataset.marcha=S.started&&!editando()?'1':'0'}
 const pv=$('planver');if(pv&&S.started)pv.open=true;
 if(t==='hoy'){$('week').innerHTML='';$('weeks').innerHTML='';renderHoy()}else{$('hoy').innerHTML='';renderWeeks()}}
function renderHoy(){const W=plan(),el=$('hoy');if(!el)return;const {t,d}=totals(W);
 const [ni,nj]=pendiente(W);
 const A=window.TDHApp||{},hh=A.hojaHoy?A.hojaHoy(PROG.id):null;
 const lab=(i,j)=>(W[i].p===TP?'La prueba':'Semana '+(i+1))+' · '+days(W[i])[j].n;
 const fase=i=>W[i].p===TP?PROG.prueba.nombre:`Fase ${W[i].p+1} · ${PH[W[i].p].n}${W[i].l?' · semana suave':''}`;
 const hecho=!!(hh&&S.done[hh.k]);let h=(A.hoyTop?A.hoyTop(d,t,!!S.qed,hecho):'');
 if(S.qed){h+=`<div class="hoy-ok"><svg class="hoy-tick" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h2>Demostrado</h2><p>Lo lograste el ${fdate(S.qed)}.</p>${PROG.siguiente?`<button type="button" class="btn coral" data-start-logro="${esc(PROG.siguiente.id)}">${esc(PROG.siguiente.texto)}</button>`:''}</div></div>`;el.innerHTML=h;return}
 if(!S.started)h+=`<p class="hoy-nota">Tu plan todavía no empieza. Responde las preguntas del Plan y toca «Empezar mi plan»: así queda a tu medida. <button type="button" class="link" data-vtab="programa">Ir a las preguntas</button></p>`;
 else if(porRevisar())h+=`<p class="hoy-nota">Falta revisar tus respuestas para que el plan sea a tu medida. Lo anotado se queda. <button type="button" class="link" data-vtab="programa">Ir a las preguntas</button></p>`;
 if(hecho){const [hi,hj]=hh.k.split('-').map(Number);h+=`<div class="hoy-ok"><svg class="hoy-tick" viewBox="0 0 48 48" aria-hidden="true"><path d="M9 26 L19 36 L40 12" fill="none" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h2>Hoy ya entrenaste</h2><p>${esc(hh.t||'')}</p><div class="btns">${A.verHoja?A.verHoja(hh):''}<button type="button" class="btn ghost" data-reabrir="${hh.k}">Reabrir la sesión de hoy</button></div></div></div>${W[hi]&&days(W[hi])[hj]?`<details class="hoy-next"><summary>Ver o corregir lo de hoy</summary><div class="days one">${dayCard(W,hi,hj)}</div></details>`:''}`;
  if(ni>=0)h+=`<details class="hoy-next"><summary>La próxima sesión: ${lab(ni,nj)}</summary><div class="days one">${dayCard(W,ni,nj,true)}</div></details>`}
 else if(ni>=0)h+=`<h2 class="hoy-h">${lab(ni,nj)}</h2><p class="sub" style="margin-bottom:0">${esc(fase(ni))}</p>${vuelta(W,ni)||checkPanel(W,ni)+testPanel(W,ni)}<div class="days one">${dayCard(W,ni,nj,true)}</div>${A.teaser?A.teaser():''}`;
 else h+=testPanel(W,W.length-1)||'<p class="note">Terminaste todas las sesiones del plan.</p>';
 h+=(A.avisoBk?A.avisoBk(d):'')||(A.instalar?A.instalar('hoy'):'');
 el.innerHTML=h}
function all(){const W=plan();renderQs();renderResult(W);renderStat(W);renderPane();renderTabs();draw();drawChart();window.TDHApp&&TDHApp.domRendered()}
let mo=0;

/* temporizador: sigue si la página se recarga y mantiene la pantalla encendida */
const KT='descanso-'+NS;let wl=null;
async function despierta(on){try{if(on){if(!wl&&navigator.wakeLock&&document.visibilityState==='visible'){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null});if($('timer').hidden){const w=wl;wl=null;w.release()}}}else if(wl){const w=wl;wl=null;await w.release()}}catch(e){wl=null}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!$('timer').hidden&&tEnd>Date.now())despierta(true)});
const guardaT=n=>{try{n?localStorage.setItem(KT,JSON.stringify({fin:tEnd,n})):localStorage.removeItem(KT)}catch(e){}};let tNom='';
let tEnd=0,tInt=null,ac=null;
function beep(){try{if(!ac)return;[0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t+.3);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.3)})}catch(e){}}
function tick(){const left=Math.max(0,Math.round((tEnd-Date.now())/1000));if(left<=0&&Date.now()-tEnd>6e4)despierta(false);$('tnum').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0&&!$('timer').classList.contains('end')){$('timer').classList.add('end');$('tlab').textContent='¡Terminó el descanso!';beep();window.TDHPuzzle&&TDHPuzzle.end();try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}}
function startT(sec,name){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}tEnd=Date.now()+sec*1000;tNom=name;guardaT(name);$('timer').hidden=false;despierta(true);$('timer').classList.remove('end');$('tlab').textContent='Descanso · '+name+(/iPhone|iPad|iPod/.test(navigator.userAgent)?' · deja la pantalla encendida y el sonido activado':'');document.body.classList.add('timing');requestAnimationFrame(()=>{document.body.style.setProperty('--timer',$('timer').offsetHeight+'px')});window.TDHPuzzle&&TDHPuzzle.start();clearInterval(tInt);tInt=setInterval(tick,250);tick()}
function stopT(){clearInterval(tInt);window.TDHPuzzle&&TDHPuzzle.hide();$('timer').hidden=true;guardaT(null);despierta(false);document.body.classList.remove('timing')}
$('tstop').addEventListener('click',stopT);
window.TDHTimer=startT;
$('tplus').addEventListener('click',()=>{tEnd=Math.max(tEnd,Date.now())+15000;guardaT(tNom);$('timer').classList.remove('end');tick()});
addEventListener('load',()=>{try{const o=JSON.parse(localStorage.getItem(KT)||'null');if(!o)return;const s=(o.fin-Date.now())/1000;if(s>1&&s<1200){startT(s,o.n);$('tlab').textContent='Descanso · '+o.n}else guardaT(null)}catch(e){}});

/* celebración */
function celebrate(){
 const ce=Object.assign({titulo:'¡Logrado!',texto:'Objetivo cumplido el {fecha}.',subtexto:'',simbolos:[]},THEME.celebracion||{},PROG.celebracion||{}),sy=(document.documentElement.dataset.estilo||'pizarra')!=='pizarra'?['✓','π','7,0','∞','√2','✓','Σ','x=1','φ','∎','✓','Δ']:(ce.simbolos||[]);
 $('qed').innerHTML=sy.map((s,i)=>`<span class="s" style="left:${(i*8.3+3)%100}%;animation-duration:${7+(i%5)*1.6}s;animation-delay:${-(i*1.3)}s">${s}</span>`).join('')+`<div class="in"><div class="big">∎</div><h2>${esc(ce.titulo)}</h2><p style="font-size:20px">${esc(ce.texto.replace('{fecha}',fdate(S.qed)))}</p><p style="opacity:.8">${esc(ce.subtexto||'')}</p><div class="btns" style="justify-content:center;margin-top:14px;display:flex;flex-wrap:wrap;gap:10px"><button class="btn coral" data-cert>Ver mi certificado</button>${PROG.siguiente?`<button class="btn ghost" data-siguiente="${esc(PROG.siguiente.id)}" style="color:inherit;border-color:currentColor">${esc(PROG.siguiente.texto)} →</button>`:''}<button class="btn ghost" id="qclose" style="color:inherit;border-color:currentColor">Cerrar</button></div></div>`;
 $('qed').hidden=false;
}

/* aviso de cambios del programa: una vez, solo a quien ya tenía su plan en marcha */
const novId=()=>{const n=PROG.novedad;return quita()&&n.idComplemento||n.id};
const pendNov=()=>{const n=PROG&&PROG.novedad;if(!n||!S||!S.started||S.qed||S.nov===novId()||S.nov===n.idComplemento&&S.nov)return null;
 return S.nov===n.id?Object.assign({},n,{puntos:n.puntos.filter(p=>p.complemento)}):n};
function avisoNov(){const n=pendNov(),h=location.hash;if(!n||$('nov')||document.body.classList.contains('timing')||document.body.classList.contains('hj-abierta')||!(h===''||h==='#'||h==='#/'||h==='#/p/'+PROG.id))return;
 const el=document.createElement('div');el.id='nov';el.innerHTML=`<div class="nov-in" role="dialog" aria-modal="true" aria-labelledby="nov-t"><h3 id="nov-t">${esc(n.titulo)}</h3>${n.puntos.map(p=>`<div class="nov-p"><b>${esc(p.titulo)}</b><p>${esc(quita()&&p.complemento||p.texto)}</p>${p.agarre&&S.grip!==p.agarre?`<button type="button" class="link" data-agarre="${p.agarre}">Entrenar con ${esc(PROG.agarre.opciones.find(o=>o.valor===p.agarre).texto.toLowerCase())}</button>`:''}</div>`).join('')}<p class="note">${esc(n.texto||'')}</p><div class="btns"><button type="button" class="btn coral" data-nov="ok">Entendido</button>${n.tecnica?`<button type="button" class="btn ghost" data-nov="tec">Ver cómo se hace el remo</button>`:''}</div></div>`;
 document.body.appendChild(el);el.querySelector('[data-nov=ok]').focus({preventScroll:true})}
function cierraNov(ver){const el=$('nov');if(!el)return;const n=PROG.novedad;el.remove();S.nov=novId();save();
 if(ver){window.TDHApp&&TDHApp.setTab('programa');SECC='tecnica';const ir=()=>{renderPane();const c=$('t-'+n.tecnica),dt=c&&c.querySelector('details');if(dt)dt.open=true;c&&c.scrollIntoView({block:'start'})};if(location.hash!=='#/p/'+PROG.id){location.hash='#/p/'+PROG.id;setTimeout(ir,350)}else ir()}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')cierraNov()});
addEventListener('hashchange',()=>setTimeout(avisoNov,400));

/* eventos */
document.addEventListener('click',e=>{
 const t=e.target;
 const q=t.closest('#qs .seg button[data-k]');if(q&&abierta(q.dataset.k)){const k=q.dataset.k,L=locked(),antes=nd();
  if(L&&S.a[k]!==q.dataset.v){const hechas=S.weeks.map((_,i)=>weekOk(S.weeks,i));S.a[k]=q.dataset.v;if(nd()!==antes)S.weeks.forEach((w,i)=>{if((hechas[i]||nd()<antes&&tieneAlgo(i))&&!w.n&&w.p<TP)w.n=antes});if(deFase(k))S.weeks=gen(S.a)}
  S.a[k]=q.dataset.v;if(S.nov&&PROG.novedad)S.nov=novId();S.tq=S.tq||{};S.tq[k]=1;S.sel=null;save();all();return}
 if(t.id==='qedit'){S.edit=true;save();all();return}
 if(t.id==='qok'){S.edit=false;S.tqok=1;save();all();return}
 const sc=t.closest('[data-ir-secc]');if(sc){SECC=sc.dataset.irSecc;renderPane();scrollTo(0,0);return}
 const ga=t.closest('[data-agarre]');if(ga){S.grip=ga.dataset.agarre;save();all();if(ga.closest('#nov'))ga.outerHTML='<p class="note" role="status">Listo. Puedes cambiarlo cuando quieras en Plan, con «Cambiar mis respuestas».</p>';return}
 const nb=t.closest('[data-nov]');if(nb){cierraNov(nb.dataset.nov==='tec');return}
 const ca=t.closest('[data-care]');if(ca){S.care=S.care||{};const k=ca.dataset.care;if(S.care[k])delete S.care[k];else S.care[k]=1;save();renderPane();return}
 const lo=t.closest('[data-logro]');if(lo){lograr(lo.dataset.logro);return}
 if(t.closest('[data-logro-no]')){t.closest('[data-meta]').remove();return}
 const vu=t.closest('[data-vuelta]');if(vu){const W=S.weeks,c=vu.dataset.vuelta,i=curWeek(W),w=W[i];
  if(c==='rep')meter(i,{p:W[i-1].p,k:W[i-1].k});
  if(c==='suave')meter(i,pausa()>=28&&w.p>0?{p:w.p-1,k:PH[w.p-1].w.length-1,l:1}:w.p===TP?{p:TP-1,k:0,l:1}:{p:w.p,k:w.k,l:1});
  S.ret=today();S.sel=null;save();all();return}
 const tl=t.closest('.ex a[href^="#t-"]');if(tl){e.preventDefault();const ex=tl.closest('.ex'),ya=ex.querySelector('.tec-in');if(ya){ya.remove();return}const c=$(tl.getAttribute('href').slice(1));if(c)ex.insertAdjacentHTML('beforeend',`<div class="card tec-in">${c.innerHTML.replace('<details class="paso-a-paso">','<details class="paso-a-paso" open>')}</div>`);return}
 if(t.id==='empezar'){lockIn();save();window.TDHApp&&TDHApp.setTab('hoy');all();scrollTo(0,0);return}
 const ra=t.closest('#v-dom [data-reabrir]');if(ra){delete S.done[ra.dataset.reabrir];save();all();return}
 const vt=t.closest('#v-dom [data-vtab]');if(vt){SECC='plan';window.TDHApp&&TDHApp.setTab(vt.dataset.vtab);renderPane();scrollTo(0,0);return}
 const w=t.closest('#weeks button');if(w){S.sel=+w.dataset.w;save();renderWeeks();const n=$('weeks').querySelector('.on');n&&n.focus({preventScroll:true});return}
 if(t.id==='more'){mo++;renderWeeks();return}
 const r=t.closest('.rest');if(r){startT(+r.dataset.rest,r.dataset.name);return}
 const mb=t.closest('#mtabs button');if(mb){S.metric=mb.dataset.m;save();renderTabs();drawChart();return}
 const c=t.closest('#chkp button');if(c){
  const pn=$('chkp'),p=+pn.dataset.p,i=+pn.dataset.i,nv=+($('chkneg').value||0),W=S.weeks;
  if(c.dataset.c==='skip'&&nv<+c.dataset.thr){msg('');$('chkneg').focus();pn.querySelector('.note').textContent=`Para saltar necesitas ${unit(MAIN,c.dataset.thr)} o más. Elige otra opción o prueba de nuevo otro día.`;return}
  if(!nv&&c.dataset.c==='go'&&!pn.dataset.ya){pn.dataset.ya=1;$('chkneg').focus();pn.querySelector('.note').textContent='Anota lo de hoy para ajustar lo que sigue. Si prefieres no medirte, toca «Seguir con el plan» otra vez.';return}
  S.checks[c.dataset.c==='rep'?'rep'+Object.keys(S.checks).length:p]={c:c.dataset.c,neg:nv||null,date:today()};
  if(c.dataset.c==='rep')meter(i,{p,k:PH[p].w.length-1});
  if(c.dataset.c==='skip')sacar(i,PH[p+1].w.length);
  S.sel=i;save();all();return}
 if(t.id==='morecasi'){const rp=PH.findIndex(f=>f.id===PROG.prueba.siNoSale.repetirFase),st=S.weeks.length;PH[rp].w.forEach((_,k)=>S.weeks.push({p:rp,k}));S.weeks.push({p:TP,k:0});S.sel=st;save();all();return}
 if(t.id==='qclose'){$('qed').hidden=true;return}
 const sg=t.closest('[data-siguiente]');if(sg){$('qed').hidden=true;window.TDHApp&&TDHApp.startLogro(sg.dataset.siguiente);return}
 if(t.closest('[data-cert]')){$('qed').hidden=true;window.TDHShare&&TDHShare.cert();return}
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.matches('input[data-id]')){lockIn();if(t.checked){S.done[t.dataset.id]=true;S.last=today()}else delete S.done[t.dataset.id];save();if(t.checked&&window.TDHAnimo){const W=plan(),[wi,dj]=t.dataset.id.split('-').map(Number),kind=weekOk(W,wi)?'semana':'sesion',dd=days(W[wi])[dj];window.TDHFin?TDHFin(kind,{p:PROG.id,k:t.dataset.id,t:`${PROG.titulo||PROG.nombre} · ${W[wi].p===TP?'la prueba':'semana '+(wi+1)}, ${dd?dd.n.toLowerCase():''}`}):TDHAnimo(kind)}all();return}
 if(t.id==='win'){lockIn();if(t.checked)lograr(t.dataset.w);else{S.qed=null;save();all()}return}
 if(t.matches('input[data-log]')){const [id,k]=t.dataset.log.split('|');lockIn();S.log[id]=S.log[id]||{};if(t.value==='')delete S.log[id][k];else S.log[id][k]=+t.value;save();renderStat(plan());drawChart();renderQs();renderResult(plan());const xe=t.closest('.ex'),vj=xe.querySelector('[data-meta]');if(vj)vj.remove();const mh=metaHTML(id,k,t.value);if(mh)xe.insertAdjacentHTML('beforeend',mh);return}
 if(t.matches('select[data-banda]')){lockIn();S.bnd=S.bnd||{};if(t.value)S.bnd[t.dataset.banda]=t.value;else delete S.bnd[t.dataset.banda];save();return}
});
document.addEventListener('input',e=>{const t=e.target.closest('input[data-n]');if(t){S.notes[t.dataset.n]=t.value;save();return}
 const l=e.target.closest('input[data-log]');if(l&&(l.value===''||+l.value>=0)){const [id,k]=l.dataset.log.split('|');lockIn();S.log[id]=S.log[id]||{};if(l.value==='')delete S.log[id][k];else S.log[id][k]=+l.value;save()}});
/* otra pestaña guardó, o cambió el día: se vuelve a leer antes de seguir */
const relee=()=>{if(!PROG||!S)return;if(TDHGuarda.cambio(KEY)){loadState();all()}};
addEventListener('storage',e=>{if(e.key===KEY)relee()});
let DIA=today();const vuelve=()=>{if(document.visibilityState!=='visible')return;relee();if(DIA!==today()){DIA=today();if(PROG&&S)all()}};
document.addEventListener('visibilitychange',vuelve);addEventListener('pageshow',vuelve);

/* exportar y respaldo */
function rows(){
 const W=plan(),out=[['Semana','Fase','Día','Ejercicio','Series × reps','Descanso','Resultado','Hecho','Notas']];
 W.forEach((w,i)=>days(w).forEach((_,j)=>{const id=i+'-'+j,d=dia(W,i,j);d.ex.forEach(([k,dose,rest],x)=>{const m=EX[k].m,v=S.log[id]?.[k];out.push([w.p===TP?'Prueba':i+1,w.p===TP?'Prueba':PH[w.p].n,d.n,exName(k)+(opc(k)?' (opcional)':''),dose,rest,m&&v!==undefined?v+' '+m[1]:EX[k].bandas&&(S.bnd||{})[id]?'banda '+S.bnd[id]:'',x===0&&S.done[id]?'Sí':'',x===0?(S.notes[id]||''):''])})}));
 return out;
}
$('cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(rows().map(r=>r.join('\t')).join('\n'));msg('Tabla copiada. Pégala en una planilla nueva.')}catch(e){msg('No se pudo copiar en este navegador.')}});
function loadX(){return window.XLSX?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='xlsx.full.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
$('xl').addEventListener('click',async()=>{
 msg('Preparando planilla…');
 try{await loadX();const ws=XLSX.utils.aoa_to_sheet(rows());ws['!cols']=[{wch:8},{wch:11},{wch:7},{wch:30},{wch:30},{wch:10},{wch:16},{wch:7},{wch:40}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Plan');
  const buf=XLSX.write(wb,{type:'array',bookType:'xlsx'});const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const fn=PROG.nombre+'.xlsx',f=new File([blob],fn,{type:blob.type});
  if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:PROG.nombre});msg('Planilla lista.');return}catch(e){if(e&&e.name==='AbortError'){msg('');return}}}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg('Planilla lista.')}
 catch(e){msg('No se pudo crear la planilla; usa “Copiar tabla”.')}
});
let cR=false;
$('rs').addEventListener('click',()=>{if(!cR){cR=true;$('rs').textContent='¿Seguro? Se borra todo tu progreso. Toca otra vez';setTimeout(()=>{cR=false;$('rs').textContent='Empezar de nuevo'},5000);return}
 S=fresh();save();cR=false;$('rs').textContent='Empezar de nuevo';msg('Listo: puedes responder la evaluación de nuevo.');all();scrollTo({top:0})});

/* instalación */
let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('inst-btn').hidden=false});
$('inst-btn').addEventListener('click',async()=>{if(!dp)return;dp.prompt();try{await dp.userChoice}catch(e){}dp=null;$('inst-btn').hidden=true});
addEventListener('appinstalled',()=>{$('inst-btn').hidden=true});
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});return navigator.serviceWorker.ready}).then(r=>setTimeout(()=>r.active&&r.active.postMessage('completa'),2500)).catch(()=>{}))}

window.TDHDom={
 ejercicios:(i,j)=>exHTML(plan(),i,j),
 unmark:id=>{if(S&&S.done[id]){delete S.done[id];save();all()}},
 ready:()=>!!(PROG&&S),
 started:()=>!!(S&&S.started),
 progress:()=>{if(!PROG||!S)return null;const W=plan(),r=totals(W);return{d:r.d,t:r.t,qed:S.qed,week:curWeek(W)+1,weeks:W.length}},
 next:()=>{if(!PROG||!S)return null;const W=plan(),[i,j]=pendiente(W);if(i<0)return null;const ds=days(W[i]);return{i,j,title:(W[i].p===TP?PROG.prueba.nombre:'Fase '+(W[i].p+1)+' · '+PH[W[i].p].n)+' · semana '+(i+1)+', '+ds[j].n.toLowerCase(),ex:dia(W,i,j).ex.map(([k,dose,rest,det])=>({name:exName(k),dose,rest:restSec(rest),k,opcional:opc(k)}))}},
 markNext:()=>{const n=window.TDHDom.next();if(!n)return;lockIn();S.done[n.i+'-'+n.j]=true;S.last=today();save();const dd=n.i+'-'+n.j;window.TDHApp&&TDHApp.registra&&TDHApp.registra({p:PROG.id,k:dd,t:`${PROG.titulo||PROG.nombre} · ${n.title}`});all();return dd},
 asComplement:(nd)=>{if(!PROG||!S)return;const qm=PROG.evaluacion.preguntas.find(q=>q.rol==='modo'),qd=PROG.evaluacion.preguntas.find(q=>q.rol==='diasPorSemana');if(qm){const o=qm.opciones.find(o=>o.quitaAccesorios);if(o)S.a[qm.id]=o.valor;if(S.nov&&PROG.novedad)S.nov=novId()}if(qd&&!S.started){const o=qd.opciones.find(o=>+o.valor===nd)||qd.opciones[0];S.a[qd.id]=o.valor}save();all()},
 modo:()=>{if(!PROG||!S)return null;const q=PROG.evaluacion.preguntas.find(q=>q.rol==='modo');const o=q&&q.opciones.find(o=>o.valor===S.a[q.id]);return o?(o.quitaAccesorios?'complemento':'completa'):null},
 refresh:()=>{if(PROG&&S){renderTec();all()}},
 current:()=>PROG?PROG.id:null,
 load:id=>boot(id),
 summary:()=>{if(!PROG||!S)return null;const W=plan(),r=totals(W),mk=MAIN,sr=mk?series(mk):[];const ds=Object.keys(S.done).length;return{id:PROG.id,nombre:PROG.nombre,dias:nd(),titulo:PROG.titulo||PROG.nombre,teorema:PROG.teorema,started:S.started,qed:S.qed,d:r.d,t:r.t,weeksDone:W.filter((_,i)=>weekOk(W,i)).length,weeks:W.length,metric:mk?{nombre:METRICS[0][1],unidad:METRICS[0][2],serie:sr.map(s=>s.v),primero:sr.length?sr[0].v:null,mejor:best(mk),texto:unit(mk,best(mk))}:null,sesiones:ds}}
};

let bootP=null,bootId=null;
function boot(id){id=String(id||'primera-dominada').replace(/[^a-z0-9-]/g,'');if(bootId===id&&bootP)return bootP;bootId=id;
 bootP=Promise.all([fetch('programas/'+id+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}),THEME?Promise.resolve(THEME):fetch((window.SABOR&&SABOR.tema)||'temas/pizarra-matematica.json').then(r=>r.json()).catch(()=>({}))])
 .then(([pg,th])=>{if(bootId!==id)return;adapt(pg,th);mo=0;const h1=$('d-h1'),ld=$('d-lead');if(h1)h1.textContent=pg.titulo||pg.nombre;if(ld)ld.textContent=pg.lead||'';loadState();renderTec();all();setTimeout(avisoNov,700)})
 .catch(()=>{bootP=null;bootId=null;$('week').innerHTML='<p class="note">No se pudo cargar el programa. Revisa tu conexión y vuelve a abrir la app.</p>'});
 return bootP}
const hp=(location.hash.match(/^#\/p\/([a-z0-9-]+)/)||[])[1];
let first='primera-dominada';try{const r=JSON.parse(localStorage.getItem(NS+'templo-v1')||'{}');if(r.logro)first=r.logro}catch(e){}
boot(hp&&/^(primera-dominada|de-1-a-5)$/.test(hp)?hp:first);
}
