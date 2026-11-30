/**
 * The semantic color tokens every theme defines once for light and once for dark.
 * base.css maps Roam's DOM onto these tokens; nothing else in the extension
 * paints Roam directly.
 */
export const COLOR_TOKENS = [
  "bg", // page background
  "bgAlt", // sidebars, top bar
  "surface", // popovers, embeds, references, cards
  "border",
  "text",
  "textMuted",
  "accent",
  "onAccent",
  "link",
  "tag",
  "tagBg",
  "title",
  "h1",
  "h2",
  "h3",
  "bullet",
  "highlight",
  "highlightText",
  "code",
  "codeBg",
  "quote",
  "selection",
] as const;

export type ColorToken = (typeof COLOR_TOKENS)[number];
export type Palette = Record<ColorToken, string>;

/** Tokens a theme may leave out; compile.ts derives them. */
export type PaletteInput = Omit<Palette, "onAccent" | "title" | "highlightText" | "selection" | "quote" | "tagBg"> &
  Partial<Pick<Palette, "onAccent" | "title" | "highlightText" | "selection" | "quote" | "tagBg">>;

export const CATEGORIES = ["classic", "editor", "chinese", "original", "kortex"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface FontSet {
  body: string;
  heading: string;
  mono: string;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  nameZh: string;
  category: Category;
  description: string;
  descriptionZh: string;
  /** Credit for a palette taken from an open-source color scheme. */
  credit?: string;
  fonts: FontSet;
  /** Stylesheet URLs (Google Fonts, jsDelivr) loaded only while the theme is in use. */
  fontUrls?: string[];
  light: PaletteInput;
  dark: PaletteInput;
  /** Optional signature styling, scoped by the compiler to the active theme. */
  css?: string;
}

export interface Theme extends Omit<ThemeDefinition, "light" | "dark"> {
  light: Palette;
  dark: Palette;
}

export const cssVar = (token: ColorToken) => `--rpt-${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

export const SYSTEM_SANS = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
export const SYSTEM_SERIF = 'Georgia, "Songti SC", "Noto Serif SC", serif';
export const SYSTEM_MONO = '"SF Mono", Menlo, Consolas, "Liberation Mono", monospace';
