# Village decoration and climbing

Scope: retain all floor, wall, ladder and rope tiles and collision. Replace town houses, village engine house/stall/lamp props, and Salgu market stalls only. Non-village decorations retain their renderer. Cache invalidated when art loads; old drawings remain on image failure.

Both protagonists now use rear-view climbing sprites, four phases driven by climbing input (reversed descending; held stationary). The latter two authored poses are mirrored at rendering to alternate the reaching hand. Physics unchanged.

Generated transparent source PNGs copied unchanged. Props prompt: four-by-two atlas of front elevation timber cottage, merchant shop, stone forge, archive house; lantern post, crates, handcart, market stall; muted dark fantasy pixel art, isolated silhouettes, no terrain, ladders, people or text. Only relevant existing prop types wired in this pass; crates/cart reserved.
Climbing prompt: reference existing Seon/Bran atlases, four columns/two rows, rear-facing ladder ascent alternating hand/leg poses, weapons secured, no ladder/background, transparent pixel art. Both reference sheets preserved.

Validation: build syntax, village-only render/crops/cache/fallback test, world art, movement (60/120Hz ladder top and jump), waypoints, civilians, shops/guidance and resets/item cards.
