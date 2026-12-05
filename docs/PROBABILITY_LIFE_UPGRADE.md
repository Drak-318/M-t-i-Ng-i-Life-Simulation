# Probability & Life Scenario Upgrade — 2026-12-05

## Implementation
- src/life-probability.js: 30 original storylets / 120 authored actions, six locations, time eligibility, seeded weighted choice, affordability filter, scene cooldown 48h, location cooldown 60 minutes, delayed consequences 24–48h, persisted state.
- web.html?lifeEngine=1: opt-in integration with existing WebGL world. Separate save slot. Can combine with threeCharacters=1. Existing fixed scenes remain fallback.
- probability-lab.html: scenario browser and deterministic 20,000-trial lab.
- WebGL lamp/bench geometry corrected; not an art acceptance pass.

## Actual isolated module test
Fetched module from branch and executed 20,000 deterministic initial-state trials with mixed times, locations, funds, energy, stress: 16,129 eligible draws, 30/30 storylets observed, 0 observed invariant violations, 1,047 delayed consequences processed. Checked repeat-offer persistence across JSON serialization, affordability, cooldown, and due queue processing. Not 20,000 full life playthroughs. No browser end-to-end test yet. Probabilities are design parameters, not empirical human statistics.

## External research (reference, not copied content)
- https://emshort.blog/2019/11/29/storylets-you-want-them/ — reusable conditional scenes; already reflected in engine.
- https://github.com/inkle/ink — consider authoring import; not a runtime dependency yet.
- https://research.google/pubs/generative-agents-interactive-simulacra-of-human-behavior/ — observation, memory, planning, reflection; use as architecture reference for deterministic NPCs, not a live AI dependency.
- https://threejs.org/docs/pages/GLTFLoader.html — existing glTF loader.
- https://threejs.org/manual/pages/animation-system.html — animation mixer and rig pipeline.
- https://quaternius.com/packs/universalbasecharacters.html — CC0 base character candidates; verify selected asset and record its provenance before import.
- https://www.behance.net/gallery/62618103/Low-Poly-Town — urban scale and road reference, inspiration only; no permission assumed.
- https://www.gamedevmarket.net/asset/low-poly-city-asheville — cafe/park reference, inspiration only; no asset imported.

## Next gates
NPC independent schedules and goals; richer delayed consequences linked to actual later scenes (current consequences update stats and memory); event chains and conflicts; statistical multi-week playthrough with reproducible seeds; UI review; browser and save/load regression; character/environment GLB acceptance and asset licensing. No paid AI required for baseline. Do not merge until browser QA passes.
