# Stage branches, skill points and NPC art coverage

Four visible stage selectors (base, awakening 1/2/3), each with Attack/Defence/Skill branches. Existing 72 skills across two heroes are classified by role, without renaming IDs or changing ranks, stage gates, unlock levels or cross-branch prerequisites/synergies. Base passive tab is displayed as Skill. Existing dedicated icon art retained for all 72 skills. Connections are drawn only within the visible branch; cross-branch requirements remain in details. This change reorganizes existing skills; it does not add new abilities or increase node counts.

Level-up gives 3 SP to each hero at every level. Old saves receive the difference from the former <=99 two-point and >=100 one-point/decennial bonus schedule. Version 3 marker saved per hero; new games start on version 3. Quest/awakening bonuses and invested skill ranks are preserved. Existing reset refunds remain valid.

Audit found 9 dynamic village shopkeepers and 25 field recorders missing image registration. Added generated transparent 4x3 service NPC sheet with 12 merchant/scribe appearances. Each existing identity maps to an appropriate sprite; quest identity, shop behavior and markers unchanged. All currently placed map NPCs pass image coverage checks.

Image prompt: production dark fantasy pixel-art service NPC atlas, 4 columns x3 rows, isolated full-body shopkeepers (herbs, general goods, coast, underground, winter, ashland) and field chroniclers (journal, scroll, scholar, traveler, marsh, ruins), right-facing three-quarter view, transparent background, no text/quest markers/scenery. Source generated PNG retained unchanged at assets/service-npcs-v1.png; alpha-derived source rectangles only.

Validation: build; 12 populated selectable trees per hero, all 72 icon registrations, every map NPC image-covered; SP level 2/99/100/110 boundaries; idempotent migration and save/reload; reset/item card, stats/requirements and civilian identity regressions. No live browser visual QA.
