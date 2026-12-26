// Guarda a app inteira no aparelho para funcionar sem internet.
const PRE='estudo-marketing-',V=PRE+'9e649d868c',F=["index.html","estilo.css","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","ano1.js","ano2.js","ano3.js","novas.js","pasta.js","lacunas.js","tendencias.js","projetos.js","numeros.js","base.js","digital.js","negocio.js","estrategia.js","mundo.js","oficina.js","fundo.js","teste.js","copia.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true})).then(x=>x||fetch(r)))});