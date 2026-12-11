# 주문서 및 1탄 기타 아이템 이미지 적용

- 작업 브랜치: `feature/scroll-art`
- 주문서 10개 능력 × 성공 확률 3등급 = 30종을 기본/특수 시트 2장으로 제작. 기존 아이콘 API를 유지하면서 각 칸을 이미지로 표시하고 로딩 실패 시 기존 도형 아이콘을 사용한다.
- 1탄 기타 아이템의 77개 명시적 ID와 이름 기반 추가 항목을 4장의 재료/기록물 이미지 시트에 연결한다. 기존 별도 `icon2` 이미지는 유지한다.
- 1탄과 2탄 공통 소스에 적용. 몬스터 이미지는 변경하지 않는다.
- 검증: `bash build.sh`, `node tools/test-build-split.cjs`, `node tools/test-scroll-art.cjs`, `node tools/test-etc-image-art.cjs`, `node tools/test-sequel-visual-complete.cjs`, `git diff --check` 통과.
