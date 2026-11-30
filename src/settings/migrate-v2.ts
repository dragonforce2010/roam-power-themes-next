/**
 * Read-only migration from Power Themes v1/v2. When v3 has no stored theme, the
 * theme and appearance a v2 user picked become the defaults; nothing is written,
 * and the old keys stay as they are. v2's per-variable overrides are not carried
 * over (they were tied to v2's variables).
 */
import type { Appearance } from "./schema";

/** v1/v2 theme names (with their typos) to v3 theme ids. */
const RENAMES: Record<string, string> = {
  "bear-gotham": "bear-gotham",
  "bear-panic": "bear-panic",
  bubblegum: "bubblegum",
  caesar: "caesar",
  darkage: "darkage",
  dracula: "dracula",
  float: "float",
  gambler: "gambler",
  hipster: "hipster",
  hipster1: "hipster",
  hipster2: "hipster",
  leyendecker: "leyendecker",
  leyendarker: "leyendecker",
  lilac: "lilac",
  magazine: "magazine",
  mermaid: "mermaid",
  "night-owl": "night-owlish",
  "night-owlish": "night-owlish",
  "rails-orange": "railscast",
  "rails-purple": "railscast-purple",
  tokiwa: "tokiwa",
  tokwiwa: "tokiwa",
  zenithdecker: "zenithdecker",
  kortex: "kortex",
};

/** Names that were dark without saying so. */
const IMPLICITLY_DARK = new Set(["leyendarker", "darkage", "dracula", "night-owlish", "gambler"]);

export interface LegacyChoice {
  theme: string;
  appearance?: Appearance;
}

export function legacyChoice(get: (key: string) => unknown): LegacyChoice | null {
  for (const key of ["currentThemeName", "roam_default_theme"]) {
    const value = get(key);
    if (typeof value !== "string" || !value) continue;
    const match = /^(.*?)(?:-(light|dark))?$/.exec(value.trim().toLowerCase());
    if (!match) continue;
    const theme = RENAMES[match[1]];
    if (!theme) continue;
    const scheme = match[2] as Appearance | undefined;
    if (scheme) return { theme, appearance: scheme };
    return IMPLICITLY_DARK.has(match[1]) && key === "roam_default_theme" ? { theme, appearance: "dark" } : { theme };
  }
  return null;
}
