# 확장 지역 이미지 및 스킬 프레임 애니메이션

기준: `2026-11-29-expansion-design.md` v2, 릴리스 3 main (`e2f0dd0`).
사용자의 최신 요청에 따라 기획서의 기존 색상 변형 중심 제작 범위를 생성 이미지로 확장했다.
레벨, 전직, 스토리/지역 진입 조건, 충돌 지형, 퀘스트 및 전투 수치는 변경하지 않았다.

## 적용

- `world-expansion.png`: 4×4 배경 아틀라스. 카르덴·홍로·아스텔·녹스의 외부/내부와 숲·소금·심해·빙해·폐허·공중섬·재의 섬·빛기둥 계열. 테마 매핑은 `src/p0b_expansion_art.js`의 `groups`가 기준. 기존 5종 배경과 합쳐 173개 맵에서 이미지 배경을 사용한다. 맵별 독립 그림 173개를 만든 것은 아니다.
- `cast-regions.png`: 6×4 지역 NPC 24명. 지역 순서 kd/hr/as/nx, 코드 `cast` 배열 순서. `kd_lib2`는 같은 문지기의 별도 맵 출현이므로 동일 이미지다. 기존 세온·브란 및 최초 NPC 5명은 유지한다. 다른 본편 NPC의 기존 도트는 이번 교체 대상이 아니다.
- `items-expansion.png`: 4×4 아이콘 16종. 무기/방어구/반지, HP/광 물약, 숫돌·보증서·촉진제·빛 조각·종이학·심지·태엽을 연결했다. 마지막 가면 셀은 이후 용도의 예비 이미지다. UI 이름/능력치/수량이 장비 등급을 구별한다.
- 녹스 배경은 기본 흑백이며 살아 있는 `S.lights` 원 내부에서만 컬러를 재생한다. 광원 위치는 기존 게임 규칙을 그대로 사용한다.
- 아틀라스 원본은 변경하지 않고 Canvas에서 셀을 잘라 그린다. NPC는 알파 영역을 계산하여 발을 지면에 맞춘다. file:// 등 픽셀 읽기 제한에서는 전체 셀로 안전하게 폴백한다. 이미지 로드 실패 시 기존 도트/배경으로 폴백한다.

## 스킬 연출

`skill-effects.png`: 6열×6행, 총 36프레임. 행별로 황금 갈고리 베기 / 청록 렌즈 / 갈대불 / 청색 사슬 / 황금 장부문 / 태양 폭발.

`src/p6b_art_effects.js`는 각성 처리까지 끝난 `useSkill`을 감싸며, 실제 쿨다운이 새로 생긴 사용형 스킬에만 효과를 추가한다. 43개 사용형 스킬을 계열별 6종에 매핑했다. 각 스킬마다 독립 아틀라스를 만든 것은 아니다.

- 게임 시간 기준 0.42~0.66초 동안 6프레임 재생 후 감쇠. 좌우 방향 반전, 월드 좌표/카메라 이동 반영.
- 기존 투사체·빔·타격 판정·상태이상 연출 위에 발동 효과를 추가한다. 공격 거리나 지속 버프 시간의 대체 표시는 아니다.
- 기존 `vfx` 큐를 공유하여 정지/대화 중 수명이 멈추고, 맵 변경 시 즉시 초기화된다. 동시에 최대 18개.
- 쿨다운, 소등, 자원 부족으로 거절된 사용에는 새 이미지 효과가 생기지 않는다.

## 제작 방법 / 프롬프트 요약

내장 image generation으로 생성, NPC/아이콘은 같은 도구로 배경 제거 편집. 외부 이미지나 별도 API는 사용하지 않았다.

- 배경: coherent detailed fantasy pixel illustration, exact 4×4 grid without borders or text. Rows: parchment ledger city / sunset lantern harbor / inverted brass clock city / shadow theatre market; archive ink canal / reed lantern kiln / clock interior / velvet theatre; teal forest / salt forge / underwater ruins / ice cathedral; ruined coast / chained floating islands / ash cradle island / void ocean golden pillar.
- NPC: exact 6×4 grid, isolated full-body characters, transparent alpha, distinct silhouettes and tools. Each region's six named NPCs follow the design document. Preserve grid and poses during background-removal edit.
- 아이콘: 4×4 equal grid, isolated hook, chain, hat, coat / boots, ring, red potion, cyan potion / whetstone, guarantee parchment, accelerator crystal, light shard / paper crane, reed lantern, clock spring, theatre mask. Transparent padding.
- VFX: exact 6×6 sprite sheet, six consecutive anticipation/growth/peak/release/decay/remnant stages per row, gold crescent slash, cyan lens rings, orange reed fire, silver-blue chain, amber ledger seal, golden sun nova. Transparent background, no characters/text.

## 검증

- `bash build.sh`: PASS (번들 생성 및 JavaScript 구문 검사).
- `node tools/test-art-integration.cjs`: PASS (사전 횃대 점화 인식, 중복 보상 방지, 기존 이미지 경로/번들).
- `node tools/test-ui-movement.cjs`: PASS (6개 닫기 버튼, 클릭 방어, 60/120Hz 사다리 및 4타일 점프).
- 실제 Chrome에서 `tools/test-expansion-art.cjs`의 동일 검사 본문 실행: `bad: [], mapped: 173, casts: 43`. NPC 24명 알파/출력, 아이콘 16셀, 효과 36프레임, 모든 사용형 스킬, 쿨다운/소등/자원 부족 거절, 일시정지, 방향 반전, 효과 만료, 맵 이동 초기화를 검사했다.
- 카르덴·아스텔·녹스 화면과 홍로 배경의 6종 효과, 녹스 컬러 조명 경계를 브라우저 화면으로 확인했다.
- 로컬 Playwright 실행은 설치된 Chromium 실행 파일이 없어 시작되지 않았다. 대체 경로인 관리형 Chrome 미리보기에서 위 검사 본문을 실행했다. 저장 전체 회귀 스크립트는 이번 환경에서 미실행이다.
- 재현: 로컬 Chromium이 있으면 `node tools/test-expansion-art.cjs` (`CHROME` 경로 지정 가능). 관리형 환경에서는 `node tools/make-art-preview.cjs` 후 `preview-dist/qa.html`의 Run art regression. `preview-dist`는 테스트 전용이며 배포하지 않는다.
