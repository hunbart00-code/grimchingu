(() => {
  const T = k => `.tab.on[data-tab="${k}"]`;
  const tab = k => () => !!document.querySelector(T(k)) && !GUIDE.vis('#loginRoot') && !GUIDE.vis('#teacherRoot');
  GUIDE.def({
    name: '토토', img: '/egg-master/guide.webp', size: 62,
    theme: { bg: '#fff9ec', bd: '#3d6fb0', ink: '#2a3550', ac: '#e0882e', ring: '#ffd24a', font: "var(--font-b, var(--font)),'Noto Sans KR',sans-serif", fs: 15, rad: 10, bw: 4, pixel: true },
    // 아래 탭 줄 바로 위
    pos: () => { const r = GUIDE.rect('.tabs.dock'); return { left: 10, bottom: r ? Math.max(10, innerHeight - r.top + 8) : 12 }; },
    hide: '.hatch, .evo-show',
    home: { say: ['안녕! 나는 토끼 펫 **토토**야. 모르는 화면에서 나를 눌러 봐.', '퀴즈로 보석을 모아 → 알을 부화하고 → 펫이 코인을 벌어 와. 코인으로 펫을 키워!'] },
    spots: [
      { id: 'teacher', when: '#teacherRoot', say: ['선생님 화면이에요. 학생 등록, 비밀번호 초기화, 퀴즈 설정을 할 수 있어요.'] },
      { id: 'login', when: '#loginRoot', say: ['학급 코드·번호와 비밀번호 6자리로 들어가. 처음이면 [처음이에요]에서 계정을 만들어.'] },
      { id: 'quiz', when: tab('quiz'), say: ['**퀴즈**야! 맞히면 보석을 받아. 3번 연속 맞히면 **피버 타임**!', '틀리면 해설이 나와. 읽어 보고 다음 문제에서 맞혀 보자.'] },
      { id: 'shop', when: tab('shop'), say: ['**알 상점**이야. 보석으로 알을 사서 부화시켜.', '희귀·영웅·전설·신화 등급 펫이 나올 수 있어. 등급이 높을수록 코인을 많이 벌어.'] },
      { id: 'battle', when: tab('battle'), say: ['**배틀·보스**야. 퀴즈를 맞힐 때마다 내 펫들이 보스에게 데미지를 줘.', '모두 함께 보스를 쓰러뜨리면 보상을 받아.'] },
      { id: 'pets', when: tab('pets'), say: ['**가방**이야. 내 펫이 모여 있어. 펫을 눌러 자세히 보고 진화시킬 수 있어.', '**자동 장착**을 누르면 수익 높은 펫이 놀이터에 나가.'] },
      { id: 'dex', when: tab('dex'), say: ['**도감**이야. 모은 펫과 유물이 기록돼. 세트를 채우면 보상이 있어.'] },
      { id: 'friends', when: tab('friends'), say: ['**친구**야. 우리 반 친구들 기록을 보고 **응원**을 보낼 수 있어.', '반 목표·모둠 대항처럼 다 같이 하는 것도 여기 있어.'] },
      { id: 'home', when: tab('home'), say: [
        { t: '여기는 **놀이터**야. 장착한 펫들이 놀면서 코인을 벌어 와.', at: '.tab[data-tab="home"]' },
        { t: '아래 **📝 퀴즈**에서 보석을 모으는 게 시작이야!', at: '.tab[data-tab="quiz"]' },
        { t: '**🥚 알**에서 알을 사서 펫을 부화시켜.', at: '.tab[data-tab="shop"]' },
        { t: '위쪽 단추는 미션·속성표·소리·설정이야.', at: '.tb-btns' }] },
    ],
  });
})();
