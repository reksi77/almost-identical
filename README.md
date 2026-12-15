# Almost Identical

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/reksi77/almost-identical/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/reksi77/almost-identical/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference hunt built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Two pictures. One of them is lying.

## Play

Open `game/index.html` in a desktop browser — no build step, no network, everything
is painted procedurally on canvas and every sound is synthesized with WebAudio.

- **Click either picture** to mark a difference. Found differences get a pop ring
  and a check badge on *both* panels.
- **The Twin Lens** follows your mouse: a magnifier over the picture you are
  studying, mirrored as a dashed ring on the twin so you compare the exact same spot.
- **Arrows + Enter** hunt from the keyboard, **H** spends a hint, **P** pauses.
- Wrong clicks cost **−5 seconds** and break your streak. Fast consecutive finds
  build a streak multiplier up to ×5.
- Hints are limited and cool down for 12 seconds. Under one minute the frame
  pulses red and the clock ticks.

## The four pictures

| Level | Scene | Differences | Clock |
|---|---|---|---|
| 1 | Harbor Dawn — boats, lighthouse, pier clutter | 8 | 3:00 |
| 2 | Night Market — lanterns, stalls, crowd | 9 | 3:30 |
| 3 | The Glasshouse — shelves of pots, butterflies, one lying monstera | 10 | 4:00 |
| 4 | Clocktower Rooftops — dusk roofs, laundry, a clock that lies | 12 | 5:00 |

39 differences in all: things missing, recoloured, moved, and things that
appeared from nowhere — each hidden inside a dense hand-painted scene. Both
panels are drawn by the *same* painter function; the twin simply flips the
altered flags, so the pair is near-identical by construction and every
difference is fair.

Finish a picture to earn up to three stars (speed and a clean record), then
take on the next, harder scene from the level map.

## Layout

- `game/` — the static game (`index.html`, `style.css`, `src/` one file per job:
  scene painters, differences catalogue, game state, rendering, input, HUD,
  effects, audio)
- `screenshots/` — real renders of the game
- `main.ts` — copies `game/` + `screenshots/` to the output directory and
  writes `dossier.json` via `vendor/makefun-game.ts`

MIT licensed. Original art, names and sounds throughout.
