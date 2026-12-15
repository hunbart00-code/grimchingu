# 도트월드 정기 아이템 추가 (3시간마다)

학급 미니홈피 도트월드(https://hunbart00-code.github.io/grimchingu/dotworld/)에 코디·가구·펫·벽지를 계속 늘린다.
앱 본체(index.html)는 건드리지 않는다. 새 아이템은 **`dotworld/packs.js` 끝에 덧붙이기만** 한다.
그림 묶음은 힉스필드 저장소(d2ol7oe51mr4n9.cloudfront.net)에 올리고, 앱이 받아서 씀.

## 한 번 실행할 때
- 그림은 **최대 24장**(옷 16 + 가구·펫 4~8). 힉스필드 잔액(`balance`)이 **150 크레딧 미만이면 아무것도 만들지 말고 끝낸다.**
- 이미 있는 id는 다시 만들지 않는다: `grep -o "'[a-z]*_[a-z0-9]*'" dotworld/index.html dotworld/packs.js` 와 아래 목록으로 확인.
- 남자 아이 것(머리·옷)이 여자 것보다 적지 않게 한다. 머리는 매번 4개 이상(남 2 이상).
- 학생 실명·폭력·무서운 것 금지. 이름은 초5가 바로 알아듣는 한국어.

## 준비 (힉스필드 샌드박스)
`sandbox_exec` 로 아래 파일이 다 있는지 본다(하나라도 없으면 아래 명령으로 받는다):
`~/dw/tools/{layer.py,pack.py,proc_furn.py,proc_pet.py,mkguide.py}`, `~/dw/av/base.png`
```
mkdir -p ~/dw/tools ~/dw/av ~/dw/g2/out ~/dw/pet/raw && cd ~/dw/tools && for f in layer.py pack.py proc_furn.py proc_pet.py mkguide.py; do curl -sO https://raw.githubusercontent.com/hunbart00-code/grimchingu/main/dotworld/tools/$f; done
curl -s -o ~/dw/av/base.png https://d2ol7oe51mr4n9.cloudfront.net/user_3MUXWuWpoPPYaAbRruXyoLZttgQ/edf5c7a0-6d5e-44b4-a418-ec6f887b2623.png
```

## 1) 옷·머리·모자 (층 그림)
- 12/15부터 기본 몸 밑그림은 **뒤통수가 작은 둥근 머리**(media `edf5c7a0-…`)다. 예전 밑그림(e680ac02)은 쓰지 않는다. `~/dw/av/base.png` 도 새 밑그림이다.
- 참고 그림 media id: `edf5c7a0-6d5e-44b4-a418-ec6f887b2623` (role `image_references`), model `auto`, aspect_ratio `3:2`, resolution `2k`, quality `high`, background `transparent`. 한 번에 8개씩 `generate_image_batch` (동시 8개 제한).
- 프롬프트(그대로 쓰고 {d},{n},{x}만 바꿈):
  `The reference image shows 8 placeholder bodies of a chibi pixel-art kid in 8 poses (solid magenta #FF00FF silhouettes with dark face lines) on a transparent background, in a 4x2 grid. Each head is small and perfectly round. Output an image of exactly the same layout and size, keeping every magenta body EXACTLY where it is with the same size and pose. On each of the 8 bodies draw ONLY {d}, perfectly fitted to that body's pose and hugging the small round head closely (no bulge at the back of the head), in cute MapleStory-style pixel art with a clean dark-brown 1-pixel outline, soft cel shading lit from the top-left and crisp square pixels. Everything the {n} does not cover must stay plain solid magenta. Do not draw skin, faces, {x} or any other clothes or shoes. Never cover the dark eye and mouth lines. Fully transparent background, no text, no grid lines.`
  - {d} 끝맺음: 머리 `..., covering the top and back of the round head` (머리색은 반드시 **medium-brown** — 앱이 염색함), 모자 `..., worn on the top of the round head`, 상의 `..., covering the torso to the hips`, 하의 `... covering both legs from the hips down to the ankles`, 신발 `... on both feet`, 한벌옷 `..., covering the torso, both arms and both legs`, 얼굴 `... worn over the eyes`, 등 `... attached to the back, sticking out behind the shoulders`.
  - {x}: 머리면 `hats, clothes`, 나머지는 `hair`.
- 결과를 `~/dw/av/raw<N>/<id>.png` 로 받고(`curl` 로 result_url), `cp ~/dw/av/base.png ~/dw/av/raw<N>/base.png`, 처리:
  `python3 ~/dw/tools/layer.py ~/dw/av/raw<N> ~/dw/av/out<N> id1 id2 ...` → `python3 ~/dw/tools/pack.py /tmp/pack.png ~/dw/av/out<N> id1 id2 ...`
- 검정·아주 어두운 색 옷은 만들지 않는다(처리 과정에서 테두리로 보고 지워짐). 어두운 옷은 `charcoal grey`, `navy` 로.
- 보라·자홍(magenta 비슷한 색)도 만들지 않는다(밑그림 색으로 보고 지워짐 — 마법사 모자가 이래서 깨졌음). 보라가 필요하면 `royal blue`, `teal` 로 바꾼다.
- 머리는 앱이 뒤통수·정수리 빈 곳을 자동으로 채우고, 머리띠·왕관류(clip 없는 모자)는 머리숱만큼 자동으로 올린다. 모자는 머리를 덮는 것이면 `{clip:1}`.
- 확인: 각 층 그림에 보이는 점이 8칸 모두 있어야 하고(빈 칸이면 그 아이템은 뺌), 층 하나의 보이는 점이 몸 전체를 덮을 만큼 많으면(머리·모자가 2,500점 넘음 등) 뺀다.

## 2) 가구 (등각 상자 밑그림)
- `cd ~/dw/g2 && python3 ~/dw/tools/mkguide.py '{"id":{"a":60,"b":30,"h":40,"top":40}}'` → `g_<id>.png` 를 `media_upload` → 샌드박스에서 `curl -X PUT` → `media_confirm`.
- 프롬프트: `Use the reference image as an exact shape guide: it shows a grey isometric box drawn at a 2:1 pixel-art isometric angle on white. Draw {설명}. Cute retro pixel art that fills EXACTLY that box: same position, same size, same isometric angle. Its bottom edges sit exactly on the box's bottom edges, all edges stay parallel to the box edges (true 2:1 isometric, no perspective, no rotation, no tilt). Clean dark-brown outline, soft cel shading lit from the top-left, cozy Korean Cyworld mini-room furniture style. Completely remove the grey guide box and its outline. Fully transparent background, no floor, no shadow, no text.` (aspect_ratio `1:1`, role `image`)
- 밑그림과 결과는 `~/dw/g2` 에서 다룬다(meta.json 이 거기 있음). 결과를 `~/dw/g2/out/<id>.png` 로 받고 `cd ~/dw/g2 && python3 ~/dw/tools/proc_furn.py /tmp/furn.png id1 id2` → 출력 JSON 의 x,y,w,h,ax,ay,a,b 를 그대로 furnAdd 에 씀. 방은 바닥 200×200, 높이(top)는 150 이하.

## 3) 펫 (4칸 줄 그림)
- 참고: 웰시코기 `993866e2-fdfe-4653-b950-2781d63fa171`, aspect_ratio `16:9`, background `transparent`.
- 프롬프트: `The reference image is a pixel-art sprite strip of a corgi pet in 4 frames, left to right: 1 sitting, 2 sitting with tongue out (happy), 3 walking step A, 4 walking step B, all facing the lower-left in 3/4 view. Make the same kind of 4-frame sprite strip with the same layout, frame spacing, size, chunky pixel-art style, dark-brown 1-pixel outline and soft cel shading, but of {동물} instead of the corgi. Same 4 poses in the same order, all facing the lower-left, evenly spaced in one row with clear empty space between the frames. Fully transparent background, no shadow, no ground, no text.`
- `~/dw/pet/raw/<id>.png` → `cd ~/dw/pet && python3 ~/dw/tools/proc_pet.py /tmp/pet.png '{"id":30}'` (숫자=키 px, 작은 동물 24, 보통 32~36)

## 4) 벽지 (가끔, 한 번에 1~2개)
- 참고: 빈 방 밑그림 `cc900a83-a2ca-4ab6-b822-53150a01d600`, aspect_ratio `3:2`, resolution `2k`.
- 처리: `cd ~/dw/theme && python3 proctheme.py /tmp/theme.png id1 id2` (raw/<id>.png 를 읽음, `~/dw/theme/proctheme.py` 나 `~/dw/room_guide.png` 가 없으면 벽지는 건너뜀).

## 올리기와 등록
- 묶음 png 마다 `media_upload` → 샌드박스 `curl -X PUT` → `media_confirm`. 파일 이름은 `<media_id>.png`.
- `dotworld/packs.js` 끝에 덧붙임(형식은 파일 맨 위 설명). 예:
```
/* 2026-12-15 03시 추가 */
packAv('<media_id>.png',['hair_xxx','top_yyy']);
avAdd([['hair_xxx','이름',150,{g:'m'}],['top_yyy','이름',180]]);
furnAdd('<media_id>.png',{lamp2:{x:0,y:0,w:40,h:90,ax:20,ay:88,a:16,b:16,n:'이름',price:150}});
furnAdd('<media_id>.png',{fox:{x:0,y:0,w:144,h:34,pet:1,sp:24,n:'아기 여우',price:400}});
```
- 가격: 머리 100~220, 모자 120~300, 상의·하의 100~250, 한벌옷 220~450, 신발 100~200, 얼굴 60~150, 등 200~550, 가구 80~450, 펫 300~500, 벽지 400~500.
- `node --check dotworld/packs.js` 통과 후 커밋·푸시(main). 커밋 메시지: `도트월드 정기 추가: 옷 n, 가구 n`.
- `dotworld/AUTO_LOG.md` 에 한 줄 기록(시간, 추가한 id, 쓴 크레딧).

## 아이디어 목록 (위에서부터 안 만든 것)
- 남자 머리: 스포츠 반삭, 리프컷, 히피펌, 장발 묶음, 곱슬 투블럭, 스파이크 펌, 가르마 장발, 소용돌이 앞머리, 닌자 두건머리, 뒤로 넘긴 웨이브
- 여자 머리: 양쪽 땋아 올린 머리, 히피펌 긴머리, 똑단발 앞머리, 반묶음 리본, 옆으로 땋은 왕관 머리, 숏컷 웨이브, 사이드 포니
- 모자: 경찰 모자, 소방관 헬멧, 공룡 모자, 털 귀마개, 왕관 리본, 밀짚 카우보이 모자, 꽃 머리핀, 수영 모자
- 상의: 한국 축구 유니폼(번호 7), 하와이 반팔, 양털 조끼, 후드 집업, 체크 조끼+셔츠, 줄무늬 니트, 산타 후드, 반짝 아이돌 재킷
- 하의: 체육복 반바지, 줄무늬 바지, 멜빵 치마, 청 멜빵 반바지, 털 바지, 무지개 치마
- 한벌옷: 소방관 옷, 요리사 옷, 우주 비행사 2, 마법사 로브, 판다 잠옷, 해적 옷, 아이돌 무대 옷, 태권도 도복 검은띠
- 신발: 축구화, 아쿠아 슈즈, 바퀴 운동화, 털 슬리퍼, 카우보이 부츠
- 얼굴·등: 별 선글라스, 하트 볼 스티커, 나비 리본 안경, 천사 고리(모자), 박쥐 날개, 요정 날개, 망토 2, 거북이 등껍질, 화살통
- 가구: 2층 침대, 빈티지 라디오, 어항 테이블, 화이트보드, 축구 골대, 레고 성, 게임기 TV, 벽난로, 흔들의자, 해먹, 금붕어 어항, 책상 의자, 공부 스탠드, 냉동 아이스크림 기계, 미니 냉장고, 크리스마스 선물 더미
- 펫: 아기 여우, 미니 돼지, 앵무새, 거북이, 아기 공룡, 아기 호랑이, 다람쥐, 알파카
- 벽지: 우주 정거장 2, 정글, 놀이공원, 겨울 숲, 도서관, 교실
