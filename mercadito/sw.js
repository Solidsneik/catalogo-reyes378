// Mercadito Gran Piedra PWA v1 (iPhone/Android instalable)
var CACHE='mercadito-gran-piedra-v1';
var SHELL=['./','./index.html','./manifest.webmanifest','./icon-180.png',
 './icon-192.png','./icon-512.png','./banner-nombre.jpg','./entrada.jpg'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}));});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){
  return k===CACHE?null:caches.delete(k)}))}).then(function(){return self.clients.claim()}));});
self.addEventListener('fetch',function(e){
 var u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 // Precios/disponibilidad y enlaces externos: siempre internet, nunca copia vieja
 if(u.origin!==self.location.origin||u.pathname.indexOf('datos.json')>=0)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
  var net=fetch(e.request).then(function(r){
   if(r&&r.ok){var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)});}
   return r;}).catch(function(){return hit;});
  return hit||net;}));});
