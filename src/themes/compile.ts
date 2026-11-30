/**
 * Turns theme definitions into stylesheet text: every color token becomes
 * `--rpt-<token>: light-dark(<light>, <dark>)`, resolved by the `color-scheme` that
 * the appearance class on <html> sets.
 */
import { contrastRatio, readableOn } from "./contrast";
import { COLOR_TOKENS, cssVar, type Palette, type PaletteInput, type Theme, type ThemeDefinition } from "./tokens";

export function completePalette(input: PaletteInput): Palette {
  const tagBg = input.tagBg ?? input.surface;
  return {
    ...input,
    onAccent: input.onAccent ?? readableOn(input.accent),
    title: input.title ?? input.h1,
    highlightText: input.highlightText ?? pickText(input.highlight, input.text),
    selection: input.selection ?? input.accent,
    quote: input.quote ?? input.accent,
    tagBg,
  };
}

function pickText(background: string, preferred: string): string {
  return contrastRatio(background, preferred) >= 4.5 ? preferred : readableOn(background);
}

export function defineTheme(definition: ThemeDefinition): Theme {
  return { ...definition, light: completePalette(definition.light), dark: completePalette(definition.dark) };
}

export function themeCss(theme: Theme): string {
  const colors = COLOR_TOKENS.map((token) => `  ${cssVar(token)}: light-dark(${theme.light[token]}, ${theme.dark[token]});`);
  const fonts = [
    `  --rpt-font-body: ${theme.fonts.body};`,
    `  --rpt-font-heading: ${theme.fonts.heading};`,
    `  --rpt-font-mono: ${theme.fonts.mono};`,
  ];
  const root = `:root.rpt-on {\n${[...colors, ...fonts].join("\n")}\n}\n`;
  return theme.css ? `${root}${theme.css.replace(/:theme/g, `:root.rpt-on[data-rpt-theme="${theme.id}"]`)}\n` : root;
}

export function fontsCss(theme: Theme): string {
  return (theme.fontUrls ?? []).map((url) => `@import url("${url}");`).join("\n");
}
