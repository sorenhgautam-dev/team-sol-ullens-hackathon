# Credits and licences

## Art packs

Kenney's original files and licence texts are in `vendor/`. `scripts/unify-assets.py` recolours them into the game's palette (`src/ui/palette.ts`) and adds a dark outline to the panels and buttons.

| Pack | Author | Licence | Used for |
|---|---|---|---|
| [Pixel UI Pack](https://kenney.nl/assets/pixel-ui-pack) | Kenney, with help by Lynn Evers | CC0 1.0 | Panels and buttons |
| [Tiny Town](https://kenney.nl/assets/tiny-town) | Kenney | CC0 1.0 | Houses, fences, the well and the sign in the streets south of the town |
| [pixelarticons](https://github.com/halfmage/pixelarticons) | Gerrit Halfmann | MIT | Icons in the menus and buttons |

CC0 needs no credit, but we credit Kenney anyway. We used no other stock images or third-party sprites. Tiles showing weapons or tools were left out; `vendor/README.md` has the list.

## Art made for this game

| What | Made by | Where |
|---|---|---|
| Town map | Our team, during the event | `public/sprites/town-map.png` |
| Screen designs, including the character select | Our team, during the event | `docs/UI_NOTES.md` |
| The streets south of the town | Put together in code from pieces of our town map and recoloured Tiny Town tiles | `scripts/build-district.py` |
| Walking people (the player and the townsfolk) | Drawn in code, to our art direction | `scripts/build-people.py`, `src/ui/pixel/people.ts` |
| Portraits, scammers and the other small pixel art | Drawn in code, to our art direction, as placeholders for team sprites | `src/ui/pixel/`, list in `docs/SPRITES_NEEDED.md` |
| App icon (a coin with an S, and a shield) | Drawn in SVG | `public/icon.svg` and its PNG copies |
| Sound effects | Generated in code with ZzFX | `src/audio/sfx.ts` |

The emoji are the device's own and are not bundled.

## Fonts

All bundled through @fontsource, so nothing is loaded from the internet.

| Font | Copyright | Licence |
|---|---|---|
| Nunito | 2014 The Nunito Project Authors | SIL Open Font License 1.1 |
| Silkscreen | 2001 The Silkscreen Project Authors | SIL Open Font License 1.1 |
| Pixelify Sans | 2021 The Pixelify Sans Project Authors | SIL Open Font License 1.1 |

## Libraries in the app

| Library | Licence | Used for |
|---|---|---|
| react, react-dom | MIT | Screens |
| zustand | MIT | App state and the saved game |
| framer-motion | MIT | Transitions and sheets |
| @number-flow/react | MIT | The animated balance |
| zzfx | MIT | Sound effects |
| canvas-confetti | ISC | Confetti for a "Scam-proof" score |
| Workbox (through vite-plugin-pwa) | MIT | Playing offline |

Used to build and test, not shipped: Vite, @vitejs/plugin-react, vite-plugin-pwa, Vitest, Tailwind CSS, PostCSS, Autoprefixer and the @types packages (all MIT), and TypeScript (Apache-2.0). Versions are in `package.json`.

## Running the art scripts again

You only need this after changing the map, the palette or a script. The results are already in the repo.

```bash
python3 -m venv .venv
.venv/bin/pip install pillow numpy
.venv/bin/python scripts/unify-assets.py     # panels, buttons and tiles
.venv/bin/python scripts/build-collision.py  # where you can walk on the town map
.venv/bin/python scripts/build-district.py   # the streets south of the town (uses the tiles)
.venv/bin/python scripts/build-people.py     # the walking people
```
