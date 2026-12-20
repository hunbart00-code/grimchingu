/* 학교 코드 입구 (12/20)
   · 게임을 열었을 때 이 기기에 학교 코드가 없으면 '학교 코드' 창이 뜸 → 맞으면 기억하고 다시 엶
   · 코드 목록: /grimchingu/ban/codes.json (코드는 적지 않고 PBKDF2 열쇠만 적음)
   · 주소 끝에 ?code 를 붙이면 코드를 다시 넣을 수 있음
   · MATE 안에서 열린 게임은 늘 조천초(창 안 띄움) */
(() => {
  try { if (window.parent !== window && parent.MATE_BRIDGE) return; } catch (e) { }
  const LS = 'ban.v2', REG = '/grimchingu/ban/codes.json';
  let sp = null; try { sp = new URLSearchParams(location.search); } catch (e) { }
  let cur = null; try { cur = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { }
  const force = !!(sp && sp.has('code'));
  const keyOf = async code => {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', enc.encode(code.trim().toUpperCase()), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('ban-code-v1'), iterations: 100000, hash: 'SHA-256' }, base, 128);
    return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
  };
  const reg = () => fetch(REG + '?' + Date.now(), { cache: 'no-store' }).then(r => { if (!r.ok) throw 0; return r.json(); });
  const cleanUrl = () => { if (!sp || !sp.has('code')) return location.href; sp.delete('code'); const q = sp.toString(); return location.pathname + (q ? '?' + q : '') + location.hash; };

  if (cur && cur.h && !force) {   // 이미 정한 학교: 목록에서 지워졌거나 바뀌었으면 맞춰서 다시 엶
    const again = () => { try { const t = +sessionStorage.getItem('ban.rl') || 0; if (Date.now() - t < 15000) return; sessionStorage.setItem('ban.rl', String(Date.now())); } catch (e) { return; } location.reload(); };
    reg().then(R => {
      const e = R[cur.h];
      if (!e) { localStorage.removeItem(LS); again(); }
      else if (e.k !== cur.k || e.n !== cur.n) { localStorage.setItem(LS, JSON.stringify({ h: cur.h, k: e.k, n: e.n })); again(); }
    }).catch(() => { });
    return;
  }

  const show = () => {
    if (document.getElementById('banGate')) return;
    const st = document.createElement('style');
    st.textContent = `#banGate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(18,16,28,.72);font-family:"Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif}
#banGate .bg-c{width:min(340px,88vw);background:#fff;border-radius:22px;padding:26px 24px 24px;box-shadow:0 14px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;gap:14px;box-sizing:border-box}
#banGate .bg-t{margin:0;font-size:22px;font-weight:800;color:#2b2620;letter-spacing:-.3px;line-height:1.3}
#banGate input{width:100%;height:56px;box-sizing:border-box;border:2px solid #d8cfc0;border-radius:14px;text-align:center;font-family:inherit;font-weight:800;font-size:26px;letter-spacing:6px;text-transform:uppercase;color:#2b2620;background:#fffdf8;outline:none;padding:0 8px}
#banGate input:focus{border-color:#3567c9}
#banGate button{width:100%;height:52px;border:0;border-radius:14px;background:#3567c9;color:#fff;font-family:inherit;font-weight:800;font-size:18px;cursor:pointer}
#banGate button:disabled{opacity:.6}
#banGate .bg-x{width:auto;height:auto;background:none;color:#8a8478;font-size:15px;font-weight:700;padding:2px 10px;margin-top:-4px}
#banGate .bg-m:empty{display:none}
#banGate .bg-m{margin:-4px 0 0;font-size:14px;line-height:20px;color:#c0392b;text-align:center}
#banGate.bad .bg-c{animation:bgShake .35s}
@keyframes bgShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`;
    document.head.appendChild(st);
    const g = document.createElement('div'); g.id = 'banGate';
    g.innerHTML = '<div class="bg-c"><p class="bg-t">학교 코드</p><input id="banGateIn" inputmode="text" autocapitalize="characters" maxlength="20" autocomplete="off" spellcheck="false"><button id="banGateGo">들어가기</button><p class="bg-m" id="banGateMsg"></p></div>';
    if (force && cur && cur.h) {   // 학교 바꾸기 중: 그만두면 지금 학교 그대로
      const x = document.createElement('button'); x.className = 'bg-x'; x.type = 'button'; x.textContent = '취소';
      x.addEventListener('click', () => location.replace(cleanUrl())); g.querySelector('.bg-c').appendChild(x);
    }
    document.body.appendChild(g);
    const inp = g.querySelector('#banGateIn'), btn = g.querySelector('#banGateGo'), msg = g.querySelector('#banGateMsg');
    const pre = sp && sp.get('code'); if (pre) inp.value = pre;
    // 뒤에 있는 게임이 키·마우스를 가져가지 않게
    ['keydown', 'keyup', 'keypress'].forEach(t => g.addEventListener(t, e => { e.stopPropagation(); if (t === 'keydown' && e.key === 'Enter') { e.preventDefault(); go(); } }));
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'wheel', 'contextmenu'].forEach(t => g.addEventListener(t, e => e.stopPropagation()));
    const hold = setInterval(() => { if (!document.body.contains(g)) { clearInterval(hold); return; } if (document.activeElement !== inp) inp.focus(); }, 400);
    document.addEventListener('focusin', e => { if (document.body.contains(g) && !g.contains(e.target)) inp.focus(); }, true);
    inp.focus();
    let busy = false;
    async function go() {
      if (busy) return; const v = inp.value.trim(); if (!v) { inp.focus(); return; }
      busy = true; btn.disabled = true; msg.textContent = '';
      try {
        const [h, R] = await Promise.all([keyOf(v), reg()]);
        const e = R[h];
        if (!e) { msg.textContent = '코드가 맞지 않아요'; g.classList.remove('bad'); void g.offsetWidth; g.classList.add('bad'); inp.select(); busy = false; btn.disabled = false; return; }
        localStorage.setItem(LS, JSON.stringify({ h, k: e.k, n: e.n }));
        location.replace(cleanUrl());
      } catch (err) { msg.textContent = '인터넷 연결을 확인해 주세요'; busy = false; btn.disabled = false; }
    }
    btn.addEventListener('click', go);
  };
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
