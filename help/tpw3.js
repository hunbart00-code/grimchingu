/* 선생님 비밀번호 (12/20 밤 변경)
   · 모든 학교·모든 게임 선생님 비밀번호는 000000
   · 새 비밀번호를 정하는 창은 띄우지 않음: TPW.ask()는 바로 '000000'을 돌려줌
   · 선생님이 000000으로 들어오면 학교·게임별 마지막 접속 시각만 남김 (joseonFarm/_tlog/학교칸/게임) */
(() => {
  if (window.TPW) return;
  const school = () => { try { return (JSON.parse(localStorage.getItem('ban.v2') || 'null') || {}).k || 'home'; } catch (e) { return 'home'; } };
  const ping = () => {
    try {
      const s = school(), g = (location.pathname.split('/')[1] || 'x').replace(/[^a-z0-9-]/gi, '') || 'x';
      if (!/^[a-z0-9]{1,12}$/i.test(s)) return;
      fetch('https://joseon-galimgil-default-rtdb.asia-southeast1.firebasedatabase.app/joseonFarm/_tlog/' + s + '/' + g + '.json',
        { method: 'PUT', body: JSON.stringify({ t: { '.sv': 'timestamp' } }), keepalive: true }).catch(() => { });
    } catch (e) { }
  };
  window.TPW = { INIT: '000000', ask: () => { ping(); return Promise.resolve('000000'); } };
})();
