# 스킬 아이콘 아트 적용

- 선 36개, 브란 36개: 기본 공격·방어·패시브 및 1~3차 각성 전체 72개에 고유 아트 연결.
- `assets/skills-seon.png`, `assets/skills-bran.png`: 생성형 이미지로 만든 6×6 아틀라스. 선 시트의 하단 여백을 크롭 좌표에서 제외.
- `src/p6d_skill_art.js`: 스킬 ID별 64px 캔버스 캐시. 스킬 트리, 상세 패널, 단축키 슬롯이 공통 skIcon을 사용.
- 로딩 중·이미지 실패·미등록 스킬은 기존 아이콘으로 표시. 기존 전투 VFX와 능력치·해금·키 설정 유지.
- 검증: 빌드 구문 검사 및 skill-art, art-integration, ui-movement, audio, story-cast 테스트 통과. 72개 실제 ID 누락/중복, 셀 경계, 캐시, 실패 fallback 검사. 생성 원본 시각 확인 완료. 실제 브라우저 플레이 검증은 이번 변경에서 수행하지 않음.
