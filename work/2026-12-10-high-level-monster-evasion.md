# 고레벨 몬스터 회피 보정

- 플레이어 레벨(`S.lv`)과 몬스터 레벨(`e.d.lv`) 차이가 10~14이면 각 공격의 회피 확률 40%, 15 이상이면 80%를 적용한다. 9 이하의 기존 판정은 변경하지 않는다.
- 캐릭터의 힘·민첩·공격력과 독립된 확률이다. 기본 공격·스킬·다중 타격은 공통 `hitMob` 입구에서 판정한다. 실패 시 피해 및 적중 시 효과 없이 `회피` 표시가 나온다.
- 이미 적중해 적용된 화상·먹물 지속 피해의 틱(`tag='dot'`)에는 회피를 다시 적용하지 않는다.
- `./build.sh`, `node tools/test-level-evasion.cjs`, `node tools/test-item-lock.cjs`, `node tools/test-world-art.cjs` 통과.
