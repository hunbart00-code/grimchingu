/* 선생님 초기 비밀번호(000000)로 들어오면 새 비밀번호를 정하는 창 (12/20)
   게임에서: const pw = await TPW.ask();  → 새 6자리 문자열 (000000·숫자 아님·두 칸 다름은 받지 않음)
   TPW.INIT = '000000' */
(() => {
  if (window.TPW) return;
  const I = ' !important';
  const css = `
#tpwOv{position:fixed${I};inset:0${I};z-index:2147483600${I};background:rgba(25,18,12,.6)${I};display:flex${I};align-items:center${I};justify-content:center${I};padding:14px${I};margin:0${I}}
#tpwOv .tpw-box{display:block${I};position:relative${I};inset:auto${I};flex:none${I};float:none${I};transform:none${I};height:auto${I};min-height:0${I};max-height:none${I};margin:0${I};width:min(380px,94vw)${I};background:#fffaf0${I};border-radius:24px${I};border:4px solid #f2a65a${I};padding:22px 22px 20px${I};box-shadow:0 14px 40px rgba(0,0,0,.3)${I};
  font-family:'Noto Sans KR','Malgun Gothic',sans-serif${I};color:#3e2f22${I};text-align:center${I};animation:tpwIn .35s cubic-bezier(.2,1.5,.4,1) both${I}}
#tpwOv h2{display:block${I};position:static${I};width:auto${I};height:auto${I};margin:0 0 16px${I};font:400 25px/1.25 'Jua','Noto Sans KR',sans-serif${I};color:#d9782d${I};background:none${I};border:0${I};padding:0${I};text-shadow:none${I}}
#tpwOv input{display:block${I};position:static${I};flex:none${I};float:none${I};min-width:0${I};max-width:none${I};width:100%${I};height:52px${I};margin:0 0 10px${I};border:2.5px solid #ecd9bd${I};border-radius:14px${I};background:#fff${I};color:#3e2f22${I};
  text-align:center${I};font:700 24px/1 'Noto Sans KR',sans-serif${I};letter-spacing:10px${I};padding:0 0 0 10px${I};outline:none${I};box-shadow:none${I};box-sizing:border-box${I}}
#tpwOv input:focus{border-color:#f2a65a${I}}
#tpwOv input::placeholder{letter-spacing:0${I};font-size:16px${I};font-weight:400${I};color:#b9a38a${I}}
#tpwOv .msg{display:block${I};position:static${I};width:auto${I};min-height:20px${I};margin:2px 0 8px${I};font-size:14px${I};color:#d2463c${I};line-height:20px${I}}
#tpwOv button{display:block${I};position:static${I};flex:none${I};float:none${I};min-width:0${I};width:100%${I};height:52px${I};margin:0${I};border:0${I};border-radius:999px${I};background:#f2a65a${I};color:#fff${I};font:700 19px 'Noto Sans KR',sans-serif${I};cursor:pointer${I};box-shadow:0 4px 0 #d9782d${I};padding:0${I}}
#tpwOv button:active{transform:translateY(2px)${I};box-shadow:0 2px 0 #d9782d${I}}
#tpwOv button[disabled]{opacity:.6${I}}
#tpwOv .tpw-box.shake{animation:tpwShake .35s${I}}
@keyframes tpwIn{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}
@keyframes tpwShake{0%,100%{transform:none}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}`;
  let st = null;
  const ask = () => new Promise(res => {
    if (!st) { st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }
    const old = document.getElementById('tpwOv'); if (old) old.remove();
    const ov = document.createElement('div'); ov.id = 'tpwOv';
    ov.innerHTML = `<form class="tpw-box" autocomplete="off"><h2>새로운 비밀번호를 설정하세요!</h2>
      <input type="password" inputmode="numeric" maxlength="6" placeholder="새 비밀번호 6자리" aria-label="새 비밀번호">
      <input type="password" inputmode="numeric" maxlength="6" placeholder="한 번 더" aria-label="새 비밀번호 확인">
      <p class="msg"></p><button type="submit">저장</button></form>`;
    const f = ov.querySelector('form'), [a, b] = ov.querySelectorAll('input'), m = ov.querySelector('.msg');
    const bad = t => { m.textContent = t; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); };
    [a, b].forEach(x => x.addEventListener('input', () => { x.value = x.value.replace(/\D/g, '').slice(0, 6); m.textContent = ''; }));
    ['keydown', 'keyup', 'keypress', 'pointerdown', 'mousedown', 'touchstart', 'click', 'wheel'].forEach(t => ov.addEventListener(t, e => e.stopPropagation()));
    f.addEventListener('submit', e => {
      e.preventDefault();
      const p = a.value, q = b.value;
      if (!/^\d{6}$/.test(p)) { bad('숫자 6자리를 넣어 주세요'); a.focus(); return; }
      if (p === '000000' || p === TPW.INIT) { bad('처음 비밀번호는 쓸 수 없어요'); a.value = b.value = ''; a.focus(); return; }
      if (p !== q) { bad('두 칸이 달라요'); b.value = ''; b.focus(); return; }
      ov.remove(); res(p);
    });
    document.body.appendChild(ov); setTimeout(() => a.focus(), 60);
  });
  // 12/20: 아이들이 000000으로 선생님 비밀번호를 먼저 정해 버리는 일을 막음
  //  · 조천초(home): 메이트 선생님으로 들어왔을 때만 000000이 처음 비밀번호로 통함
  //  · 다른 학교: 아직은 000000 (학교별 처음 번호로 바꿀 예정)
  const mateT = () => { try { const B = window.parent !== window && parent.location.origin === location.origin && parent.MATE_BRIDGE; return !!(B && B.teacher && B.teacher()); } catch (e) { return false; } };
  const school = () => { try { return (JSON.parse(localStorage.getItem('ban.v2') || 'null') || {}).k || 'home'; } catch (e) { return 'home'; } };
  const NO = 'x-no-init';
  window.TPW = { get INIT() { return school() === 'home' ? (mateT() ? '000000' : NO) : '000000'; }, ask };
})();
