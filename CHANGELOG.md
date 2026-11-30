# Changelog

## 3.0.0

A complete rebuild.

- 33 theme families (66 light/dark variants) on one token system, every one checked for WCAG contrast. New: Nord, Tokyo Night, Rosé Pine, One, Kanagawa, GitHub, Xuan Paper (宣纸), Ink Wash (墨韵), Paper, Glass, Editorial, High Contrast, Kortex Mono, Kortex Ocean. Classic themes redesigned with matching light and dark sides.
- Auto / Light / Dark appearance from the top bar; Auto follows the system; the choice is remembered.
- Theme gallery with search, collections, favorites and live preview on hover.
- Customize panel: colors in light/dark pairs, fonts, text size, line height, width and corners, with per-group reset and contrast warnings.
- Text formatting toolbar for selected text: color, background, size, weight, font, underline, plus Roam's bold/italic/strike/highlight/code.
- Command to remove unused `rpt:` style-tag pages left behind while trying styles.
- Optional modules: focus mode, rainbow indent guides, heading accents, card references, comfortable tables, Chinese typography, reduce motion.
- Coexists with Roam Studio: pauses itself while Roam Studio runs and offers a one-click switch.
- Import / export of the whole look as JSON.
- English and Simplified Chinese interface (English by default).
- `window.roamPowerThemes` scripting API.
- Uses Roam's own Blueprint UI; ~100 KB instead of 1.8 MB.
- Fixed: disabling the extension left styles, buttons and the theme panel behind; the UI could be mounted twice; light/dark switching failed for Caesar and Mermaid; the dark/light choice was forgotten on reload.
- v2 theme and light/dark choice are picked up automatically.
