# Scam Town

A phone game about the scams that reach people on payday. Your pay lands, your phone rings, someone at the market wants you to approve a payment, and each time you choose: do what they ask, check first, or say no. Some of it is real. After every choice you see what it cost, whether it was a scam, and one rule to remember.

**Play it: https://sorenhgautam-dev.github.io/team-sol-ullens-hackathon/**

It is made for a phone screen. You can install it and play without internet.

Team Sol's project for the Ullens Hack-a-thon (FinTech).

| The town | A call | The rule | The results |
|---|---|---|---|
| ![Sita on the town map, with a shout from the market and an arrow over it](docs/screenshots/town.png) | ![A call from "Bank Security Team" asking for a 6-digit code, with three choices below](docs/screenshots/call.png) | ![Rule card: banks never ask for your one-time code, PIN or password](docs/screenshots/rule.png) | ![Results: a score of 70, what each choice cost, and two tips](docs/screenshots/results.png) |

Payday is when people have the most money in their account, and that is when scammers strike. We wanted a game where you feel that pressure, make the choice yourself, see what it cost, and leave with one rule you can pass on to your family.

## How to play

1. Pick a home tailor, a delivery rider or someone in their first office job. Each one meets scams that fit their life. You can change the name.
2. Your pay lands. Things happen one at a time: an arrow shows you which building, or your phone rings. Tap the building to walk there, or use the stick or the arrow keys.
3. Read the call, text, chat or payment page, then choose. Most are scams, but one or two each payday are real, and saying no to a real one costs you a little.
4. At the end, see if you can still pay rent and food. You get a score, a record of what you did, and a card with the rules to send to your family.
5. The next payday brings new scams and shorter countdowns. Your money carries over.

The phone button opens a Scam Checker: five questions about a message that feels off. The calculator button opens a budget helper.

[docs/SCAMS.md](docs/SCAMS.md) lists all 21 scams with their rules and explains the money and the score. To show the game to someone, hold the coin on the title screen for demo mode and follow [docs/DEMO.md](docs/DEMO.md).

## Run it

You need Node 20.

```bash
npm install
npm run dev        # http://localhost:5173
npm test
npm run typecheck
npm run build && npm run preview
```

There is no lock file, so `npm install` takes the newest versions that `package.json` allows.

## How it is built

- Vite, React, TypeScript, Tailwind, Framer Motion and Zustand. No server, no login and no network calls, so nothing you type leaves your phone.
- `src/engine/scamTown.ts` holds the money. Pay, losses and bills are booked as double entries, and the balance on screen comes from that ledger. A seeded random generator decides the order, what is real and how the choices are shuffled.
- `src/content/` holds the scams, the characters and the pay. Dollars, euros, pounds, Indian rupees and Nepali rupees each have their own pay and prices. Nothing is converted.
- `scripts/build-collision.py` reads the town map and works out where you can walk. `scripts/build-district.py` draws the streets south of the town with grass, stones and trees cut from the same map.
- 59 tests cover the money, the scams and their texts, the Scam Checker and the walking. GitHub Actions runs them on every push to `main`, which also updates the live site.

## What the team did

- Chose the first five scams and the rule each one teaches, and asked for real messages in between, so the lesson is to check and not to fear everything.
- Set the rules for the money and the score, and wrote the specs for what came later: rent and food every payday, the record of choices with tips, Main Street and the budget helper.
- Made the town map, the character select design and the look of the game.
- Played the builds and asked for changes: fences you can't walk through, paths that lead somewhere, a bigger map, names you can change, realistic pay.

## What isn't done

- The people, the portraits and the "who was it really?" scene are placeholder art drawn in code. [docs/SPRITES_NEEDED.md](docs/SPRITES_NEEDED.md) lists what should replace them.
- The scams, rules and pay figures have no sources listed, and the team's final check of them is still open.
- English only.
- The clinic, library and hotel on Main Street don't open.
- The screens have no automated tests.

## Good to know

All people, messages and links in the game are made up, and the links use the reserved `.example` domain. Scams change, so check anything that feels off through an official number or website. This is a game, not financial advice.

## Credits

Panels, buttons and the houses south of the town are recoloured from Kenney's Pixel UI Pack and Tiny Town (CC0). Icons are pixelarticons by Gerrit Halfmann (MIT). Fonts are Nunito, Silkscreen and Pixelify Sans (OFL 1.1). Sounds are made with ZzFX (MIT). The full list is in [docs/CREDITS.md](docs/CREDITS.md).
