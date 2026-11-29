# 전체 배경 아트 적용

기존 초기 배경 5종을 유지하고 나머지 72개 테마에 각각 고유 장면을 제작했다. 12장면씩 6개 PNG 아틀라스로 구성. 전체 197개 맵, 77개 테마 연결을 실제 번들 실행으로 검증했다. 같은 장소의 던전 층과 동일 테마 맵은 배경을 공유한다.

## 구현

- p0d_world_art.js: 3열×4행 아틀라스, 화면 비율에 맞춘 셀 내부 크롭 및 카메라 패럴랙스.
- 밤시장 조명 밖 흑백 / 조명 안 색상 복원 유지.
- 맵 충돌·발판·사다리·퀘스트·세이브 구조 변경 없음.
- 이미지 로딩 중 또는 실패 시 기존 렌더러로 대체.

## 검증

빌드 및 world-art, art-integration, ui-movement, audio, story-cast, skill-art 테스트 통과. PNG 존재·크기, 72개 셀 고유성, 197개 맵 누락 없음, 카메라 극값에서 셀 경계, 조명 수명, 실패 시 대체 확인. 생성 원본 6장 시각 확인. 이번 변경에서 실제 브라우저 플레이 검증은 수행하지 않음.

## 맵별 배경 연결

| 맵 ID | 이름 | 테마 |
|---|---|---|
| town | 루센 마을 | town |
| hill1 | 루센 언덕길 | hill |
| hill2 | 그을린 비탈 | burnt |
| arena | 등대 아래 | arena |
| tower | 등대 | tower |
| orma1 | 오르마 들판 | orma |
| burrow | 굴마을 | burrow |
| orma2 | 긁힌 손의 언덕 | orma |
| hilltop | 언덕 꼭대기 | orma |
| shade | 그늘계 | shade |
| kingin | 들개왕의 몸 안 | shade |
| bela1 | 벨라 숲 | bela |
| salgu | 살구등 | salgu |
| miru | 미루의 집 | mirur |
| bela2 | 저광목 숲 깊은 곳 | bela |
| oldtree | 천년목 | oldtree |
| haran | 하란 소금밭 | haran |
| stair | 노역자의 계단 | stair |
| gordin | 고르딘 | gordin |
| rail | 열석길 | rail |
| inkgol | 잉크골 | inkgol |
| canal | 잉크 수로 | canal |
| archive | 대서고 | archive |
| council | 대서기 회의실 | council |
| c9origin | 원장실 | origin |
| c9arch | 불타는 서고 | burnarch |
| c9canal | 잉크 수로 (불길) | canalfire |
| c10tun | 크론족의 옛길 | kron_old |
| c10sea | 속바다 밑바닥 | deepsea |
| c10irene | 이렌 | irene |
| c11road | 크론족의 북쪽 길 | kron_old |
| c11ern | 에른곶 | ern |
| c11chain | 일식궁의 사슬 | skychain |
| c11yard | 일식궁 · 검은 돌 마당 | eclyard |
| c12hall | 일식궁 · 장부의 방 | eclhall |
| p2c1tower | 루센 등대 · 등실과 부엌 | lusen_tower |
| p2c1port | 루센 방파제 · 마지막 해 | lusen_dusk |
| p2c1reed | 얼어붙는 루센 갈대밭 | lusen_night |
| p2c2ship | 살구꽃 배 | innersea |
| p2c3gate | 솔타르 부두 · 성문 | soltar |
| p2c3city | 솔타르 · 계단의 도시 | soltar |
| p2c3house | 살구등 가문의 집 | salgu_house |
| p2c4farm | 서부 이끼 농원 | deadmoss |
| p2c4branch | 상회 지점 · 허랑의 방 | branch |
| p2c5hall | 카논 · 대서고 (새 장부) | kanon_quiet |
| p2c5stair | 서른다섯 칸 | cellstair |
| p2c5cell | 감옥 · 마지막 방 | cellstair |
| p2c5tiel | 티엘 · 갈대밭 (기억) | tiel |
| p2c6dock | 솔타르 부두 · 열엿새 뒤 | soltar |
| p2c6shade | 그늘계 · 동쪽 길 | shadeworld |
| p2c6city | 검은 해안 · 무너진 도시 | shadeworld |
| p2c7gate | 솔타르 성문 · 돌아온 날 | soltar |
| p2c7city | 솔타르 · 계단의 도시 (세는 길) | soltar |
| p2c7house | 살구등 가문의 가장 높은 방 | salgu_house |
| p2c8room | 살구등 가문 · 꺼진 방 | salgu_house |
| p2c8under | 그늘계 · 장부의 뒷면 | underside |
| p2c9deep | 그늘계 · 아래로 | underside |
| p2c10nox | 녹스 · 씨앗의 들판 | nox |
| p2c11up | 그늘계 · 괘선을 가로질러 | underside |
| p2c11room | 살구등 가문 · 엿새 뒤의 방 | salgu_house |
| p2c11roof | 살구등 가문 · 솔타르에서 가장 높은 지붕 | soltar_dark |
| p2c12yard | 살구등 가문의 마당 · 장례 | soltar_dark |
| p2c12down | 그늘계 · 엷어진 장부 | underside |
| p2c12nox | 녹스 · 웅성거리는 들판 | nox |
| p2c12eira | 에이라 · 침묵의 관 | eira_hall |
| p3c1lamp | 루센 등대 · 렌즈 방 | lusen_dawn |
| p3c1kanon | 카논 · 지붕 없는 대장부실 | kanon_open |
| p3c2ship | 「미안한 셈」 · 북쪽 항로 | northsea |
| p3c2ice | 에이라 · 빙원 | eira_ice |
| p3c2hall | 에이라 · 침묵의 관 | eira_hall |
| p3c3lamp | 침묵의 관 · 꺼진 등 앞 | eira_hall |
| p3c3south | 에이라 · 남쪽 끝으로 | eira_ice |
| p3c3cave | 썰물 굴 | eira_hall |
| p3c4north | 에이라 · 얼음의 산 쪽으로 | eira_ice |
| p3c4stair | 아래불 · 따뜻한 계단 | underfire |
| p3c4fire | 아래불 · 두르마의 방 | underfire |
| p3c5tunnel | 먼저 온 사람들의 길 | underfire |
| p3c5bay | 뼈배 만 | eira_ice |
| p3c6camp | 뼈배 만 · 엿새째 밤 | eira_ice |
| p3c6road | 에이라 · 얼음의 방으로 돌아가는 길 | eira_ice |
| p3c6hall | 에이라 · 침묵의 관 (금이 늘어난) | eira_hall |
| p3c7hall | 침묵의 관 · 켜진 등 곁 | eira_hall |
| p3c8bay | 뼈배 만 · 석 달 뒤 | eira_ice |
| p3c8edge | 얼음의 끝 · 공허 앞 | eira_ice |
| p3c8void | 공허 · 뼈배 위 | void |
| p3c9sea | 공허 · 딸깍 소리 | void |
| p3c9shore | 셈틀 · 쇠의 땅 | semtl |
| p3c9tower | 셈틀 · 산 하나만 한 장부 | semtl |
| p3c10knot | 매듭섬 | ashisle |
| p3c10cradle | 요람섬 | cradle |
| p3c10pass | 공허 · 란을 지나며 | void |
| p3c10end | 멈춘 해 아래의 섬 | firstisle |
| p3c11first | 처음 · 해가 멈춘 섬 | firstisle |
| p3c12first | 처음 · 빛의 기둥 | firstisle |
| p3c12eira | 에이라 남쪽 끝 · 마지막 등 | eira_ice |
| p3c12lusen | 루센 · 첫 등대 | lusen_dawn |
| hf_inkback | 잉크골 뒷수로 | canal |
| hf_kronfork | 크론 옛길 갈림굴 | kron_old |
| hf_erncliff | 에른곶 소금 절벽 | ern |
| hf_reednorth | 루센 북쪽 갈대밭 | lusen_night |
| hf_cistern | 솔타르 지하 저수조 | soltar_dark |
| hf_greenhouse | 서부 농원 버려진 온실 | deadmoss |
| hf_lineplain | 그늘계 괘선 벌판 | shadeworld |
| hf_frostgorge | 에이라 서리 협곡 | eira_ice |
| hf_lavastair | 아래불 · 끓는 계단 | underfire |
| hf_whalebone | 뼈배 만 · 고래뼈 해안 | northsea |
| hf_seedfield | 녹스 · 씨앗 들판 바깥 | nox |
| hf_backledger | 장부의 뒷면 깊은 곳 | underside |
| hf_cogworks | 셈틀 · 톱니 작업장 | semtl |
| hf_ashshore | 매듭섬 · 잿빛 해안 | ashisle |
| hf_emptynest | 요람섬 · 빈 둥지 | cradle |
| hf_voidroute | 공허 · 뼈배 항로 | void |
| hf_brokenchain | 일식궁 · 끊어진 사슬 | skychain |
| hf_eclarchive | 일식궁 · 불 꺼진 장부 서고 | eclhall |
| hf_kanonroof | 카논 · 지붕 없는 대장부실 | kanon_open |
| hf_trench | 속바다 · 밑바닥 해구 | deepsea |
| hf_tielreed | 티엘 · 기억의 갈대밭 | tiel |
| hf_sealed | 원장실 아래 · 봉인 서고 | origin |
| hf_firstout | 처음 · 기둥 바깥의 섬 | firstisle |
| hf_stillsea | 처음 · 해가 멈춘 바다 | innersea |
| hf_lastline | 돌아가는 장부 · 마지막 줄 | eclyard |
| kd_town | 카르덴 · 쪽수 광장 | kd_town |
| kd_alley | 1권 · 괘선 골목 | kd_alley |
| kd_canal | 4권 · 잉크 운하 갑문 | kd_canal |
| kd_roof | 9권 · 접힌 지붕들 | kd_roof |
| kd_dump | 0권 · 폐기 장부 매립지 | kd_alley |
| kd_tw1 | 서가탑 1층 · 1~3권 | kd_tower |
| kd_tw2 | 서가탑 2층 · 4~6권 | kd_tower |
| kd_tw3 | 서가탑 3층 · 7~9권 | kd_tower |
| kd_tw4 | 서가탑 4층 · 10~12권 | kd_tower |
| kd_tw5 | 서가탑 5층 · 13~15권 | kd_tower |
| kd_tw6 | 서가탑 6층 · 16~18권 | kd_tower |
| kd_tw7 | 서가탑 7층 · 19~21권 | kd_tower |
| kd_tw8 | 서가탑 8층 · 22~24권 | kd_tower |
| kd_tw9 | 서가탑 9층 · 25~27권 | kd_tower |
| kd_tw10 | 서가탑 10층 · 28~30권 | kd_tower |
| kd_tw11 | 서가탑 11층 · 31~33권 | kd_tower |
| kd_tw12 | 서가탑 12층 · 34~36권 | kd_tower |
| aw_pillar | 처음 · 기둥 앞 | firstisle |
| aw_ledger | 에이라 · 마지막 등 앞 | eira_hall |
| hr_town | 홍로섬 · 연등 나루 | hr_town |
| hr_lane | 연등 골목 | hr_lane |
| hr_reed | 갈대불 둑 | hr_reed |
| hr_port | 물등 포구 | hr_port |
| hr_hill | 불꽃놀이 언덕 | hr_hill |
| hr_k1 | 등잔 가마 1층 | hr_kiln |
| hr_k2 | 등잔 가마 2층 | hr_kiln |
| hr_k3 | 등잔 가마 3층 | hr_kiln |
| hr_k4 | 등잔 가마 4층 | hr_kiln |
| hr_k5 | 등잔 가마 5층 | hr_kiln |
| hr_k6 | 등잔 가마 6층 | hr_kiln |
| hr_k7 | 등잔 가마 7층 | hr_kiln |
| hr_k8 | 등잔 가마 8층 | hr_kiln |
| hr_k9 | 등잔 가마 9층 | hr_kiln |
| hr_k10 | 등잔 가마 10층 | hr_kiln |
| as_town | 아스텔 · 바늘 아래 마을 | as_town |
| as_garden | 톱니 정원 | as_garden |
| as_bridge | 바늘 다리 | as_bridge |
| as_pend | 추의 방 | as_pend |
| as_s1 | 역탑 100~96층 | as_tower |
| as_s2 | 역탑 95~91층 | as_tower |
| as_s3 | 역탑 90~86층 | as_tower |
| as_s4 | 역탑 85~81층 | as_tower |
| as_s5 | 역탑 80~76층 | as_tower |
| as_s6 | 역탑 75~71층 | as_tower |
| as_s7 | 역탑 70~66층 | as_tower |
| as_s8 | 역탑 65~61층 | as_tower |
| as_s9 | 역탑 60~56층 | as_tower |
| as_s10 | 역탑 55~51층 | as_tower |
| as_s11 | 역탑 50~46층 | as_tower |
| as_s12 | 역탑 45~41층 | as_tower |
| as_s13 | 역탑 40~36층 | as_tower |
| as_s14 | 역탑 35~31층 | as_tower |
| as_s15 | 역탑 30~26층 | as_tower |
| as_s16 | 역탑 25~21층 | as_tower |
| as_s17 | 역탑 20~16층 | as_tower |
| as_s18 | 역탑 15~11층 | as_tower |
| as_s19 | 역탑 10~6층 | as_tower |
| as_s20 | 역탑 5~1층 | as_tower |
| nx_town | 밤시장 어귀 | nx_town |
| nx_lane | 밤시장 골목 | nx_lane |
| nx_seat | 객석 아래 | nx_seat |
| nx_back | 분장실 복도 | nx_back |
| nx_s1 | 무대 아래 1막 | nx_stage |
| nx_s2 | 무대 아래 2막 | nx_stage |
| nx_s3 | 무대 아래 3막 | nx_stage |
| nx_s4 | 무대 아래 4막 | nx_stage |
| nx_s5 | 무대 아래 5막 | nx_stage |
| nx_s6 | 무대 아래 6막 | nx_stage |
| nx_s7 | 무대 아래 7막 | nx_stage |
| nx_s8 | 무대 아래 8막 | nx_stage |
| nx_s9 | 무대 아래 9막 | nx_stage |
| nx_s10 | 무대 아래 10막 | nx_stage |
| nx_s11 | 무대 아래 11막 | nx_stage |
| nx_s12 | 무대 아래 12막 | nx_stage |
| egg_lens | 렌즈 안쪽 | lusen_tower |
| egg_desk | 작가의 책상 | origin |
