# Item icon reliability and variety

Reported symptom: inventory slots/counts remain, icons invisible. Existing atlas asset exists and contains the expected potion pixels; exact client-side failure was not reproduced. Added a dedicated loader for item-specific art that requires loaded nonzero dimensions, retries failures, does not cache before load, and uses existing icons as fallback. Original items/inventory data and item effects untouched.

All 19 consumables now have separate authored images (tea, herbs, bottles, sap, bread, honey, dew, oil, return scroll, notebook, rice cake, lantern). Standard equipment uses 24 illustrations across six equipment kinds and four progression families, with required-level badges and variant markers. Special-item mappings retained. Tabs return to page one on selection; ten-page capacity unchanged.

New generated sources copied unchanged: consumables-v2.png (5x4 atlas, 19 assigned cells, one spare); equipment-variety-v1.png (6x4 atlas). Prompts: dark fantasy crisp pixel inventory art, individually distinguishable healing/light food/drink/utility objects; rustic, forest/reed, volcanic and celestial equipment families in columns hook/chain/headwear/coat/boots/ring. Inventory still uses the shared icon renderer for bags, shops, ground loot and quick slots.

Validation: all 19 consumable IDs have distinct cells; all icon mappings crop within PNG dimensions; pre-load/failure fallback and post-load cache checks; shop/paging and reset/item-card regressions. User's browser-specific original disappearance not directly reproduced.
