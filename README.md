# 🌭 Arcade Korvkiosken

*Hot dogs. High scores. No refunds.*

A tiny retro arcade of browser games. Each game is a single self-contained HTML file. There's no build step and nothing to install.

The whole arcade is in **English and Swedish**. Use the EN | SV switch on any page; the choice is remembered across games. Swedish devices get Swedish automatically, and `?lang=sv` / `?lang=en` in a link picks the language.

## Games

| Game | What it is | Controls |
|------|------------|----------|
| 🐕 [Korv Run](games/korv-run.html) | Help the sausage dog leap over the stones. How far can you get? | Any key, or tap/click to jump. Let go early for a short hop. |
| 🎆 [Fireworks Smash](games/fireworks-smash.html) | Mash the keyboard and light up the sky. | Laptop: any key, or click. Phone: tap anywhere and a firework bursts instantly under your finger. |
| 🎈 [Fork Pop](games/fork-pop.html) | Your cursor is a fork. Pop as many rising balloons as you can in 60 seconds. Golden balloons are worth 5. | Click/tap balloons. |
| 🚜 [Korv Crossing](games/korv-crossing.html) | Hop the sausage dog across farm roads full of tractors. Don't dawdle, the farm keeps moving! | Arrow keys / WASD, or swipe and tap. |
| ✏️ [Letter Doodle](games/letter-doodle.html) | A letter appears; draw it (capital or small). The game recognises your drawing right in the browser. 10 letters per round. | Draw with finger or mouse. ABC/abc toggle, 🔊 to hear the letter, 💡 for a trace hint. |
| ➗ [Math Dash](games/math-dash.html) | Pick +, −, ×, ÷ or a mix and how many questions (5–30), then race the stopwatch. Personal best per setting. | Type the answer (it moves on automatically when it's right). Big number pad on phones. |
| 🌍 [Korv's World Tour](games/korv-world-tour.html) | A geography quiz: find the country shown (flag + name, flag only, or name only; names only on Windows) and Korv the sausage dog runs there. Pick a region, 10 or all countries, English or Swedish names. | Click/tap the country. Scroll or pinch to zoom, drag to pan. |
| 🌳 [Find Korv](games/find-korv.html) | Hide and seek: Korv the sausage dog is hiding behind one of the bushes. Peek behind them to find him; birds, frogs, butterflies and hedgehogs live there too. Made for toddlers: his tail always sticks out of his bush. One more bush each round, up to 6. | Tap/click a bush. Arrow keys pick a bush, Space peeks. |
| 🐾 [Pat Korv](games/pat-korv.html) | A toddler toy: pat Korv's head, stroke his back and rub his tummy. He wags, rolls over and kicks his leg, falls asleep if left alone, and a heart meter fills up for a little party. No score, no losing. | Tap or stroke Korv. Keys: Space pats, ↓ tummy, → strokes. M mutes. |
| 💩 [Poop Patrol](games/poop-patrol.html) | Korv is out for a walk in the park and keeps pooping. Bag it (up to 3 at a time) and take it to a bin; bigger loads score more. If 6 poops are lying around at once, it's too stinky! | Arrow keys / WASD, swipe, or the on-screen d-pad on phones. |
| 🐾 [Sneaky Paws](games/sneaky-paws.html) | Tiptoe up the garden path to Korv. When his ear pops up, freeze! If he catches you moving he barks and you slide back. Faster turns and fake-outs every level. | Hold the screen, Space or → to sneak; let go to freeze. M mutes. |
| 🦴 [Bark Duty](games/bark-duty.html) | The other side of Sneaky Paws: critters sneak in from both sides to steal Korv's bones. Tap a side to bark that way; squirrels and crows need one bark, hedgehogs two, cats three, the raccoon five. Bark at a thief to get the bone back. Lose all 3 bones and it's over. | Tap the left or right half of the screen, or ← / →. M mutes. |
| 🏠 [Kennel Tower](games/kennel-tower.html) | Korv rides in on a dog house carried by balloons; drop it onto the tower. Houses can stick out, but if the weight above any level hangs past its edge, that part topples. Off-centre towers wobble; balance them with the next house. | Tap/click, Space or ↓ to drop. M mutes. |
| 🦴 [Bone Buffet](games/bone-buffet.html) | Korv runs through a meadow full of bones. Move up and down to gobble them; gold bones are worth 5. Chocolate is bad for dogs: eat 3 and it's over. Korv gets longer every 10 bones. | Drag up/down on the screen, or ↑ / ↓ (W / S). M mutes. |

## Play locally

Open `index.html` in a browser. That's it.

## Structure

```
index.html          the arcade landing page (tabs: Korv's Adventures / More Games)
lang.js             shared English/Swedish switch used by every page
games/
  korv-run.html
  fireworks-smash.html
  fork-pop.html
  korv-crossing.html
  letter-doodle.html
  math-dash.html
  korv-world-tour.html
  find-korv.html
  pat-korv.html
  poop-patrol.html
  sneaky-paws.html
  bark-duty.html
  kennel-tower.html
  bone-buffet.html
favicon.svg         the 8-bit sausage tab icon
assets/             pixel-art icons for the game cards
```

## Adding a new game

1. Drop the game's HTML file into `games/`.
2. Add a back link near the top of it: `<a href="../index.html">← Arcade</a>`.
3. Load `../lang.js` and put the game's text in `Lang.init({ en: {...}, sv: {...} })` (see the comment at the top of `lang.js`).
4. Add a 16×16 pixel-art icon to `assets/`.
5. Add a new cabinet card (with English and Swedish descriptions in the homepage dictionary) in `index.html`: under `<main id="korv">` if Korv stars in it, otherwise under `<main id="more">`.

## Hosting

The site is set up for GitHub Pages and served from the `main` branch root. The `.nojekyll` file tells GitHub to serve the files as-is.

## Credits

- Map, country codes and regions in Korv's World Tour: [Natural Earth](https://www.naturalearthdata.com/) (public domain).
- Country names come from the browser's built-in translations, and flags are the device's emoji. Where a device can't show flag emoji (e.g. Windows), the game shows names only.
