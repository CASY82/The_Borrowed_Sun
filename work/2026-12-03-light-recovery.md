# Modest light-stat recovery

Light grants +5 maximum light and +0.02 light/second per point (50 points = +1/s before existing modifiers). Applies to the total light stat, including equipment light. A separate optional `lightRegen` equipment stat adds flat recovery independently; no new item affixes or gear rewards are introduced in this change. Existing wick/stack modifiers apply after base + stat + equipment recovery. Active/reserve base rates, debt repayment priority, blackout/down behavior and light cap preserved.

Stat panel shows current natural recovery and per-point gain. Item tooltip supports the independent gear recovery stat. Existing characters recalculate automatically; no save migration needed.

Validation: actual recovery, 50-point delta, reset, optional gear equip/unequip, reserve/debt behavior and cap; stats/reset regression suites and syntax build pass.
