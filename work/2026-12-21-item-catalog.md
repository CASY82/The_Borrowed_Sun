# 아이템 도감 (1·2탄)

- 플레이 중 숫자 0, HUD 우측 하단 도감 또는 웹 메뉴로 열기. 키 설정의 물건 항목에서 변경. 검색 중에는 숫자를 입력할 수 있고 Esc로 닫는다.
- ITEMS 원형 기준 이름과 ID 검색, 장비 부위·세트·유니크·소비·기타 분류, 레벨 정렬. 기존 아이콘과 상세 카드 재사용. 획득 여부와 소지 이력 저장 없음. 도감 표시 중 게임 루프 일시 정지.
- bash build.sh 및 test-build-split, test-item-art-coverage, test-item-icons 통과.
- 저장소 루트에서 8128 포트로 정적 서버 실행 후 CHROME 환경 변수로 Chromium 경로 지정, node tools/test-item-catalog.cjs 실행. 1탄 696종, 2탄 795종 상세 열기, 단축키 토글, 검색, Esc, HUD 클릭, 390px 폭 무기 선택 및 닫기 통과.
