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
