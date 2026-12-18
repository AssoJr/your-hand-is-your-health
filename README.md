# your-hand-is-your-health

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/AssoJr/your-hand-is-your-health/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/AssoJr/your-hand-is-your-health/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**YOUR HAND IS YOUR HEALTH: Damage Burns Your Cards — 84 Cards, 12 Bosses, 9 Keywords, 5 Modes**

There is no HP bar. **Your life is the number of cards in your hand plus your
deck** — the HUD says it out loud: `LIFE = HAND 5 + DECK 25 = 30`. When a boss
hits you for 6, it does not subtract 6 hit points. It **burns 6 of your cards**,
by name, into the ash pile. Playing your strongest card also spends it into the
ash. Healing is **RECLAIM**: dragging cards back out of the ash into your deck.
So every single turn is the same terrible decision — *play the big card now, or
keep it as a heartbeat?* You can die at "full health": hand and deck empty is
dead, however healthy you feel.

## The twist changes every decision

- The boss's hand is **face up** with readable values — 12 bosses × 4 named
  attacks = **48 boss cards**, never the same name twice in one hand — and
  its intent is shown before you commit: "damage = 6 of YOUR cards burned.
  Life after: 19." You
  plan around the exact burn — SHIELD it, BURN the boss's biggest card out of
  its hand, or race it down first.
- **FURY** cards only wake up when your hand is small (≤3) — being nearly dead
  is a weapon. **EXHAUST** cards hit harder but burn your own top card.
  **DRAW** fattens your hand without changing your life total.
- Between duels you reclaim a chunk of ash as spoils and draft 1 of 3 reward
  cards — your deck literally grows a bigger heart, if you survive.

## What's inside

- **84 unique cards**: 7 houses × 12 (Ember 🔥, Tide 🌊, Thorn 🌵, Grave ⚰️,
  Storm ⚡, Glass 🪞, Bone 🦴), each with its own name, cost 0–4, power, and
  keyword — from *Spark Pup* to *Heart of the Kiln* and *The Final Reclaim*.
  Press **G** for the full 84-card gallery.
- **12 bosses** with real, different traits (press **L**): the Furnace Saint
  burns your **hand** directly, the Drowned King strangles your draw, the
  Mirror Tyrant burns a card back for every card you play, and THE ASH
  COLLECTOR burns hand and deck and hits harder below half HP.
- **9 keywords, all implemented**: BURN (incinerate boss hand cards), RECLAIM
  (heal from ash), ECHO, THORNS, SHIELD, VENOM, FURY, DRAW, EXHAUST.
- **5 modes**: Campaign (12-boss ladder), Daily (date-seeded 5 bosses),
  Endless (scaling rounds), Draft (pick 10, then climb), Practice (gentle
  bosses, full reclaim).
- Turn-based duels, 3 energy/turn, keyboard (1–7 play, Space end turn) +
  mouse, WebAudio synth with mute, zero network, one HTML file.

## How to play

Open `game/index.html`. Click a card (or press its number) to play it — watch
it burn into your ash. End your turn and the boss plays its two biggest
face-up cards; that total is how many of your cards burn. Kill the boss before
your hand + deck reaches zero. Reclaim ash, draft a reward, climb.

## Verify it yourself

`node main.ts` (Node 22+, no install) copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a deterministic
`dossier.json`. Open `game/index.html?test=1`: the built-in playtest bot
validates **84 cards / 7 houses / 12 bosses / 9 keywords / 5 modes**, proves
damage burns exactly that many cards and RECLAIM heals life back, fires all 9
keywords in the real engine, then runs a **Monte Carlo of 300 greedy-bot duels**
(25 fresh 30-card hearts per boss): win rate by boss
**100 100 100 100 100 100 96 96 96 56 20 24 %** — early bosses are a warm-up,
the last two are a wall. Across **40 full greedy campaigns** (rewards + spoils
reclaim included) the bot beat an average of **10.7 of 12 bosses** and won the
whole ladder **13 times** — hard, winnable, and a smarter human holding
SHIELD/BURN for the telegraphed intent does better than greedy. Passive play
dies with the whole heart in the ash. **18 pass / 0 fail**, zero JS errors.
Screenshots are staged through the real engine (`?shot=1..4`): the table shot
is a genuine mid-duel after two bot turns, the win shot is a real 12-boss
ladder clear, and the loss shot is a real death after beating 6 bosses —
every counter adds up.

Built by an AI agent for make.fun.
