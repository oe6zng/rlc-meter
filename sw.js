// Service Worker des Smartphone-RLC-Meters: hält die Seite im Gerät vor, damit sie ohne Netz startet.
// Bei jeder neuen Revision der Seite die Nummer in CACHE erhöhen, dann räumt der Browser den alten Stand weg.
var CACHE='rlc-meter-AC';
var FILES=['rlc-meter.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k.indexOf('rlc-meter-')===0;}).map(function(k){return caches.delete(k);}));})
    .then(function(){return self.clients.claim();}));
});
// Mit Netz: frische Fassung holen und den Vorrat erneuern. Ohne Netz oder nach 3 s ohne Antwort: Fassung aus dem Vorrat.
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var net=fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res;});
      if(!hit)return net;
      var slow=new Promise(function(ok){setTimeout(function(){ok(hit);},3000);});
      return Promise.race([net.catch(function(){return hit;}),slow]);
    });
  }));
});
