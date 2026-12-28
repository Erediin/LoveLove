const page=new URL("./index.html",self.location).href;
const cacheName="lovelove-shell-v2";
self.addEventListener("install",e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(page))));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate" || ![page,self.registration.scope].includes(e.request.url))return;
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const response=await fetch(e.request);
      if(response.ok)await cache.put(page,response.clone());
      return response;
    }catch{return await cache.match(page)||Response.error()}
  })());
});