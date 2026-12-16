# Senja Kembar — Spot the Difference

[![Senja Kembar](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![Rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/armin-arlert-win/spot-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![Reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/armin-arlert-win/spot-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A complete spot the difference game for the [best spot the difference game bounty on make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400). Three Indonesian dusk scenes — a twilight train station, a flower garden at dusk, and a star observatory — with 29 hidden differences in all. Two near-identical pictures side by side, gold rings on every difference you find, and a counter of how many remain.

## How to play

- **Find:** click a difference on picture A or B. A gold ring with a check mark lands on both panels, the counter drops, and the score pops.
- **Miss:** clicking empty space costs 5 seconds and breaks your combo — look before you tap.
- **Combo:** fast finds in a row raise the multiplier, up to 2x.
- **Hint (H):** three per level — a teal ring breathes around one difference you haven't found yet.
- **Magnifier (M):** a 2x lens follows your cursor so you can inspect a detail up close.
- **Timer:** each level has its own clock (150 / 150 / 120 seconds). Clearing a level banks the remaining seconds as a time bonus and stars (3 stars if 60% of the time is left).
- **Pause (P), mute (U), next (N), restart (R).**

## The three scenes

1. **Stasiun Senja** — 7 differences, easy: the station clock, the platform lamp, a bird, the platform number, a bag on the bench, a lit train window, a flower's colour.
2. **Taman Bunga Senja** — 10 differences, medium: a butterfly's wings, the fountain's arc, a missing flower, apples on the tree, the bench cushion, a stepping stone, a bird on the fountain, a hat, a snail, the crescent moon.
3. **Observatorium Senja** — 12 differences, hard: the moon's phase, the telescope's angle, Saturn's ring, a book's colour, the desk lamp, steam from the cup, constellation lines, a star on the rug, the wall clock, the cat's tail, an extra star, a pencil.

## Feel

- A two-note chime on every find, a low buzz on a miss, a shimmer on a hint, and a rising arpeggio when a level clears — all synthesised with WebAudio, no audio files.
- The timer bar turns red under ten seconds and ticks; the counter and found pips always show where you stand.
- Every scene is drawn fresh in code (canvas 2D, no image files): the same painter draws both panels, and only the listed differences change between them — so a difference is always fair, never a rendering accident.

## Play it

```sh
node serve.ts   # then open http://localhost:8080
```

Hand it in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## File layout

- `game/index.html` — the page: canvas, status line, module script.
- `game/src/main.js` — boot, the state machine, the game loop, input routing.
- `game/src/config.js` — layout, timings, scoring, palette, seeded RNG.
- `game/src/scenes.js` — the scene registry and panel painter.
- `game/src/scenes/station.js` — Stasiun Senja: painter + its 7 differences.
- `game/src/scenes/garden.js` — Taman Bunga Senja: painter + its 10 differences.
- `game/src/scenes/observatory.js` — Observatorium Senja: painter + its 12 differences.
- `game/src/input.js` — pointer and keyboard: panel hit-testing, key map.
- `game/src/render.js` — all drawing: header, panels, markers, HUD, overlays, lens.
- `game/src/audio.js` — synthesised sounds (WebAudio, no files).
- `game/src/shots.js` — deterministic screenshot scenes that play the real rules.
- `main.ts` — copies `game/` and `screenshots/` to the output and writes `dossier.json`.
- `vendor/makefun-game.ts` — the kit's vendored library, unchanged.
- `shots.json` — the four screenshot scenes.

## License

MIT — see `LICENSE`.

---

Built for the [best spot the difference game bounty on make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
