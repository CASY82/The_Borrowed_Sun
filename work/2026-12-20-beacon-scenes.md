# 백 층 등대 전용 배경
계단참과 10개 구간, 100층을 두 WebP 파일에 분리했다. 91~99층과 100층은 같은 맵에서 현재 층에 따라 그림을 바꾼다. 미로드 시 기존 배경으로 돌아간다. 공용 코어에 적용하며 2탄 입장 기능을 추가하지 않는다.

bash build.sh 및 node tools/test-build-split.cjs, node tools/test-tower.cjs 검사. 루트에서 8128 포트로 로컬 서버를 띄운 후 node tools/test-beacon-scenes.cjs로 1탄 계단참과 100개 층 각각 세 카메라 위치, 마을 복귀를 검사한다. 전투 전체 수동 플레이는 제외했다.
