# 빌린 태양 메이플식 게임 — 진행 메모

사용자 요청: 1부 9장부터 3부 12장까지 전부, 장마다 원고 순서대로 게임에 붙이기 (부분별로 게시).
게시 대상: artifact slug a0e86f09-1c82-4197-b7e0-047011edb44d (publish_files, as index.html, path /home/claude/borrowed-sun/maple.html)
빌드: bash /home/claude/borrowed-sun/build.sh  (m/*.js 를 maple.html <script> 에 이어붙임, build.sh 안의 파일 목록 순서)

## 완료
서장(루센) · 1부 4~8장 (p4c~p4g). 9장부터는 데이터 기반 엔진 p4h_engine.js + 장별 파일 p4i_cNN.js

## 원고 Docs (Claude Docs project id → read ref project, 그다음 file id, 그다음 node id)
1부 9 첫 장의 이름: Byy6jsKQM1a66VEgBu48N9
1부 10 등불을 끄면: Km2jQmsK6Br9VUTCsxL84N
1부 11 자매: AibN6beQbX1eD6vBv8wHZX
1부 12 여덟 번째 조항: 84xjUGdaTCqvF7vmEemJMB
2부 1: U86PGL5pgsk6RmyFmaSJfZ
2부 2 속바다 항로: 2aEKxvx6UZjfjxNym5r1Di
2부 3 빛의 시세: Fhp8jLb4wBAqZpn7oGJk3w
2부 4 빛 농원: Ud486dPHrfijKfhVRAByJR
2부 5 세라핀의 감옥: Wzx9vqB54DEfGZSfYzQtw4
2부 6 검은 해안: UrKy5QgsTgc7VMmWuR1TL4
2부 7 아무도 빌리지 않은 빚: 7ASaUFy4ctmyHTBHsGBBv7
2부 8 한 사람의 빚: 4Zmn2h8kh3gcc2a7wDUZ6R
2부 9 아래로 흐르는 빛: GrJne41js9NBCBuFXwXVZZ
2부 10 녹스: YMP5ggDcjsSBPr6qYKvQre
2부 11 연대보증: TF9XGfL6DZKqcNqZ8EJj9U
2부 12 우리도 빌렸다: Pjn498BFqCWz2n3eTnwZFp
3부 1 짧아지는 낮: YF41azuQRU13qyiaSQdWhZ
3부 2 북쪽 항로: VJht6DjALWua3Jqqzj2PRx
3부 3 마지막 등: 1caED4PApzgYB3qFdxCusM
3부 4 얼음 아래의 불: WU55upAjx4Fof538YNuZ1D
3부 5 뼈배 만: Li6fnKGZE91MHN8iJZ8SHT
3부 6 침묵의 관: MNgK3LWNMB4PGUasMJWhXM
3부 7 먼저 온 사람들: 1Rk9V2W4tuYvp214cCSNpZ
3부 8 뼈배를 띄우다: 9uxTQyycVDAY6iMY9ERPa8
3부 9 이름을 먹는 바다: A6ViothhKWQFovf7TkEdkd
3부 10 죽은 섬들: F9k4Mhfq89Hzef2oJ99i2J
3부 11 첫 세계: SFHwwu29zdRhpntJXS53ju
3부 12 돌아가는 장부: DjL9pK7DmeRYmPWWiMsdoc

## 장별 진행 (완료 시 체크)
- 9장 완료(p4i_c09), 10장 완료(p4j_c10)
- 11장 완료(p4k_c11, v1795736290-63f3). engine에 when.y(행 이하 도달) 추가
- 12장 완료(p4l_c12, v1795736721-942f). 1부 끝. 엔진: 보스 after 동안 bossOn='after' 유지(중복 실행 버그 수정). 12장 끝에서 P.cur='bran'(세온 사라짐)
- 2부1장 완료(p4m_p2c01, chapter id p2c1, v1795736850-adbf). 2부 장 id는 p2cN, 3부는 p3cN
- 2부2장 완료(p4n_p2c02, v1795736989-3349)
- 2부3장 완료(p4o_p2c03, v1795737118-36c4). 상점: ch.shops. 오르기 검사: node mclimb.js html map c r shot
- 2부4장 완료(p4p_p2c04, v1795737223-746c)
- 2부5장 완료(p4q_p2c05, v1795737327-d2a0). 이 장은 브란으로 진행(post에서 P.cur='bran')
- 2부6장 완료(p4r_p2c06, v1795737435-ea1f). 추격 장치: flags.chase/mx
- 2부7장 완료(p4s_p2c07, v1795737570-c2de). defLook 기본 hs 보정. NPC 외형 점검: node mlook.js → ms/looks.png
- 2부8장 완료(p4t_p2c08, v1795737663-e736). 세온 흩어짐(그늘계). 브란으로 진행
- 2부9장 완료(p4u_p2c09, v1795737741-40e4)
- 2부10장 완료(p4v_p2c10, v1795737837-68dd). 세온으로 다시 진행
- 2부11장 완료(p4w_p2c11, v1795737997-8a35). 지붕 방어(45초) 장치
- 2부12장 완료(p4x_p2c12, v1795738097-eb2b). 2부 끝. 다음: 3부 1장(p3c1) 파일 p4y_p3c01.js
- 3부1장 완료(p4y_p3c01, v1795738183-d612)
- 3부2장 완료(p4z_p3c02, v1795738272-5c9a). 다음 파일명 p5a_p3c03.js (빌드 순서상 p4 뒤에 와야 하므로 build.sh에 직접 추가)
- 3부3장 완료(p5a_p3c03, v1795738356-0584). 다음 p5b_p3c04.js
- 3부4장 완료(p5b_p3c04, v1795738435-197c). 다음 p5c_p3c05.js
- 3부5장 완료(p5c_p3c05, v1795738510-1da0). 다음 p5d_p3c06.js
- 3부6장 완료(p5d_p3c06, v1795738591-8362). 다음 p5e_p3c07.js
- 3부7장 완료(p5e_p3c07, v1795738656-da70). 다음 p5f_p3c08.js
- 3부8장 완료(p5f_p3c08, v1795738742-7d8f). 공허 구간은 세온으로. 다음 p5g_p3c09.js
- 3부9장 완료(p5g_p3c09, v1795738894-ee57). 사다리 규칙: climb 맨 위 행 = 발판 행(같아야 올라섬). c11 사슬 수정함. 다음 p5h_p3c10.js
- 3부10장 완료(p5h_p3c10, v1795738980-039d). 다음 p5i_p3c11.js
- 3부11장 첫 세계(p5i_p3c11) · 3부12장 돌아가는 장부(p5j_p3c12, 최종장·에필로그) 완료. 전 36장 완결.
- 밸런스: 장 보상 EXP를 장별 목표 레벨(몹 최고 Lv+1, 단조 증가, c9 24 → p3c12 52)까지 채우는 방식으로 변경(chTarget/chapterXP, p4h_engine). 엔딩 크레딧·회상(N키) p5k_post.js 추가. 테스트: mbal.js, mpost.js

## 확장 릴리스 1 (2026-11-29) — 기획서 work/2026-11-29-expansion-design.md Phase 1~6
- Phase 1 성장: Lv250 곡선(1~52 그대로), SP 구간, st.aw/Lmax, 레벨 차 EXP 보정, 장 보상 하한
- Phase 2 강화 「빛 새김」 p5l_gear.js p5m_enhance.js · Phase 3 퀘스트 엔진 p5n_quest.js
- Phase 4 사냥터 F01~F25 p5p_fielddata.js(tools/gen_fielddata.py로 생성) p5o_fields.js
- Phase 5 각성 p5q_awaken.js: 스킬 36개, 1차 시험 강제(일식궁 마당 문 + 12장 이후 첫 박자), 2·3차 시험 정의, 단축키 2묶음(W)
- Phase 6 R1 카르덴 p5r_region.js(지역 공통) p5s_reg_kd.js: 마을·사냥 맵 4·서가탑 12층·보스·퀘스트 12·잉크비
- 새 상태 키는 SAVE_KEY+'_x' 저장칸에 따로 저장(XKEYS). 기존 세이브 형식 그대로
- 테스트: tools/mxp.js menh.js mquest.js mfield.js mskill.js mregion.js <kd>, mtestch.js(1차 각성 상태 넣음)
- 미구현/단순화: 카르덴 갑문 여닫기, 경보 몹 붉은 변형·소등 그늘 스케일, 반지 「거꾸로 접힌 학」의 대시 재사용 효과, HUD 묶음 번호 표시(토스트로 대신)
- 다음: Phase 7 허브·뱃길·덧붙인 장·T15~T34 → R2 홍로섬 → R3 아스텔(3차) → R4 → 이스터 에그 → 밸런스

## 확장 릴리스 3 (2026-11-29) — Phase 7~11
- Phase 7 허브 p5t_hub.js: 루센 마을(미루·이나·첫 등대 포털), 뱃길, 덧붙인 장 ep01~10, T15~T34 장비·변형, 고레벨 물약·귀환 쪽지·백지 장부, 3차 시험 장소
- Phase 8 R2 홍로섬 p5u · Phase 9 R3 아스텔 p5v (역탑 20구간, 되감기 종, 엘리베이터) · Phase 10 R4 녹스 밤시장 p5w (조명 규칙, 무대 아래 12막)
- Phase 11 이스터 에그 16개·칭호 p5x_eggs.js (능력치 창 아래 칭호 줄)
- 퀘스트 총 133개 (기존 16 + 새 117)
- 남은 것 (Phase 12 밸런스): 실제 사냥 속도·보스 체감 측정 후 XP_MIN_PER_LV·몹 HP·강화 수급 조정 / 단순화한 것: 바늘 다리 발판 교체, 역탑 퀴즈 방, 카르덴 갑문, 등잔 시계 표시, 감독의 숨기·암전, 3자리 레벨 HUD 겹침(디자인 영역이라 손대지 않음)

## 2탄 「건넨 해」 M0 — 빌드 분리 1단계 (2026-12-10)
- 기획서 v1.5 4-2 ②안: `build.sh`가 `index.html`(1탄)과 `geonnen/index.html`(2탄) 두 산출물을 만든다. 1탄 산출물은 기존 목록 + 연결 2개(`p9zu_sequel_common`, `p9zv_sequel_link`)만 늘었다.
- 2탄 산출물(1단계): 1탄 파일 전부 + `q0_sun2_core.js`. q0이 save·continueGame·newGame·저장 내보내기/가져오기·타이틀을 가장 바깥에서 가로채고, 1탄 저장 키 쓰기/지우기를 Storage 단에서 막는다.
- 해금: 1탄 `chs.p3c12.done` 또는 `clear`. 처음 확인한 쪽이 `_legacy.unlock`을 남기고 지우지 않는다. 다른 기기 1탄 저장 파일로도 해금(1탄 저장은 덮지 않음).
- 기획서와 다른 점: 연결 파일 이름 `p9zs_sequel_link.js`는 이미 `p9zs_item_lock.js`가 있어 `p9zv`로, 공용 판정 함수는 두 산출물이 같이 쓰도록 `p9zu_sequel_common.js`로 뺐다. 지금 1탄 타이틀에 「초기화하기」(askReset)가 없어 초기화 직전 기록 래퍼는 넣지 않았다(p3c12 완료 순간과 타이틀 카드 판정 때 기록된다).
- 테스트: test-build-split.cjs, test-unlock.cjs, mpaths.js. 기존 test-*.cjs 전부 통과(test-awakening-icons-complete.cjs는 main에서도 264≠246으로 실패 — 이번 변경과 무관).
- 다음: M1 파티 전투 프로토타입(q2_party · q2b_mate_ai · q3_dawn, 회색 상자 맵).

## 2탄 「건넨 해」 M1 — 파티 전투 프로토타입 (2026-12-10)
- 2탄 산출물에만: `q2_party.js`(동료 자동 사냥·위협도·건넴/빛 단계/썩음·명령·꺼짐/일으키기), `q3_dawn.js`(새벽: 기본 공격 35%·HP 80%, D 받기, R 건네기/길게 일으키기, Q·3~5 고르기, W 지금 써 · F 집중 · G 모여(길게 곁에 있어) · T 대기), `qm1_proto.js`(회색 상자 시험 사냥터 4맵·몹 2종·시험 심장 보스·파티 HUD·2탄 저장).
- 몹이 동료를 노릴 때는 몹 갱신 동안 P 좌표를 그 동료로 바꿔 1탄 몹 AI를 그대로 쓰고, 그동안 hurtPlayer를 hurtMate로 돌린다.
- 간이 이동: 발판 그래프 대신 가로 추적 + 벽·높이 점프 + 아래 발판 내려가기 + 막힘 3초/멀어짐 5초면 새벽 곁 순간이동. 발판 그래프는 M2에서.
- 측정(vm, 무적 새벽, Lv5): 시험 심장 — 건넴 없이 5분 안에 못 잡고 동료 둘 다 꺼짐 / 1.5초마다 건넴 → 198초. 평지 2분: 무입력 25처치, 건넴 54처치.
- 임시: 새벽 몸은 세온 그림, 테사는 이나 그림, 새벽 스킬 칸은 세온 스킬 그대로(35%), 하단 단축키 글자 「청구·갚음」 그대로.
- 테스트: test-party-smoke.cjs, mparty.js.

## 2탄 「건넨 해」 M2 — 수직 슬라이스 1부 1~5장 (2026-12-10)
- 그림(q1_look): 새벽(엷은 금발·살구빛 목도리·빈손)·테사(남색 옷·단발·잉크 손)·포리·겔다·두르난·되셈회 서기를 1탄 도트 방식(defLook)으로. 2탄에선 조작 몸 C.seon을 새벽으로 그리고 4장은 세라핀 그림. 엷음은 알파로 비친다.
- 몹: 꼬임나방(새 모양 SHAPES.moth, 빛 단계 높은 동료에게 꼬이고 10% 빛 −1), 고임 방울·창고 고임(막 30/40/240, 달라붙어 광·빛을 먹음, 창고 고임은 터지며 방울 둘), 보스 B01 창고 심장(Lv12, HP 11,120, 막 300). 공식 7-9.
- 고임 막: 맨 공격은 튕김. 빛 1단 이상 동료 공격(단계 × 6, 보스는 × 1)·새벽의 R 길게(10, 보스 3)·건넴 줄·둘이 켜는 등·넓어지는 원으로만 깎인다.
- 새벽 스킬 12종(8-4): 한 결 건넴·몸빛 나눔·끌어오는 손·건넴 줄·둘이 켜는 등·또 와·매듭 실·넓어지는 원·손바닥의 정오·매듭 묶기·엷은 걸음 둘·되울림. 장 완료 + 레벨로 열린다. 1탄 각성 탭은 2탄에서 숨김.
- 동료: 사다리 오르기(발판 그래프는 아직 — 가까운 사다리를 찾아 오름), 몸빛 보호막, AI 성향 3종(균형·공격적·방어적, 5장 끝에 고름). 피해 기준은 같은 레벨 1탄 캐릭터(몹을 다섯 대에)로 바꿔 새벽 AP와 떼어 냄. 미루 공격 55 · 테사 65(기획서 8-2 표 60~65), HP (80+30·Lv)×계수. 새벽 HP 바닥 40+16·Lv.
- 장(q7a~q7c): 1장 사흘 늦은 봄(등대·방파제·덧창 골목) · 2장 이름 거는 날(광장·G01 갯바위, 매듭 2) · 3장 되셈회(카논 회의장·금테 창고, 고르는 말 2개) · 4장 환광대의 등(세라핀 시점, 서기 등불 시야 잠입, 600단 추격) · 5장 고인 빛(테사 합류·편성 2칸, 매듭 3, 집중·모여, 보스: 테사가 이름을 읽고 R 길게로 풀어 준 사람이 건넴 줄에 서서 막을 깎음, 60% 방울, 50% 막 재생, 40% 엷음 위기). 장 목표 레벨은 2탄 표(G2_TGT)로 따로 센다. 1탄 장 관문(각성·조우)은 2탄 장에 걸지 않는다.
- 측정(vm 봇, 무적 새벽): 1~5장 통과, 보스 약 2분, 5장 끝 Lv12+.
- 1탄 쪽 변경: 하단 D/R 글자를 HUD_DR 변수로(1탄 값 그대로), 2탄에서 「거둔 빛 H」 칸 숨김. test-story-cast는 2탄 q* 파일(도트 그림)을 그림 목록 검사에서 뺌.
- 다음(M3): 6~12장, 이나·에코·고람, 동료 관리 창·동료 장비, 발판 그래프.

