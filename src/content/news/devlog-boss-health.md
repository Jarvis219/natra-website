---
title: 'Devlog: the day we gave every boss five times the health'
description: 'Bosses fell before you could learn them. How we rebalanced Nezha: Defy Fate with more boss health, slower skills and a new stat called Lifesteal.'
date: 2027-05-28
category: devlog
cover: /assets/img/blog/dev-health.webp
ogImage: /og/news-devlog-boss-health.jpg
coverAlt: 'Nezha bursts into flame in front of a huge ice dragon that has lost only a sliver of its health'
---

You walk into a boss arena, press every skill button that is lit, and walk out again. The boss has six attacks, and you have seen two of them. For a while, that was a perfectly good way to play Nezha: Defy Fate, and it was our fault.

On 3 December 2026 we multiplied the health of every chapter boss by **five**. This is the story of why we chose such a rude number, and why it would have been terrible on its own.

## The real problem was not health

Our first thought was the obvious one: the bosses are too weak. But look at how such a fight is played. Nobody dodges, nobody uses the combo, and nobody waits for an opening. You press the strongest buttons as soon as they light up, stand around for three seconds and press them again.

That is not the player's mistake. If the best way to play is boring, the *game* has made the mistake. Our skills came back so quickly that the spear, with its ten carefully animated blows, was something you used while you waited.

So there were two problems:

1. Fights were **too short** to learn anything.
2. Skills were **too frequent** to mean anything.

## Change one: skills wait longer

Every skill except the dash and Demon Form got a cooldown **1.75 times** as long. The Heavy strike went from 3 seconds to a little over 5, the Qiankun Ring from 2.5 to a little over 4, the Fire-Tipped Spear from 4.5 to almost 8, and Team Strike from 12 to 21.

That sounds like taking something away, and for ten minutes it feels like it. Then something nice happens. Between two skills there is now room for a full combo. The ring becomes a decision. And when Ao Bing appears, it is an event again.

## Change two: five times the health

With slower skills, bosses would already have lasted longer. It was not enough. To learn a boss you have to see its list of attacks **at least twice** before half health, and then the longer list of phase two twice as well.

At five times the health, a normal fight has room for everything the boss can do. You can make a mistake, understand it, and be there when the same attack comes round again. In a game where [bosses follow a fixed order](/news/devlog-boss-design/), that second time is the whole pleasure.

We did **not** touch the wind-up. Every boss attack still announces itself for at least 0.6 seconds. A longer fight is fine. An unfair one is not.

## Change three: something for the long road

A fight that is five times as long has a side effect: you will get hit more often in total, even if you play well. A careful player could now lose slowly, by a thousand cuts, and feel cheated.

The answer was a sixth stat in Training: **Lifesteal**. Each level gives back 2% of the damage you do. It is a small number, and it was chosen with care:

- It rewards **attacking**, which is what we want you to do.
- It does nothing against **one big mistake**. You still have to dodge.
- It is worth more in **long** fights, so it grew together with the health.

It arrived on the same day as the bigger health bars. We do not think that either of them would work without the other. How to build around it is in [training builds](/news/training-builds/).

## Who checks this?

Partly we do, partly a [bot that plays the game](/news/devlog-test-bot/). After the change the bot was sent to the bosses with a trained Nezha and up to ten minutes on the clock. It does not dodge well and has no opinions about fun, but it tells you honestly whether a fight can be *finished*, and how long it takes.

What it cannot tell you is whether you lean forward in the second phase. For that you need people.

## What we took away from it

- **When a fight is too easy, look at the player's hands first**, not at the boss's health.
- **Change things in pairs.** Taking something away and giving something back belong in the same version.
- **Do not touch the warning.** You can make a boss tougher in a hundred ways. Shortening the wind-up is the one that costs you trust.
- **A big number is not brave.** Five sounds wild. It was simply how long it takes to learn six moves.

If you find a boss too long, choose **Story** for your slot, train the Heavy strike, and read the [boss fight tips](/news/boss-fight-tips/). If you find it too short, **Defy Heaven** is waiting.

You can judge for yourself: the first bosses are in the prologue and chapters 1 to 3, which are free on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262).
