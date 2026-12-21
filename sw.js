const C='rc-v2',F=['/','/index.html','/manifest.json','/icon.svg','/icon-192.png','/icon-512.png','/icon-maskable-512.png'];
// rede primeiro (sempre ignorando o cache HTTP), cache como reserva offline
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>c.put(u,r))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rc-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('/index.html'))));
});

// avisos dos cronômetros: o app manda o horário-alvo e o aviso sai mesmo com a tela em segundo plano
const timers=new Map();
function cancel(id){const t=timers.get(id);if(t){clearTimeout(t.h);t.done();timers.delete(id)}}
self.addEventListener('message',e=>{
  const m=e.data||{};
  if(m.t==='cancel')cancel(m.id);
  else if(m.t==='cancelAll')[...timers.keys()].forEach(cancel);
  else if(m.t==='timer'){
    cancel(m.id);
    e.waitUntil(new Promise(done=>{
      const h=setTimeout(async()=>{
        timers.delete(m.id);
        try{
          const cs=await self.clients.matchAll({type:'window'});
          if(!cs.some(c=>c.visibilityState==='visible'))
            await self.registration.showNotification(String(m.title).slice(0,120),{body:String(m.body).slice(0,200),tag:'rc-'+m.id,icon:'icon-192.png',badge:'icon-192.png',vibrate:[300,120,300,120,500],renotify:true});
        }catch(_){}
        done();
      },Math.max(0,m.at-Date.now()));
      timers.set(m.id,{h,done});
    }));
  }
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('/index.html')));
});
