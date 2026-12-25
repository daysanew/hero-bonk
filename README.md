# Hero Bonk

A colorful fighting game for little kids. Pick from 24 heroes, bonk the grumpiness out of 42 silly monsters across seven worlds, chase down the giant grump cloud, and make friends with everybody. No reading needed, no ads, nothing to install.

## How to play

| Button | What it does | Keyboard |
| --- | --- | --- |
| Red fist | Bonk! Tap fast for a 3-hit combo, or just hold it | Right arrow or X |
| Blue shield | Block. Blocked shots bounce back | Left or down arrow, or Z |
| Green arrow | Jump. Tap again for a flip, tap red in the air to stomp (then land for a moment before stomping again) | Up arrow or Space |
| Star | Super move, when it's glowing | S or Enter |

- Shield and jump both work against every attack, so there is no wrong answer.
- Running out of hearts just means tap, tap, tap to get back up. You can't lose.
- Tap the balloons for hearts and star power.
- Every new friend brings a prize: a new hero, a hat or a silly face.
- The monster tamer calls in the friends you have already made to do the bonking.
- Progress is saved on the phone. Replaying a friend makes them a touch tougher, up to three times.

## The worlds

| World | Monsters |
| --- | --- |
| Rainbow Land | Slime, sock, crab, robot, yeti, dragon |
| Wild Island | Monkey, cactus, octopus, shark, lava lump, T Rex |
| Spooky Castle | Ghost, pumpkin, mummy, bat, skeleton, Big Frank |
| Outer Space | Alien, moon mouse, saucer, space rock, worm, Robot King |
| Candy Land | Gummy bear, donut, cupcake, lollipop, popcorn, Ginger King |
| Splash Bay | Pufferfish, jellyfish, turtle, clam, lantern fish, Big Blue |
| Stormy Sky | Bird, thunder sheep, snowman, tornado, lightning bolt, The Grump Cloud |

Beat a world's boss to open the next one. The arrows at the bottom of the map move between worlds. The little cloud that sneaks away after every fight is the very last boss, and it takes every friend made along the way to flatten it.

Every monster fights its own way. They hop, roll, dig, swoop out of the sky, vanish, send babies, throw things that come back, and more. Bosses get mad when they are half beaten and add new moves. The list for each monster is the `FIGHTS` table at the end of `js/grumps3.js`; the moves themselves are in `js/moves.js`.

## Players, and starting over

The blue button on the title screen opens **Who is playing?** There is room for four players, each with their own heroes, friends, clothes and pepper level. Once there are two or more, the game asks who is playing every time.

The trash can on a player starts that player over from the beginning. It asks a times-table question first, so small fingers can't do it by accident. Changed your mind? The orange arrow on the empty card brings the old player back, until that card is wiped again.

## Dress up

The pink button on the hero screen opens the dress-up screen: suit and trim colors (rainbow too), hats, silly faces, bonk sparkles, and a baby monster buddy that follows along. The dice picks a surprise outfit. Each hero keeps their own clothes.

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

The button with four colored tiles on the title screen goes back to the page with all the games, https://daysanew.github.io/.

Works upright or sideways. For full screen with no browser bars, open it on the phone and choose **Add to Home Screen**. After the first visit it also plays with no internet.

It is plain HTML and JavaScript with no build step. All art is drawn in code and all sound is synthesized, so there are no assets apart from the app icons. To run it locally:

```
python -m http.server 8451
```

To check how the characters are put together after changing the art, open `tools/poses.html?s=line` for all heroes, `?s=poses&id=knight` for every pose of one hero, `?s=grumps` (and `&a=3`) for the monsters, `?s=shots` for the things they throw, `?s=stages&a=6` for the places, or `?s=hats&id=ninja` for the hats and faces.
