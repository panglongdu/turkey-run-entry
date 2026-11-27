# Turkey Run — Escape Thanksgiving Dinner

[![make.fun](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/panglongdu/turkey-run-entry/rank.svg)](https://make.fun/bounty/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/panglongdu/turkey-run-entry/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

An original 2D canvas escape game built for the [make.fun turkey-run-game-01 bounty](https://make.fun/bounty/turkey-run-game-01).

One turkey. One farmer. One Thanksgiving dinner to escape. Sprint 3000 m from the
farmyard, through the barn and into the kitchen — jumping fences and hay bales,
ducking under spinning cleavers, dodging falling carving knives and hot ovens,
grabbing corn for points, while the farmer with his pitchfork closes in behind you.
Reach freedom, or end up on the table.

## How to play

- **SPACE / ↑ / CLICK** — jump
- **↓** — duck
- **SHIFT** — dash (shakes the farmer off)
- **R** — restart after being caught or escaping
- **M** — mute

Score comes from distance and corn; you have 3 lives. The farmer gains on you when
you slow down — dash to put distance between you.

## Run it

Serve `game/` with any static server and open `game/index.html` in desktop Chrome.
No build step, no network requests, all art and sound drawn and synthesised in code.

```sh
python3 -m http.server --directory game 8124
```

Screenshot poses for the maker: `game/index.html?shot=title|play|kitchen|end`.

## Layout

- `game/src/config.js` — tuning, stages, palette
- `game/src/turkey.js` — the turkey: physics, jump / duck / dash, drawing
- `game/src/world.js` — parallax farmyard, barn and kitchen scenery
- `game/src/hazards.js` — the chasing farmer, knives, ovens, cleavers, corn
- `game/src/hud.js` — HUD, title screen, caught / escaped end screens
- `game/src/audio.js` — synthesised WebAudio sounds
- `game/src/main.js` — game loop, state machine, input
- `game/src/shots.js` — deterministic screenshot poses
- `main.ts` — hand-in program: copies `game/` + `screenshots/` and writes `dossier.json`
