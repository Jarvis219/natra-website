---
title: 'Devlog: pixel art animation on a phone screen'
description: 'How pixel art animation makes Nezha readable on a phone: key poses, frame timing in milliseconds, hit stop, screen shake, and the settings that turn them down.'
date: 2027-02-17
category: devlog
cover: /assets/img/shot-skill-ring-toss.webp
ogImage: /og/news-devlog-animating-nezha.jpg
coverAlt: 'Nezha lands a blow on a crab demon on a harbour street at sunset, with a gold impact burst and the damage numbers 15 and 30 above it, while a shrimp soldier walks in from the right'
---

On a phone, Nezha is roughly the height of your thumbnail. He takes up about a fifth of the screen from top to bottom, and at that size he has to swing a spear, throw a ring, dash through a trident and still be readable by someone playing on a bus. This devlog is about the pixel art animation that makes that work in **Nezha: Defy Fate**: the poses, the timing, the tiny freezes, and the switches that let you turn the drama down.

## Key poses first, frames second

Nezha has more than a hundred animations, and most of them are short. A basic spear swing is six frames. The Heavy strike is four. The dash is four.

That is on purpose. At thumbnail size, extra in-between frames turn into mush. What reads is a strong pose held for long enough to see. So every move is built from the same three key poses:

- **The wind-up.** The body pulls back from where the blow will go.
- **The contact.** The spear is fully out, the arm is straight, the line is as long as it will ever be.
- **The follow-through.** The weight carries past and settles.

## Pixel art animation is mostly timing

Here is the detail most players never see: no two frames last the same time. Every frame of every animation has its own length, set in milliseconds.

Take the first swing of the basic combo. Its six frames last 80, 60, 60, 70, 90 and 90 milliseconds. The fast frames are in the middle, where the spear travels. The slow ones are at the end, where it settles. The whole swing is under half a second, and the first hit lands 0.14 seconds after you press the button.

The **Heavy strike** is timed the other way round. It has only four frames: 120, 220, 90 and 150 milliseconds. The second frame, the wind-up, is the longest in the move. You watch Nezha load the blow for nearly a quarter of a second, and then it lands in a frame less than half that long. Slow in, fast out: that contrast is what "heavy" looks like.

The **dash** speeds through its start: 50, 60, 80 and 90 milliseconds. No frame in the whole move set is shorter than that first one, because a dodge that hesitates is no use to anybody.

And when you do nothing at all, the standing animation runs for 24 frames, with a blink on the tenth.

## The hit lands on a drawn frame

Damage in the game is not on a timer. Each attack animation carries a marker on the exact frame where the spear connects, and the game deals the hit when that frame appears. The fourth blow of the combo, the slam, shows this well: Nezha hops on the second frame, and the hit comes on the fifth, at the moment the picture shows the spear coming down. What you see and what the game counts are always the same instant.

The [combo guide](/news/combo-guide/) explains what each of those blows is for.

## Short wind-ups for you, long ones for them

Animation textbooks ask for clear anticipation before every action. On a touch screen we split that rule in two.

**Nezha's wind-ups are short.** When you press Attack, something must happen now. A long, handsome wind-up would feel like lag under your thumb.

**Enemy wind-ups are long.** An ordinary enemy holds its wind-up pose for at least 0.45 seconds and a boss for at least 0.6. That is where the anticipation lives. You read their poses, and they never get to read yours. Our devlog on [boss design](/news/devlog-boss-design/) goes into that side.

## Hit stop: a freeze you feel but do not see

When a blow connects, the whole game stops for a moment. This is hit stop, and it is the cheapest way there is to make a few pixels feel like they have weight.

- An ordinary hit freezes the game for **0.05 seconds**.
- A heavy blow freezes it for **0.09 seconds**.
- A critical hit freezes it for **0.11 seconds**, with a bigger yellow number.

The exceptions took longer to get right than the rule.

- **Multi-hit moves freeze once.** A spin that hits four times would stutter if every hit stopped the game, so only the first one gets the full freeze.
- **The Qiankun Ring does not freeze at all.** It flies and hits by itself while you keep fighting, and it must not interrupt the combo in your hands.
- **Ao Bing's blows do not freeze either**, for the same reason. The rhythm of the fight belongs to the player.

## Screen shake, kept on a short lead

The camera shakes too, in measured doses. Each of Nezha's big moves has its own amount, used once, on its first hit. When Nezha is the one being hit, a heavy blow shakes the screen about twice as hard as a light one, so you know how bad it was without looking at the health bar.

Shake moves the very poses you are trying to read, so the amounts are small and there is a slider.

## The settings that turn it down

Not everyone enjoys a screen that freezes and shakes, and some players should not have flashing in front of them at all. So each of these effects has its own control:

- **Screen shake** and **Hit stop**, under Settings ▸ Gameplay. Both can be lowered or switched off.
- **Reduce flashing**, under Accessibility. White flashes are dimmed and blinking warnings stay steady.
- **Game speed**, also under Accessibility. It slows everything, animations included, down to 70%.

[Settings for iPhone and iPad](/news/best-settings-iphone-ipad/) has suggestions for each screen size.

Press Attack four times in the free Prologue on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262) and watch the last blow: a hop, a pause, and the spear comes down exactly when you feel it.
