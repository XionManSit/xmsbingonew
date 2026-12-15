var CACHE_NAMA = 'xms-bingo-v127';
var FILE_INTi = [
'index.html',
'landing.html',
'bingo75.html',
'multi.html',
'papan.html',
'admin.html',
'xms.css',

'logo.png',
'favicon.ico',
'manifest.json',
'404.html',
'xms-hemat.js',
'tentang.html'
];
self.addEventListener('install', function(e){
e.waitUntil(
caches.open(CACHE_NAMA).then(function(cache){
var janji = FILE_INTi.map(function(f){
return cache.add(f).catch(function(){ });
});
return Promise.all(janji);
}).then(function(){ return self.skipWaiting(); })
);
});
self.addEventListener('activate', function(e){
e.waitUntil(
caches.keys().then(function(kunci){
return Promise.all(kunci.map(function(k){
if(k !== CACHE_NAMA) return caches.delete(k);
}));
}).then(function(){ return self.clients.claim(); })
);
});
self.addEventListener('message', function(e){
if(e.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', function(e){
var req = e.request;
if(req.method !== 'GET') return;
var url = new URL(req.url);
if(url.origin !== location.origin) return;
if(url.search.indexOf('cek=') !== -1){ e.respondWith(fetch(req, {cache: 'reload'})); return; }
if(req.mode === 'navigate'){
e.respondWith(
fetch(req, {cache: 'reload'}).then(function(res){
var salin = res.clone();
caches.open(CACHE_NAMA).then(function(cache){ cache.put(req, salin); });
return res;
}).catch(function(){
return caches.match(req, {ignoreSearch:true}).then(function(cached){
return cached || caches.match('index.html');
});
})
);
return;
}
e.respondWith(
caches.match(req, {ignoreSearch:true}).then(function(cached){
if(cached) return cached;
return fetch(req).then(function(res){
if(res && res.status === 200){
var salin = res.clone();
caches.open(CACHE_NAMA).then(function(cache){ cache.put(req, salin); });
}
return res;
});
})
);
});