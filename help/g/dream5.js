(() => {
  const pk = re => () => GUIDE.vis('#popup.on #pop') && re.test(document.getElementById('pop').className);
  GUIDE.def({
    name: '나루', img: '/dream5/guide.webp', size: 56,
    theme: { bg: '#ffffff', bd: '#9b86e0', ink: '#3b3358', ac: '#7a5fd1', ring: '#ffcf5a', font: "var(--font),'Noto Sans KR',sans-serif", fs: 16, rad: 18 },
    hide: '#intro.on, #ending.on',
    home: { say: ['나는 나침반 요정 **나루**야! 꿈속 마을을 같이 탈출하자.', '모르는 화면이 나오면 나를 눌러. 그 화면에서 뭘 할 수 있는지 알려 줄게.'] },
    spots: [
      { id: 'quiz', when: pk(/quiz/), say: ['영어 문제야! 맞히면 자물쇠가 한 칸씩 열려.', '🔊 단추를 누르면 소리를 들을 수 있어. 틀리면 잠깐 기다렸다가 다시 풀 수 있어.'] },
      { id: 'closet', when: pk(/closet/), say: ['**옷장**이야. 마을에서 모은 모자·망토로 내 캐릭터를 꾸며 봐.'] },
      { id: 'clear', when: pk(/clear|rank/), say: ['탈출 성공! 빨리, 틀리지 않고 탈출할수록 좋은 **도장**을 받아.'] },
      { id: 'puzzle', when: '#popup.on #pop', say: ['퍼즐이 나왔어! 방에서 찾은 쪽지와 그림을 떠올려 봐.', '모르겠으면 잠깐 기다려. 내가 힌트를 알려 줄게.'] },
      { id: 'teacher', when: '#teacher.on', say: ['선생님 화면이에요. 학생마다 지금 마을·열쇠·별을 볼 수 있어요.', { t: '**테스트**를 누르면 10개 마을 중 골라서 바로 들어가 볼 수 있어요. 기록은 남지 않아요.', at: '#btnTTest' }] },
      { id: 'title', when: '#title.on', say: ['반·번호와 비밀번호 6자리로 들어가. 처음이면 지금 넣는 6자리가 내 비밀번호가 돼.'] },
      { id: 'play', when: '#play.on', say: [
        { t: '방 그림 여기저기를 눌러 봐! 숨은 쪽지와 물건이 있어.', at: '#room' },
        { t: '양옆 화살표로 다른 벽도 볼 수 있어.', at: '#navR' },
        { t: '찾은 물건은 **가방**에 들어가. 물건을 누르면 영어 문제가 나오고, 맞히면 비밀번호 숫자가 보여.', at: '#bag' },
        { t: '위쪽에 마을 이름, 걸린 시간, 모은 **별**이 보여.', at: '#topStats' },
        { t: '**👒 옷장**에서 캐릭터를 꾸밀 수 있어.', at: '#btnCloset' }] },
    ],
  });
})();
