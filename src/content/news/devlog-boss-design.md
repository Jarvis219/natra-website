---
title: 'Devlog: boss design rules for 19 bosses'
description: 'The boss design rules behind all 19 bosses of Nezha: Defy Fate: six kinds of attack, a fixed order, acted wind-ups, recovery windows and phase two.'
date: 2027-02-18
category: devlog
cover: /assets/img/shot-boss-c12-tribulation-intro.webp
ogImage: /og/news-devlog-boss-design.jpg
coverAlt: 'Nezha crouches with his spear in a ruined purple gateway while a dark storm vortex with a white eye turns in the sky beside him, under a CHAPTER BOSS title card for the Heavenly Tribulation'
---

Every one of the 19 bosses in **Nezha: Defy Fate** is built from the same six kinds of attack. A stone guardian, a schemer with a sleeve full of talismans, a storm with an eye in it: under the skin, each of them picks from one short list and obeys one set of rules. This devlog lays out those boss design rules and why we chose them.

## Boss design on a phone starts with a promise

The promise is that nothing hits you without warning. A thumb on glass is slower than a finger on a key, and a phone screen is small, so every boss attack begins with a wind-up of at least 0.6 seconds.

[Boss fight tips](/news/boss-fight-tips/) gives the player's side of these rules. This is the builder's side.

## Six kinds of attack

Each boss has a list of moves, and every move is one of six kinds.

- **Blow.** A heavy strike straight in front of the boss.
- **Slam.** A hit on the ground that sends a shockwave out around the boss's feet.
- **Charge.** The whole body rushes across the arena.
- **Shot.** One or more projectiles.
- **Ground burst.** While the boss winds up, warning marks appear on the ground where you are standing. Then they go off.
- **Summon.** Helpers arrive, up to a limit. While the limit is reached, the boss skips this move.

The same six become falling rock for the Stone Guardian of Chapter 1, roots and leaves for the Vengeful Ancient Tree, water for the Sea Yaksha, exploding talismans for Shen Gongbao, and lightning for the Heavenly Tribulation.

This is what makes 19 bosses possible for a small studio, and what makes them learnable. What changes from fight to fight is the mix, the speed and the shape.

## A fixed order, with one exception

A boss does not roll dice. It goes through its list from top to bottom and starts again.

The one exception is distance. If the next move is a Blow or a Slam and you are too far away for it to reach, the boss skips it and takes the next move that can.

That choice gives you two things.

- **A fight you can learn.** After two rounds of the list you know what comes next.
- **Where you stand is a decision.** Stay close and you get the full list, heavy blows included. Back off and you trade them for shots and ground bursts.

## The wind-up is acted, not just timed

The boss has to look as if it is about to do something, so each kind of move has its own body language.

- Before a close-range attack, the boss **leans back and squashes down**, like a spring being pressed.
- Before a spell-like attack, such as a ground burst, it **rises and swells**.
- In the last part of every wind-up, the body **trembles**.

Two smaller rules keep this fair. A boss fixes the way it faces just before the wind-up, so if you slip behind it during the wind-up, the blow goes where you were. And it does not spin round the instant you jump over its head: you have to stay behind it for about a fifth of a second first. Without that, a boss twitches left and right under a jumping player and its poses become impossible to read.

Our devlog on [animating Nezha](/news/devlog-animating-nezha/) explains why the hero's own wind-ups are kept short while the bosses' are long.

## The recovery window pays you for the risk

After every attack, the boss slumps forward and pants. For that moment it takes extra damage.

The window is not always the same length. After a Shot or a Summon it is only half as long. A projectile from across the arena or a pair of helpers puts you in less danger than a trident in the face, so it buys you less. The moves that scare you most are the ones that pay best.

## Why light hits do not interrupt

On a touch screen, the easiest thing to do is hammer the Attack button. If light hits made a boss flinch, hammering would win every fight, and no one would ever look at a wind-up.

So light hits do damage and nothing else. Two things do interrupt a boss:

- **A heavy blow** makes it flinch. That is why the Heavy strike is the first move the game hands you, as the reward for finishing the Prologue.
- **The guard bar**, the pale bar under its health. Every hit wears it down. When it breaks, the boss is stunned and open.

## Phase two at the white mark

Every boss changes at half health, at the white mark on its bar.

1. The boss plays a change animation. It cannot be hurt while it plays, so nothing is wasted if you stop and watch.
2. The moves reserved for phase two join the list.
3. The gaps between attacks shrink by about a third.

The wind-up does not shrink. During testing we made the bosses tougher more than once, but the 0.6 seconds of warning was never touched.

## The arena and the first words

A few rules sit around the fight itself.

- **The arena is flat.** It is the last stretch of the chapter's final area, levelled when the area is built, with no ordinary enemies and nothing to trip on.
- **The talking happens once.** The first time you walk in, Nezha and the boss trade a few lines. Come back after a Game Over and the fight starts at once.

We check all of this with a scripted player that can be sent to fight any boss: [the bot that tests the game](/news/devlog-test-bot/) has a devlog of its own.

The first boss built on these rules is at the end of the free Prologue on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262). See how many of the six kinds you can name before it falls.
