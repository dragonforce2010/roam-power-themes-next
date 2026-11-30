import { DEFAULT_THEME_ID } from "../settings/schema";
import { bearGotham } from "./catalog/bear-gotham";
import { bearPanic, bubblegum, caesar, darkage, float, gambler, hipster, magazine, mermaid, railscast, railscastPurple, tokiwa, zenithdecker } from "./catalog/classics";
import { dracula } from "./catalog/dracula";
import { github, kanagawa, nord, one, rosePine, tokyoNight } from "./catalog/editors";
import { kortex } from "./catalog/kortex";
import { leyendecker } from "./catalog/leyendecker";
import { lilac } from "./catalog/lilac";
import { nightOwlish } from "./catalog/night-owlish";
import { editorial, glass, highContrast, kortexMono, kortexOcean, moyun, paper, xuanzhi } from "./catalog/originals";
import type { Theme } from "./tokens";

export const THEMES: readonly Theme[] = [
  // Kortex series
  kortex, kortexMono, kortexOcean,
  // Originals
  paper, glass, editorial, highContrast,
  // Chinese reading
  xuanzhi, moyun,
  // Editor palettes
  nord, tokyoNight, rosePine, one, kanagawa, github,
  // Classics
  bearGotham, bearPanic, bubblegum, caesar, darkage, dracula, float, gambler, hipster,
  leyendecker, lilac, magazine, mermaid, nightOwlish, railscast, railscastPurple, tokiwa, zenithdecker,
];

const BY_ID = new Map(THEMES.map((theme) => [theme.id, theme]));

export function findTheme(id: string): Theme | undefined {
  return BY_ID.get(id);
}

/** The stored theme, or the default theme when the id is unknown. */
export function themeOrDefault(id: string): Theme {
  return BY_ID.get(id) ?? BY_ID.get(DEFAULT_THEME_ID) ?? THEMES[0];
}
