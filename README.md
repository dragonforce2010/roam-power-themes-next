# Roam Power Themes 2.0

**Give your graph a new look in one click. Hover over any of 33 themes, light or dark, and your own notes change instantly. Then tune colors and fonts, or style text from a toolbar.**

![Roam Power Themes 2.0](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/market.gif)

- 🎨 **Try before you pick.** Hover to preview on your own notes, click to keep.
- 🌗 **Light by day, dark by night.** Auto follows your system.
- 🖍️ **Color your words.** Select text, and a formatting toolbar appears.

> **A new extension.** Power Themes 2.0 is a ground-up rewrite published as its own Roam Depot extension. It does not share settings with the original *Roam Power Themes*, and if both are enabled it pauses itself and offers to switch the old one off.

![Power Themes 2.0: the same page in Glass (light) and Tokyo Night (dark)](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/hero.webp)

**▶ Watch the 2-minute walkthrough on YouTube:** [https://youtu.be/9y3LiSvppjI](https://youtu.be/9y3LiSvppjI)

[![Power Themes 2.0 walkthrough video](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/video-thumbnail.webp)](https://youtu.be/9y3LiSvppjI)

[简体中文说明](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/README.zh-CN.md)

## Why Power Themes 2.0

- **33 theme families, 66 variants.** Every theme has a light and a dark side, and every text color is checked against its background for WCAG contrast (body text ≥ 4.5:1).
- **Auto / Light / Dark in one click.** Auto follows your system; your choice is remembered.
- **Theme gallery with live preview.** Hover a card and your own notes change instantly; click to keep it. Search, filter by collection, star favorites.
- **Customize any theme.** Accent, link, heading, tag and highlight colors in matching light/dark shades, fonts, text size, line height, page width and corners. Reset per group.
- **Text formatting toolbar.** Select words while editing to set color, background, size, weight, font or underline — saved as plain Roam markup.
- **Optional modules.** Focus mode, rainbow indent guides, heading accents, card references, comfortable tables, Chinese typography, reduce motion. Off by default, zero cost when off.
- **Plays nicely with other theme extensions.** If Roam Studio or the original Roam Power Themes is running, Power Themes 2.0 pauses itself instead of mixing styles, and lets you switch with one click.
- **English and 简体中文** interface.
- **Light-weight and tidy.** ~100 KB, uses Roam's own Blueprint UI, and removes every style and element when disabled.

## Install

1. In Roam, open **Roam Depot** from the left sidebar.
2. Search for **Roam Power Themes 2.0** and click **Install**.
3. Click the theme button in the top bar (next to search) to pick a theme.

## Using it

### Switch appearance

![Auto, Light and Dark from the top bar](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/appearance.gif)

The first top-bar button cycles **Auto → Light → Dark**. The second opens a menu with recent themes, the gallery, customization and import/export. All of it is also in the command palette (`Power Themes: …`).

### Browse and preview themes

![Theme gallery with live preview](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/gallery.gif)

### Make a theme yours

![Customize colors and typography](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/customize.gif)

Everything you change is layered over the current theme, so switching themes keeps your tweaks. Colors come in light/dark pairs; you can also type your own, e.g. `#0b5cd5 / #82b4ff`. A warning appears if a color would be hard to read.

### Format text without remembering syntax

![Formatting toolbar](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/format-toolbar.gif)

Select text while editing a block and the toolbar appears: **bold**, *italic*, ~~strike~~, highlight, `code`, text color, background, size, weight, font, underline and clear. Styles are stored as ordinary Roam markup:

```
^^consistent steps^^#[[rpt:c=violet;b=yellow;w=7;s=lg;]]
```

The tag is hidden and styles the highlight right before it. Without the extension your text simply shows as a highlight followed by a tag — nothing is lost.

Roam creates a page for every tag, so trying several styles leaves a few empty `rpt:` pages behind. Run **Power Themes 2.0: Remove unused style tags** from the command palette to see the ones no block uses; they are deleted only after you confirm.

### Modules

![Optional modules](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/modules.gif)

### Using Roam Studio too?

![Power Themes pauses while Roam Studio is active](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/roam-studio.gif)

Two theme extensions styling Roam at once produce a mix neither intended. While Roam Studio runs, Power Themes removes its own theme (keeping its UI) and shows a banner: keep Roam Studio, or switch to Power Themes, which pauses Roam Studio through Roam Depot. Roam Studio's own settings are never touched, and you can turn it back on from the same banner.

### Import / export

Export your theme, appearance, customizations and modules as JSON (copy to clipboard) and import them in another graph. The import shows how many settings will change before you apply it.

## Themes

### Kortex series (3)

<details open><summary><b>Kortex</b> — Quiet monochrome with crisp hierarchy. No color, just structure.</summary>

![Kortex light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kortex.webp)

</details>

<details><summary><b>Kortex Mono</b> — Kortex's monochrome structure set entirely in a monospace face.</summary>

![Kortex Mono light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kortex-mono.webp)

</details>

<details><summary><b>Kortex Ocean</b> — Kortex's restraint with a single ocean-blue accent.</summary>

![Kortex Ocean light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kortex-ocean.webp)

</details>


### Originals (4)

<details><summary><b>Paper</b> — Warm paper with a faint grain and a bookish serif.</summary>

![Paper light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/paper.webp)

</details>

<details open><summary><b>Glass</b> — Frosted glass panels over a soft aurora glow.</summary>

![Glass light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/glass.webp)

</details>

<details><summary><b>Editorial</b> — Swiss-style typography: tight bold headlines, black, white and electric blue.</summary>

![Editorial light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/editorial.webp)

</details>

<details><summary><b>High Contrast</b> — Maximum legibility (AAA): pure black and white, strong focus and underlined links.</summary>

![High Contrast light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/high-contrast.webp)

</details>


### Chinese reading (2)

<details open><summary><b>Xuan Paper</b> — Rice paper, ink and a cinnabar seal, set in LXGW WenKai for long Chinese reading. <sub>LXGW WenKai (SIL OFL)</sub></summary>

![Xuan Paper light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/xuanzhi.webp)

</details>

<details><summary><b>Ink Wash</b> — Ink-wash grays and indigo in Noto Serif SC, quiet as a scholar's study. <sub>Noto Serif SC (SIL OFL)</sub></summary>

![Ink Wash light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/moyun.webp)

</details>


### Editor palettes (6)

<details><summary><b>Nord</b> — Arctic, north-bluish calm: Polar Night by dark, Snow Storm by day. <sub>Nord by Arctic Ice Studio (MIT)</sub></summary>

![Nord light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/nord.webp)

</details>

<details open><summary><b>Tokyo Night</b> — Neon-lit Tokyo after dark; Tokyo Day for daylight. <sub>Tokyo Night by enkia (MIT)</sub></summary>

![Tokyo Night light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/tokyo-night.webp)

</details>

<details><summary><b>Rosé Pine</b> — All natural pine, faux fur and a bit of soho vibes. Dawn by day. <sub>Rosé Pine (MIT)</sub></summary>

![Rosé Pine light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/rose-pine.webp)

</details>

<details><summary><b>One</b> — Atom's One Dark and One Light, the classic editor pair. <sub>One Dark / One Light from Atom (MIT)</sub></summary>

![One light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/one.webp)

</details>

<details><summary><b>Kanagawa</b> — Inspired by The Great Wave off Kanagawa: wave by night, lotus by day. <sub>Kanagawa by rebelot (MIT)</sub></summary>

![Kanagawa light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kanagawa.webp)

</details>

<details><summary><b>GitHub</b> — Familiar GitHub Primer colors, light and dark default. <sub>GitHub Primer primitives (MIT)</sub></summary>

![GitHub light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/github.webp)

</details>


### Classics, reimagined (18)

<details><summary><b>Bear Gotham</b> — Deep teal night with a calm jade accent, and a warm paper day.</summary>

![Bear Gotham light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/bear-gotham.webp)

</details>

<details><summary><b>Bear Panic</b> — Charcoal night with a hot-pink pulse; blush-white day.</summary>

![Bear Panic light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/bear-panic.webp)

</details>

<details><summary><b>Bubblegum</b> — Candy pink and mint, playful but still easy to read.</summary>

![Bubblegum light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/bubblegum.webp)

</details>

<details><summary><b>Caesar</b> — Imperial crimson and gold with Roman capitals for headings.</summary>

![Caesar light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/caesar.webp)

</details>

<details><summary><b>Darkage</b> — Parchment and candlelight amber, like a scriptorium at night.</summary>

![Darkage light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/darkage.webp)

</details>

<details open><summary><b>Dracula</b> — The beloved Dracula palette, with its official Alucard light variant. <sub>Dracula color scheme (MIT), draculatheme.com</sub></summary>

![Dracula light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/dracula.webp)

</details>

<details><summary><b>Float</b> — Airy sky blue and lots of white space.</summary>

![Float light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/float.webp)

</details>

<details><summary><b>Gambler</b> — Card-table green felt and gold chips.</summary>

![Gambler light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/gambler.webp)

</details>

<details><summary><b>Hipster</b> — Retro mustard, teal and geometric type.</summary>

![Hipster light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/hipster.webp)

</details>

<details><summary><b>Leyendecker</b> — Golden-age illustration: cream paper, navy ink and terracotta. Dark side is Leyendarker.</summary>

![Leyendecker light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/leyendecker.webp)

</details>

<details><summary><b>Lilac</b> — Soft lavender light and a velvet plum night.</summary>

![Lilac light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/lilac.webp)

</details>

<details><summary><b>Magazine</b> — Glossy editorial: big serif headlines and a red masthead accent.</summary>

![Magazine light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/magazine.webp)

</details>

<details><summary><b>Mermaid</b> — Sea glass teal with a hint of pearl violet.</summary>

![Mermaid light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/mermaid.webp)

</details>

<details><summary><b>Night Owlish</b> — Night Owl's deep-ocean blues for late sessions, Light Owl by day. <sub>Night Owl by Sarah Drasner (MIT)</sub></summary>

![Night Owlish light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/night-owlish.webp)

</details>

<details><summary><b>Railscast</b> — The Railscasts palette: warm charcoal, copper and gold. <sub>Railscasts color scheme by Ryan Bates</sub></summary>

![Railscast light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/railscast.webp)

</details>

<details><summary><b>Railscast Purple</b> — Railscast's warm charcoal with a lavender accent. <sub>Railscasts color scheme by Ryan Bates</sub></summary>

![Railscast Purple light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/railscast-purple.webp)

</details>

<details><summary><b>Tokiwa</b> — Japanese evergreen (常磐色) on washi, with a bengara red accent.</summary>

![Tokiwa light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/tokiwa.webp)

</details>

<details><summary><b>Zenithdecker</b> — Leyendecker's modern sibling: cool blues, copper and elegant serifs.</summary>

![Zenithdecker light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/zenithdecker.webp)

</details>


## For power users

Power Themes exposes a small scripting API for `roam/js`, SmartBlocks and automations:

```js
window.roamPowerThemes.themes();               // [{ id, name, category }, …]
window.roamPowerThemes.select("nord");         // true if the theme exists
window.roamPowerThemes.setAppearance("dark");  // "auto" | "light" | "dark"
window.roamPowerThemes.current();              // { theme, appearance, scheme, active }
```

## Coming from the original Roam Power Themes

Power Themes 2.0 is a separate extension, so it starts with the default Kortex theme and does not read the old extension's settings. Install 2.0, pick a theme, then switch the old extension off in Roam Depot — 2.0 shows a banner that does it for you in one click. Many classic themes live on in 2.0, redesigned with matching light and dark sides.

## Privacy

Power Themes runs entirely in your browser. A few themes and font options load web fonts from Google Fonts or jsDelivr, only while that theme or font is in use. Previewing counts: pointing at or tabbing to such a theme in the gallery loads its fonts too.

## Development

```bash
npm ci
npm run check        # typecheck, lint, 1,100+ tests, production build
node scripts/dev-server.mjs
```

Then in Roam's developer console: `roamAlphaAPI.depot.developer.install({ url: "http://127.0.0.1:8765" })`.

End-to-end regression in a real (test) graph: edit `GRAPH` in [`scripts/e2e/roam-e2e.mjs`](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/scripts/e2e/roam-e2e.mjs) and run `ego-browser nodejs < scripts/e2e/roam-e2e.mjs` (13 checks).

Architecture notes live in [`docs/adr`](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/docs/adr) and the design plan in [`docs/superpowers/plans`](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/docs/superpowers/plans).

## Credits

Palettes from open-source projects are credited next to each theme: Dracula, Night Owl, Nord, Tokyo Night, Rosé Pine, One Dark/Light, Kanagawa, GitHub Primer and Railscasts. Fonts: LXGW WenKai and Noto Serif SC (SIL OFL), Literata, Inter Tight, Playfair Display, Source Serif 4, Cinzel, Cormorant Garamond, Josefin Sans, Rubik and JetBrains Mono via Google Fonts. Ideas such as appearance modes and opt-in modules were inspired by the excellent [Roam Studio](https://github.com/rcvd/RoamStudio).

## Support

If Power Themes makes your notes nicer to live in, consider [buying me a coffee via PayPal](https://www.paypal.com/paypalme/codingmonkey). Bugs and ideas are welcome in [Issues](https://github.com/dragonforce2010/roam-power-themes-next/issues).

MIT License
