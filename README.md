# Hero Bonk

A colorful fighting game for little kids. Pick a hero, bonk the grumpiness out of six silly monsters, and make friends with all of them. No reading needed, no ads, nothing to install.

## How to play

| Button | What it does | Keyboard |
| --- | --- | --- |
| Red fist | Bonk! Tap fast for a 3-hit combo, or just hold it | Right arrow or X |
| Blue shield | Block. Blocked shots bounce back | Left or down arrow, or Z |
| Green arrow | Jump. Tap again for a flip, tap red in the air to stomp | Up arrow or Space |
| Star | Super move, when it's glowing | S or Enter |

- Shield and jump both work against every attack, so there is no wrong answer.
- Running out of hearts just means tap, tap, tap to get back up. You can't lose.
- Tap the balloons for hearts and star power.
- Beat Crabby to unlock the Pirate, and the Dragon to unlock the Dino.
- Progress is saved on the phone. Replaying a friend makes them a touch tougher, up to three times.

## How spicy?

Tap the peppers on the map to pick a level. It can be changed any time and is remembered.

| Peppers | Level | What changes |
| --- | --- | --- |
| 1 | Easy | For little kids. Long warnings, simple attacks, a shield that never wears out |
| 2 | Medium | More health, attacks come sooner and more often |
| 3 | Hard | About half the warning, mixed-up combos, and the shield pops if held too long |
| 4 | Expert | Very short warnings, fast combos, pretend attacks, and the shield must be timed |

Each monster on the map shows the most peppers it has been beaten on. Within a level the game also eases off after a knockdown and speeds up after a perfect win. There is no losing at any level. The numbers are in the `LEVELS` table near the top of `js/game.js`.

## For grown-ups

Works upright or sideways. For full screen with no browser bars, open it on the phone and choose **Add to Home Screen**. After the first visit it also plays with no internet.

It is plain HTML and JavaScript with no build step. All art is drawn in code and all sound is synthesized, so there are no assets apart from the app icons. To run it locally:

```
python -m http.server 8451
```

To check how the characters are put together after changing the art, open `tools/poses.html?s=line` for all heroes, `?s=poses&id=knight` for every pose of one hero, or `?s=grumps` (and `&a=3`) for the monsters.
