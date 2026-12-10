# 빌린 태양 (The Borrowed Sun)

메이플스토리풍 2D 횡스크롤 RPG. 원작 소설 3부 36장(1부 「만기」 · 2부 「긴 밤」 · 3부 「공허」)을 따라 진행합니다.
서버·DB 없이 HTML과 assets/ 이미지 폴더로 동작합니다.

## 플레이
저장소 전체를 내려받고 `assets/`를 같은 위치에 둔 채 `index.html`을 브라우저로 열면 됩니다. 진행 상황은 브라우저 localStorage에 저장됩니다.

다른 PC로 옮길 때는 화면 상단의 **저장 내보내기**로 JSON 파일을 다운로드한 뒤, 다른 PC에서 같은 게임 주소를 열고 **저장 가져오기**로 파일을 선택하세요. 기본 진행 상황, 확장 진행 상황, 키 설정이 함께 이동합니다. 가져오기는 그 PC의 기존 저장을 덮어쓰므로 먼저 내보내기로 백업할 수 있습니다.
인벤토리 칸 오른쪽 위의 **잠금**을 누르면 해당 장비 또는 소비·기타 아이템 묶음이 판매되지 않습니다. **해제**를 누르면 다시 판매할 수 있습니다. 잠금은 저장 파일에도 포함됩니다.
플레이 중 Esc 또는 P를 누르면 일시정지 메뉴에서도 저장 내보내기·가져오기, 전체 음소거, 효과음·배경음악 크기를 조절할 수 있습니다.

| 키 | 동작 |
|---|---|
| ←→ / ↑↓ | 이동 · ↑ 말 걸기/포털 · ↓ 발판 내려가기 |
| Space / Shift | 점프 / 대시 |
| Z | 기본 공격 · A S X C 스킬 칸 |
| D / F / R / Q | 빛 청구 / 거두기 / 갚기 / 교대 |
| 1 / 2 | HP 물약 / 빛병 |
| I U O K J L | 인벤토리 · 장비 · 능력치 · 스킬 · 퀘스트 · 키 설정 |
| N | 회상 (엔딩 후) |
| W | 스킬 칸 묶음 1/2 바꾸기 (1차 각성 후) |

키는 게임 안의 키 설정(L)에서 바꿀 수 있습니다.

## 구조
- `src/*.js` — 소스. 파일 이름 순서가 곧 로드 순서입니다(`build.sh`의 목록).
  - `p1~p4b` 기반·데이터·상태·로직·스킬, `p4c~p4g` 1부 1~8장(구 구조)
  - `p4h_engine.js` 장 엔진(`chapter({...})`, 비트·맵·보스·보상 EXP 계산)
  - `p4i_c09.js` ~ `p5j_p3c12.js` 1부 9장 ~ 3부 12장
  - `p5k_post.js` 엔딩 크레딧 · 회상
  - 확장 (기획서 `work/2026-11-29-expansion-design.md`): `p5l_gear` 고레벨 장비·재료, `p5m_enhance` 빛 새김(강화), `p5n_quest` 퀘스트 엔진, `p5p_fielddata`·`p5o_fields` 사냥터 25곳, `p5q_awaken` 각성, `p5r_region` 지역 공통, `p5s`~`p5w` 테마 지역 R1~R4·허브, `p5x_eggs` 이스터 에그·칭호, `p5y_rolls` 장비 가변 능력치, `p5z_shapes` 새 몸 모양 10종
  `p5_world.js` `p6_hud.js` `p7_loop.js` 월드·HUD·루프
- `build.sh` — `src/`를 이어 붙여 `index.html`의 `<script>` 안을 교체합니다.
- `tools/` — Playwright 테스트 스크립트 (`npm i playwright` 필요, 크롬 경로는 `CHROME` 환경변수로 지정 가능)
  - `node tools/mtestch.js $(pwd)/index.html <장id>` 한 장을 자동 진행
  - `node tools/mbal.js` 장별 몬스터 레벨 · 목표 레벨 출력
  - 확장 테스트: `mxp.js` `menh.js` `mquest.js` `mfield.js` `mskill.js` `mhub.js` `megg.js` `mroll.js` `mshape.js`, `mregion.js <kd|hr|as|nx>`
  - 사냥터 표를 고치면 `python3 tools/gen_fielddata.py`로 `src/p5p_fielddata.js`를 다시 만든다
- `PLAN.md` — 개발 메모와 진행 기록

## 이미지 통합 검증
`bash build.sh` 후 `node tools/test-art-integration.cjs`로 검사합니다.
Sites 배포본의 캐릭터 7명과 배경 5종을 사용하며, 해당 이미지가 없는 후반부는 기존 전용 렌더러를 유지합니다.
