---
title: 'Devlog: How We Cut the Mobile Game App Size'
description: 'How we cut the mobile game app size of Nezha: Defy Fate on iOS from about 1.2 GB to about 705 MB, and how the game saves battery with a frame rate cap.'
date: 2027-01-05
category: devlog
cover: /assets/img/backdrop-c16.webp
ogImage: /og/news-devlog-smaller-app-size.jpg
coverAlt: 'Ink painting from the game: a cave mouth glowing with red crystals and one blue crystal in a grey cliff, a roped path climbing toward it under a twisted pine'
---

A big download is a real cost on a phone. Late in development, the iOS build of **Nezha: Defy Fate** weighed about 1.2 GB. Before release we brought it down to about 705 MB, without losing a chapter or redrawing a single picture. This devlog explains, in plain terms, how we cut the mobile game app size, and what the game does to go easy on your battery.

## Measuring the mobile game app size

The first step was to measure. Unity, the engine the game is built in, can list every file in a build and how much room it takes. The answer was clear: almost all of it was pictures.

- **Backgrounds** were the biggest part, about 547 MB for 296 layers. Every area has several painted layers that scroll at different speeds, and the game has 85 areas.
- **Boss and enemy animations** came next, about 132 MB for the bosses and 105 MB for the enemies.
- **The game's code** was 144 MB, and about 66 MB of that was debugging information that players never use.

So the work came down to three jobs: store the pictures more cleverly, stop storing some of them twice, and drop what players do not need.

## Smarter texture compression

Phones have special formats for pictures that the graphics chip can read directly, without unpacking them first. The one we use, ASTC, cuts each picture into small square blocks and stores each block in the same amount of space. Bigger blocks mean a smaller file, but also less fine detail.

The trick was to pick the block size per kind of picture:

- **The farthest background layer** is solid, far away and covered in haze. It uses the largest blocks, which store it at a quarter of the size of the default.
- **The middle and near background layers** use medium blocks. We compared the results side by side with the original and could not see a difference.
- **Bosses and enemies** use a slightly smaller block. We tried the medium size first, but it softened the dark outline around the characters, so we stepped back.
- **Nezha, the townspeople, objects and effects** keep the finest setting. They are small, always in view, and their pixels matter most.

Why not use the largest blocks everywhere? Because they smear soft edges. On a solid far layer nobody notices, but on a layer with see-through parts, the edges went blurry.

## Merging duplicate frames

Animations are made of frames, and many frames repeat: a boss holds a pose for a moment, or a walk cycle comes back to the same step. We found that about 19% of the boss frame area and 8% of the enemy frame area were exact copies of another frame.

Now the build tool compares frames when it packs each character. If two frames are identical, pixel for pixel, it keeps one copy, and both moments in the animation point to it. Nothing changes on screen.

## Using art twice on purpose

The same idea works at a bigger scale. Several places in Part 2 return to places from Part 1, such as the Li manor, the storm harbour and the stone steles near Kunlun. Instead of copying those backgrounds and tiles, the Part 2 areas borrow them from Part 1 and only add the layers that are new. The harbour of Chapter 13, for example, gets a new layer with the dragon fleet, and reuses the rest. Our [devlog on building 85 zones](/news/devlog-building-85-zones/) tells more about how the areas are put together.

## Two smaller jobs

- **Debug symbols out.** The code no longer ships with its debugging information. It is kept on our side for crash reports.
- **Lighter sound effects.** Sound effects are stored in a compressed format and loaded ahead of time, which made them about 3.5 times smaller in memory and on disk, and removed a small stutter the first time a sound played.

The new texture settings, the merged frames and the stripped debugging information together brought the installed app, measured on an iPad, from about 1.2 GB to about 705 MB. The size the App Store lists can be different, because it depends on your device and grows a little as updates add content.

## Going easy on your battery

A smaller app is one half. The other is not working the phone harder than needed.

- **A resolution cap.** Many phones have screens far sharper than the game's art, which is made for 1280 by 720 pixels. The game draws at most 1080 lines from top to bottom, which saves power and heat. The extra sharpness would add nothing the art can show.
- **30 frames per second when nothing moves fast.** The pause menu and the title screen run at 30 frames per second. Play runs at 60.
- **Battery saver.** Under Settings, Gameplay, you can turn on **Battery saver (30 FPS)**. The whole game then runs at 30 frames per second. It is a 2D game, so it still plays well, and the phone stays cooler on long sessions.
- **Sleeping enemies.** Enemies far from the camera go to sleep and wake up when you come back, so the phone is not busy with fights you cannot see.

For more on choosing the right options, see our post on the [best settings for iPhone and iPad](/news/best-settings-iphone-ipad/).

## What we learned

Measure first. We could have guessed at sound or code, but the list showed that pictures were nearly everything. The second lesson was to compare every change against the original by eye. Compression that looks fine on a background can ruin a character outline.

Nezha: Defy Fate is on the [App Store](https://apps.apple.com/us/app/nezha-defy-fate/id6844444262) for iPhone and iPad, and the prologue and first three chapters are free. Questions about devices are answered on the [support](/support/) page.
