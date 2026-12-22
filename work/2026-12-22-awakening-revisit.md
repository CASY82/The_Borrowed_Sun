# 각성 시험 안내와 3부 5장 재방문 경로

- 기준 2026-12-22 · main 97fb6ae
- 각성 조건을 충족한 시험을 J의 진행 → 전체·서브·각성과 받을 수 있음에 함께 표시한다. 기존 시험 ID와 awCanStart 조건을 사용하고 2탄은 새벽 시험만 노출한다.
- HUD는 추적 항목과 각성 시험을 먼저 보여준다. HUD 클릭 시 이전 필터를 해제하고 해당 페이지로 이동한다. 쉬는 곳에서 J로 수락하면 가이던스를 켜고 진행도와 다음 목표를 표시한다. 완료는 기존 awFinish를 호출한다.
- 아래불에서 먼저 온 사람들의 길로 재진입하면 우크론의 일회성 이동 대화가 없어지고 포탈도 0개였다. guide 대화 이후 또는 5장 완료 시 4열 아래불, 116열 뼈배 만 포탈을 연다. 기존 완료 저장도 지원한다.
- bash build.sh 및 tools/test-aw-guide-revisit.cjs, test-aw-sp.cjs, test-dawn-awaken.cjs, test-quest-tracker-collapse.cjs, test-quest-types.cjs, test-g2-exits.cjs 통과. Node VM에서 실제 빌드의 nearThings와 useThing으로 왕복과 이동 목적지를 확인했다. 실기 화면은 미검증이다.
