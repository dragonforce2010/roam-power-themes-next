import type { SettingsStore } from "./core/settings-store";
import { THEMES, themeOrDefault } from "./themes/registry";

const RECENT_LIMIT = 6;

/** Saves a theme as current and moves it to the front of the recent list. */
export function selectTheme(store: SettingsStore, id: string): void {
  const theme = themeOrDefault(id);
  store.set("theme", theme.id);
  store.set("recent", [theme.id, ...store.get("recent").filter((recent) => recent !== theme.id)].slice(0, RECENT_LIMIT));
}

export function stepTheme(store: SettingsStore, direction: 1 | -1): void {
  const index = THEMES.findIndex((theme) => theme.id === themeOrDefault(store.get("theme")).id);
  selectTheme(store, THEMES[(index + direction + THEMES.length) % THEMES.length].id);
}

export function randomTheme(store: SettingsStore, random = Math.random): void {
  const current = themeOrDefault(store.get("theme")).id;
  const others = THEMES.filter((theme) => theme.id !== current);
  selectTheme(store, others[Math.floor(random() * others.length)].id);
}

export function toggleFavorite(store: SettingsStore, id: string): void {
  const favorites = store.get("favorites");
  store.set("favorites", favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]);
}
