/* Mate 앱 설치용 서비스워커: 페이지는 늘 인터넷에서 새로 받음(저장 안 함), 끊겼을 때만 짧은 안내 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mate</title><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;background:#ffe3ef;color:#14466a;font-size:18px">인터넷 연결이 필요해요</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
