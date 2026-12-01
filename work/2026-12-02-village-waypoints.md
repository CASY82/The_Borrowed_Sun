# Stair return path and village waypoints

- Root cause: stair platforms are five tiles apart, above the four-tile jump limit, without ladders. Added a continuous ladder at column 20 and a ground-floor return lift to Haran. Existing upper Haran and lower Gordin exits remain.
- Added visible cyan village waypoints to all 18 settlement maps. Press Up nearby to open a paginated destination list. Visited villages unlock automatically, travel is free, and arrival is at the destination gate.
- Persist visited villages in the main save. Older saves recover current/home villages and settlements supported by story completion flags; unknown expansion towns remain locked. New game resets visits.
- Reject unvisited destinations, repeated travel during fade, and use outside a gate or during combat/dialogue.
- Passed build, full-shaft actual movement ascent, bottom return interaction, all gate floor checks, save round trips, legacy migration, destination placement, locked-town and UI checks. Also passed stats, resets/itemtips, shops/guidance, defeat, UI movement, and art integration regressions.
