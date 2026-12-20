(() => {
  const P = k => () => GUIDE.vis('#panel') && !!document.querySelector(`#bbPrep [data-open="${k}"].active`);
  GUIDE.def({
    name: '꼬마 셰프', img: '/chef-master/guide.webp', size: 72,
    theme: { bg: '#3a2516', bd: '#e8b54a', ink: '#fff3dc', ac: '#ffcf5a', btnInk: '#3a2516', ring: '#ffcf5a', font: "'Galmuri11','Noto Sans KR',sans-serif", fs: 15, rad: 8, bw: 4, pixel: true },
    // 아래 단추 줄 바로 위
    pos: () => { const r = GUIDE.rect('#bbPrep') || GUIDE.rect('#bbBiz') || GUIDE.rect('#bbEdit') || GUIDE.rect('#bbVisit'); return { left: 12, bottom: r ? Math.max(10, innerHeight - r.top + 8) : 12 }; },
    hide: '#quizModal:not([hidden]), #helpModal:not([hidden])',
    home: { say: ['나는 꼬마 셰프! 모르는 화면에서 나를 눌러 봐.', '준비 → 영업 → 결산을 되풀이하며 식당을 키우는 게임이야. 주문은 수학·영어 문제로 받아!'] },
    spots: [
      { id: 'ing', when: P('ing'), say: ['**재료**야. 오늘 팔 요리에 들어갈 재료를 사 둬. 재료가 없으면 그 요리를 못 팔아.'] },
      { id: 'staff', when: P('staff'), say: ['**고용**이야. 직원을 뽑으면 요리와 서빙이 빨라져.'] },
      { id: 'kitchen', when: P('kitchen'), say: ['**주방**이야. 조리 기구를 좋은 것으로 바꾸면 요리가 빨라져.'] },
      { id: 'expand', when: P('expand'), say: ['**확장**이야. 가게를 넓히면 테이블을 더 놓을 수 있어.'] },
      { id: 'era', when: P('era'), say: ['**시간여행**이야! 조건을 채우면 선사시대·삼국·고려·조선·우주까지 가게를 옮길 수 있어.'] },
      { id: 'friends', when: P('friends'), say: ['**친구**야. 친구 가게에 손님으로 놀러 가면 친구 화면에도 내 셰프가 나타나.'] },
      { id: 'rank', when: P('rank'), say: ['**랭킹**이야. 우리 반 식당 순위를 볼 수 있어.'] },
      { id: 'edit', when: '#bbEdit', say: ['**배치**야. 테이블과 꾸미기를 끌어서 놓고, 다 되면 **완료**를 눌러.'] },
      { id: 'visit', when: '#bbVisit', say: ['친구 가게에 놀러 왔어! **내 가게로** 단추로 돌아가.'] },
      { id: 'biz', when: '#bbBiz', say: [
        '영업 중! 손님 머리 위 **주문 말풍선**을 누르면 문제 3개가 나와. 푸는 동안엔 시간이 멈춰.',
        '많이 맞힐수록 맛있는 요리와 팁! 많이 틀리면 요리가 타서 반값이 돼.',
        '빈 그릇은 눌러서 치우고, 화난 손님은 눌러서 진정시켜.',
        { t: '위쪽에 매출·손님 수·별점이 보여. 일찍 끝내고 싶으면 **마감**.', at: '#bbBiz' }] },
      { id: 'prep', when: '#bbPrep', say: [
        { t: '**영업 준비** 시간이야. 아래 단추로 재료·직원·배치·주방을 챙겨.', at: '#bbPrep' },
        { t: '준비가 끝나면 **영업 시작**!', at: '#btnOpen' }] },
      { id: 'title', when: '#btnStart', say: ['**게임 시작**을 누르면 반·번호와 코드로 들어갈 수 있어.'] },
      { id: 'login', when: '#loginForm', say: ['반·번호와 코드 6자리로 들어가. 처음이면 [가게 열기]로 내 식당을 만들어.'] },
    ],
  });
})();
