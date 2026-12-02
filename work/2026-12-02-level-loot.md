# Level-based ordinary equipment drops

All 269 reward-bearing monster definitions receive a shared ordinary equipment pool. Pool uses enemy level -9 through +3; above the equipment cap it uses the top available 10-level range. Starter weapons and named/variant/special equipment are excluded by an explicit standard-item ID family, positive shop price, and exclusive/rarity flags. Only common numbered and tiered hook/chain/hat/coat/boots/ring definitions qualify. Existing exclusive item entries and guaranteed rewards are preserved unchanged.

Independent per-item rate is 1 - 0.88^(1/pool size), giving at least 12% chance of one or more ordinary items. Higher authored chances remain; no pity mechanic added. No-reward enemies remain without rewards. Regional boss repeat-day restrictions retain their existing behavior.

Tests: build syntax; all 269 tables >=12%; low/high level pools; exclusive and guaranteed drop parity with pre-module definitions; no-reward exception; instant-death reward and skill regression.
