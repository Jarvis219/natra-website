---
title: 'Devlog: the game testing bot behind Nezha'
description: 'Meet the game testing bot of Nezha: Defy Fate: a scripted player that runs every zone, fights every boss, and once lost to a boss through its own bug.'
date: 2027-02-19
category: devlog
cover: /assets/img/shot-c03-cave.webp
ogImage: /og/news-devlog-test-bot.jpg
coverAlt: 'Nezha stands by a Travel prompt in a green sea cave with coral, a waterfall and old carts, under the words Discovered: Tidal Cave'
---

Our most loyal player has never enjoyed a single minute of **Nezha: Defy Fate**. It runs east, jumps when it meets a wall, hits whatever is in the way, and writes down everything that goes wrong. It is a game testing bot, and it has probably walked through the Prologue more often than any human ever will. This devlog is about what it does, what it has caught, and the day it reported a boss as unbeatable when the bug was in the bot.

## Why a small studio needs a game testing bot

The game has 20 chapters, 85 zones and 19 bosses, in six languages. A small studio cannot replay all of that by hand each time one number changes.

So we wrote a player that never gets bored.

## A third pair of hands on the same controls

The game takes its input from two places: the keyboard and the touch screen. The bot is a third source on the same line. It does not reach inside the game and move Nezha about. It presses Jump, Attack and Dash exactly as you do, and the game cannot tell the difference. That way it tests the game as it is actually played.

While it runs, it does three things:

- It **writes down the state of the game** twice a second.
- It **collects every warning and error** the game produces.
- It **takes screenshots** at the moments that matter, so a human can look afterwards.

The bot is never part of the game you download.

## Short runs: one question each

Most of the bot's work is short runs, each built to answer a single question. There are about forty of them. Some examples:

- **Can you open a chest while flying?** For a while you could not: the Use button only worked on the ground. After the fix, one run takes off on the Wind Fire Wheels, flies to a chest and opens it, every time, so the bug cannot quietly return.
- **Does buying the full game work?** One run uses a pretend shop. It gets stopped at Chapter 4, buys, walks in, and checks that a restore works. The pretend shop can also be told to fail or to cancel.

Any run can be played in any of the six languages. That is how we went through 32 screens in Russian, which has the longest words, at the shape of a tall phone, and found the labels that did not fit. A separate check caught something a player would have noticed at once: after a round of translation edits, 49 Chinese characters and 24 Korean syllables were missing from the game's fonts. Missing characters show up as blanks or empty boxes. Our [six languages devlog](/news/six-languages-devlog/) has more on that work.

## The long run: east, from the Prologue

The big one is the play run. The bot starts at the Prologue and plays the chapters in order. It runs east through every zone, jumps walls and gaps, fights whatever blocks the road, taps through the dialogue, fights the chapter boss, closes the summary and loads the next chapter with the skills a real player would have by then.

For every zone it logs the time taken, lotuses lost, damage taken, and the places where it got stuck, with screenshots.

"Stuck" needs care. If the bot makes no progress east for a while, it marks the spot. After twenty seconds it is lifted past the obstacle and carries on, so that one bad ledge does not hide the rest of the chapter. The note in our own code is blunt about what that means: a stuck spot is a lead to look at, not proof. Sometimes the level is broken. Sometimes the bot is just bad at platforming.

There is also a sightseeing run. It loads every zone and takes five screenshots across each one, and then a person looks through all of them for a floating tree or a wall of the wrong colour. More on how those zones are made is in [building 85 zones](/news/devlog-building-85-zones/).

## The day the bot was the bug

The bot can also be sent straight to any boss. One day the Chapter 19 run came back with the boss still standing after two and a half minutes.

The boss was fine. The bot pressed Attack without pause, even from sixteen tiles away. Attacking roots Nezha to the spot, so it never closed the distance. It stood at the far end of the arena, stabbing the air, while the boss knocked it backwards with long-range attacks for the whole fight. The fix was one rule: when the boss is more than four tiles away, run, do not swing.

The bot is a tool with bugs of its own. For a long time it could not hurt the storm eye in Chapter 12, because it stood on the ground and never learned to fly up to it. And for a while the test tool reported "success" even when a check inside it had failed, which is the most embarrassing bug a test can have.

## What the bot cannot tell us

It cannot tell us whether a fight is fun. In a boss fight it stands and swings without dodging, and left to itself it does not spend spirit jade in Training, so when it loses to a boss, that says very little about whether you will. Whether a wind-up reads clearly, whether a jump feels right, whether a chapter drags: those need thumbs and opinions. Our devlog on [boss design](/news/devlog-boss-design/) covers what play-testing changed.

What the bot gives us is the freedom to change things. We can retune a jump or rebuild every zone and find out quickly whether the road east still goes all the way.

The bot has walked the free chapters more often than anyone: they are on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262), and you will have a better time on that road than it ever did.
