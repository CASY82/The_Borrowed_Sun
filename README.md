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
| W (2탄은 Tab) | 스킬 칸 묶음 1/2 바꾸기 (1차 각성 후) |

키는 게임 안의 키 설정(L)에서 바꿀 수 있습니다.

## 구조
- `src/*.js` — 소스. 파일 이름 순서가 곧 로드 순서입니다(`build.sh`의 목록).
  - `p1~p4b` 기반·데이터·상태·로직·스킬, `p4c~p4g` 1부 1~8장(구 구조)
  - `p4h_engine.js` 장 엔진(`chapter({...})`, 비트·맵·보스·보상 EXP 계산)
  - `p4i_c09.js` ~ `p5j_p3c12.js` 1부 9장 ~ 3부 12장
  - `p5k_post.js` 엔딩 크레딧 · 회상
  - 확장 (기획서 `work/2026-11-29-expansion-design.md`): `p5l_gear` 고레벨 장비·재료, `p5m_enhance` 빛 새김(강화), `p5n_quest` 퀘스트 엔진, `p5p_fielddata`·`p5o_fields` 사냥터 25곳, `p5q_awaken` 각성, `p5r_region` 지역 공통, `p5s`~`p5w` 테마 지역 R1~R4·허브, `p5x_eggs` 이스터 에그·칭호, `p5y_rolls` 장비 랜덤 능력치·옵션·원소(검사 `tools/test-random-gear.cjs`), `p5z_shapes` 새 몸 모양 10종
  `p5_world.js` `p6_hud.js` `p7_loop.js` 월드·HUD·루프
- `build.sh` — `src/`를 이어 붙여 `index.html`의 `<script>` 안을 교체합니다.
- `tools/` — Playwright 테스트 스크립트 (`npm i playwright` 필요, 크롬 경로는 `CHROME` 환경변수로 지정 가능)
  - `node tools/mtestch.js $(pwd)/index.html <장id>` 한 장을 자동 진행
  - `node tools/mbal.js` 장별 몬스터 레벨 · 목표 레벨 출력
  - 확장 테스트: `mxp.js` `menh.js` `mquest.js` `mfield.js` `mskill.js` `mhub.js` `megg.js` `mroll.js` `mshape.js`, `mregion.js <kd|hr|as|nx>`
  - 사냥터 표를 고치면 `python3 tools/gen_fielddata.py`로 `src/p5p_fielddata.js`를 다시 만든다
- `PLAN.md` — 개발 메모와 진행 기록

## 2탄 「건넨 해」
- 주소: 1탄은 `…/the_borrowed_sun/`(`index.html`), 2탄은 `…/the_borrowed_sun/geonnen/`(`geonnen/index.html`). 같은 사이트라 브라우저 저장(localStorage)을 함께 씁니다.
- 「빌린 태양」 3부 12장을 끝내면 열립니다. 1탄 타이틀의 「건넨 해」 카드, 일시정지 메뉴 「다른 이야기로」, 엔딩 뒤 첫 등대의 바다 쪽 창으로 건너갑니다. 2탄 페이지 위의 「「빌린 태양」으로」 버튼으로 돌아옵니다.
- 한 번 열리면 1탄을 처음부터 다시 해도 닫히지 않습니다(해금 기록 `borrowed-sun-geonnen-1_legacy`). 다른 기기에서 끝냈다면 그 기기의 1탄 저장 파일을 2탄 잠김 화면 「저장 파일로 열기」로 골라 엽니다.
- 2탄 저장 키는 `borrowed-sun-geonnen-1`. 2탄 페이지는 1탄 저장 두 키에 쓰거나 지우지 않습니다(코드로 막혀 있음). 1탄 「저장 가져오기」도 2탄 저장·해금 기록을 지우지 않습니다.
- 로컬에서 두 페이지를 오가려면 파일을 직접 열지 말고 레포 루트에서 `python3 -m http.server`로 띄워 `http://localhost:8000/`을 여세요(`file://`에서는 브라우저마다 두 파일의 저장 공유가 다릅니다).
- 빌드: `bash build.sh`가 두 산출물을 만듭니다. 1탄 목록 + 연결 파일(`p9zu_sequel_common.js` 두 쪽 공용, `p9zv_sequel_link.js` 1탄 전용) → `index.html`, 같은 목록에서 1탄 전용을 뺀 것 + `q*.js`(2탄) → `geonnen/index.html`. 2탄 산출물은 `'./assets/'`를 `'../assets/'`로 바꾸므로, 그림 경로는 항상 `'./assets/…'` 한 형식으로 씁니다.
- 테스트: `node tools/test-build-split.cjs`(두 산출물 규칙), `node tools/test-unlock.cjs`(해금·저장 분리), `node tools/mpaths.js [스크린숏 폴더]`(로컬 서버로 두 주소 열기·왕복).
- 기획서: 「건넨 해 게임 기획서 v1.5」. 「새로 시작」하면 1부 「늦은 해」 1장부터 시작합니다(지금 1부 1~12장). 1장 끝에 G01 · 루센 갯바위, 3장 끝에 G02 · 잉크골 뒷수로, 6장에 G03 · 이렌 앞바다, 10장 끝에 G04 · 금테 창고 골목, 12장 끝에 G05 · 진수대 얼음 만이 열립니다. 회색 상자 시험 사냥터는 개발용으로 콘솔 `g2ProtoNew()`.
- 2탄 조작: R 건네기(고른 동료 빛 +1단, 쓰러진 동료 앞에서 길게 = 일으키기) · D 받기(매듭을 풀어 광 +30%) · Q/3/4 동료 고르기 · F 집중 · G 모여(길게: 곁에 있어) · T 대기 · W 지금 써 · H 동료 관리 창(편성 · 장비 · 행동 설정). 멀리 쓰러진 동료는 H 창 「편성」 탭의 「되살리기」로 곁에 부른다(광 30%, 모자라면 엷음 +30 → HP 30%, 싸움 중 45초 대기 — 테스트 `node tools/test-mate-window-rise.cjs`). 테스트 `node tools/test-party-smoke.cjs`, `node tools/mparty.js [폴더]`.
- 2탄 파일(빌드 순서): `q0_sun2_core`(모드·저장) · `q1_look`(새벽·테사 도트, 고임 몹 모양, 2탄 테마) · `q2_party`(동료) · `q3_dawn`(새벽 조작) · `q3b_dawn_skills`(새벽 스킬 12종) · `qm1_proto`(시험 사냥터) · `q4_g_world`(몹·고임 막·장 흐름·편성·저장·G02) · `q7a~q7c`(1부 1~5장) · `q5_mates`(이나·에코·고람·손님 하제·세라핀, 로스터·편성 칸, 동료 관리 창, 용병 장비 g2m_*) · `q6_m3_world`(6~12장 그림·몹·G03~G05, 추위·양면 고임·렌즈 박자·안내 화살) · `q7d~q7f`(1부 6~12장) · `q8_mate_tree`(동료 스킬 트리·기술 연출·새벽 사이드 기술 2개) · `q9_dawn_awaken`(새벽 1~3차 각성, 상한 Lv250) · `q10_m4_world`(2부 세계: 꽃담 동료·란 테마·몹·G06~G08·기억 거품·호박 웅덩이·매듭 칸·몸 풀림·「R 길게 자리」 spots) · `q11a~q11c`(2부 1~12장, B03~B06, 박자 누르기 beatKeys, 겹건넴 W 길게) · `q12_m5_world`(3부 세계: 새벽 19세·몹 Lv50~60·G09/G10·섬들이 닿는 날 HUD·아기해 받기·회상 겹·그림자 없는 이나·신화 「건넨 손」·2탄 크레딧) · `q13a~q13c`(3부 1~12장, B07·B08, 엔딩) · `q14_atlas2`(2탄 지도 M: 이야기 세계·사냥터 탭, 진행에 따라 공허가 줄고 섬들이 닿음) · `q15a_pace`(사냥 속도: 장 시작 레벨 문턱·준비 퀘스트·「다음 장 준비」 창·사냥 경험치 곡선, 장 경험치 40%) · `q15b_fields`(새 사냥터 G11~G15, 사냥터 재료·기록원 반복/일일 퀘스트, 사냥터 주인 15마리) · `q15c_quests`(장마다 원고 기준 준비 퀘스트 35개, 서브 퀘스트 12개) · `q15d_midboss`(원고 기준 중간보스 12마리, 내려찍기·부르기·막·끌기·돌진 패턴). 펫은 `p9zo2_pet_share`(두 쪽 공용)가 키 `borrowed-sun-pets`로 1탄·2탄에 함께 둡니다. 장은 `g2Chapter({...})`로 등록하고 `g2party`(편성)·`pov`(시점)를 둡니다. 테스트 `node tools/test-g1-chapters.cjs`(1~12장 통과 봇), `node tools/mg1.js [폴더]`·`node tools/mg1b.js [폴더]`(화면), `node tools/test-mate-skills.cjs`(동료·손님·트리·사이드 기술 30개 검사), `node tools/mskills.js [폴더]`(기술 연출·트리·각성 화면), `node tools/test-dawn-awaken.cjs`(각성 칸·시험·모든 액티브·동료 연동·저장), `node tools/test-g2-chapters.cjs [멈출 장]`(2부 1장~3부 12장 통과 봇·크레딧·저장), `node tools/mg2.js [폴더]`(2·3부 화면 22장), `node tools/mg2map.js [폴더]`(2탄 지도 단계별 화면), `node tools/test-g2-content.cjs`(문턱·퀘스트·사냥터 주인·중간보스·펫 공유 검사), `node tools/mg2content.js [폴더]`(콘텐츠 화면). 장 통과 봇은 `G2_NOGATE=true`로 문턱을 끄고 돕니다.

## 이미지 통합 검증
`bash build.sh` 후 `node tools/test-art-integration.cjs`로 검사합니다.
Sites 배포본의 캐릭터 7명과 배경 5종을 사용하며, 해당 이미지가 없는 후반부는 기존 전용 렌더러를 유지합니다.

- 2탄 전용 몬스터 그림·아이템 (2026-12-11): `q16_g2_mobart`(2탄 몬스터 96종을 「고임」 계열 15갈래 전용 그림으로 — 방울·꼬임나방·벌레·창고 고임·창고 심장·묵은해·셈틀·톱니·렌즈 조각·꺼진 아기해·아래불·갱도 박쥐·회색 손·거품·묶인 그림자, 지역별 변형), `q16b_g2_items`(새벽 장비 6단계×5부위 30종 · 몹 레벨 단계 드롭 · 사냥터 주인 1개 보장 · 2탄 물약 이름/빛깔 · 동료 장비 상인을 상점 창으로). 테스트 `node tools/test-g2-items-art.cjs`, 화면 `node tools/mg2mobs.js [폴더]`. 1탄 요람섬 레이드 보스 넷은 `p9zw_raid_bosses`(테스트 `tools/test-raid-bosses.cjs`, 화면 `tools/mraid.js`).
- 동물·원소 정령 몬스터 (2026-12-11): `p9zx_beasts`(1탄·2탄 공용) — 동물 18갈래(여우·멧돼지·산양·사슴·개구리·올빼미·거북·갈매기·늑대·곰·도마뱀·까마귀·뱀·쥐·고양이·물범·딱정벌레·해파리)와 정령 11갈래(물·불·바람·흙·얼음·빛·번개·그늘·소금·나무·안개) 전용 그림. 1탄은 Lv70~200 사냥터에 들어갈 때 지역 성격(얼음·불·물·바람·기계·그늘·사막·골목·숲·들판)에 맞는 무리를 더한다(이야기 장 맵 제외). 2탄은 `q17_g2_wilds`로 이야기 뒤 사냥터 G16~G24(Lv70~200, 이야기 완료 또는 Lv65에 열림). 테스트 `node tools/test-beasts.cjs`, 화면 `node tools/mbeasts.js [폴더]`.
- 퀘스트 유형 확장 (2026-12-11): `p9zy_quest_types`(1탄·2탄 공용 엔진) — 호위·방어·제한 시간·채집·조사·관찰·생포·현상금(매일 바뀜)·불 잇기(순서 퍼즐)·깨지기 쉬운 배달·선택 분기 11종. 자리는 맵 스폰 번호로 지정. 1탄은 `p9zy2_quests_sun1`(1탄 전용) 루센 마을 「의뢰 게시판 서기」 26건, 2탄은 `q18_g2_quests` G01 「되셈회 의뢰 서기」 23건(id g2t_*). 테스트 `node tools/test-quest-types.cjs`, 화면 `node tools/mquests.js [폴더]`.
- 서브 퀘스트 더하기 (2026-12-11): `p9zy3_quest_more`(공용) — 새 유형 4종(표식 사냥·흠 없이·구조·급한 전갈)과 여러 단계 의뢰, 보상 굴림(`reward.roll`, 주문서 등급별 무작위), 새 주문서 「되셈 주문서」(탄 칸 하나 되돌림 70%)·「주문서 꾸러미」(그림 `assets/scroll-quest-v1.png`, 생성 `tools/gen-quest-scrolls.py`), 반복 의뢰 묶음 `qxRepeatSet`(사냥터가 날마다 바뀌는 9종 + 오늘의 장부·이번 주 장부). 1탄 `p9zy4_quests_more_sun1`(1탄 전용) 게시판 12건 + 루센 「등지기 조합장」, 2탄 `q18b_g2_quests_more` 게시판 11건 + G01 「되셈회 반복 장부지기」. 기존 게시판 의뢰에도 주문서·강화 재료 보상. 테스트 `node tools/test-quest-more.cjs`, 화면 `node tools/mquestmore.js [폴더]`.
- 편지함 (2026-12-11): `p9zz_mailbox`(1탄·2탄 공용) — 가방이 가득 차서 못 받은 보상(퀘스트·장 보상·보스·레이드·신화 무기 등)을 `S.inv.mail`에 맡긴다. 바닥 줍기·상점 구매는 맡기지 않는다. Y 키·「편지함」 버튼·HUD 봉투·마을 편지함(이동진 옆, 2탄은 G01 갯바위)에서 열고 하나씩/모두 받기. 편지함·봉투 그림은 파일 안에서 직접 칠한다(1탄 바다빛·빌린 해, 2탄 새벽 자주·건넨 매듭). 테스트 `node tools/test-mailbox.cjs [화면 폴더]`.
- 스킬 피해 비율 상향 (2026-12-11): `p4b_skills`의 `SKILL_DMG_UP=1.5`(1탄 세온·브란, 2탄 새벽 스킬·각성 모두 `skMult`를 지난다), `q2_party`의 `G2_MATE_SKUP=1.5`(2탄 동료 기술 · 새벽이 동료 힘을 빌리는 기술, 동료 기본 공격은 `G2_MATE_BASIC`으로 제외). 테스트 `node tools/test-skill-dmg-up.cjs`. 처치 시간 측정 `node tools/mboss-ttk.cjs [--refill]`(1탄 사냥터 주인 12마리), `node tools/mparty-ttk.cjs`(2탄 시험 심장·사냥터 주인).
- 필드 보스 체력 조정 (2026-12-11): `p9zzzz_fboss_hp`(1탄) — 사냥맵 맨 끝 보스(F14~F25 사냥터 주인, 사냥 구역 hb90~hb240 셋째 맵 우두머리)만 `FBOSS_HP_MUL` 배율로 체력을 낮춘다(원래 값 `d.fbHp0`). 기준은 `node tools/mboss-ttk.cjs --real`(그 레벨 SP · 가동 70% · 빛병/청구/갚기)로 세온·브란 평균 약 5분. 2탄 사냥터 주인 막은 `q15d_midboss`에서 상한(400+Lv×4). 테스트 `node tools/test-fboss-hp.cjs`.
- 버프 (2026-12-11): `p9zzzy_buffs`(1탄·2탄 공용) — 버프 기술 지속시간 `BUFF_DUR`(등불 방패·등대의 가호·장부 방패 30+15×레벨초, 파수·연대 60+6×레벨초, 소환 30+7.5×레벨초, 강화 소환 40+7×레벨초, 지키기 30+4.5×레벨초, 청산 5+1.5×레벨초, 각성 오라 +레벨초), 버프 물약 6종 `pb_atk1/2 · pb_def1/2 · pb_hp1/2`(그림 assets/buff-potions-v1.png, `tools/gen-buff-potions.py`, 물약 가게에 Lv20/60부터, 보스 25%·정예 8%·일반 0.3% 드랍), 스킬 단축창 위 버프 줄(`buffList`·`BUFF_BAR_EXTRA`). 2탄 `q20_g2_buffs` — 손등 맞대기 20+5×레벨초, 또 와 30+3×레벨초. 테스트 `node tools/test-buffs.cjs`. 물약 버프는 저장하지 않는다(다시 켜면 사라짐).
- 원거리·마법 몬스터 (2026-12-20): `p9zzzzzh_ranged_mobs`(1탄·2탄 공용) — 8갈래(궁수 화살 · 술사 마력 구체(관통) · 석궁 3연사 · 북쟁이 땅울림 파동 · 투척꾼 되돌아오는 칼날 · 렌즈 눈 광선 · 서기 지연 마법진 · 도깨비 번개). 위아래로는 쏘지 않고, 대상이 같은 줄(발 높이 ±14px)·사거리 안·사이에 벽 없음일 때만 기 모으기 예고 뒤 가로로 공격, 가까이 붙으면 뒷걸음. 지역 성격에 따라 이름 앞말·마법 색이 바뀌고 서리=느려짐, 불씨=화상. 갈래는 레벨 따라 열림(Lv5 화살·구체, Lv18 3연사·파동·칼날, Lv38 광선·마법진·번개). 1탄은 이야기 맵이 아닌 Lv5+ 사냥터에, 2탄은 G02~G24 사냥터에 스폰 약 20%를 더한다(2탄 이름 따로). 테스트 `node tools/test-ranged-mobs.cjs`, 화면 `node tools/mranged.js [폴더]`.
