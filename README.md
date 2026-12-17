# best-spot-the-difference-game-20261216-0400-entry

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ferdizi/best-spot-the-difference-game-20261216-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ferdizi/best-spot-the-difference-game-20261216-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Mirror Isles — Spot the Difference

Two islands look identical… except for 14 or 15 sneaky changes. Objects
vanish, morph into something else, change colour, grow, shrink, move or
flip. Click **either** panel to ring a difference in green, and clear the
island before your hearts run out.

Every scene is drawn procedurally on canvas — no images, no libraries, no
network requests. One self-contained `game/index.html` holds the whole game:
14 scenic levels, four game modes, synthesized WebAudio sound, and progress
that saves in `localStorage`.

## The islands

Harbor Dawn · Forest Camp · Desert Oasis · Snowy Village · Coral Reef ·
Night Market · Sunny Farm · Moon Base · Jungle Ruins · Autumn Park ·
Lighthouse Coast · Candy Town · Volcano Cove · Crystal Cavern. Each island
is dense with boats, lanterns, cats, rockets, corals, treasure chests,
crabs, turtles, owls, frogs, cupcakes, guitars, telescopes, glowing
crystals, smoking volcanoes, campfires, igloos and dozens more hand-drawn
props over layered skies with festive bunting, silhouettes, foreground
framing and textured ground or water. Scenes pack roughly 80 props per
panel, so every difference hides in a crowd.

## Modes

- **Campaign** — a 14-island map with locked progression and 1–3 stars per
  island (fast, clean, hint-free play earns three). Levels 8–14 hide 15
  differences.
- **Blitz** — 75 seconds, scene after scene, pure speed. Wrong clicks cost
  3 seconds.
- **Daily** — one shared, date-seeded puzzle per day with a streak counter.
- **Endless** — every find adds 4 seconds; scenes get harder as you sail.

## Features

- Click either panel; found differences get a green ring and check on both
- Giant "LEFT TO FIND" counter, found counter, timer, score, combo meter
- Combo multiplier for quick consecutive finds, floating score popups
- 5 hearts in Campaign/Daily; mistakes cost score and hearts
- 3 hints per scene (amber pulsing ring), 2.2x magnifier lens, pause
- Blink Compare: flicker panel A over panel B so changes jump out
  (3 charges per scene, eye button or `B` key)
- 20 achievements with unlock toasts, best scores, daily streak
- Synthesized audio: rising combo chimes, wrong buzz, hint sparkle, win
  fanfare and a gentle ambient pad loop — no audio files
- Keyboard: `H` hint · `B` blink compare · `P` pause · `R` restart ·
  `M` mute · `Esc` menu
- Responsive scaling, crisp on retina displays, works fully offline

## How to play

Open the game, pick a mode, and compare panels A and B. When you spot
something that changed, click it on either panel. Find them all to clear the
island; chain finds quickly for combo points, and spend hints only when you
are truly stuck.

## Run it

Open `game/index.html` in any modern browser — that is all. Or serve the
folder:

```sh
npx serve game        # or: python3 -m http.server -d game
```

The entry program copies `game/` and `screenshots/` to the output directory
and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=qgr0hfw9&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
