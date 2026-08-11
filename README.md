# UI/UX Case Study Portfolio

**[Live Demo →](https://kiara-vong.github.io/portfolio/)**

A portfolio site turning UX research and design work into full case studies — each one walks through the problem, the process, and the shipped product, not just a final screenshot.

![Homepage](screenshots/home.png)

## Case studies

| Project | What it covers |
|---|---|
| **[A/B Testing](https://kiara-vong.github.io/portfolio/ab-testing/)** | Designed and ran a statistical A/B test comparing two appointment-booking flows, from hypothesis through results |
| **[Development](https://kiara-vong.github.io/portfolio/development/)** | Competitive analysis and UI design for a React movie-discovery app (search, genre filtering, bookmarking) |
| **[The Room](https://kiara-vong.github.io/portfolio/the-room/)** | A tongue-in-cheek website redesign for the cult film *The Room* |
| **[Fonda Wallet](https://kiara-vong.github.io/portfolio/wallet/)** | Mobile app design for a restaurant finance tool — centralized revenue and expense management for owners |

![Case study page](screenshots/case-study.png)

## Notes on the build

This is intentionally framework-free — plain HTML/CSS/JS, no React, no build step for the *shipped* site, so it loads fast and deploys straight from GitHub Pages with no pipeline. The tradeoff with multiple static pages is that shared markup (nav, footer, the about-me section) can drift out of sync if it's hand-edited in five places at once.

`build.js` + `partials/` solve that: the nav, footer, and about-me card live once each as partials, and `pages/*.html` reference them with `<!-- INCLUDE: ... -->` markers. Running `node build.js` assembles everything back into the plain static HTML files that actually get deployed — so the *output* stays framework-free while the *source* doesn't require editing five files for one text change.

## Tech stack

- Plain **HTML / CSS / JavaScript** — no framework
- **jQuery**, for a few interaction flourishes (smooth scroll, nav toggle)
- Deployed via **GitHub Pages**, directly from `main`

## Run it locally

Just serve the directory — no build step to view the site:

```bash
npx serve .
```

To edit shared content (nav, footer, about-me), edit the relevant file in `partials/`, then rebuild the static pages:

```bash
node build.js
```
