/* 안내 캐릭터 (12/20) — 문명 조언가처럼: 화면·탭에 처음 들어가면 왼쪽 아래 캐릭터가 말풍선으로 알려 줌
   · 게임 head 에 <script src="/grimchingu/help/guide.js?v=1" defer></script>
   · 게임별 내용은 /grimchingu/help/g/<게임 폴더>.js 에서 GUIDE.def({...}) 로 넣음
   · 캐릭터를 누르면 지금 화면 설명을 다시 봄, [그만 보기]를 누르면 저절로 뜨지 않음(누르면 여전히 봄)
   · 게임의 [?]·도움말 단추(data-ghelp)도 지금 화면 설명을 엶 */
(() => {
  if (window.GUIDE) return;
  const GAME = location.pathname.split('/')[1] || '';
  const LSK = 'gd.' + GAME;
  let D = null, st = { seen: {}, off: false }, cur = null, open = null, page = 0, ring = null, C = null, B = null, waitT = 0, lastSpot = null;
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(LSK) || '{}')); } catch (e) { }
  const save = () => { try { localStorage.setItem(LSK, JSON.stringify(st)); } catch (e) { } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const vis = e => {
    if (!e || !e.isConnected) return false;
    for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) return false;
      if (n.hidden) return false;
    }
    const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  };
  const q = s => { try { return [...document.querySelectorAll(s)].find(vis) || null; } catch (e) { return null; } };
  const hit = w => { try { return typeof w === 'function' ? !!w() : !!q(w); } catch (e) { return false; } };
  const lines = sp => (sp.say || []).map(x => typeof x === 'string' ? { t: x } : x);

  function css(T) {
    const I = ' !important';
    const s = document.createElement('style');
    s.textContent = `
#gdC{position:fixed${I};z-index:2147482000${I};width:auto${I};height:var(--gd-h,66px)${I};padding:0${I};margin:0${I};border:0${I};background:none${I};box-shadow:none${I};cursor:pointer${I};
  display:block${I};animation:gdBob 2.6s ease-in-out infinite${I};-webkit-tap-highlight-color:transparent;transform-origin:50% 100%}
#gdC img{height:100%${I};width:auto${I};display:block${I};filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))${I};pointer-events:none;${T.pixel ? 'image-rendering:pixelated;' : ''}}
#gdC.hop{animation:gdHop .5s cubic-bezier(.3,1.7,.5,1)${I}}
#gdC .dot{position:absolute${I};right:-2px${I};top:-2px${I};width:14px${I};height:14px${I};border-radius:50%${I};background:${T.ac}${I};border:2px solid #fff${I};display:none${I}}
#gdC.new .dot{display:block${I};animation:gdPing 1.2s infinite${I}}
#gdB{position:fixed${I};z-index:2147482001${I};width:max-content${I};max-width:var(--gd-mw,min(340px,calc(100vw - 24px)))${I};min-width:var(--gd-mn,200px)${I};box-sizing:border-box${I};margin:0${I};
  background:${T.bg}${I};color:${T.ink}${I};border:${T.bw || 3}px solid ${T.bd}${I};border-radius:${T.rad ?? 18}px${I};padding:14px 16px 12px${I};box-shadow:0 8px 24px rgba(0,0,0,.28)${I};
  font-family:${T.font || "'Jua','Noto Sans KR',sans-serif"}${I};font-weight:400${I};text-align:left${I};animation:gdIn .3s cubic-bezier(.2,1.5,.4,1) both${I};transform-origin:var(--gd-ox,0) 100%}
#gdB::after{content:''${I};position:absolute${I};bottom:-11px${I};left:var(--gd-tail,26px)${I};width:16px${I};height:16px${I};background:${T.bg}${I};border-right:${T.bw || 3}px solid ${T.bd}${I};border-bottom:${T.bw || 3}px solid ${T.bd}${I};transform:rotate(45deg)${I}}
#gdB.dn::after{bottom:auto${I};top:-11px${I};transform:rotate(225deg)${I}}
#gdB .nm{display:block${I};font-size:14px${I};color:${T.ac}${I};margin:0 0 4px${I};letter-spacing:0${I}}
#gdB .tx{display:block${I};font-size:${T.fs || 17}px${I};line-height:1.5${I};margin:0${I};word-break:keep-all${I};color:${T.ink}${I}}
#gdB .tx b{color:${T.ac}${I};font-weight:inherit${I}}
#gdB .ft{display:flex${I};align-items:center${I};gap:8px${I};margin-top:10px${I}}
#gdB .pg{font-size:13px${I};opacity:.6${I};flex:1${I}}
#gdB button{all:unset${I};cursor:pointer${I};font:inherit${I};font-size:15px${I};padding:6px 14px${I};border-radius:999px${I};background:${T.ac}${I};color:${T.btnInk || '#fff'}${I};box-shadow:0 2px 0 rgba(0,0,0,.2)${I}}
#gdB button.sub{background:none${I};color:${T.ink}${I};opacity:.55${I};box-shadow:none${I};padding:6px 4px${I};font-size:13px${I}}
#gdR{position:fixed${I};z-index:2147481999${I};pointer-events:none${I};border:3px solid ${T.ring || T.ac}${I};border-radius:12px${I};box-shadow:0 0 0 4px rgba(255,255,255,.55),0 0 18px ${T.ring || T.ac}${I};animation:gdRing 1.1s ease-in-out infinite${I};margin:0${I};padding:0${I}}
@keyframes gdBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes gdHop{0%{transform:scale(1)}35%{transform:scale(1.15,.85)}65%{transform:scale(.92,1.1) translateY(-8px)}100%{transform:scale(1)}}
@keyframes gdIn{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
@keyframes gdPing{0%{transform:scale(.8)}50%{transform:scale(1.15)}100%{transform:scale(.8)}}
@keyframes gdRing{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(1.04)}}
@media (prefers-reduced-motion:reduce){#gdC,#gdB,#gdR{animation:none!important}}`;
    document.head.appendChild(s);
  }
  const stop = el => ['keydown', 'keyup', 'keypress', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'wheel', 'contextmenu'].forEach(t => el.addEventListener(t, e => e.stopPropagation()));

  function place() {
    if (!C) return;
    const p = typeof D.pos === 'function' ? (D.pos(cur) || {}) : (D.pos || {});
    const left = p.left ?? (p.right == null ? 10 : null), up = p.top != null, bottom = p.bottom ?? 10;
    C.style.setProperty('left', left == null ? 'auto' : left + 'px', 'important');
    C.style.setProperty('right', p.right == null ? 'auto' : p.right + 'px', 'important');
    C.style.setProperty('bottom', up ? 'auto' : bottom + 'px', 'important'); C.style.setProperty('top', up ? p.top + 'px' : 'auto', 'important');
    if (B) {
      // 창(패널)이 떠 있으면 말풍선을 창 왼쪽 빈 곳 너비로 줄여 창을 가리지 않게 함
      const ae = D.avoid && (typeof D.avoid === 'function' ? D.avoid() : document.querySelector(D.avoid)), av = ae && vis(ae) ? ae : null;
      const ar = av && av.getBoundingClientRect ? av.getBoundingClientRect() : null, cl = C.getBoundingClientRect().left;
      if (ar && p.right == null && ar.left - cl - 12 < 340) { const mw = Math.max(170, Math.floor(ar.left - Math.max(8, cl) - 12)); B.style.setProperty('--gd-mw', mw + 'px'); B.style.setProperty('--gd-mn', Math.min(200, mw) + 'px'); }
      else { B.style.removeProperty('--gd-mw'); B.style.removeProperty('--gd-mn'); }
      const r = C.getBoundingClientRect(), bw = B.offsetWidth;
      let x = p.right == null ? r.left : r.right - bw; x = Math.max(8, Math.min(innerWidth - bw - 8, x));
      B.style.setProperty('left', x + 'px', 'important'); B.classList.toggle('dn', up);
      if (up) { B.style.setProperty('top', (r.bottom + 14) + 'px', 'important'); B.style.setProperty('bottom', 'auto', 'important'); }
      else { B.style.setProperty('bottom', (innerHeight - r.top + 14) + 'px', 'important'); B.style.setProperty('top', 'auto', 'important'); }
      B.style.setProperty('--gd-tail', Math.max(14, Math.min(bw - 30, r.left + r.width / 2 - x - 8)) + 'px');
    }
    if (ring && ring._t) {
      if (!vis(ring._t)) { ring.style.display = 'none'; } else {
        const r = ring._t.getBoundingClientRect(); ring.style.display = 'block';
        Object.assign(ring.style, { left: (r.left - 6) + 'px', top: (r.top - 6) + 'px', width: (r.width + 12) + 'px', height: (r.height + 12) + 'px' });
      }
    }
  }
  function close(markSeen = true) {
    if (open && markSeen && open.id) { st.seen[open.id] = 1; save(); }
    open = null; if (B) { B.remove(); B = null; } if (ring) { ring.remove(); ring = null; }
    C && C.classList.remove('new');
  }
  function show(sp, p = 0) {
    close(false); if (!sp) return;
    const L = lines(sp); if (!L.length) return;
    open = sp; page = Math.max(0, Math.min(p, L.length - 1));
    const it = L[page];
    B = document.createElement('div'); B.id = 'gdB'; B.setAttribute('role', 'dialog');
    B.innerHTML = `${D.name ? `<span class="nm">${esc(D.name)}</span>` : ''}<p class="tx">${fmt(it.t)}</p>
      <div class="ft">${L.length > 1 ? `<span class="pg">${page + 1} / ${L.length}</span>` : '<span class="pg"></span>'}
      ${st.off ? '<button class="sub" data-a="on">처음 화면마다 알려 주기</button>' : '<button class="sub" data-a="off">그만 보기</button>'}
      ${page > 0 ? '<button class="sub" data-a="prev">이전</button>' : ''}<button data-a="${page < L.length - 1 ? 'next' : 'ok'}">${page < L.length - 1 ? '다음' : '알겠어요'}</button></div>`;
    stop(B);
    B.addEventListener('click', e => {
      const a = e.target.closest('[data-a]'); if (!a) return; const k = a.dataset.a;
      if (k === 'next') show(sp, page + 1); else if (k === 'prev') show(sp, page - 1);
      else if (k === 'ok') close(true);
      else if (k === 'off') { st.off = true; save(); close(true); }
      else if (k === 'on') { st.off = false; st.seen = {}; save(); close(false); }
    });
    document.body.appendChild(B);
    const t = it.at ? q(it.at) : null;
    if (t) { ring = document.createElement('div'); ring.id = 'gdR'; ring._t = t; document.body.appendChild(ring); }
    C.classList.remove('hop'); void C.offsetWidth; C.classList.add('hop');
    place();
  }
  function active() {
    for (const sp of D.spots || []) if (hit(sp.when)) return sp;
    return null;
  }
  function tick() {
    if (!C) return;
    const blocked = q('#banGate') || q('#tpwOv') || (D.hide && hit(D.hide));
    C.style.setProperty('display', blocked ? 'none' : 'block', 'important');
    if (blocked) { if (B) close(false); return; }
    const sp = active();
    if (sp !== cur) { cur = sp; if (open && open !== sp && open.id !== 'home') close(true); waitT = Date.now(); }
    C.classList.toggle('new', !!(sp && !st.seen[sp.id] && !open));
    if (!open && sp && !st.off && !st.seen[sp.id] && Date.now() - waitT > (D.delay ?? 700)) show(sp);
    place();
  }
  function start() {
    css(D.theme || {});
    C = document.createElement('button'); C.id = 'gdC'; C.type = 'button'; C.setAttribute('aria-label', '안내');
    C.style.setProperty('--gd-h', (D.size || 66) + 'px');
    C.innerHTML = `<img src="${esc(D.img)}" alt="" draggable="false"><span class="dot"></span>`;
    stop(C);
    C.addEventListener('click', () => { if (open) { close(true); return; } show(cur || D.home, 0); });
    document.body.appendChild(C);
    document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-ghelp]'); if (t) { e.preventDefault(); e.stopPropagation(); show(cur || D.home, 0); } }, true);
    addEventListener('resize', place);
    setInterval(tick, 350); tick();
  }
  window.GUIDE = {
    def(d) {
      D = d; D.home = D.home ? Object.assign({ id: 'home' }, D.home) : null;
      if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
    },
    open: () => show(cur || (D && D.home), 0),
    vis: s => !!q(s),
    has: (sel, re) => { try { return [...document.querySelectorAll(sel)].some(e => vis(e) && re.test(e.textContent || '')); } catch (e) { return false; } },
    rect: s => { const e = q(s); return e ? e.getBoundingClientRect() : null; },
    reset: () => { st = { seen: {}, off: false }; save(); },
  };
  const vm = document.currentScript && /[?&]v=(\w+)/.exec(document.currentScript.src || '');
  const s = document.createElement('script'); s.src = '/grimchingu/help/g/' + GAME + '.js?v=' + (vm ? vm[1] : '1'); document.head.appendChild(s);
})();
