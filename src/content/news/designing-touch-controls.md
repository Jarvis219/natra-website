---
title: 'Devlog: Designing the Touch Controls'
description: 'How the touch controls of Nezha: Defy Fate work: a floating stick, a lotus button arc, skill buttons that appear as you unlock them, and phone-sized details.'
date: 2026-12-17
category: devlog
cover: /assets/img/ui-en-training.webp
coverAlt: 'The Training screen in English: Nezha with his spear on the left, six Body upgrades with Upgrade buttons on the right'
ogImage: /og/news-designing-touch-controls.jpg
---

Nezha: Defy Fate is a fast action game made for phones and tablets first. This devlog explains how its touch controls work and why they are laid out the way they are.

## Touch controls for two thumbs

The game runs in landscape only. Your thumbs rest on the two lower corners of the screen, so that is where the controls are.

- **Left thumb: movement.** The stick floats. Touch anywhere in the lower left part of the screen (about 42% of its width and 78% of its height) and the stick appears under your thumb. You do not have to find a fixed circle.
- **Right thumb: everything else.** The big Attack button sits in the bottom right corner. Jump, Dash and Team Strike form an inner arc around it. The skills and the Wind Fire Wheels form an outer arc further out.

Attack is the button you press most, so every other button is a short thumb slide away from it.

## A stick that acts like keys

The stick reads direction in steps, like arrow keys. A small push left or right is enough to run. Up and down need a firmer push. The reason is combat: down + attack is a different move, a heavy blow that breaks guards. With a firmer threshold, a thumb that tilts a little while you run does not change your attack by accident.

## Buttons appear when you earn them

A skill you have not unlocked yet has no button. When the story gives you a new move, its button joins the outer arc. The buttons sit side by side from the left in the order you get them, with no empty gaps. An earlier layout gave every skill a fixed place, and that left holes in the arc for most of Part 1.

The **Use** button follows the same idea. It only appears when you stand next to something you can use, such as a chest, a lever or a person.

## Reading a button at a glance

In a fight there is no time to read labels, so each button shows its state:

- **Colour shows the kind of move.** Fire for attacks. Gold for the ring, the sash and Use. Jade green for movement: Jump, Dash and the wheels. Blue for Team Strike and Pause. Violet for Demon Form.
- **Cooldowns.** A dark shadow sweeps round the button, with the seconds left written on it. When the move is ready again, the button flashes.
- **Refused moves.** If a move cannot start, its button shakes red for a moment.
- **Moves that do not work right now** go dark. For example, ground skills go dark while you cling to a wall or a ledge.
- **Energy.** Demon Form and the Wind Fire Wheels both run on the flame bar, so their buttons have a ring that fills with your energy.

A pressed button also sinks, glows and sends out a small ripple.

## Details for phones

- **Size.** On a phone, the whole group of buttons on the right is drawn 15% bigger than on a tablet. The layout scales with the screen height, so without this step the buttons would look much smaller on a phone.
- **Quick taps.** How high you jump depends on how long you hold Jump. A very quick tap is counted as a hold of at least 0.18 seconds, so it still gives a useful jump. Holding longer gives a higher jump.
- **Notches and rounded corners.** The buttons stay inside the screen's safe area, clear of camera cutouts and rounded corners.
- **Leaving the app.** If you switch to another app during play, the game saves and opens the pause menu. When you come back, nothing hits you before you are ready.

## Menus and dialogue

Menu buttons, save slots and dialogue answers have touch areas about 44 points tall. Tap a button to choose it, drag a slider to set it, and tap the **Back** button at the bottom of the screen to go back. Tap the dialogue box to continue. The Training screen in the picture above follows the same rules, with a large Upgrade button on every row.

## Your choice in Settings

Under **Settings ▸ Gameplay ▸ Touch controls** you can choose Auto, ON or OFF. Auto is the default and shows the buttons on phones and tablets. While touch controls are on, the keyboard skill bar is hidden. Every move also has a key.

## Not in the game yet

You cannot move, resize or fade the buttons yet, and there is no vibration feedback.

The [guide](/guide/) shows the touch screen with every button labelled. For your first minutes in the game, read the [beginner's guide](/news/nezha-game-beginners-guide/).
