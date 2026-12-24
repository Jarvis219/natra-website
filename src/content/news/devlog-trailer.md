---
title: 'Devlog: a trailer where every fight is real'
description: 'How we made the Nezha: Defy Fate trailer from real gameplay: a script that plays the game at 60 frames, story paintings in 3D, and a first cut we threw away.'
date: 2027-06-23
category: devlog
cover: /assets/img/blog/dev-trailer.webp
ogImage: /og/news-devlog-trailer.jpg
coverAlt: 'A stone giant with a golden crest stands in the rain, a 3D story shot from the trailer'
---

The first version of our trailer had good light, good timing and one small problem. In almost every shot, Nezha was heroically hitting **nothing**. The spear flew, the fire blazed, and the enemy stood one metre further to the right and watched. We had made a very handsome film of a boy fighting the air.

This is how the second version came about, and what a small studio needs in order to film its own game.

## Rule one: everything is the game

We decided early that every fight in the trailer had to be the **actual game**, running, on the same engine that is on your phone. The story scenes between the fights are different: those are our own paintings, moved in 3D.

There are honest limits to that sentence, and we would like to name them. While we film, Nezha's health is topped up and all skills are unlocked, because nobody wants to stop a shot to look for a lamp. The camera and the menus are arranged for the picture. We also set the health of the enemies so that a move can be seen to its end, begin some finishing blows with the boss almost beaten, and slow the last hit down. But the enemies are the real ones, the hits are the real hits, and what you see Nezha do you can do too.

## A driver instead of an actor

Filming a game with your hands is hard. You need the same fight five times, and the fifth time you sneeze.

So we wrote a **film driver**. It is a relative of our [test bot](/news/devlog-test-bot/), but the bot wants to finish and the driver wants to look good. It gets a shot list: go to this zone, place these enemies, wait half a second, jump, throw the ring, dash, heavy strike. The game then runs frame by frame and saves each one, so that the result is a perfectly smooth **60 frames per second**, no matter how long the computer needs.

The driver does what it is told, and that was our problem. In the first version we had told it *when* to strike, and not *where the enemy was*.

## The second version: blows that land

For the new shots the driver first has to find its opponent, walk into reach, and only then begin. We also wrote down for each shot which frame the hit lands on. In the edit, the cut or the sound then sits exactly there.

And we made a list. The game has six skills, the wheels, a launcher, a diving smash, a combo and a friend made of ice. In the first version you saw about half of them. In the second one, every move had to appear **once, clearly, against someone who deserves it.**

You cannot believe how much better a trailer gets when people get hit in it.

## The story part

A trailer that only fights says nothing about *who* is fighting. The game tells its story in **ink paintings**, and a painting does not move. If you simply zoom in on it for four seconds, it looks like a holiday slide show.

We cut the paintings into layers, foreground, figure, mountains, sky, and set them up one behind the other in a small 3D space. The camera then moves *through* the picture. Sparks and mist lie between the layers. It is an old trick, invented for cartoons long before computers, and it still works.

The words are few. We kept what the game says about itself, down to the sentence at its core: “I decide who I am.”

## Sound

Most of the work went into something you do not see. The hits in the video are the game's own sounds. Under them lies music which breathes with the cuts: quiet for the paintings, drums for the fights, and one sudden moment of silence.

Silence is the cheapest effect there is, and one of the best.

## More than one video

Once the driver could play, it was a pity to send it home. So we let it film other things as well: short clips about the moves, about bosses, and about what you should know before you start. Some of them are on our [media page](/media/). If you would rather read than watch, the same knowledge is in the [combo guide](/news/combo-guide/) and in the [boss fight tips](/news/boss-fight-tips/).

## For others who are about to do this

1. **Watch it without sound first.** Do the blows land? If not, nothing else matters.
2. **Write the list of what must be seen**, and tick it off.
3. **Put the best shot in the first three seconds.** People on a phone decide with their thumb.
4. **Say what is real.** Players find out anyway.
5. **Throw the first version away.** It has taught you what it could.

Of course the best trailer is the one in which *you* press the buttons. The prologue and chapters 1 to 3 are free on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262), and we promise there is always somebody there to hit.
