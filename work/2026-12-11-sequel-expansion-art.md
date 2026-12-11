# 2탄 신규 콘텐츠 이미지 적용

- 기준: main `7f46fee`, 2탄 3부 12장 및 사냥터 확장본.
- 1탄과 같은 장소(에이라 홀·빙원, 이레네, 안쪽 바다, 기원, 잿섬, 그림자 세계)는 기존 배경 이미지를 재사용한다.
- `g_` 새 테마 21종에 전용 배경 시트를 연결했다. 맵의 이동·충돌 타일 정의는 그대로 유지한다.
- 맵 `props`에서 사용하는 구조물 13종은 기존 `SceneryArt` 이미지 경로가 모두 지원함을 확인했다. 등불·기둥·집·배·문·불 등은 해당 이미지로 표시된다. 포털·횃불도 기존 `SceneryArt.interact` 이미지 경로를 사용한다.
- 이어서 2탄의 지형 블록·발판·사다리·줄 타일도 전용 `g2-terrain-v1.png` 시트로 교체했다. 충돌·등반 판정은 기존 격자 그대로 둔다.
- 동료 장비, 견습 장갑, 신화 `건넨 손`의 아이콘을 이미지로 연결했다. 기존 소비 아이템은 1탄 이미지 재사용.
- 새벽 기본/각성 스킬과 미루·테사·이나·고람의 동료 기술 노드에 이미지 아이콘을 연결했다. 같은 상징의 기술은 동일한 시트 칸을 공유한다.
- 이미지와 렌더링 변경은 `geonnen/index.html`에만 포함한다. 몬스터 이미지는 변경하지 않았다.
- 확인: `bash build.sh`, `node tools/test-build-split.cjs`, `node tools/test-party-smoke.cjs`, `node tools/test-sequel-party-art.cjs`, `node tools/test-sequel-expansion-art.cjs`, `git diff --check`.
