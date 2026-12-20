/* 게임 도움말 (12/20) — 게임마다 ? 단추 하나, 누르면 짧은 설명 카드
   게임 head 에 <script src="/grimchingu/help/help.js?v=3" defer></script>
   단추 자리는 게임마다 POS 로 (다른 단추를 가리지 않게) */
(() => {
  const G = location.pathname.split('/')[1] || '';
  const HELP = {
    noraebang: { t: '두근두근 노래방', c: '#e2708f', pos: 'lb', s: [
      ['🎤', '손님 말을 잘 들어요', '조 이름, 조표 악보, 목소리 높이, 기분이 힌트예요.'],
      ['🎼', '반주를 넣어요', '오선에 반주를 넣고 으뜸음 깃발(도 또는 라)을 꽂아요.'],
      ['🎵', '노래를 틀어요', '다장조·사장조·바장조·가단조 중 손님에게 맞는 조로!'],
      ['⭐', '별과 매출', '잘 맞히면 별과 매출이 올라가고, 새 조는 레시피 북에 모여요.'],
      ['🐻', '틀리면?', '손님이 왜 아닌지 말해 줘요. 듣고 다시 해 봐요.'],
    ] },
    mungu: { t: '추억의 문방구', c: '#4fb39d', pos: 'lb', show: '#startOv', s: [
      ['🧴', '카운터', '손님 주문을 보고 슬라임·왁뿌볼·팝잇·클레이·간식을 만들어 건네요.'],
      ['💯', '주문대로', '말한 색과 파츠에 가까울수록 손님이 좋아하고 돈을 더 줘요.'],
      ['🏪', '매장', '3일째부터 열려요. 진열대를 늘리고 가게를 꾸며요.'],
      ['🗺️', '동네', '도매상에서 재료를 사고, 놀이터에서 보물을 찾아요.'],
      ['📖', '도감', '황금 레시피를 찾아 도감을 채워요.'],
    ] },
    dream5: { t: '꿈속의 5마을 탈출왕', c: '#8c72d0', pos: 'lb', s: [
      ['🔍', '조사하기', '방 그림 여기저기를 눌러 쪽지와 물건을 찾아요.'],
      ['🎒', '가방', '가방에서 물건을 고른 뒤 쓸 곳을 눌러요.'],
      ['🔒', '자물쇠', '영어 문제를 맞히면 열려요. 소리 단추로 발음도 들어요.'],
      ['🧚', '막히면', '요정이 힌트를 줘요.'],
      ['🏅', '도장', '빨리, 틀리지 않고 탈출하면 마을 도장을 받아요.'],
    ] },
    'egg-master': { t: '에그 마스터', c: '#e0aa3a', pos: 'lb', show: '#loginRoot', s: [
      ['📝', '퀴즈', '문제를 풀어 보석을 모아요. 3번 연속 맞히면 피버 타임!'],
      ['🥚', '알', '보석으로 알을 사서 부화시켜요.'],
      ['🐾', '펫', '펫은 놀이터에서 코인을 벌어 와요.'],
      ['✨', '진화', '코인으로 펫을 진화시키면 모습이 바뀌어요.'],
      ['📖', '도감', '펫을 모아 도감을 채우고 다음 월드로 가요.'],
    ] },
    'joseon-farm': { t: '조선 농장', c: '#6eb04d', pos: 'lb', s: [
      ['🌱', '농사', '밭을 갈고 씨를 뿌리고 물을 줘요. 다 자라면 직접 거둬요.'],
      ['💰', '장터', '거둔 것을 팔아 냥을 벌고 연장·집·하인에 써요.'],
      ['📜', '세금', '세금은 꼭 내요. 못 내면 관아에 끌려가 일해야 해요.'],
      ['🐯', '조심', '산적과 들짐승을 조심해요. 연장이 좋으면 사냥도 해요.'],
      ['✏️', '문제', '문제를 풀면 보상을 받아요. 소작농에서 양반, 벼슬까지 올라가요.'],
    ] },
    'jocheon-history': { t: '히스토리 빌더', c: '#41a9ab', pos: 'lb', show: '.title', hide: '.war,.duel,.field,.trade,.cinema,.story,.hw', s: [
      ['✏️', '문제', '수학 문제를 풀면 재화가 생겨요.'],
      ['🏠', '건물', '재화로 건물을 지으면 마을이 자라요.'],
      ['⏩', '시대', '조건을 채우면 다음 시대로 넘어가요.'],
      ['🏺', '영웅·유물', '영웅과 유물을 모으면 더 강해져요.'],
      ['💾', '저장', '친구 마을에도 놀러 가 보고, 끝낼 때 저장 단추를 눌러요.'],
    ] },
  };
  const H = HELP[G]; if (!H) return;
  const css = `
#gHelpBtn{position:fixed !important;z-index:2147483000 !important;width:42px !important;height:42px !important;border-radius:50% !important;border:3px solid #fff !important;background:${H.c} !important;color:#fff !important;margin:0 !important;
 font:700 22px/1 'Jua','Noto Sans KR',sans-serif !important;cursor:pointer !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:0 !important;box-shadow:0 3px 0 rgba(0,0,0,.25) !important;transition:transform .15s !important}
#gHelpBtn:hover{transform:scale(1.08) !important}#gHelpBtn:active{transform:scale(.94) !important}
#gHelpBtn.lb{left:12px !important;bottom:12px !important}#gHelpBtn.lt{left:12px !important;top:12px !important}#gHelpBtn.rb{right:12px !important;bottom:12px !important}
#gHelp{position:fixed !important;inset:0 !important;z-index:2147483001 !important;background:rgba(20,14,8,.55) !important;display:flex !important;align-items:center !important;justify-content:center !important;padding:12px !important}
#gHelp .box{width:min(460px,94vw) !important;max-height:92vh !important;overflow:auto !important;background:#fffaf0 !important;border-radius:22px !important;border:4px solid ${H.c} !important;
 font-family:'Noto Sans KR','Malgun Gothic',sans-serif !important;color:#3e2f22 !important;animation:gHelpIn .35s cubic-bezier(.2,1.5,.4,1) both !important}
#gHelp h2{margin:0 !important;background:${H.c} !important;color:#fff !important;text-align:center !important;font:400 24px/1.2 'Jua','Noto Sans KR',sans-serif !important;padding:12px 12px 10px !important;border-radius:16px 16px 0 0 !important;border:0 !important;text-shadow:none !important}
#gHelp ol{list-style:none !important;margin:0 !important;padding:14px 16px 6px !important;display:flex !important;flex-direction:column !important;gap:10px !important}
#gHelp li{display:flex !important;align-items:center !important;gap:12px !important;margin:0 !important;padding:0 !important}
#gHelp li i{flex:none !important;width:44px !important;height:44px !important;border-radius:50% !important;background:#fff !important;border:3px solid ${H.c} !important;display:flex !important;align-items:center !important;justify-content:center !important;font-style:normal !important;font-size:22px !important}
#gHelp li b{display:block !important;font-size:16px !important;margin-bottom:1px !important;color:#3e2f22 !important}#gHelp li span{font-size:14.5px !important;line-height:1.45 !important;word-break:keep-all !important;color:#3e2f22 !important}
#gHelp .ok{display:block !important;margin:8px auto 16px !important;border:0 !important;border-radius:999px !important;background:${H.c} !important;color:#fff !important;font:700 17px 'Noto Sans KR',sans-serif !important;padding:8px 34px !important;cursor:pointer !important;box-shadow:none !important}
[data-ghelp] .ghq{font:400 24px/1 'Jua','Noto Sans KR',sans-serif;color:#fff3d0;font-style:normal}
@keyframes gHelpIn{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const open = () => {
    if (document.getElementById('gHelp')) return;
    const ov = document.createElement('div'); ov.id = 'gHelp';
    ov.innerHTML = `<div class="box" role="dialog" aria-label="도움말"><h2>${esc(H.t)}</h2><ol>${H.s.map(([e, b, s]) => `<li><i>${e}</i><div><b>${esc(b)}</b><span>${esc(s)}</span></div></li>`).join('')}</ol><button class="ok" type="button">알겠어요</button></div>`;
    const close = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.ok')) close(); });
    ov.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') close(); }, true);
    ['pointerdown', 'mousedown', 'touchstart', 'keyup'].forEach(t => ov.addEventListener(t, e => e.stopPropagation()));
    document.body.appendChild(ov); ov.querySelector('.ok').focus();
  };
  // 게임 화면 안 도움말 단추(data-ghelp)가 보이면 떠 있는 ? 는 숨김
  const shown = e => { if (!e) return false; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) return false; } const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  let btn = null;
  const sync = () => {
    if (!btn) return;
    const inner = [...document.querySelectorAll('[data-ghelp]')].some(shown);
    const busy = H.hide ? [...document.querySelectorAll(H.hide)].some(shown) : false;
    const must = H.show ? [...document.querySelectorAll(H.show)].some(shown) : false;
    btn.style.setProperty('display', !must && (inner || busy) ? 'none' : 'flex', 'important');
  };
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-ghelp]'); if (t) { e.preventDefault(); e.stopPropagation(); open(); } }, true);
  const add = () => {
    if (document.getElementById('gHelpBtn')) return;
    const b = document.createElement('button'); b.id = 'gHelpBtn'; b.type = 'button'; b.className = H.pos; b.textContent = '?'; b.setAttribute('aria-label', '도움말');
    b.addEventListener('click', e => { e.stopPropagation(); open(); });
    ['pointerdown', 'mousedown', 'touchstart'].forEach(t => b.addEventListener(t, e => e.stopPropagation()));
    document.body.appendChild(b); btn = b; sync(); setInterval(sync, 400);
  };
  window.GHelp = { open };
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
