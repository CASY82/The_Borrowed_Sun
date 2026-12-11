# 브란 일반 패시브 이미지 보완

- 브랜치: `fix/bran-skill-art`
- 누락 원인: 추가 패시브 `bd_auto`, `bd_grace`, `bd_thick`, `bd_rope`, `bd_brink`가 기존 72종 기본 스킬 시트의 ID 목록 밖에 있어 `skIcon`이 도형 아이콘으로 돌아갔다.
- 다섯 전용 이미지를 `assets/bran-passives-v1.png`에 만들고 공통 스킬 아이콘 경로에 연결했다. 로딩 전/실패 시 기존 아이콘으로 돌아간다.
- 검증: 1탄 브란 173개 스킬 전부 이미지 렌더링, 빌드 분리 테스트, 기존 스킬 이미지 테스트, `git diff --check` 통과.
