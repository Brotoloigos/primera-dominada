const C='fernanda-v30';
const CORE=['./','index.html','sabor.js','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','app.js?v=27','dominada.js?v=27','estudio-datos.js?v=27','programas/indice.json','programas/primera-dominada.json','programas/de-1-a-5.json','temas/pizarra-matematica.json','temas/aprende.json','temas/templo.json'];
/* Cada versión guarda su propio juego de archivos: la página y sus scripts nunca se mezclan con los de otra versión.
   Los programas y temas se actualizan al usarlos. Nunca se guarda una respuesta de error. */
const FAMILIA=C.split('-v')[0]+'-v',LIMITE=3500;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
  for(const n of (await caches.keys()).filter(x=>x!==C&&(x.startsWith(FAMILIA)||x.startsWith('templo-v')))){const v=await caches.open(n);
    for(const r of await v.keys())if(/\/programas\/[^/]+\.json$|\/xlsx\.full\.min\.js$/.test(new URL(r.url).pathname)&&!(await c.match(r,{ignoreSearch:true})))await c.put(r,await v.match(r)).catch(()=>{});
    await caches.delete(n)}
  await self.clients.claim()})())});
/* el resto de la biblioteca se baja aparte, cuando la página ya abrió, para que todo funcione sin conexión; si se corta, sigue la próxima vez */
let bajando=null;const completa=()=>bajando||(bajando=(async()=>{try{const c=await caches.open(C),ix=await (await c.match('programas/indice.json')).json();for(const p of ix.programas){const u='programas/'+p.id+'.json';if(!(await c.match(u)))await c.add(u).catch(()=>{})}if(!(await c.match('xlsx.full.min.js')))await c.add('xlsx.full.min.js').catch(()=>{})}catch(x){}bajando=null})());
self.addEventListener('message',e=>{if(e.data==='completa')e.waitUntil(completa())});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>{if(x.ok||x.type==='opaque'){const k=x.clone();caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}return x})));return}
  if(u.pathname.endsWith('/version.json'))return;
  const nav=q.mode==='navigate',datos=u.pathname.endsWith('.json');
  e.respondWith((async()=>{const c=await caches.open(C);
    const guardado=()=>nav?c.match('index.html'):c.match(q).then(r=>r||c.match(q,{ignoreSearch:true}));
    if(!nav&&!datos){const r=await c.match(q);if(r)return r;try{const x=await fetch(q);if(x.ok){if(!/\.(js|html)$/.test(u.pathname)||/xlsx/.test(u.pathname))c.put(q,x.clone()).catch(()=>{});return x}return (await guardado())||x}catch(err){const g=await guardado();if(g)return g;throw err}}
    const red=fetch(q,{cache:'no-cache'}).then(x=>{if(x.ok&&datos)c.put(q,x.clone()).catch(()=>{});return x});red.catch(()=>{});
    const tarde=new Promise(ok=>setTimeout(()=>ok(null),LIMITE));
    try{const x=await Promise.race([red,tarde]);if(x&&x.ok)return x;const g=await guardado();if(g)return g;return x||await red}catch(err){const g=await guardado();if(g)return g;throw err}
  })())});
