# 월드 아트 연결 점검 및 몬스터 이미지 교체

- 전체 맵 324개의 테마 77종을 점검했다. 월드 아틀라스 72종과 기본 배경 5종이 모두 이미지로 등록돼 있다.
- 이름이 등록된 NPC 85종은 기존 캐릭터 시트에 대응하며, 주민과 서비스 NPC는 별도 이미지 시트를 사용한다.
- 도형으로 즉석 생성되던 몬스터 계열 22종을 `assets/creatures-v1.png` 픽셀 아틀라스로 교체했다. 기존 변형 색상, 보스 크기, 피격 표시, 걷기·도약·속박 상태는 유지한다.
- 이미지가 아직 로드되지 않았거나 알려지지 않은 몬스터에만 기존 드로잉을 사용한다. 로드 완료 시 이전 몬스터 캐시를 비운다.

검증: `./build.sh`, `node tools/test-creature-art.cjs`, `node tools/test-world-art.cjs`, `node tools/test-story-cast.cjs`, `node tools/test-scenery-art.cjs` 통과. 브라우저 시각 검증은 이 실행 환경에 사용 가능한 Chromium 실행 파일이 없어 수행하지 못했다.
