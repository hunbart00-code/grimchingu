# 도트월드 정기 아이템 추가 (3시간마다) — 12/15 15시 개정판

학급 미니홈피 도트월드(https://hunbart00-code.github.io/grimchingu/dotworld/)에 머리·옷·장식·펫을 계속 늘린다.
앱 본체(index.html)는 건드리지 않는다. 새 아이템은 **`dotworld/packs.js` 끝에 덧붙이기만** 한다.
그림 묶음은 힉스필드 저장소(d2ol7oe51mr4n9.cloudfront.net)에 올리고, 앱이 받아서 씀.
캐릭터는 12/15부터 **'시안 몸'**이다. 머리·옷·장식은 반드시 아래 1) 방식으로만 만든다(예전 자홍 밑그림 방식은 쓰지 않음 — 시안 몸에 안 보임).

## 한 번 실행할 때
- 힉스필드 `balance` 가 **40 크레딧 미만이면 아무것도 만들지 말고** AUTO_LOG.md 에 "크레딧 부족으로 건너뜀" 한 줄만 쓰고 끝낸다.
- 한 번에 **머리·옷·장식 12개**(머리 남 2 이상·여 2 이상, 나머지는 상의·하의·한벌옷·신발·모자·얼굴·등을 고루) + **펫 2마리**. 약 10~14 크레딧.
- 이미 있는 id는 다시 만들지 않는다: `grep -o "avAddA(.*" dotworld/packs.js` 와 index.html 의 `AV_A_LIST` 에 있는 id는 건너뜀. 펫은 packs.js 의 furnAdd 에 있는 id를 건너뜀.
- **예전 몸 아이템 id(아래 '다시 그릴 예전 아이템')를 먼저 쓴다** — 같은 id로 만들면 이미 산 학생에게 새 그림이 보인다.
- 만들지 말 것: 검정·아주 어두운 옷(테두리로 보고 지워짐, 어두운 색은 navy·charcoal grey), 베이지·살구색 옷·신발(맨살처럼 보여서 털 부츠를 뺐음), 머리 옆이 맨살로 보이는 머리(모히칸·삭발 — 대머리처럼 보여서 뺐음), 학생 실명·폭력·무서운 것. 이름은 초5가 바로 알아듣는 한국어.

## 1) 머리·옷·장식 (시안 몸 그림을 고쳐 그리고 바뀐 칸만 떼어 냄)
준비(힉스필드 `sandbox_exec`):
```
mkdir -p ~/dw && cd ~/dw && [ -f kitA/mkreq.py ] || (curl -sf -o kitA.tar.gz https://d2ol7oe51mr4n9.cloudfront.net/user_3MUXWuWpoPPYaAbRruXyoLZttgQ/71082e66-0528-447d-9af5-283c454f2d26.gz && tar xzf kitA.tar.gz)
rm -rf ~/dw/run && cp -r ~/dw/kitA ~/dw/run && mkdir -p ~/dw/run/it
```
1. `~/dw/run/spec.json` 을 쓴다: `[[id, 칸, 이름, 기본가격, 'm'|'f'|'', clip(0/1), 영어 설명], ...]`
   - 칸: hair, top, bot, one, shoe, hat, face, back. id 앞부분은 칸과 같게(hair_…, top_…).
   - 영어 설명 예: hair `a neat side-parted dandy haircut with smooth bangs swept to one side` (색은 말하지 않음 — 앱이 염색함, 여자 머리는 `..., with bangs`), top `a yellow hoodie with a hood behind the neck and long sleeves`, bot `long blue jeans down to the shoes`, one `blue denim overalls with straps over a yellow shirt`, shoe `red sneakers with white soles`, hat `a red baseball cap on the head with the brim facing forward`, face `round glasses on the eyes`, back `small white angel wings behind the back, visible on both sides of the body`.
   - 머리를 덮는 모자(야구모자·털모자·베레모처럼 머리 위를 감싸는 것)는 clip 1, 머리띠·왕관·핀은 0.
2. `cd ~/dw/run && python3 mkreq.py spec.json` → `generate_image_batch` 에 `requests: {"ref":"sandbox:~/dw/run/req0.json#/requests"}` (12개 넘으면 req1.json 도) → `jobs_wait`.
3. 결과를 index 그대로 `~/dw/run/it/r<index>.png` 로 받는다(`curl -sf -o it/r0.png '<result_url>'` …).
4. `python3 layers.py > layers.log` (90초 넘을 수 있으니 `background:true` 로 돌리고 기다림) → `python3 pack2.py` → `python3 prev.py` → `p1.jpg`, `p2.jpg` 를 `image_paths` 로 **눈으로 확인**.
   - 이상한 것(깨짐, 맨살처럼 보임, 몸 전체를 덮음, 거의 안 보임, 대머리처럼 보임)은 `python3 drop.py id1 id2` 로 빼고 `python3 pack2.py` 다시.
5. 올리기: `media_upload`(filename `dw_avA_<월일시>.png`) → **같은 sandbox 명령에서** `curl -s -o /dev/null -w "%{http_code}" -X PUT -H "Content-Type: image/png" -H "If-None-Match: *" --data-binary @pack.png '<upload_url>'` → 200 이면 `media_confirm`(type image).
6. packs.js 에 붙일 글: `python3 snippet.py <media_id> "2026-12-XX HH시 추가 (정기)"` 출력을 그대로 packs.js 끝에 붙인다.

## 2) 펫 (매번 2마리 · 4칸 줄 그림)
- 도구 준비: `mkdir -p ~/dw/tools ~/dw/g2/out ~/dw/pet/raw && cd ~/dw/tools && for f in layer.py pack.py proc_furn.py proc_pet.py mkguide.py; do [ -f $f ] || curl -sO https://raw.githubusercontent.com/hunbart00-code/grimchingu/main/dotworld/tools/$f; done`
- 결과 그림을 받은 뒤 `media_upload` → 같은 명령에서 `curl -X PUT ... -H "If-None-Match: *"` → `media_confirm` 은 1)과 같다.
- 참고: 웰시코기 `993866e2-fdfe-4653-b950-2781d63fa171` (role `image_references`), model `auto`, aspect_ratio `16:9`, resolution `2k`, quality `high`, background `transparent`.
- 프롬프트: `The reference image is a pixel-art sprite strip of a corgi pet in 4 frames, left to right: 1 sitting, 2 sitting with tongue out (happy), 3 walking step A, 4 walking step B, all facing the lower-left in 3/4 view. Make the same kind of 4-frame sprite strip with the same layout, frame spacing, size, chunky pixel-art style, dark-brown 1-pixel outline and soft cel shading, but of {동물} instead of the corgi. Same 4 poses in the same order, all facing the lower-left, evenly spaced in one row with clear empty space between the frames. Fully transparent background, no shadow, no ground, no text.`
- `~/dw/pet/raw/<id>.png` → `cd ~/dw/pet && python3 ~/dw/tools/proc_pet.py /tmp/pet.png '{"id":30}'` (숫자=키 px, 작은 동물 24, 보통 32~36)

## 3) 가구 (가끔, 크레딧이 80 넘을 때만 1~2개 · 등각 상자 밑그림)
- `cd ~/dw/g2 && python3 ~/dw/tools/mkguide.py '{"id":{"a":60,"b":30,"h":40,"top":40}}'` → `g_<id>.png` 를 `media_upload` → 샌드박스에서 `curl -X PUT` → `media_confirm`.
- 프롬프트: `Use the reference image as an exact shape guide: it shows a grey isometric box drawn at a 2:1 pixel-art isometric angle on white. Draw {설명}. Cute retro pixel art that fills EXACTLY that box: same position, same size, same isometric angle. Its bottom edges sit exactly on the box's bottom edges, all edges stay parallel to the box edges (true 2:1 isometric, no perspective, no rotation, no tilt). Clean dark-brown outline, soft cel shading lit from the top-left, cozy Korean Cyworld mini-room furniture style. Completely remove the grey guide box and its outline. Fully transparent background, no floor, no shadow, no text.` (aspect_ratio `1:1`, role `image`)
- 밑그림과 결과는 `~/dw/g2` 에서 다룬다(meta.json 이 거기 있음). 결과를 `~/dw/g2/out/<id>.png` 로 받고 `cd ~/dw/g2 && python3 ~/dw/tools/proc_furn.py /tmp/furn.png id1 id2` → 출력 JSON 의 x,y,w,h,ax,ay,a,b 를 그대로 furnAdd 에 씀. 방은 바닥 200×200, 높이(top)는 150 이하.

## 4) 벽지 (가끔, 한 번에 1~2개)
- 참고: 빈 방 밑그림 `cc900a83-a2ca-4ab6-b822-53150a01d600`, aspect_ratio `3:2`, resolution `2k`.
- 처리: `cd ~/dw/theme && python3 proctheme.py /tmp/theme.png id1 id2` (raw/<id>.png 를 읽음, `~/dw/theme/proctheme.py` 나 `~/dw/room_guide.png` 가 없으면 벽지는 건너뜀).

## 올리기와 등록
- `node --check dotworld/packs.js` 통과 후 커밋·푸시(main). 커밋 메시지: `도트월드 정기 추가: 옷 n, 펫 n`.
- index.html 은 바꾸지 않는다. 학생은 다음에 들어올 때 새 아이템을 본다.
- 가격은 **기본가**로 적는다(앱이 10~20배로 올려서 팜): 머리 80~150, 모자 100~250, 상의 100~220, 하의 100~150, 한벌옷 200~300, 신발 80~150, 얼굴 60~150, 등 150~300, 펫 300~500, 가구 80~450, 벽지 400~500.
- `dotworld/AUTO_LOG.md` 에 한 줄 기록(시간, 추가한 id, 뺀 id, 쓴 크레딧).

## 다시 그릴 예전 아이템 (위에서부터 — 같은 id·같은 이름으로)
- 남자 머리: hair_upswept 올린 앞머리, hair_manbun 묶은 꽁지머리, hair_hero 만화 주인공 머리, hair_ivy 아이비리그컷, hair_mullet 멀릿, hair_samurai 사무라이 머리, hair_shaggy 덮은 머리, hair_leaf 리프컷, hair_hippie 남자 히피펌, hair_curlblock 곱슬 투블럭, hair_backwave 뒤로 넘긴 웨이브, hair_swirl 소용돌이 앞머리, hair_spikeperm 스파이크 펌, hair_asperm 애즈펌, hair_center 가운데 가르마, hair_ahoge 더듬이 머리
- 여자 머리: hair_highpony 높은 포니테일, hair_ringlet 공주 웨이브, hair_lowbun 낮은 똥머리, hair_twobraid 두 갈래 땋은 머리, hair_sidebob 옆가르마 단발, hair_shortwave 숏컷 웨이브, hair_braidcrown 왕관 땋은 머리, hair_braidup 땋아 올린 양갈래, hair_hippielong 히피펌 긴머리, hair_longpart 가르마 장발, hair_lowtail 장발 묶음
- 모자: hat_bucket 벙거지(clip), hat_snapback 뒤로 쓴 캡(clip), hat_wizard 마법사 모자(파랑), hat_chef 요리사 모자, hat_bear 곰돌이 털모자(clip), hat_pirate 해적 모자, hat_dino 공룡 모자(clip), hat_earmuff 털 귀마개, hat_police 경찰 모자(clip), hat_cowboy 밀짚 카우보이 모자
- 상의: top_knight 기사 갑옷, top_startee 별 티셔츠, top_flannel 체크 셔츠, top_fleece 뽀글이 점퍼, top_raincoat 노랑 우비, top_tux 턱시도, top_zipup 회색 후드 집업, top_santahood 산타 후드티, top_idol 반짝 아이돌 재킷, top_stripeknit 줄무늬 니트
- 하의: bot_plaid 체크 치마, bot_slacks 베이지 바지(회색으로), bot_leggings 별 레깅스, bot_soccer 축구 반바지, bot_gymshorts 체육복 반바지, bot_stripepants 줄무늬 바지
- 한벌옷: one_doctor 의사 가운, one_pajama 별 잠옷, one_ninja 닌자 옷(남색), one_tiger 호랑이 잠옷, one_hanbokboy 남자 한복, one_fire 소방관 옷, one_chef 요리사 옷, one_wizard 마법사 로브, one_pirate 해적 선장 옷
- 신발: shoe_sandal 스포츠 샌들, shoe_maryjane 메리제인 구두, shoe_runner 형광 러닝화, shoe_ballet 발레 슈즈, shoe_cleats 주황 축구화, shoe_wheel 바퀴 운동화
- 얼굴·등: face_round 금테 안경, face_goggles 스키 고글, face_starsun 별 선글라스, back_guitar 기타, back_angel 깃털 날개, back_devil 악마 날개, back_sword 나무 칼, back_turtle 거북이 등껍질, back_fairy 요정 날개
- 다 쓰면 새 아이디어: 경찰·소방관·의사 같은 직업 옷, 계절 옷(장갑·목도리는 back 이 아니라 top 에 그림), 동물 머리띠, 스포츠 유니폼(야구·배구·수영), 한국 전통(갓, 댕기 머리, 색동 저고리)
- 펫 아이디어: 아기 펭귄 2(황제), 미어캣, 아기 코알라, 레서판다, 아기 사슴, 문어, 아기 고래, 아기 병아리, 비글, 말티즈, 아기 용, 아기 유니콘
