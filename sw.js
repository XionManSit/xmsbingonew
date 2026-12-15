const CACHE_NAMA='xms-bingo-v135';
const FILE_INTI=['index.html','landing.html','bingo75.html','multi.html','papan.html','admin.html','xms.css','xms-modern.css','xms-redesign.css','xms-redesign.js','xms-game132.js','xms-room133.js','xms-134.js','xms-134.css','xms-135.js','xms-135.css','xms-bot135.js','xms-game132.css','xms-hemat.js','logo.png','favicon.ico','manifest.json','404.html','tentang.html','icon-192.png','icon-512.png'];
const scope=new URL(self.registration.scope);
const allowed=new Set(FILE_INTI.map(f=>new URL(f,scope).pathname));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAMA).then(c=>c.addAll(FILE_INTI.map(f=>new Request(new URL(f,scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^xms-bingo-v\d+$/.test(k)&&k!==CACHE_NAMA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(url.searchParams.has('cek')||url.searchParams.has('cb')||url.searchParams.has('update')||url.pathname.endsWith('/sw.js')){e.respondWith(fetch(req,{cache:'no-store'}));return;}
 if(url.pathname===scope.pathname)url.pathname+='index.html';
 if(!allowed.has(url.pathname))return;
 const key=new URL(url.pathname,scope.origin).href;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAMA);
  const isCode=/\.(html|js|css|json)$/.test(url.pathname);
  const hit=await cache.match(key);if(hit)return hit;
  try{const res=await fetch(req,{cache:isCode?'no-store':'default'});if(res.ok&&res.type==='basic')await cache.put(key,res.clone());return res;}
  catch(err){const hit=await cache.match(key);if(hit)return hit;return new Response('Tidak ada koneksi dan file belum tersimpan.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());
});
