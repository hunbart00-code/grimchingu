(() => {
  const ph = (...k) => () => { try { const S = App.state; return GUIDE.vis('#scr-game') && S && S.phase && k.includes(S.phase.kind); } catch (e) { return false; } };
  GUIDE.def({
    name: '마블 친구', img: '/jocheon/guide.webp', size: 74,
    theme: { bg: '#fff7e6', bd: '#6b4423', ink: '#3a2614', ac: '#d0661f', ring: '#ffcf3a', font: "'Galmuri11','Noto Sans KR',sans-serif", fs: 15, rad: 10, bw: 4 },
    home: { say: ['안녕! 같이 무지개 브루마블을 해 보자. 모르는 화면에서 나를 눌러 봐.', '주사위를 굴려 세계 도시를 돌고, **영어 문제**를 맞혀 땅을 사서 부자가 되는 게임이야!'] },
    spots: [
      { id: 'rules', when: '#rulesModal:not(.hidden)', say: ['**게임 방법**이야. 막히면 여기를 다시 읽어 봐.'] },
      { id: 'qsub', when: '#qsubModal:not(.hidden)', say: ['**문제 내기**야. 내가 만든 영어 문제를 보내면 선생님이 보고 통과시켜 줘.'] },
      { id: 'friends', when: '#friendsModal:not(.hidden)', say: ['**친구**야. 친구 코드를 넣어 친구를 맺고, 누가 접속했는지 볼 수 있어.'] },
      { id: 'rooms', when: '#roomsModal:not(.hidden)', say: ['지금 열린 방 목록이야. 들어가고 싶은 방을 눌러.'] },
      { id: 'code', when: '#codeModal:not(.hidden)', say: ['친구가 알려 준 **방 번호**를 넣으면 그 방으로 바로 들어가.'] },
      { id: 'teacher', when: '#teacherModal:not(.hidden)', say: ['선생님 화면이에요. 서버 열기·닫기, 학생 PIN, 문제 검토를 여기서 해요.'] },
      { id: 'q', when: ph('question'), say: ['**영어 문제**야! 맞히면 땅을 사거나 보상을 받아. 시간 안에 골라.'] },
      { id: 'decide', when: ph('decide', 'info'), say: ['이 땅을 **살지·지을지** 고르는 순간이야. 건물을 올릴수록 친구가 낼 통행료가 커져!'] },
      { id: 'card', when: ph('card'), say: ['**황금열쇠**! 좋은 일이 생길 수도, 깜짝 놀랄 일이 생길 수도 있어.'] },
      { id: 'travel', when: ph('travel', 'festival'), say: ['**세계여행·축제** 칸이야. 판에서 가고 싶은 칸이나 축제를 열 내 도시를 눌러.'] },
      { id: 'spin', when: ph('spin'), say: ['**룰렛**이야! 무엇이 나올지 돌려 봐.'] },
      { id: 'sell', when: ph('sell'), say: ['돈이 마이너스가 됐어. 팔 땅을 골라 빚을 갚아야 해. 들인 돈의 일부만 돌려받아.'] },
      { id: 'useitem', when: ph('useitem'), say: ['**우대권** 같은 아이템을 지금 쓸지 골라. 통행료를 아낄 수 있어.'] },
      { id: 'game', when: '#scr-game:not(.hidden)', say: [
        { t: '내 차례가 되면 가운데 **굴리기**를 눌러 주사위를 던져!', at: '#centerCol' },
        { t: '위쪽에 남은 시간과 라운드, 모두 함께 모은 **기부금**이 보여.', at: '#hud' },
        { t: '양옆 카드에 친구들 돈이 보여. 시간이 끝났을 때 재산이 많은 사람이 이겨!', at: '#ps0' },
        { t: '판의 칸을 누르면 도시 정보를 볼 수 있어.', at: '#board' }] },
      { id: 'room', when: '#scr-room:not(.hidden)', say: [
        { t: '**대기실**이야. 친구들이 다 모이면 방장이 **시작**을 눌러.', at: '#btnStart' },
        { t: '방장은 게임 시간·출발 자금을 정하고, **컴퓨터**를 넣거나 뺄 수 있어.', at: '#hostCtrl' },
        { t: '이 **방 번호**를 친구에게 알려 주면 바로 들어올 수 있어.', at: '#roomCode' }] },
      { id: 'home', when: '#scr-home:not(.hidden)', say: [
        { t: '**방 만들기**로 친구들과 놀 방을 열어.', at: '#btnCreate' },
        { t: '**방 목록**이나 **코드로 들어가기**로 친구 방에 들어가.', at: '#btnRoomList' },
        { t: '혼자 연습하고 싶으면 **컴퓨터랑 연습하기**!', at: '#btnPractice' },
        { t: '**문제 내기**로 영어 문제를 만들어 보낼 수 있어.', at: '#btnQSub' },
        { t: '처음이면 **게임 방법**을 꼭 읽어 봐.', at: '#btnHowHome' }] },
      { id: 'login', when: '#scr-login:not(.hidden)', say: ['반 → 번호를 고르고 PIN 6자리를 눌러. 처음이면 두 번 넣어서 내 PIN을 정해.'] },
    ],
  });
})();
