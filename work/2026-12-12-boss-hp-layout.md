# 보스 HP 창 이름·게이지 겹침 수정

- 브랜치: `fix/boss-hp-layout`
- 원인: 이름을 x+4에 표시하면서 게이지를 x+90에 시작해, 90px을 넘는 보스 이름이 게이지와 겹쳤다.
- 보스 이름을 창 상단 가운데, 게이지를 그 아래 별도 행에 배치했다. HP/속박 판정은 변경하지 않았다.
- 검증: 긴 보스 이름과 속박 상태의 좌표 검사, `bash build.sh`, `node tools/test-build-split.cjs`, `git diff --check` 통과.
