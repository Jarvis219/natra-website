---
title: 'Devlog: making an indie mobile game about Nezha'
description: 'What making an indie mobile game looks like at a small studio: the scope of Nezha: Defy Fate, the hardest parts, what we cut, and what we learned along the way.'
date: 2027-01-15
category: devlog
cover: /assets/img/keyart-wheels.webp
ogImage: /og/news-devlog-making-nezha-defy-fate.jpg
coverAlt: 'Key art: Nezha rides his flaming Wind Fire Wheels over the sea with his spear raised, a blue dragon in the clouds and the walls of Chentang Pass on the cliffs behind him'
---

Making an indie mobile game at a small studio means saying yes to a big idea and then finding ways to make it fit in a phone and in a schedule. **Nezha: Defy Fate** is Jarvis Studio's take on that. This devlog looks back at the scope of the game, the parts that were hard, the things we cut, and what we learned.

## The scope

On paper, the game is large for a small team:

- **20 chapters** in two parts: a prologue, twelve chapters and an epilogue in Part 1, then eight more chapters in Part 2.
- **19 bosses**, each with its own attacks and a second phase, and most with lines before and after the fight.
- **85 zones** to explore, many with hidden caves and chests, and a hidden zone in most chapters of Part 1.
- **More than 160 kinds of enemy**, from mud demons to thunder sprites.
- **Six languages:** English, Vietnamese, Chinese, Korean, Spanish and Russian.
- **Touch controls** first, because the game is made for iPhone and iPad, held in landscape.

There was only one way to do that much: build tools that do the repetitive work, and spend the human time where players will feel it.

## Hard part one: making 85 zones without drowning

Nobody can hand-place every platform and enemy in 85 zones and still finish. So each zone is described in a level file, and the game builds the playable scene from it: the ground, the platforms, the enemies, the chests and the hidden caves. When a rule changes, for example when we found that some secret caves had no way in, we fix the rule and every zone is rebuilt.

We wrote more about this in [building 85 zones](/news/devlog-building-85-zones/).

## Hard part two: enemies that read well on a phone

A phone screen is small, and a thumb is slower than a mouse. So we set a rule early: **every attack warns you first**. An enemy's wind-up lasts at least 0.45 seconds and a boss's at least 0.6 seconds, with a glint or a mark on the ground. Then, after the attack, the enemy is open for a moment and takes double damage.

To build so many enemies, each one is a set of numbers on top of one of eleven behaviour types: soldier, charger, flyer, shield, ambusher, caster and so on. A new enemy is a new row in a table, not new code. Our [enemy guide](/news/enemy-guide-sea-demons/) shows how those types play.

## Hard part three: fitting it in your pocket

Pixel art looks small, but hundreds of animations and painted backgrounds add up. One early build for iOS was 1.2 GB. Careful texture compression and removing duplicate frames brought it down to about 705 MB, with very little visible change. The full story is in [making the app smaller](/news/devlog-smaller-app-size/).

Battery matters too. The game draws at 1080p at most, since the art is made for a smaller screen. The pause menu and the title screen run at 30 frames per second, play runs at 60, and a **Battery saver** setting caps everything at 30.

## What we cut, and why

Not every idea survived.

- **The parry.** Nezha once had a parry. We removed it, and its button now belongs to **Team Strike** with Ao Bing. The dash, with its perfect dodge, is your defence.
- **A closer camera.** Our first camera showed the hero at almost a third of the screen height. After the first play-test it felt too close, so we zoomed out until Nezha takes about a fifth and more of each zone fits on screen.
- **An analytics package.** We removed it before launch. The game needs no account and no connection, and your saves stay on your device.

## What testing taught us

Some lessons only came once the game was played from start to end:

- **Fights ended too soon.** Rare elite enemies fell too fast, so they got much more health. Boss difficulty went up twice in testing, and later bosses got a large boost in health, so each fight lasts long enough to learn.
- **New players did not know the controls.** So version 1.0.1 added **beginner hints**: a short tip and a pointing hand the first time something matters, which you can turn off in Settings.

We also built a test bot that plays the whole of Part 1, from the prologue to the epilogue and through 13 boss fights, to catch anything that breaks between versions.

## Making an indie mobile game: what we would tell another studio

- **Write your rules down.** We keep a log of every big decision with the date and the reason. It saves arguments with your past self.
- **Make tools before content.** A level builder, a table of enemies and a list of translated lines meant that one change could reach the whole game.
- **Pick a platform and respect it.** Touch controls, a landscape screen, battery and app size shaped the game from day one.
- **Keep the story simple at its core.** Ours fits in one line: "I decide who I am."

## Where it stands now

The game is out on the App Store for iPhone and iPad, with the prologue and chapters 1 to 3 free, and one purchase for the rest. We keep fixing and polishing it with each update.

Our devlog on [designing the touch controls](/news/designing-touch-controls/) tells another part of the story. The free chapters are waiting on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262).
