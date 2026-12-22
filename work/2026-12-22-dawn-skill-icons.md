# 건넨 해 스킬 아이콘
- main bc33a73 기준. 공용 기호 36종 대신 스킬 ID별 190칸과 동료 트리 5명 × 9칸을 전용 64px PNG 한 장에 배치했다. 새벽 기본기·각성·동료 버프 및 꽃담을 포함한다. 전투 판정과 1탄 산출물은 유지했다.
- bash build.sh 및 test-sequel-expansion-art, test-dawn-own-skills, test-dawn-awaken, test-g2-aw-fx, test-build-split 통과.
- 루트 정적 서버 8128에서 CHROME 경로를 지정해 node tools/test-dawn-skill-icons.cjs 실행. Chromium의 실제 그림 235개 원본 대조 및 중복 검사 통과. 스킬 창과 하단 슬롯 화면 확인.
- 기존 test-g2-skill-fx에서 끌어오는 손 대상 수가 간헐적으로 2/3이었다. 재실행 통과. 원인 미확정이며 전투 로직과 해당 테스트는 수정하지 않았다.
