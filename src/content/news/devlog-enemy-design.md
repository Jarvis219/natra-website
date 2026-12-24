---
title: 'Devlog: 160 enemies from eleven ideas'
description: 'How a small studio made over 160 enemies for Nezha: Defy Fate: eleven behaviours, one table, a rule about scenery, and the ideas that did not make it in.'
date: 2027-03-19
category: devlog
cover: /assets/img/blog/dev-enemies.webp
ogImage: /og/news-devlog-enemy-design.jpg
coverAlt: 'A line-up of enemies from the game: a rat demon, an anglerfish''s glowing lure, a living anchor, a toy soldier, a horseshoe crab, a golden pufferfish and an iceberg'
---

Somewhere in our project there is a table with more than 160 rows, and one of them says that a grain sack should hop. That table is every ordinary enemy in **Nezha: Defy Fate**. This devlog is about how the table works, why a teapot and a pine tree are the same creature underneath, and which of our favourite ideas are still only a note in the last column.

## Eleven ideas, not 160

We never sat down to design 160 enemies. We designed **eleven ways to be a problem**:

1. **Grunt:** walks up and swings.
2. **Charger:** picks a direction and commits to it.
3. **Flyer:** is where your spear is not.
4. **Shield:** makes the front useless.
5. **Ranged:** makes distance useless.
6. **Ambusher:** makes you doubt the floor.
7. **Caster:** makes you doubt the spot you are standing on.
8. **Summoner:** makes time work against you.
9. **Heavy:** ignores you, then hurts a lot.
10. **Duel:** fights a bit like you do.
11. **Hazard:** a thing that behaves like an enemy.

Each one has a *question* and a clear *answer*. For a shield the answer is “go round, or hit harder”. For a summoner it is “him first”. If we cannot say the answer in five words, the behaviour is not finished.

A new enemy is a row: which of the eleven it is, how big, how fast, how much health, how long the wind-up lasts, and what it leaves behind. No new code. That is how a small studio ends up with twenty-four grunts, twenty-one flyers and a hopping grain sack.

## Same bones, different clothes

The **haunted teapot** of Chapter 1 and the **pine spirit** of Chapter 8 are both Ranged. Both keep their distance, fire, and need time to reload. But one rattles its lid and lobs hot tea in a short arc, and the other swings a branch and shoots five needles in a row. What you *do* against them is different: you run in under the tea, and you keep moving until the last needle has gone.

So the trick is not to hide that two enemies share a skeleton. It is to change the one thing that changes your movement.

## Where the clothes come from

Early on we made ourselves a rule: **an enemy should look as if it had been there before you came.**

- In the market it is baskets, teapots, a hen coop.
- Behind the wall it is bamboo shoots, a scarecrow, a grain sack.
- Inside the painting it is brushes, scrolls, a folding screen.
- At the birthday party it is toys.

It makes a place feel alive, and it is also practical. Each zone brings its own cast, so we never had to ask what an enemy was doing there. The [town enemy guide](/news/enemy-guide-town-and-bamboo/) and the [painting and swamp guide](/news/enemy-guide-painting-and-swamp/) are full of these.

There is a side effect. If a basket can be an enemy, you stop trusting baskets. We think that is a fair price for the first time a basket stands up.

## How a group is put together

A single enemy is a question. A group is a sentence. In most zones of Part 1 the level builder has about ten kinds to choose from, and it follows a few rules:

- **Two neighbouring groups are never the same.** The builder remembers what it just used.
- **Flyers and casters are seasoning.** Two or so of each per zone, not a whole meal.
- **Arenas stay clean.** No ordinary enemy stands where a boss fight begins.

Part 2 does it differently. It has only three new ordinary enemies, and four to eight kinds in a zone. By Chapter 14 you know every answer, so the interesting thing is to get two questions at once. The [Part 2 enemy guide](/news/enemy-guide-part-two/) lists our nastier pairs.

## Two numbers we do not touch

- **An ordinary enemy winds up for at least 0.45 seconds.** On a phone, less than that is not a warning, it is an accident.
- **After it attacks, it is open and takes double damage.** Always. If you read the attack correctly, you should be paid for it.

Everything else in the table is open to change.

## The last column

The last column is called *notes*, and it is a small cemetery. It says things like:

- *Clones itself* (the Illusion Fox of Chapter 2).
- *Steals a coin* (the weasel, the gull).
- *Melts when hit by fire* (several ice demons).
- *Runs out of clockwork* (the toy soldier).

They are all good ideas. None of them is in the game. Each would have needed its own code, its own sound and its own explanation, for one enemy in one chapter. We preferred to spend the time on making the ordinary hit feel right. But we have not deleted the column. You never know.

## What we would tell other small teams

- **Write the player's answer first**, then the enemy.
- **One table beats fifty scripts.** We can make every charger a little slower in a minute.
- **Give each enemy one joke.** People do not remember numbers. They remember the basket with the ladle.
- **Keep the notes column.** It is where the sequel lives.

How the bosses are built is another story with only six ideas in it: see [designing the bosses](/news/devlog-boss-design/). And if you want to check whether the grain sack really hops, it does, in Chapter 2, which is free with the prologue and chapters 1 and 3 on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262).
