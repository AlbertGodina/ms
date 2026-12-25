// Versió del paquet complet; canvia-la en cada actualització publicada.
const VERSION = "2026-12-25-f5-v1";
const PREFIX = "fisica-en-accio-" + new URL(self.registration.scope).pathname + "-";
const CACHE = PREFIX + VERSION;
const PRECACHE = [
  "activities.css",
  "fisica-en-accio-offline.zip",
  "generatius.html",
  "generatius.js",
  "generators.js",
  "index.html",
  "lab-models.js",
  "lab.js",
  "laboratori.html",
  "learning.css",
  "offline.html",
  "offline.js",
  "practica.html",
  "progres.html",
  "progres-ui.js",
  "progress.js",
  "progress.css",
  "questions-energia.js",
  "questions-maquines.js",
  "questions.js",
  "script.js",
  "styles.css",
  "sw.js",
  "teoria/energia.html",
  "teoria/palanca.html",
  "teoria/pla-inclinat.html",
  "teoria/politges.html",
  "teoria/potencia.html",
  "teoria/rendiment.html",
  "teoria/treball.html",
  "theme.js"
];
const base = new URL(self.registration.scope);
const paths = new Set(PRECACHE.map(path=>new URL(path,base).href));
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
   const cache=await caches.open(CACHE);
   // addAll is atomic: do not activate an incomplete version.
   await cache.addAll(PRECACHE.map(path=>new Request(new URL(path,base),{cache:"reload"})));
   await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);
    await self.clients.claim();
 })());
});
function cacheKey(request){
 const url=new URL(request.url);
 if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname)) return null;
 url.search="";url.hash="";
 if(url.pathname===base.pathname) url.pathname+="index.html";
 return paths.has(url.href)?url.href:null;
}
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const key=cacheKey(event.request);if(!key)return;
 event.respondWith((async()=>{
    const cache=await caches.open(CACHE),saved=await cache.match(key);
    if(saved)return saved;
    // A user may clear storage: recover only if Internet is available.
    try{
       const response=await fetch(key,{cache:"reload"});
       if(response.ok)await cache.put(key,response.clone());
       return response;
    } catch(error){
       if(event.request.mode==="navigate"){
          return new Response("<!doctype html><html lang='ca'><meta charset='utf-8'><title>Sense connexió</title><p>No s'ha pogut recuperar aquesta pàgina. Connecta't a Internet per preparar la còpia o obre el paquet ZIP descarregat.</p></html>",{status:503,headers:{"Content-Type":"text/html; charset=utf-8"}});
       }
       return Response.error();
    }
 })());
});
self.addEventListener("message",event=>{
 if(!["CHECK_OFFLINE","PREPARE_OFFLINE"].includes(event.data?.type)||!event.ports[0])return;
 event.waitUntil((async()=>{
   try{
      const cache=await caches.open(CACHE);
      if(event.data.type==="PREPARE_OFFLINE") await cache.addAll(PRECACHE.map(path=>new Request(new URL(path,base),{cache:"reload"})));
      const matches=await Promise.all([...paths].map(path=>cache.match(path)));
      event.ports[0].postMessage({ready:matches.every(Boolean),version:VERSION,count:matches.filter(Boolean).length,total:paths.size});
   }catch(error){event.ports[0].postMessage({ready:false});}
 })());
});
