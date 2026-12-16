// Mirror Isles — Spot the Difference: entry program.
//
// The game itself is the static site in game/ (a single self-contained
// index.html, no libraries and no network requests). This program hands the
// entry in: it copies game/ and screenshots/ from beside this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and
// writes dossier.json there with the vendored make.fun library, so the judge
// reads exactly the files that were submitted. Running it twice writes the
// same bytes; it never touches file permissions on the output.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && ls -R out

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps mirror the scorer's gate: at most 4 screenshots of 256 KiB each,
// a bounded game/ tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("Mirror Isles entry written to " + out + " (game/, screenshots/, dossier.json)");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("dossier refused: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
