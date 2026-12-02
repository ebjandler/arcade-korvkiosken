# 🌭 Arcade Korvkiosken

*Hot dogs. High scores. No refunds.*

A tiny retro arcade of browser games. Each game is a single self-contained HTML file. There's no build step and nothing to install.

## Games

| Game | What it is | Controls |
|------|------------|----------|
| 🐕 [Korv Run](games/korv-run.html) | Help the sausage dog leap over the stones. How far can you get? | Any key, or tap/click to jump. Let go early for a short hop. |
| 🎆 [Fireworks Smash](games/fireworks-smash.html) | Mash the keyboard and light up the sky. | Laptop: any key, or click. Phone: tap anywhere and a firework bursts instantly under your finger. |
| 🎈 [Fork Pop](games/fork-pop.html) | Your cursor is a fork. Pop as many rising balloons as you can in 60 seconds. Golden balloons are worth 5. | Click/tap balloons. |
| 🚜 [Korv Crossing](games/korv-crossing.html) | Hop the sausage dog across farm roads full of tractors. Don't dawdle, the farm keeps moving! | Arrow keys / WASD, or swipe and tap. |

## Play locally

Open `index.html` in a browser. That's it.

## Structure

```
index.html          the arcade landing page
games/
  korv-run.html
  fireworks-smash.html
  fork-pop.html
  korv-crossing.html
favicon.svg         the 8-bit sausage tab icon
assets/             pixel-art icons for the game cards
```

## Adding a new game

1. Drop the game's HTML file into `games/`.
2. Add a back link near the top of it: `<a href="../index.html">← Arcade</a>`.
3. Add a 16×16 pixel-art icon to `assets/`.
4. Add a new cabinet card to the `<main class="games">` section in `index.html`.

## Hosting

The site is set up for GitHub Pages and served from the `main` branch root. The `.nojekyll` file tells GitHub to serve the files as-is.
