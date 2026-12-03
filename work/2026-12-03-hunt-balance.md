# Hunting difficulty / progression adjustment

- Reward-bearing monsters: XP ×0.95. Accumulated XP, levels and drop tables unchanged. Quest/chapter rewards that are defined as a fraction of a level retain that fraction.
- Required XP: original curve ×(1 + 0.0005 ×(level - 1)), rounded. Lv50 +2.45%, Lv100 +4.95%, Lv250 +12.45%. Existing level and saved XP are not rewritten; all levels 1–250 strictly increase.
- Monster level band floor(level / 50): HP ×(1 + band ×0.12), attack ×(1 + band ×0.05). Additive bands avoid runaway compounding.
- Elite (`_e`): additional HP ×1.25 and attack ×1.10.
- Boss (chapter beat, field boss, boss ID, or charge archetype): additional HP ×1.15 / attack ×1.08 below 70; HP ×1.35 / attack ×1.15 at 70+.
- Level 70–99 boss totals: HP ×1.512, attack ×1.2075. Intended to make equal-level fights demanding and roughly ten levels / better equipment feel useful. There is no artificial level gate or player-dependent enemy scaling. Exact ease varies with skill build, stat allocation, equipment and player execution; live playtesting is still needed for this target.
- Apply once to authored definitions, preserving boss behavior, tower multipliers, loot, spawn density and no-reward exceptions. Existing boot encounter HP is synchronized proportionally.

Validation: build syntax; all 50-level boundaries; chapter/field boss classification; elite spawn health; XP change; idempotence; hunting population/targeting; level loot; immediate death and boss completion regressions.
