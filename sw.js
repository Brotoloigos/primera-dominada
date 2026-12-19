const C='fernanda-v28';
const CORE=['./','index.html','sabor.js','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png','xlsx.full.min.js','app.js','dominada.js','estudio-datos.js','programas/indice.json','programas/primera-dominada.json','programas/de-1-a-5.json','temas/pizarra-matematica.json','temas/aprende.json','temas/templo.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&(x.startsWith(C.split('-v')[0]+'-v')||x.startsWith('templo-v'))).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin&&(e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('.json')||u.pathname.endsWith('.js'))){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})));
});
