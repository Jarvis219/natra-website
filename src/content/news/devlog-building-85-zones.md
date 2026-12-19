---
title: 'Devlog: indie game level design for 85 zones'
description: 'Indie game level design in Nezha: Defy Fate: how a small team builds 85 zones from level data, with reach rules, parallax layers, shrine lamps and secret caves.'
date: 2026-12-29
category: devlog
cover: /assets/img/shot-c04-ink-painting.webp
ogImage: /og/news-devlog-building-85-zones.jpg
coverAlt: 'Nezha next to a Travel prompt in an ink-painted world of pagodas, plum blossoms and floating cloud-stone platforms, under the words Discovered: Mountains and rivers in the painting'
---

Nezha: Defy Fate has 85 zones across 20 chapters. Jarvis Studio is a small team, so placing every platform, enemy and chest by hand was never an option. This devlog explains our indie game level design approach: each zone is written as data first, checked by rules, and then turned into a playable scene. It is a look behind the curtain for players who wonder why the zones feel the way they do.

## What a zone is

A zone is one stretch of a chapter, such as the Harbour in Chapter 3 or the Kunlun Mountain Path in Chapter 8. You walk from its west door to its east door, and the next zone loads behind an ink wipe. Most Part 1 chapters have five or six zones, one of them hidden off the main path. Part 2 chapters are shorter, with one to three zones each.

Some numbers:

- Most zones are **20 screens wide**. The shortest is about 8 screens, the longest about 28.
- Every zone is just over **three screens tall**, so there are rooftops, upper ledges and caves under the ground.
- In total, the 85 zones add up to about **1,650 screens** of ground to cover.

A phone only ever loads one zone at a time. That keeps memory low, and it is why the game can save the moment you step through a zone door.

## One file per zone

Each zone lives in a single level file. Inside, the ground is drawn as a grid of characters, one character per tile, where a tile is 48 pixels. A `#` is solid ground, a dot is open air, and `=` marks a one-way platform that you can jump up through.

Next to the grid is a list of everything placed in the zone:

- the start and the exit
- enemies
- shrine lamps and Lotus Shrines
- chests, cracked walls and painting pieces
- jars, traps and crumbling platforms
- decorations such as lanterns, carts and trees

When we build the game, a tool reads each file and assembles the scene: collision, ground tiles, backgrounds, objects and enemies. We never edit those scenes by hand. If something is wrong, we change the file or the rules and build again.

## Rules that keep a zone fair

A layout is only as good as its rules. Ours follow Nezha's own reach:

- **No step taller than 3 tiles** and **no gap wider than 4**, so normal jumps always work.
- **Pillars on the main path are 4 tiles tall.** That is just above a normal jump, so they need a double jump, which you have from the start.
- **A reach check** walks every one-way platform and confirms it can be reached by running, jumping and dropping. When a platform is out of reach, a short staircase is added.
- **Safe ends.** No enemy stands within 24 tiles of a zone door, so you never arrive in the middle of a fight.

Each zone also gets a seed taken from its name. Rebuilding the same zone always gives the same layout, which means a fix to one zone does not reshuffle the others.

## Spacing lamps, chests and enemies

A typical zone has about four **shrine lamps**, roughly four to five screens apart, and two **Lotus Shrines** for quick travel. Across the whole game the level files hold about 3,000 enemies, close to 900 chests and more than 320 shrine lamps.

Enemies are picked from the chapter's own cast, mixing ground and flying types, and the same group does not repeat in back-to-back encounters. They only wake up when Nezha comes near, so a long zone does not run thirty fights at once in the background.

## Parallax: four layers of painting

Every zone has its own painted background in four layers: a far sky, a middle layer, a near layer and a foreground in front of Nezha. Each one moves at a different speed as you run, which gives the depth you see in the cover image.

A zone 20 screens long would show the same picture again and again, so the near and middle layers come with extra variants that join seamlessly. The foreground keeps only its lower part, so it never hides the health bar. A soft haze in the colour of the sky sits between the layers, so the play area stays readable against busy backgrounds. On an iPad, whose screen is taller, the far layer scales up to fill the view.

## Secret caves

Many zones hide a small cave under the ground, behind a cracked wall, with a chest inside. In an early version the caves were sealed on every side, so the chest could not be reached at all. Now the builder digs a narrow shaft down from the surface in front of each wall. You drop in, the camera dips so you can see the room, you break the wall with a heavy blow, and you climb out with a double jump. Opened chests and broken walls stay that way in your save.

For the player's side of this, read [Nezha secrets: caves, chests and paintings](/news/secrets-caves-chests-ink-paintings/).

## Indie game level design on a small team

Building zones from data lets a small studio make a long game and still fix problems quickly. When we lowered the pillars so that the early chapters had no impossible walls, we changed hundreds of pillars in the level files in one pass, then rebuilt every zone and tested it again.

The data gives us the shape. The art, the enemies and the storyteller's lines give each place its character. Take a look at all 20 chapters in our [tour of the chapters](/news/tour-of-the-chapters/), or on the [chapters page](/chapters/).

Nezha: Defy Fate is on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262) for iPhone and iPad, and the first chapters are free.
