# Equipment comparison and hunting changes

Hovering equipment shows a second card with the corresponding character's equipped item, preserving rolled/enhanced values and requirements. Cards use two bounded columns. Shared equipment compares the active character. Empty slots retain a single card.

Alarm spawns now choose normal monsters from the current map's authored spawns instead of hardcoded level-5 red noctils. Safe/empty maps do not spawn alarm mobs. Enemy level stays tied to the region, not player level.

Ordinary hunting maps gain population after five active seconds: baseline +10, then target +10 every 15 seconds, capped at 100 living enemies. Up to 10 additions per five seconds on safe authored nearby surfaces; nearby-player spawn excluded. Native respawns and alarm spawns obey the 100 cap. Extra enemies replenish via density tick; elapsed growth resets on map entry. Towns, boss combat and no-respawn maps excluded. Scripted boss summons retain existing mechanics.

Seon level-12 Dawn Rain targets live enemies within 240 horizontal/140 vertical pixels of cast origin. Each ray retargets and alternates available targets, retains small splash and existing damage/cost/cooldown, and cancels across map transitions. Tooltip updated.

Validation: syntax build; equipment card/reset regression; automatic defeat regression; waypoint regression; population reaches/stays at 100; safe town exclusion; local alarm species; targeted Dawn damage; comparison rendering without equipment mutation. No browser visual QA in this pass.
