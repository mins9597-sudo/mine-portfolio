MINE — 2026 Design Portfolio (박민서 퍼스널브랜딩 웹)

[폴더 구조]
index.html                 페이지 구조
css/style.css              디자인 (1920px 시안 기준, 화면 폭에 맞춰 자동 비율 조정)
js/main.js                 스크롤 영상 / 고정 헤더 / 진주 클릭 모션
assets/video/intro.mp4         메인 스크롤 모션 영상 (원본 화질 유지, 스크롤 되감기용으로 재인코딩)
assets/video/pearl_layers.mp4  장점 진주 모션 영상 (영상 속 글자/로고를 지우고, 글자는 HTML로 선명하게 올림)
assets/img/profile-photo.webp  배경 지운 프로필 사진 (원본 3840px에서 고해상도로 추출)
assets/img/profile-bg.jpg      프로필 페이지 배경 (시안에서 글자를 지운 배경)
assets/img/logo-mine.png       헤더 로고

[페이지]
index.html   메인(스크롤 영상) + 프로필(About Me)
works.html   Works 목록 — 작품에 마우스를 올리면 조개가 열림
onggi.html   Project 01 온기 상세 페이지 (영상 원본 화질 그대로, 화면에 보이면 자동 재생)
molle.html   Project 02 몰래 상세 페이지 (웹·모바일 프로토타입 영상 원본 화질)
repair.html  Project 04 RE:PAIR 상세 페이지 (예고편·AR 엽서 영상 원본 화질, 보내준 1920px 아트보드 이미지 사용)
memora.html  Project 03 MEMORA 상세 페이지 (브랜드 영상·쇼츠 원본 화질, 목업·웹페이지 원본에서 제작)
contact.html Contact — 4K 배너 영상 재생 후 SHINE MY WAY, MY Next Step 진주 모션

[실행 방법]
- VS Code의 Live Server 확장으로 index.html을 열면 가장 부드럽게 동작합니다.
- index.html을 더블클릭해서 열어도 동작합니다.

[수정 포인트]
- 스크롤 영상 길이(스크롤 양): css/style.css 의 .intro { height: 520vh; }  (숫자가 클수록 천천히 재생)
- 영상/타이포 전환 타이밍: js/main.js 상단 VIDEO_END, TYPE_FADE, HANDOFF
- 필기체 폰트: Apple Chancery(Mac 기본 폰트). Mac이 아닌 컴퓨터에서는 Cormorant Garamond(웹폰트)로 대체됩니다.
  MINE 제목: Akaya Telivigala(구글 웹폰트, 인터넷 연결 시 자동 적용).
  폰트를 바꾸려면 style.css 맨 위의 --font-script, --font-hand 를 바꾸세요.
- 진주 이미지: assets/img/pearl-dot.png(불릿·장점 점 = 푸른빛 진주), pearl-idle.png(클릭 전 진주 = 흰 진주), motif-shell.png(Motif 옆 그래픽)
- Works 메뉴는 아직 작업물 섹션이 없어서 연결 자리(<span id="works">)만 만들어 두었습니다.

[온기 상세페이지 이미지]
- assets/onggi/still-01~12.jpg, bg-cup-1·2.jpg : 영상 원본(1920×1080)에서 바로 뽑은 고화질 프레임
- assets/onggi/logo-onggi.svg : 로고를 벡터로 다시 그린 파일 (원본 로고 파일이 있으면 같은 이름으로 교체)
- 아래 파일은 상세페이지 시안 이미지(가로 1025px)에서 잘라낸 임시 이미지라 화질이 낮습니다.
  원본 이미지를 같은 파일 이름으로 덮어쓰면 그대로 고화질로 바뀝니다.
  tool-1~4.png / deco-*.jpg  (모델링·Visual Direction·인스타 목업은 원본으로 교체 완료)
- Works 썸네일(assets/works/thumb-1~4.png)은 보내준 썸네일 원본을 그대로 사용합니다.

[몰래 상세페이지 이미지 — 원본으로 교체 필요]
상세페이지 시안(가로 591px)에서 잘라낸 임시 이미지라 흐립니다. assets/molle/ 폴더에 같은 이름으로 덮어쓰면 고화질로 바뀝니다.
tool-1~4 (나머지 이미지는 모두 원본으로 교체 완료)


[아이콘]
- assets/icons/*.svg : Ai·Ps·Pr·Ae·Figma·Blender·VS Code·ChatGPT 아이콘을 보내준 파일 기준으로 벡터(SVG)로 다시 그림
  → 화면을 아무리 키워도 깨지지 않음. About Me 스킬, 온기·몰래·MEMORA 툴 아이콘에 사용
- kling.svg : 보내준 Kling AI 아이콘을 벡터로 다시 그린 것
- 온기 Vrew 아이콘(assets/onggi/tool-4.png)은 원본이 없어 기존 이미지 유지

[MEMORA 상세페이지]
- assets/memora/mock-*.webp : 보내준 목업 원본(6000px)에서 투명 배경 그대로 고해상도 축소
- assets/memora/page-*.jpg  : 보내준 웹페이지 원본(7680px)에서 고해상도 축소
- assets/memora/memora-mark.svg / memora-ring.svg / memora-ribbon.svg : 보내준 로고 이미지(1920px Logo 페이지)를 기준으로 벡터로 다시 그린 로고
- MEMORA·Holding Memories. 글자 : Abhaya Libre SemiBold (구글 웹폰트, 인터넷 연결 시 자동 적용)
- "기억을 담다." : 210 에필로그 — 유료(산돌구름) 서체라 웹폰트로 불러올 수 없음. 컴퓨터에 설치돼 있으면 그대로 보이고,
  다른 컴퓨터에서도 보이게 하려면 assets/fonts/ 에 폰트 파일(210Epilogue-Regular.woff2/otf/ttf)을 넣으세요.
- assets/memora/still-*.jpg, bg-photo-*.jpg : 브랜드 영상 원본(1920×1080)에서 뽑은 프레임
- assets/memora/ribbon-a.webp, ribbon-b.webp : 보내준 리본 원본(투명 배경)을 그대로 사용, 위치·각도는 memora.html 의 ribbon 이미지 style 에서 조절
- assets/memora/goal-bg.jpg : Goal 섹션 흐린 배경 (시안에서 추출)

[RE:PAIR 상세페이지]
- assets/repair/*.png : 보내준 1920px 아트보드 원본을 그대로 사용 (가로 1920 화면에서 1:1 원본 크기)
- 글자(섹션 제목·설명·캐릭터 소개·컬러키)는 모두 코드 텍스트 / OTIS·FINN 은 Rubik Spray Paint (구글 웹폰트)
- trailer.mp4 / ar-postcard.mp4 : 원본 그대로(재압축 없음). AR 엽서 영상은 원본이 480×720 이라 크게 보면 조금 부드러움
- still-01~12.jpg : 예고편 원본(1920×1080)에서 시안과 같은 장면을 찾아 추출
