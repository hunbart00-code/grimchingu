(() => {
  const at = w => () => typeof Town !== 'undefined' && Town.at === w && GUIDE.vis('#scrTown');
  GUIDE.def({
    name: '문방구 친구', img: '/mungu/guide.webp', size: 64,
    theme: { bg: '#fffaf3', bd: '#ff8fb0', ink: '#4a3530', ac: '#e8638c', ring: '#ff8fb0', font: "'Galmuri11','Noto Sans KR',sans-serif", fs: 15, rad: 16, pixel: true },
    home: { say: ['안녕! 나는 문방구 단골이야. 모르는 화면에서 나를 눌러 봐.', '손님 주문대로 물건을 만들어 팔고, 번 돈으로 가게를 키우는 게임이야!'] },
    spots: [
      { id: 'login', when: () => GUIDE.vis('#startOv.on') && GUIDE.vis('#loginBox'), say: ['반·번호와 비밀번호 6자리로 들어가. 처음이면 지금 넣는 6자리가 내 비밀번호가 돼.'] },
      { id: 'start', when: () => GUIDE.vis('#startOv.on') && GUIDE.vis('#startBox'), say: ['**장사 시작**을 누르면 오늘 장사가 시작돼! 손님이 오면 카운터에서 물건을 만들어 줘.'] },
      { id: 'teach', when: '#teachOv.on', say: ['선생님 화면이에요. 학생별 날짜·매출·도감을 보고, 비밀번호 초기화를 할 수 있어요.', '**테스트**를 누르면 돈 넉넉·모두 열린 상태로 직접 해 볼 수 있어요.'] },
      { id: 'dex', when: '#dexOv.on', say: ['**황금 레시피 도감**이야. 특별한 조합으로 만들면 황금 레시피가 하나씩 채워져.'] },
      { id: 'gacha', when: '#gachaOv.on', say: ['**100원 뽑기**! 무엇이 나올지 몰라서 두근두근해.'] },
      { id: 'rank', when: '#rankOv.on', say: ['**우리 반 순위**야. 매출과 별점이 높을수록 위로 올라가.'] },
      { id: 'day', when: '#dayOv.on', say: ['오늘 장사가 끝났어! 카운터 손님과 매장에서 번 돈을 보여 줘.'] },
      { id: 'whole', when: at('whole'), say: ['**도매상**이야. 재료를 싸게 사 두면 카운터에서 쓸 수 있어.'] },
      { id: 'school', when: at('school'), say: ['**학교 정문**이야. 전단지를 돌리면 가게에 손님이 더 많이 와.'] },
      { id: 'play', when: at('play'), say: ['**놀이터**야. 모래밭을 눌러 보물을 찾아봐! 시간 안에 많이 찾을수록 좋아.'] },
      { id: 'town', when: '#scrTown.on', say: [{ t: '**동네**야! 가고 싶은 곳을 눌러.', at: '#townCv' }, '도매상(재료 사기), 학교 정문(전단지), 놀이터(보물찾기), 우리 문방구가 있어.'] },
      { id: 'shop', when: '#scrShop.on', say: [{ t: '**매장**이야. 진열대·꾸미기를 사서 가게를 키워.', at: '#shopPanel' }, { t: '위 칸에서 종류를 고르고, 산 물건은 바닥에 놓을 자리를 눌러.', at: '#shopTabs' }, '진열대에 물건을 채워 두면 매장 손님이 사 가.'] },
      { id: 'counter', when: '#scrCounter.on', say: [
        { t: '**카운터**야! 손님이 무엇을 원하는지 말풍선을 잘 봐.', at: '#say' },
        { t: '주문표에 원하는 색·파츠가 적혀 있어.', at: '#ticket' },
        { t: '아래에서 종류를 고르고, 재료를 순서대로 눌러 만들어. 슬라임은 문질러도 돼!', at: '#catTabs' },
        { t: '다 만들면 **전달하기**! 주문에 가까울수록 손님이 좋아하고 돈을 더 줘.', at: '#btnGive' },
        { t: '3일째부터 위쪽 **매장·동네**가 열려.', at: '#modeTabs' }] },
    ],
  });
})();
