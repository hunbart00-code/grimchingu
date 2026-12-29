/* 도트월드 추가 아이템 (정기 추가분)
   index.html 이 시작할 때 이 파일을 먼저 읽음. 그림 묶음은 힉스필드 저장소에 있고 앱이 받아 기기에 저장함.
   형식:
   packAv('<파일>.png',[아이템id,...]);                 // 옷 층 384x64 를 세로로 쌓은 그림
   avAdd([[id,'이름',가격,{g:'m'|'f',clip:1}],...]);   // 머리(g=남/여), 모자(clip=머리를 모자 아래로 자름)
   furnAdd('<파일>.png',{id:{x,y,w,h,a,b,ax,ay,n,price}});  // 가구 (펫은 pet:1, sp:속도)
   themeAdd('<파일>.png',[[id,'이름',가격],...]);        // 벽지 512x344 세로 쌓기
*/

/* 2026-12-15 03시 추가 (정기) */
packAv('3ac9758b-f377-4cfe-9ecd-5fcdfa643237.png',['hair_leaf','hair_hippie','hair_curlblock','hair_longpart','hair_shortwave','hair_braidcrown','hat_dino','hat_earmuff','top_zipup','top_santahood','bot_gymshorts','one_fire','one_chef','shoe_cleats','face_starsun','back_turtle']);
avAdd([
 ['hair_leaf','리프컷',180,{g:'m'}],['hair_hippie','남자 히피펌',200,{g:'m'}],['hair_curlblock','곱슬 투블럭',180,{g:'m'}],['hair_longpart','가르마 장발',180,{g:'m'}],
 ['hair_shortwave','숏컷 웨이브',150,{g:'f'}],['hair_braidcrown','왕관 땋은 머리',200,{g:'f'}],
 ['hat_dino','공룡 모자',220,{clip:1}],['hat_earmuff','털 귀마개',150],
 ['top_zipup','회색 후드 집업',180],['top_santahood','산타 후드티',200],['bot_gymshorts','체육복 반바지',100],
 ['one_fire','소방관 옷',380],['one_chef','요리사 옷',320],['shoe_cleats','주황 축구화',150],
 ['face_starsun','별 선글라스',120],['back_turtle','거북이 등껍질',300],
]);
furnAdd('13eccb77-1356-4815-908f-eb89111b74fa.png',{
 bunkbed:{x:0,y:0,w:124,h:174,ax:82,ay:172,a:80,b:40,n:'2층 침대',price:380},
 fireplace:{x:125,y:0,w:82,h:115,ax:58,ay:113,a:56,b:22,n:'벽난로',price:400},
 gifts:{x:208,y:0,w:84,h:67,ax:42,ay:65,a:40,b:40,n:'선물 더미',price:200},
 radio:{x:293,y:0,w:52,h:73,ax:31,ay:71,a:28,b:18,n:'빈티지 라디오',price:180},
 rocker:{x:346,y:0,w:76,h:92,ax:36,ay:89,a:34,b:40,n:'흔들의자',price:220},
});
furnAdd('1d4db59d-c52a-4ce0-ae43-4a83256d9ff6.png',{
 fox:{x:0,y:0,w:144,h:32,pet:1,sp:26,n:'아기 여우',price:400},
 minipig:{x:145,y:0,w:136,h:30,pet:1,sp:18,n:'미니 돼지',price:350},
});
themeAdd('7234adf8-6f94-4a79-9907-c9fb80544f52.png',[['station','우주 정거장',450]]);

/* 2026-12-15 06시 추가 (정기) */
packAv('4e14bad6-6a39-4347-97af-9ff7c26a50ef.png',['hair_backwave','hair_swirl','hair_spikeperm','hair_lowtail','hair_asperm','hair_braidup','hair_hippielong','hat_police','hat_cowboy','top_idol','top_stripeknit','bot_stripepants','one_wizard','one_pirate','shoe_wheel','back_fairy']);
avAdd([
 ['hair_backwave','뒤로 넘긴 웨이브',180,{g:'m'}],['hair_swirl','소용돌이 앞머리',160,{g:'m'}],['hair_spikeperm','스파이크 펌',180,{g:'m'}],['hair_lowtail','장발 묶음',200,{g:'m'}],['hair_asperm','애즈펌',200,{g:'m'}],
 ['hair_braidup','땋아 올린 양갈래',200,{g:'f'}],['hair_hippielong','히피펌 긴머리',200,{g:'f'}],
 ['hat_police','경찰 모자',200,{clip:1}],['hat_cowboy','밀짚 카우보이 모자',220,{clip:1}],
 ['top_idol','반짝 아이돌 재킷',250],['top_stripeknit','줄무늬 니트',180],['bot_stripepants','줄무늬 바지',150],
 ['one_wizard','마법사 로브',380],['one_pirate','해적 선장 옷',400],['shoe_wheel','바퀴 운동화',180],['back_fairy','요정 날개',350],
]);
furnAdd('ff687cd4-d991-4c17-a4fe-879949993010.png',{
 goal:{x:0,y:0,w:104,h:98,ax:72,ay:96,a:70,b:30,n:'축구 골대',price:300},
 hammock:{x:105,y:0,w:114,h:102,ax:82,ay:99,a:80,b:30,n:'무지개 해먹',price:350},
 icecream:{x:220,y:0,w:62,h:93,ax:34,ay:91,a:32,b:26,n:'아이스크림 기계',price:280},
 blockcastle:{x:283,y:0,w:94,h:99,ax:47,ay:97,a:44,b:44,n:'블록 성',price:320},
 fishbowl:{x:378,y:0,w:52,h:67,ax:26,ay:61,a:24,b:24,n:'금붕어 어항',price:180},
});
furnAdd('ca3f0593-1b5a-476a-9af7-48a20faccab9.png',{
 babydino:{x:0,y:0,w:136,h:34,pet:1,sp:20,n:'아기 공룡',price:450},
 parrot:{x:137,y:0,w:116,h:26,pet:1,sp:24,n:'앵무새',price:380},
});
themeAdd('6b2e2b8e-e761-4fdd-ac09-6b868dc1a332.png',[['jungle','정글',450]]);

/* 2026-12-15 09시 고침: 그림이 깨진 아이템 5개를 다시 그림(같은 id, 나중 묶음이 앞 묶음을 덮음) */
packAv('dbe51940-a06a-43e2-8a67-c195cf87db63.png',['hat_wizard','hat_snapback','back_devil','one_ninja','top_turtle']);
avAdd([
 ['hat_wizard','마법사 모자',300,{clip:1}],['hat_snapback','뒤로 쓴 캡',150,{clip:1}],['back_devil','악마 날개',450],['one_ninja','닌자 옷',380],['top_turtle','차콜 폴라티',150],
]);

/* 2026-12-15 15시 추가 (시안 몸용 44종 + 펫 4) — 예전 몸 아이템과 같은 id는 새 그림으로 바뀜 */
if(typeof avAddA==='function'){
packAv('bc147404-1cf5-499d-9a0d-ff164243f22c.png',["hair_part", "hair_comma", "hair_regent", "hair_wolf", "hair_messy", "hair_crop", "hair_downperm", "hair_undercut", "hair_afro", "hair_pig", "hair_twinbun", "hair_half", "hair_sidepony", "hair_pixie", "hair_longstraight", "top_school", "top_track", "top_cardigan", "top_hawaii", "top_sailor", "top_dino", "top_rainbow", "top_basket", "bot_track", "bot_skirt", "bot_wide", "bot_dshorts", "one_bear", "one_hanbok", "one_astro", "one_police", "one_princess", "shoe_skate", "shoe_slipper", "hat_straw", "hat_cat", "hat_ribbon", "hat_beret", "hat_frog", "hat_tiara", "face_heart", "back_dragon", "back_rocket", "back_bunnybag"]);
avAddA([["hair_part", "hair", "2:8 가르마", 100, "m", 0], ["hair_comma", "hair", "쉼표 머리", 120, "m", 0], ["hair_regent", "hair", "리젠트", 150, "m", 0], ["hair_wolf", "hair", "울프컷", 150, "m", 0], ["hair_messy", "hair", "까치집 머리", 80, "m", 0], ["hair_crop", "hair", "크롭컷", 100, "m", 0], ["hair_downperm", "hair", "다운펌", 120, "m", 0], ["hair_undercut", "hair", "언더컷", 120, "m", 0], ["hair_afro", "hair", "아프로", 150, "m", 0], ["hair_pig", "hair", "리본 양갈래", 150, "f", 0], ["hair_twinbun", "hair", "양쪽 똥머리", 150, "f", 0], ["hair_half", "hair", "반묶음", 120, "f", 0], ["hair_sidepony", "hair", "옆 포니테일", 120, "f", 0], ["hair_pixie", "hair", "픽시컷", 100, "f", 0], ["hair_longstraight", "hair", "허리까지 생머리", 150, "f", 0], ["top_school", "top", "교복 셔츠", 120, "", 0], ["top_track", "top", "파랑 체육복", 120, "", 0], ["top_cardigan", "top", "분홍 카디건", 150, "", 0], ["top_hawaii", "top", "하와이안 셔츠", 150, "", 0], ["top_sailor", "top", "세일러 셔츠", 150, "", 0], ["top_dino", "top", "공룡 후드", 200, "", 0], ["top_rainbow", "top", "무지개 스웨터", 200, "", 0], ["top_basket", "top", "농구 유니폼", 150, "", 0], ["bot_track", "bot", "체육복 바지", 100, "", 0], ["bot_skirt", "bot", "남색 주름치마", 120, "", 0], ["bot_wide", "bot", "와이드 청바지", 150, "", 0], ["bot_dshorts", "bot", "청반바지", 100, "", 0], ["one_bear", "one", "곰돌이 잠옷", 220, "", 0], ["one_hanbok", "one", "색동 한복", 250, "", 0], ["one_astro", "one", "우주복", 300, "", 0], ["one_police", "one", "경찰 제복", 250, "", 0], ["one_princess", "one", "공주 드레스", 300, "", 0], ["shoe_skate", "shoe", "롤러스케이트", 150, "", 0], ["shoe_slipper", "shoe", "초록 슬리퍼", 80, "", 0], ["hat_straw", "hat", "밀짚모자", 150, "", 1], ["hat_cat", "hat", "고양이 귀", 120, "", 0], ["hat_ribbon", "hat", "왕리본", 100, "", 0], ["hat_beret", "hat", "빨간 베레모", 120, "", 1], ["hat_frog", "hat", "개구리 모자", 180, "", 1], ["hat_tiara", "hat", "티아라", 250, "", 0], ["face_heart", "face", "하트 안경", 120, "", 0], ["back_dragon", "back", "용 날개", 300, "", 0], ["back_rocket", "back", "로켓 배낭", 250, "", 0], ["back_bunnybag", "back", "토끼 가방", 150, "", 0]]);
}
furnAdd('01694724-eaee-4915-9f20-00767a975408.png',{
 squirrel:{x:0,y:0,w:144,h:30,pet:1,sp:28,n:'아기 다람쥐',price:400},
 alpaca:{x:145,y:0,w:132,h:38,pet:1,sp:20,n:'아기 알파카',price:500},
 tiger:{x:278,y:0,w:144,h:34,pet:1,sp:26,n:'아기 호랑이',price:500},
 turtle:{x:423,y:0,w:140,h:26,pet:1,sp:12,n:'아기 거북이',price:350}});

/* 2026-12-15 15시 20분 추가 (정기) */
if(typeof avAddA==='function'){
packAv('e4ea5cff-2381-401a-8fd4-72ec9eeb38a5.png',["hair_upswept", "hair_manbun", "hair_highpony", "hair_ringlet", "hat_bucket", "top_knight", "top_startee", "bot_plaid", "one_doctor", "shoe_sandal", "face_round", "back_guitar"]);
avAddA([["hair_upswept", "hair", "올린 앞머리", 100, "m", 0], ["hair_manbun", "hair", "묶은 꽁지머리", 120, "m", 0], ["hair_highpony", "hair", "높은 포니테일", 120, "f", 0], ["hair_ringlet", "hair", "공주 웨이브", 150, "f", 0], ["hat_bucket", "hat", "벙거지", 120, "", 1], ["top_knight", "top", "기사 갑옷", 220, "", 0], ["top_startee", "top", "별 티셔츠", 100, "", 0], ["bot_plaid", "bot", "체크 치마", 130, "", 0], ["one_doctor", "one", "의사 가운", 250, "", 0], ["shoe_sandal", "shoe", "스포츠 샌들", 90, "", 0], ["face_round", "face", "금테 안경", 100, "", 0], ["back_guitar", "back", "기타", 250, "", 0]]);
}
furnAdd('0877ca49-0c1d-4241-90e3-625fc4f5f4a5.png',{
 redpanda:{x:0,y:0,w:160,h:34,pet:1,sp:24,n:'아기 레서판다',price:500},
 koala:{x:161,y:0,w:132,h:32,pet:1,sp:16,n:'아기 코알라',price:450}});

/* 2026-12-15 18시 추가 (정기) */
if(typeof avAddA==='function'){
packAv('55d4bb5a-a6ee-45fa-ac8f-05c811f3bdbd.png',["hair_hero", "hair_ivy", "hair_lowbun", "hair_twobraid", "hat_snapback", "top_flannel", "top_fleece", "bot_slacks", "one_pajama", "shoe_maryjane", "face_goggles", "back_angel"]);
avAddA([["hair_hero", "hair", "만화 주인공 머리", 150, "m", 0], ["hair_ivy", "hair", "아이비리그컷", 100, "m", 0], ["hair_lowbun", "hair", "낮은 똥머리", 120, "f", 0], ["hair_twobraid", "hair", "두 갈래 땋은 머리", 150, "f", 0], ["hat_snapback", "hat", "뒤로 쓴 캡", 150, "", 1], ["top_flannel", "top", "체크 셔츠", 130, "", 0], ["top_fleece", "top", "뽀글이 점퍼", 200, "", 0], ["bot_slacks", "bot", "회색 긴바지", 110, "", 0], ["one_pajama", "one", "별 잠옷", 220, "", 0], ["shoe_maryjane", "shoe", "메리제인 구두", 120, "", 0], ["face_goggles", "face", "스키 고글", 130, "", 0], ["back_angel", "back", "깃털 날개", 300, "", 0]]);
}
furnAdd('3366b45a-9d5e-40bd-8dd6-9df90cf14d03.png',{
 meerkat:{x:0,y:0,w:140,h:34,pet:1,sp:24,n:'아기 미어캣',price:400},
 deer:{x:141,y:0,w:132,h:38,pet:1,sp:28,n:'아기 사슴',price:450}});

/* 2026-12-15 21시 추가 (정기) */
if(typeof avAddA==='function'){
packAv('65ff39c3-d0d4-49f1-8a6d-1cc0b00c45fc.png',["hair_mullet", "hair_samurai", "hair_sidebob", "hair_shortwave", "hat_wizard", "top_raincoat", "top_tux", "bot_leggings", "one_ninja", "shoe_runner", "face_starsun", "back_devil"]);
avAddA([["hair_mullet", "hair", "멀릿", 120, "m", 0], ["hair_samurai", "hair", "사무라이 머리", 150, "m", 0], ["hair_sidebob", "hair", "옆가르마 단발", 120, "f", 0], ["hair_shortwave", "hair", "숏컷 웨이브", 120, "f", 0], ["hat_wizard", "hat", "마법사 모자", 220, "", 1], ["top_raincoat", "top", "노랑 우비", 150, "", 0], ["top_tux", "top", "턱시도", 220, "", 0], ["bot_leggings", "bot", "별 레깅스", 110, "", 0], ["one_ninja", "one", "닌자 옷", 250, "", 0], ["shoe_runner", "shoe", "형광 러닝화", 130, "", 0], ["face_starsun", "face", "별 선글라스", 100, "", 0], ["back_devil", "back", "악마 날개", 300, "", 0]]);
}
furnAdd('8e42970d-f814-4a69-bc9a-ea84b9835c68.png',{
 emperor:{x:0,y:0,w:144,h:34,pet:1,sp:16,n:'아기 황제펭귄',price:500},
 octopus:{x:145,y:0,w:128,h:30,pet:1,sp:18,n:'아기 문어',price:400}});

/* 2026-12-15 23시 추가 (웃긴 것 모음) */
if(typeof avAddA==='function'){
packAv('4b4ba90b-c3ec-4318-ab8f-a9f89b40cfd5.png',["hair_electric", "hair_ahoge", "hair_apple", "hair_tower", "hat_poop", "hat_plunger", "face_swirl", "top_kimjang", "bot_mombbae", "one_ducktube", "shoe_fish", "back_fart"]);
avAddA([["hair_electric", "hair", "감전된 머리", 120, "m", 0], ["hair_ahoge", "hair", "더듬이 머리", 100, "m", 0], ["hair_apple", "hair", "사과머리", 120, "f", 0], ["hair_tower", "hair", "하늘 찌르는 머리", 150, "f", 0], ["hat_poop", "hat", "황금똥 모자", 200, "", 0], ["hat_plunger", "hat", "뚫어뻥 모자", 180, "", 0], ["face_swirl", "face", "뱅글뱅글 안경", 120, "", 0], ["top_kimjang", "top", "김장 조끼", 180, "", 0], ["bot_mombbae", "bot", "할머니 몸빼 바지", 130, "", 0], ["one_ducktube", "one", "오리 튜브", 260, "", 0], ["shoe_fish", "shoe", "생선 슬리퍼", 120, "", 0], ["back_fart", "back", "방귀 구름", 200, "", 0]]);
}
furnAdd('d22d78e5-dac4-4751-b88c-fecbfe9140c6.png',{
 capybara:{x:0,y:0,w:156,h:38,pet:1,sp:14,n:'귤 얹은 카피바라',price:500},
 bungeo:{x:157,y:0,w:160,h:34,pet:1,sp:24,n:'걷는 붕어빵',price:450}});

/* 2026-12-16 09시 추가 (정기) */
if(typeof avAddA==='function'){
packAv('5402b330-3772-4dd2-b740-88d8afb5da51.png',["hair_rooster", "hair_shaggy", "hair_heart", "hair_braidcrown", "hat_friedegg", "hat_shark", "face_googly", "top_santahood", "bot_soccer", "one_watermelon", "shoe_duckfeet", "back_daepa"]);
avAddA([["hair_rooster", "hair", "닭볏 머리", 120, "m", 0], ["hair_shaggy", "hair", "덮은 머리", 100, "m", 0], ["hair_heart", "hair", "하트 머리", 150, "f", 0], ["hair_braidcrown", "hair", "왕관 땋은 머리", 150, "f", 0], ["hat_friedegg", "hat", "계란프라이 모자", 180, "", 0], ["hat_shark", "hat", "머리를 앙 문 상어", 220, "", 1], ["face_googly", "face", "왕눈이 안경", 120, "", 0], ["top_santahood", "top", "산타 후드티", 180, "", 0], ["bot_soccer", "bot", "축구 반바지", 100, "", 0], ["one_watermelon", "one", "수박 옷", 260, "", 0], ["shoe_duckfeet", "shoe", "오리발", 120, "", 0], ["back_daepa", "back", "등에 멘 대파", 180, "", 0]]);
}
furnAdd('6b78ad10-7ab5-4d20-a8f6-f8273ca2dada.png',{
 gimbap:{x:0,y:0,w:124,h:34,pet:1,sp:22,n:'다리 달린 김밥',price:450},
 coolchick:{x:125,y:0,w:124,h:30,pet:1,sp:20,n:'선글라스 낀 병아리',price:450}});

/* 2026-12-23 일일 퀘스트 되짚기(12/24부터) — index.html 을 새로 만들어도 지워지지 않게 여기에 둠. 평가(시험)는 그대로
   · 다시 풀기: 다른 문제로 바뀐 칸은 처음 문제·내 답·정답·풀이를 먼저 보여 주고, 같은 문제를 다시 쓰는 칸은 내 답을 보여 줌
   · 다 끝난 뒤: 다시 풀어 맞힌 문제(△)에도 내 답·정답·풀이 */
if(typeof evRender==='function'&&typeof dqEval==='function'&&typeof dqView==='function')(()=>{
 const R0=evRender,FROM='2026-12-24',LK='mate.dqt';
 const st=document.createElement('style');st.textContent='.dqw{margin:0 0 14px;padding:12px 14px;border-radius:10px;background:#f6f4ee;border:1.5px solid #e2dccb;font-size:15px;line-height:1.6;color:#4a4a55;word-break:keep-all}.dqw .q{color:#2b2b33;margin-bottom:6px}.dqw .r,.dqm{display:flex;gap:10px;align-items:baseline}.dqw .r+.r{margin-top:2px}.dqw b,.dqm b{flex:none;min-width:34px;font-weight:700;color:#8a8a96}.dqw .r>span,.dqm>span{min-width:0;overflow-wrap:anywhere}.dqw .me>span,.dqm>span{color:#9a9aa6;text-decoration:line-through;text-decoration-color:#e14b4b}.dqw .an>span{color:#e14b4b;font-weight:700}.dqw img.qimg{width:56px;height:56px;display:inline-block;vertical-align:middle}.dqm{margin:10px 0 2px;font-size:16px}.dqm+.dq-in{margin-top:8px}';document.head.appendChild(st);
 const why=e=>i=>e.why&&e.why[i]?whyH(e.why[i]):'';
 function keep(H){const d=H.d;d.t=d.t||{};try{if(Object.keys(d.t).length)localStorage.setItem(LK,JSON.stringify({id:H.e.id,no:String(NET.no),t:d.t}));else{const o=JSON.parse(localStorage.getItem(LK)||'null');if(o&&o.id===H.e.id&&o.no===String(NET.no))d.t=o.t||{};}}catch(x){}}
 function mine(H,i){const e=H.e,T=e.tp&&e.tp[i],p=H.d.p[i];if(!T)return p>0&&e.q[i][1+p]!=null?e.q[i][1+p]:'';
  const v=(H.d.t||{})[i];if(v==null)return '';if(T.t!=='f')return String(v).trim()?esc(String(v).trim())+(T.u?' '+esc(T.u):''):'';
  const w=v.map(x=>esc(String(x||'').trim())),s=w[0]+(w[1]?'<span class="frac"><span>'+w[1]+'</span><span>'+w[2]+'</span></span>':'');return s?s+(T.u?' '+esc(T.u):''):'';}
 const row=(c,k,h)=>h?'<div class="r '+c+'"><b>'+k+'</b><span>'+h+'</span></div>':'';
 function fix(H){const e=H.e,L=document.getElementById('qzL');if(!L||H.ph==='a')return;const W=why(e);
  L.querySelectorAll('.qz-it[data-i]').forEach(li=>{const i=+li.dataset.i,p=H.d.p[i];if(p===0||li.dataset.fx)return;li.dataset.fx=1;const me=mine(H,i),T=e.tp&&e.tp[i];
   if(H.ph==='r'){const V=dqView(H,i);
    let g='';try{g=me&&e.s==='eng'&&window.__MP?window.__MP.gl(T?(H.d.t||{})[i]:e.q[i][1+p]):'';}catch(x){}
    if(V.tw)li.insertAdjacentHTML('afterbegin','<div class="dqw"><div class="q">'+dqQt({x:e.q[i],T})+'</div>'+row('me','내 답',me+(g?' = '+esc(g):''))+row('an','정답',e.q[i][1])+row('wy','풀이',W(i))+'</div>');
    else if(V.T&&me){const b=li.querySelector('.dq-in');if(b)b.insertAdjacentHTML('beforebegin','<div class="dqm"><b>내 답</b><span>'+me+'</span></div>');}
    return;}
   const my=li.querySelector('.dq-my');if(my&&me)my.outerHTML='<div class="dqm"><b>내 답</b><span>'+me+'</span></div>';
   if(!T)li.querySelectorAll('.qz-o').forEach(b=>{if(+b.dataset.o===p)b.classList.add('x');if(+b.dataset.o===0)b.classList.add('ans');});
   if(!li.querySelector('.qz-exp')){const n=T?'':QZ_NUM[H.d.m[i].indexOf(0)]+' ';li.insertAdjacentHTML('beforeend','<div class="qz-exp"><b>풀이</b>정답은 '+n+e.q[i][1]+(W(i)?' · '+W(i):'')+'</div>');}});}
 evRender=function(){const H=EV.sh,on=H&&H.dq&&H.e&&String(H.e.day)>=FROM;if(on)try{if(H.ph!=='a')keep(H);}catch(x){}
  R0.apply(this,arguments);if(on)try{fix(H);}catch(x){console.warn('되짚기',x);}};
})();

/* 2026-12-23 수학 1학기 여섯 단원 + 한 단계씩 읽는 풀이 — index.html 을 새로 만들어도 지워지지 않게 여기에 둠
   · 문제와 풀이 만드는 코드: qb-1bd92b5e4c.js (만드는 원본은 dotworld/tools/m1 폴더)
   · 단원 번호 11~16 = 1학기 1~6단원. 일일 퀘스트에는 12/24부터 섞임, 배움터·평가에는 바로 나옴 */
if(typeof qzLoad==='function'&&typeof QZ_U==='object'&&QZ_U.math&&!QZ_U.math.some(u=>+u[0]===11))(()=>{
 const FILE='qb-1bd92b5e4c.js',FROM='2026-12-24';
 QZ_U.math.unshift([11,'자연수의 혼합 계산'],[12,'약수와 배수'],[13,'규칙과 대응'],[14,'약분과 통분'],[15,'분수의 덧셈과 뺄셈'],[16,'다각형의 둘레와 넓이']);
 const st=document.createElement('style');st.textContent='.kc{display:inline-block;margin:0 7px 0 0;padding:0 7px;border:1px solid rgba(120,95,40,.45);border-radius:4px;font-size:13px;font-weight:700;line-height:1.55;color:#6b5220;background:rgba(255,255,255,.55)}.wl{display:grid!important;grid-template-columns:22px minmax(0,1.1fr) minmax(0,1fr);gap:4px 10px;align-items:center;padding:7px 0;border-top:1px solid rgba(120,95,40,.16);font-size:15.5px;line-height:1.5;color:#4a3f26;text-align:left}.wl:first-of-type{margin-top:8px}.wl>i{font-style:normal;width:20px;height:20px;border-radius:50%;background:#e14b4b;color:#fff;font-size:12px;font-weight:700;line-height:20px;text-align:center}.wl>span{min-width:0;word-break:keep-all;overflow-wrap:anywhere}.wl>b,.qz-exp .wl>b,.dqw .wl>b{min-width:0;margin:0;color:#2b2b33;font-weight:700;word-break:keep-all;overflow-wrap:anywhere}.wl.e{grid-template-columns:74px minmax(0,1fr);align-items:baseline}.wl.e>span{color:#8a7a52;font-weight:700;font-size:14px}.wl.e>b,.qz-exp .wl.e>b,.dqw .wl.e>b{font-weight:500}.wl.e:first-of-type>b{font-weight:700}.wl .frac{font-size:.92em}.qz-it:not(:has(.qz-ch)) .wl.ot,.dqw .wl.ot{display:none!important}.dqw .r.wy{display:block}.dqw .r.wy>b{display:none}@media (max-width:640px){.wl{grid-template-columns:22px minmax(0,1fr)}.wl>b{grid-column:2}.wl.e{grid-template-columns:66px minmax(0,1fr)}.wl.e>b{grid-column:auto}}.qz-ct{white-space:nowrap}';document.head.appendChild(st);
 /* 문제 받기: 원래 문제를 받은 뒤 1학기 문제와 풀이를 더함 */
 const L0=qzLoad;let ld=null;
 const more=()=>window.__MP?Promise.resolve():new Promise(ok=>{const s=document.createElement('script');s.src=FILE;s.async=true;s.onload=ok;s.onerror=ok;document.head.appendChild(s);});
 qzLoad=function(){if(window.__QB&&window.__QB.__mp)return Promise.resolve(window.__QB);if(ld)return ld;return ld=Promise.all([L0(),more()]).then(([B])=>{try{if(window.__MP)window.__MP.enrich(B);}catch(e){console.warn('풀이',e);}ld=null;return B;}).catch(e=>{ld=null;throw e;});};
 /* 풀이 글: 줄마다 한 칸 */
 const W0=whyH;whyH=function(t){t=String(t==null?'':t);if(!t.includes('\t'))return W0(t);let n=0;return t.split('\n').map(l=>{const e=l[0]==='*',[a,b]=(e?l.slice(1):l).split('\t');return '<span class="wl'+(e?' e'+(a==='다른 보기'?' ot':''):'')+'">'+(e?'':'<i>'+(++n)+'</i>')+'<span>'+W0(a)+'</span><b>'+W0(b||'').replace(/¶/g,'<br>')+'</b></span>';}).join('');};
 const dot=()=>document.querySelectorAll('#qzL .qz-exp').forEach(x=>{if(x.querySelector('.wl')&&/ · <span class="wl/.test(x.innerHTML))x.innerHTML=x.innerHTML.replace(' · <span class="wl','<span class="wl');});
 [['evRender'],['qzRender']].forEach(([k])=>{const f=window[k];if(typeof f==='function')window[k]=function(){const r=f.apply(this,arguments);try{dot();}catch(e){}return r;};});
 /* 팁에는 답을 알 수 있는 풀이 대신 예전 한 줄을 씀 */
 if(typeof dqRow==='function'){const R0=dqRow;dqRow=function(s,key){const R=R0(s,key);if(R){const [k,i]=String(key).split(':'),r=qzRows(s,k)[+i];if(r&&r.w0!=null)R.w0=r.w0;}return R;};}
 if(typeof dqTip==='function'){const T0=dqTip;dqTip=function(s,R){return T0(s,R&&R.w0!=null?Object.assign({},R,{why:R.w0}):R);};}
 if(typeof dqKeys==='function'){const K0=dqKeys;let on=null;dqKeys=function(s){const L=K0(s);if(s!=='math')return L;const o=dayKey()>=FROM;if(on!==null&&on!==o)DQ.ord={};on=o;return o?L:L.filter(k=>+String(k).split(':')[0]<11);};}
 /* 사회: 교과서 차시별 핵심 개념 95개를 하나씩 돌아가며 냄. 직접 쓰기는 핵심 낱말만. 문제 풀기·평가 뽑기는 바로, 일일 퀘스트는 12/24부터 */
 const qn=()=>dayKey()>=FROM,HD=q=>!!(window.__MP&&window.__MP.hard&&window.__MP.hard.has(q));let inQz=false,tcon=null;
 const rot=(L,co,sh)=>{const G={};let t=0;sh(L.slice(),t++).forEach(k=>{const c=co(k);(G[c]=G[c]||[]).push(k);});const out=[];let last=[],gs=Object.keys(G);while(gs.length){gs=sh(gs,t++);const tail=new Set(last.slice(-14));gs=gs.filter(g=>!tail.has(g)).concat(gs.filter(g=>tail.has(g)));gs.forEach(g=>out.push(G[g].pop()));last=gs.slice();gs=gs.filter(g=>G[g].length);}return out;};
 const cok=k=>{const [a,b]=String(k).split(':'),r=qzRows('soc',a)[+b];return r&&r.co||k;};
 if(typeof dqKeys==='function'){const K0=dqKeys;let on=null;dqKeys=function(s){const L=K0(s);if(s!=='soc')return L;const o=qn();if(on!==null&&on!==o)DQ.ord={};on=o;return L.filter(k=>{const [a,b]=String(k).split(':'),r=qzRows(s,a)[+b];return !!r&&(o?!r.hd&&(!tcon||r.co===tcon):!r.ez);});};}
 /* 다시 풀 때 나오는 닮은 문제: 틀린 문제와 같은 핵심 개념에서(없으면 같은 단원에서) */
 if(typeof dqView==='function'){const V0=dqView;dqView=function(H,i){if(!H||H.ph!=='r'||!H.e||H.e.s!=='soc'||!qn())return V0(H,i);let V;tcon=cok(H.e.keys[i]);try{V=V0(H,i);}finally{tcon=null;}if(!V.tw&&!V.T&&H.vc){delete H.vc[i+'|'+(H.d.rn||0)];V=V0(H,i);}return V;};}
 /* 퀘스트 순서: 95개 개념을 한 번씩 다 돈 뒤 다음 바퀴(바퀴마다 다른 문제, 문제가 모자란 개념은 처음 것부터 다시) */
 if(typeof dqOrder==='function'){const O0=dqOrder;dqOrder=function(s,round){if(s!=='soc'||!qn())return O0(s,round);const L=dqKeys(s),id=s+'|'+round+'|'+NET.no+'|c';if(DQ.ord[id])return DQ.ord[id];const G={};dqShuf(L.slice(),'dq|'+id).forEach(k=>{const c=cok(k);(G[c]=G[c]||[]).push(k);});const cs=Object.keys(G),mx=Math.max(1,...cs.map(c=>G[c].length)),out=[];let last=[];for(let t=0;t<mx;t++){let g=dqShuf(cs.slice(),'dq|'+id+'|'+t);const tail=new Set(last.slice(-16));g=g.filter(c=>!tail.has(c)).concat(g.filter(c=>tail.has(c)));g.forEach(c=>out.push(G[c][t%G[c].length]));last=g;}return DQ.ord[id]=out;};}
 if(typeof dqPick==='function'){const P0=dqPick;dqPick=function(D,s){if(s==='soc'&&qn()&&D.w&&Array.isArray(D.w.soc))D.w.soc=D.w.soc.filter(k=>{const [a,b]=String(k).split(':'),r=qzRows(s,a)[+b];return !!r&&!r.hd;});return P0.apply(this,arguments);};}
 if(typeof dqTy==='function'){const T0=dqTy;dqTy=function(s,x){const T=T0(s,x);return T&&s==='soc'&&(inQz||qn())&&window.__MP&&window.__MP.core&&!(T.t==='w'&&window.__MP.core.has(T.v))?null:T;};}
 /* 문제 한 장 10개: 개념이 서로 다르게, 직접 쓰기가 되는 문제 4개는 넣음 */
 if(typeof qzMake==='function'){const M0=qzMake;qzMake=function(I){if(I.s!=='soc')return M0.apply(this,arguments);inQz=true;try{const key=qzKey(I.s,I.k),R=qzRows(I.s,I.k),co=i=>R[i].co||i,ty=i=>!!dqTy('soc',evRow(R[i])),all=R.map((r,i)=>r.hd?-1:i).filter(i=>i>=0);if(!all.length)return M0.apply(this,arguments);
  const more=()=>{QZ.deck[key]=rot(all,co,a=>shuf(a)).reverse().concat(QZ.deck[key]||[]);};if(!QZ.deck[key]||!QZ.deck[key].length)more();const L=[],used=new Set();let nt=0;
  while(L.length<QZ_N){const want=QZ_N-L.length<=4-nt;let j=-1;for(let g=0;g<2&&j<0;g++){const D=QZ.deck[key];for(let q=D.length-1;q>=0;q--)if(!used.has(co(D[q]))&&(!want||ty(D[q]))){j=q;break;}if(j<0&&!g)more();}const D=QZ.deck[key];if(j<0)for(let q=D.length-1;q>=0;q--)if(!used.has(co(D[q]))){j=q;break;}if(j<0)j=D.length-1;const i=D.splice(j,1)[0];used.add(co(i));if(ty(i))nt++;L.push(qzQ('soc',I.k,i));if(!D.length)more();}
  shuf(L);shuf(L.map((q,i)=>i)).filter(i=>(L[i].T0=dqTy('soc',[L[i].q,L[i].opts[+L[i].a]]))).slice(0,QZ_TY).forEach(i=>{L[i].T=L[i].T0;});return L;}finally{inQz=false;}};}
 if(typeof evPool==='function'){const E0=evPool;evPool=function(s){const L=E0.apply(this,arguments);return s==='soc'?L.filter(x=>!HD(x[0])):L;};}
 if(typeof evDrawPart==='function'){const V0=evDrawPart;evDrawPart=function(s,k,n){const P=V0(s,k,n),C=window.__MP&&window.__MP.coq;if(s!=='soc'||!C||!P||!P.d)return P;const m=P.d.length,L=rot(P.d.concat(P.pool||[]),x=>C.get(x[0])||x[0],a=>shuf(a));P.d=L.slice(0,m);P.pool=L.slice(m);return P;};}
 /* 풀이 앞의 ⟦핵심 개념⟧ 을 이름표로 */
 {const W1=whyH;whyH=function(t){t=String(t==null?'':t);const m=/^⟦([^⟧]+)⟧/.exec(t);return m?'<span class="kc">'+W1(m[1])+'</span>'+W1(t.slice(m[0].length)):W1(t);};}
 /* 단원 이름 */
 const nm=t=>typeof t==='string'?t.replace(/(^|[^\d])1([1-6])~1([1-6])단원/g,'$11학기 $2~$3단원').replace(/(^|[^\d])1([1-6])단원/g,'$11학기 $2단원'):t,two=t=>nm(t).replace(/^([1-6])단원/,'2학기 $1단원');
 ['evShort','dqUN'].forEach(k=>{const f=window[k];if(typeof f==='function')window[k]=function(){return nm(f.apply(this,arguments));};});
 if(typeof evUnits==='function'){const f=evUnits;evUnits=function(s){const L=f(s);return s==='math'?L.map(([k,n])=>[k,two(n)]):L;};}
 if(typeof qzSheetInfo==='function'){const f=qzSheetInfo;qzSheetInfo=function(k){const I=f(k);if(I&&I.s==='math')I.un=two(I.un);return I;};}
 if(typeof qzPick==='function'){const f=qzPick;qzPick=function(s){const r=f.apply(this,arguments);if(s==='math')document.querySelectorAll('#qzPk [data-qz^="math"] b').forEach(b=>{const m=two(b.textContent).match(/^(.*?)([12]학기 [1-6]단원) (.+)$/);if(m){b.textContent=m[1]+m[3];if(!b.parentElement.querySelector('.qz-ct'))b.insertAdjacentHTML('beforebegin','<small class="qz-ct">'+m[2]+'</small>');}});return r;};}
})();

/* ══ 12/29 사진 크게 보기 고침: 어느 사진을 눌러도 첫 장만 나오던 것 · 폰에서 옆으로 안 넘어가던 것 · 뒤로가기 두 번 눌러야 하던 것 ══
   · 반 사진첩 칸을 누르면 #galCls 와 #v-gal 이 둘 다 받아 창이 두 번 열리고 두 번째가 첫 장으로 덮음 → 이미 열려 있으면 다시 열지 않음
   · 폰은 옆으로 미는 손짓을 브라우저가 가져가 pointerup 이 안 옴 → touch-action 을 막고 손가락을 따라 움직이게
   · 반 사진첩 사진에 찍은 때(d)가 있으면 그 순서·날짜로 보임. 앨범에도 d(찍은 날)를 둠. t 는 올린 때(새 사진 점에 쓰므로 그대로) */
(function(){
 if(typeof gvOpen!=='function'||typeof GV==='undefined'||window.__gvFix)return;window.__gvFix=1;
 const css=document.createElement('style');css.textContent=
 '.gv{overscroll-behavior:contain}.gv-stage{touch-action:pinch-zoom;overflow:hidden}.gv.zoom .gv-stage{touch-action:auto}'+
 '.gv-img{will-change:transform}.gv-stage.back .gv-img{transition:transform .18s ease-out}'+
 '.gv .gv-arr{display:flex;align-items:center;justify-content:center;padding:0 0 4px;top:calc(50% - 60px);z-index:4}.gv .gv-arr.hide{display:none}'+
 '@media (hover:none){.gv .gv-arr{width:40px;height:60px;font-size:28px;background:rgba(0,0,0,.35)}.gv .gv-arr.l{left:6px}.gv .gv-arr.r{right:6px}}'+
 '.gv-bk{position:absolute;left:8px;top:calc(6px + env(safe-area-inset-top));height:46px;padding:0 16px 0 12px;border:0;border-radius:23px;background:rgba(0,0,0,.35);color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer;z-index:5}'+
 '.gv .gv-n{left:50%;transform:translateX(-50%);z-index:5}.gv .gv-x{width:46px;height:46px;right:8px;top:calc(6px + env(safe-area-inset-top));z-index:5}'+
 '.cal-bk{flex:none;height:34px;padding:0 14px 0 10px;border-radius:99px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13px;font-weight:700;color:#4a5563;cursor:pointer}'+
 '@media (min-width:641px){.cal-tabs{flex-wrap:wrap;overflow:visible}}';
 document.head.appendChild(css);
 const open0=gvOpen;gvOpen=function(list,i){if(GV.on)return;return open0.call(this,list,i);};
 const D=x=>+((x&&x.d)||(x&&x.t))||0;
 /* 찍은 날 순서 */
 if(typeof calList==='function')calList=function(){const C=GAL.cal||{};return Object.keys(C).sort((a,b)=>D(C[b])-D(C[a]));};
 if(typeof calItems==='function'){const f=calItems;calItems=function(aid){const it=(((GAL.cal||{})[aid]||{}).items)||{};return f(aid).map(x=>{const d=+((it[x.mid]||{}).d)||0;return d?Object.assign(x,{t:d}):x;}).sort((a,b)=>a.t-b.t);};}
 if(typeof renderCal==='function'){const f=renderCal;renderCal=function(){const r=f.apply(this,arguments);const box=document.querySelector('#galCls');if(!box)return r;
  box.querySelectorAll('.cal-c').forEach(c=>{const al=(GAL.cal||{})[c.dataset.cal];const s=c.querySelector('span');if(al&&al.d&&s)s.textContent=Object.keys(al.items||{}).length+'장 · '+galDate(al.d);});
  const h=box.querySelector('.cal-head');if(h&&!h.querySelector('#calBack')){const b=document.createElement('button');b.type='button';b.id='calBack';b.className='cal-bk';b.textContent='‹ 뒤로';h.insertBefore(b,h.firstChild);}
  const tb=box.querySelector('.cal-tabs'),on=tb&&tb.querySelector('.on');if(on)tb.scrollLeft=Math.max(0,on.offsetLeft-tb.offsetLeft-(tb.clientWidth-on.offsetWidth)/2);
  return r;};}
 const setup=()=>{const gv=document.querySelector('#gv'),st=document.querySelector('#gvStage');if(!gv||!st){setTimeout(setup,200);return;}
  if(!document.querySelector('#gvBk')){const b=document.createElement('button');b.type='button';b.id='gvBk';b.className='gv-bk';b.textContent='‹ 뒤로';b.onclick=()=>gvClose();gv.appendChild(b);}
  if(window.visualViewport)visualViewport.addEventListener('resize',()=>gv.classList.toggle('zoom',visualViewport.scale>1.05));
  let p=null;const img=()=>st.querySelector('.gv-img');
  const back=()=>{const m=img();if(!m)return;st.classList.add('back');m.style.transform='';setTimeout(()=>st.classList.remove('back'),200);};
  st.addEventListener('pointerdown',e=>{e.stopPropagation();if(p&&e.pointerId!==p.id){p=null;back();return;}if(e.button>0||gv.classList.contains('zoom'))return;
   if(e.target.tagName==='VIDEO'){const r=e.target.getBoundingClientRect();if(r.bottom-e.clientY<70)return;}
   p={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),d:0};try{if(e.target.tagName!=='VIDEO')st.setPointerCapture(e.pointerId);}catch(x){}});
  st.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id)return;p.d=e.clientX-p.x;const m=img();if(!m||Math.abs(p.d)<6)return;const end=(p.d>0&&GV.i<=0)||(p.d<0&&GV.i>=GV.list.length-1);m.style.transform='translateX('+(end?p.d*.25:p.d)+'px)';});
  const up=e=>{e.stopPropagation();if(!p||e.pointerId!==p.id)return;const q=p;p=null;const dx=e.clientX-q.x,dy=e.clientY-q.y,fast=Date.now()-q.t<350,n=GV.i+(dx<0?1:-1);
   if(Math.abs(dx)>(fast?30:Math.min(90,st.clientWidth*.18))&&Math.abs(dx)>Math.abs(dy)&&n>=0&&n<GV.list.length)gvGo(dx<0?1:-1);else back();};
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',e=>{e.stopPropagation();if(p&&e.pointerId===p.id){p=null;back();}});
  if(typeof GAL!=='undefined'&&typeof CAL!=='undefined'&&CAL.seg==='cls'&&document.querySelector('#galCls'))try{renderCal();}catch(x){}
  /* 다음 장 미리 받기 */
  if(typeof gvShow==='function'&&typeof mediaGet==='function'){const s0=gvShow;gvShow=async function(){const r=await s0.apply(this,arguments);const x=GV.list[GV.i+1];if(GV.on&&x&&x.type!=='vid')mediaGet(x.mid).catch(()=>{});return r;};}
 };setup();
})();
