# Phosphor Badges

**193 badge symbols for chat apps and websites. Free for everything: public domain, under the Unlicense and CC0 (pick either).**

These are the badges used by [Phosphor](https://phosphor.radii-office.com), a chat app. Every badge is one symbol filled with a glossy **Reflection Shine** look: a flat white shine over the top half, the plain color below it, a bright tint rising from the bottom, and a dark outline of the same color. The colors come from the Poolside palettes: cool cyans and blues (Cyan, Chlorine, Lagoon, Ice, Splash, Blue, High Dive, Deep Lane, Aqua, Deep Dive) and warm shades (Orange, Lido, Sunburn, Marmalade, Yellow, Mango, Orangeade, Creamsicle, Lemon, Apricot). Every badge's color name is in `badges.json` (`colorName`).

* `svg/` has one finished file per badge (`moderator.svg`, `nightowl.svg`, ...), drawn on a 24 unit grid and ready to use at any size.
* `badges.json` lists every badge: `id`, `name`, `description`, `group`, `color`, the Radiivam `icon` it is drawn from, and its `shapes` (path data).
* `index.html` is a gallery with search (open it next to `badges.json`, over a local web server).
* `badge-set.js` is the same data for a browser (`window.PHBG_SET`) and `ids.js` is the list of ids for a server.

## The groups

Team, Community, Creators, Achievements, Streaks and time, Social, Explorers, Interests, Nature and seasons, Tech, Phosphor firsts and Events.

## Use them

```html
<img src="svg/verified.svg" width="32" height="32" alt="Verified">
```

To make your own colors, run `node build.mjs` after changing `COLORS` at the top of `build.mjs`, or edit the three color stops in a file by hand.

## Important and less important badges

`badges.json` marks the badges of the Team group as `important` (verified, admin, staff and so on). Phosphor shows those in color next to a name and draws every other badge in gray inside a "..." menu. The SVG files here keep the full colors for all 193.

## Rebuild

`node build.mjs` writes `svg/`, `badges.json`, `badge-set.js`, `ids.js` and `icons.json` from `source.mjs` (the list of badges) and the Radiivam icons (`icons.json`, outline icons drawn from scratch, also public domain).

## License

Public domain. Use it under the [Unlicense](LICENSE) or [CC0 1.0](LICENSE-CC0.txt), whichever you like. No credit needed.

## Two licenses, your choice

This work is dedicated to the public domain. Use it under the **Unlicense** (the `LICENSE` file) or **CC0 1.0 Universal** (`LICENSE-CC0.txt`), whichever you like. You can copy it, change it, sell it and share it with no credit and no conditions.
