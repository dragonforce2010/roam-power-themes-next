import { describe, expect, it } from "vitest";
import { contrastRatio, isHex } from "../src/themes/contrast";
import { themeCss } from "../src/themes/compile";
import { THEMES, themeOrDefault } from "../src/themes/registry";
import { CATEGORIES, COLOR_TOKENS, type Palette } from "../src/themes/tokens";

/** [foreground, background, minimum ratio] — WCAG AA, 3:1 for large/decorative text. */
const RULES: [keyof Palette, keyof Palette, number][] = [
  ["text", "bg", 4.5],
  ["text", "bgAlt", 4.5],
  ["text", "surface", 4.5],
  ["textMuted", "bg", 4.5],
  ["textMuted", "bgAlt", 3],
  ["link", "bg", 4.5],
  ["tag", "tagBg", 4.5],
  ["title", "bg", 3],
  ["h1", "bg", 3],
  ["h2", "bg", 3],
  ["h3", "bg", 3],
  ["code", "codeBg", 4.5],
  ["highlightText", "highlight", 4.5],
  ["onAccent", "accent", 4.5],
  ["accent", "bg", 3],
];

describe("theme catalog", () => {
  it("has unique ids, names in two languages and a known category", () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const theme of THEMES) {
      expect(theme.name && theme.nameZh && theme.description && theme.descriptionZh).toBeTruthy();
      expect(CATEGORIES).toContain(theme.category);
      expect(theme.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("falls back to the default theme for an unknown id", () => {
    expect(themeOrDefault("no-such-theme").id).toBe("kortex");
  });

  for (const theme of THEMES) {
    for (const scheme of ["light", "dark"] as const) {
      describe(`${theme.id} ${scheme}`, () => {
        const palette = theme[scheme];
        it("defines every token as a hex color", () => {
          for (const token of COLOR_TOKENS) expect(isHex(palette[token]), `${token}=${palette[token]}`).toBe(true);
        });
        for (const [fg, bg, min] of RULES) {
          it(`${fg} on ${bg} >= ${min}`, () => {
            const ratio = contrastRatio(palette[fg], palette[bg]);
            expect(ratio, `${palette[fg]} on ${palette[bg]} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(min);
          });
        }
      });
    }
  }

  it("compiles every token into a light-dark() declaration", () => {
    const css = themeCss(THEMES[0]);
    for (const token of ["--rpt-bg:", "--rpt-on-accent:", "--rpt-tag-bg:", "--rpt-font-body:"]) expect(css).toContain(token);
    expect(css).toMatch(/--rpt-bg: light-dark\(#[0-9a-f]+, #[0-9a-f]+\);/);
  });
});

describe("theme signature css", () => {
  it("never styles heading text through a descendant selector (it would hit every child block)", () => {
    for (const theme of THEMES) {
      expect(theme.css ?? "", theme.id).not.toMatch(/\.rm-heading-level-\d \.rm-block-text/);
    }
  });
});
