import { DEFAULT_THEME_ID } from "../settings/schema";
import { bearGotham } from "./catalog/bear-gotham";
import { dracula } from "./catalog/dracula";
import { kortex } from "./catalog/kortex";
import { leyendecker } from "./catalog/leyendecker";
import { lilac } from "./catalog/lilac";
import { nightOwlish } from "./catalog/night-owlish";
import type { Theme } from "./tokens";

export const THEMES: readonly Theme[] = [kortex, bearGotham, dracula, leyendecker, lilac, nightOwlish];

const BY_ID = new Map(THEMES.map((theme) => [theme.id, theme]));

export function findTheme(id: string): Theme | undefined {
  return BY_ID.get(id);
}

/** The stored theme, or the default theme when the id is unknown. */
export function themeOrDefault(id: string): Theme {
  return BY_ID.get(id) ?? BY_ID.get(DEFAULT_THEME_ID) ?? THEMES[0];
}
