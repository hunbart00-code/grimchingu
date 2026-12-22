/* Mate 앱 설치용 서비스워커: 페이지는 늘 인터넷에서 새로 받음(저장 안 함), 끊겼을 때만 짧은 안내 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* 극장: thv/*.mp4?f=…&k=…&iv=…&s=… → 깃허브의 잠근 파일에서 필요한 부분만 받아 풀어서 줌(넘기기 됨) */
const THK={};
const hex=h=>{const a=new Uint8Array(h.length/2);for(let i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a;};
function ctrAt(iv,n){const c=hex(iv);let x=BigInt(n);for(let i=15;i>=8&&x>0n;i--){const v=BigInt(c[i])+(x&255n);c[i]=Number(v&255n);x=(x>>8n)+(v>>8n);}return c;}
async function thServe(req,u){
  const f=u.searchParams.get('f'),k=u.searchParams.get('k'),iv=u.searchParams.get('iv'),size=+u.searchParams.get('s');
  if(!f||!k||!iv||!size)return new Response('',{status:400});
  const key=THK[k]||(THK[k]=crypto.subtle.importKey('raw',hex(k),'AES-CTR',false,['decrypt']));
  const m=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range')||'');
  let a=m?+m[1]:0,b=m&&m[2]?+m[2]:size-1;if(a>=size)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+size}});
  b=Math.min(b,size-1,a+2*1024*1024-1);
  const a0=a-(a%16);
  const r=await fetch(new URL(f,self.registration.scope).href,{headers:{Range:'bytes='+a0+'-'+b}});
  if(!r.ok)return new Response('',{status:r.status});
  let buf=await r.arrayBuffer();if(r.status===200)buf=buf.slice(a0,b+1);
  const pt=await crypto.subtle.decrypt({name:'AES-CTR',counter:ctrAt(iv,a0/16),length:64},await key,buf);
  const out=pt.slice(a-a0);
  return new Response(out,{status:206,headers:{'Content-Type':'video/mp4','Content-Range':'bytes '+a+'-'+(a+out.byteLength-1)+'/'+size,'Content-Length':String(out.byteLength),'Accept-Ranges':'bytes','Cache-Control':'no-store'}});
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin===self.location.origin&&u.pathname.includes('/thv/')){e.respondWith(thServe(e.request,u).catch(()=>new Response('',{status:500})));return;}
  /* 12/16 그림·음악 파일은 폰·크롬북에 저장해 두고 씀: 이름에 지문이 붙은 파일(art-…js, bgm/…ogg)은 한 번 받으면 끝, 나머지 그림은 저장본을 먼저 보여 주고 뒤에서 새로 받음 */
  if(e.request.method==='GET'&&u.origin===self.location.origin){
    const p=u.pathname;
    if(/\/dotworld\/((art|qb)-[0-9a-f]+\.js|bgm\/[a-z0-9]+-[0-9a-f]+\.ogg)$/.test(p)){e.respondWith(caches.open('mate-fix-1').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r;}));return;}
    if(/\/dotworld\/(mg\/.+|skins\/.+|rx\/.+|el\/.+|m-logo\.png|icon-[a-z0-9-]+\.png)$/.test(p)){e.respondWith(caches.open('mate-img-1').then(async c=>{const hit=await c.match(e.request);const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>hit);return hit||net;}));return;}
  }
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(u.href,{cache:'no-cache',credentials:'same-origin'}).then(r=>r.redirected?Response.redirect(r.url,302):r).catch(()=>fetch(e.request)).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MATE</title><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;background:#fff0e2;color:#14466a;font-size:18px">인터넷 연결이 필요해요</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});

/* 12/22 앱을 닫아도 오는 쪽지 알림: 앱을 보고 있으면 띄우지 않음(화면 안에 쪽지가 뜸) */
self.addEventListener('push',e=>{let d={};try{const j=e.data.json();d=j.data||j;}catch(x){}
  e.waitUntil(Promise.all([self.clients.matchAll({type:'window',includeUncontrolled:true}),caches.open('mate-me').then(c=>c.match('mate-me')).then(r=>r?r.text():null).catch(()=>null)]).then(([cs,me])=>{if(me!=null&&d.to&&me!==String(d.to))return;if(cs.some(c=>c.visibilityState==='visible'&&c.url.startsWith(self.registration.scope)))return;
    return self.registration.showNotification('\u{1F48C} '+(d.n||'친구')+'님에게서 쪽지가 왔어요',{tag:'dm',renotify:true,icon:'icon-192.png?v=o2',badge:'icon-192.png?v=o2',data:{dm:1},vibrate:[60,40,60]});}));});

/* 12/17 알림을 누르면 MATE 를 앞으로 가져오고 그 글로 감 */
self.addEventListener('notificationclick',e=>{e.notification.close();const sid=(e.notification.data||{}).sid||'',dm=(e.notification.data||{}).dm;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>x.url.startsWith(self.registration.scope))||cs[0];
    if(c){if(dm)c.postMessage({t:'openDm'});else if(sid)c.postMessage({t:'openStory',sid});return c.focus();}return self.clients.openWindow(self.registration.scope);}));});
