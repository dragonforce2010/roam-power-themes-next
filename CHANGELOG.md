# Changelog

## 1.0.2

- Fixed: moving the caret right after formatting, for example with End, was undone, and the next key replaced the text.
- Fixed: the highlight button on styled text left its hidden style tag behind. It now turns the background of styled text on and off.
- Fixed: styling text that overlaps a highlight produced nested, broken markup. Existing highlights now take the new style as a whole and keep their other styles; Clear works across several styled parts.
- README: previewing a theme in the gallery also loads its web fonts.

## 1.0.1

- Fixed: clearing or changing a style no longer breaks a plain `^^highlight^^` earlier in the same block.
- **Remove unused style tags** now lists the pages, each with a sample of its style, and deletes them only after you confirm. A page that came back into use in the meantime is kept.
- Fixed: a Roam Depot check still running while the extension unloads can no longer bring the theme back.
- Fewer Roam Depot checks when other extensions change page classes or styles in quick succession.

## 1.0.0

First release of Roam Power Themes 2.0, a ground-up rewrite of Roam Power Themes published as a new Roam Depot extension.

- 33 theme families (66 light/dark variants) on one token system, every one checked for WCAG contrast. New: Nord, Tokyo Night, Rosé Pine, One, Kanagawa, GitHub, Xuan Paper (宣纸), Ink Wash (墨韵), Paper, Glass, Editorial, High Contrast, Kortex Mono, Kortex Ocean. Classic themes redesigned with matching light and dark sides.
- Auto / Light / Dark appearance from the top bar; Auto follows the system; the choice is remembered.
- Theme gallery with search, collections, favorites and live preview on hover.
- Customize panel: colors in light/dark pairs, fonts, text size, line height, width and corners, with per-group reset and contrast warnings.
- Text formatting toolbar for selected text: color, background, size, weight, font, underline, plus Roam's bold/italic/strike/highlight/code.
- Command to remove unused `rpt:` style-tag pages left behind while trying styles.
- Optional modules: focus mode, rainbow indent guides, heading accents, card references, comfortable tables, Chinese typography, reduce motion.
- Coexists with Roam Studio and the original Roam Power Themes: pauses itself while either runs and offers a one-click switch.
- Import / export of the whole look as JSON.
- English and Simplified Chinese interface (English by default).
- `window.roamPowerThemes` scripting API.
- Uses Roam's own Blueprint UI; ~100 KB instead of 1.8 MB.
- Compared with the original extension: disabling no longer leaves styles, buttons or the theme panel behind; the UI mounts once; light/dark switching works for every theme; the dark/light choice is remembered.
