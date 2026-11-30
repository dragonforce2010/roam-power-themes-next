/**
 * `window.roamPowerThemes`: a small scripting API for SmartBlocks, roam/js and tests.
 */
import { selectTheme } from "./actions";
import type { Lifecycle } from "./core/lifecycle";
import type { SettingsStore } from "./core/settings-store";
import { APPEARANCES, type Appearance } from "./settings/schema";
import type { ThemeEngine } from "./themes/engine";
import { THEMES } from "./themes/registry";

export interface PublicApi {
  version: string;
  themes: () => { id: string; name: string; category: string }[];
  current: () => { theme: string; appearance: Appearance; scheme: "light" | "dark"; active: boolean };
  select: (id: string) => boolean;
  setAppearance: (mode: Appearance) => boolean;
}

declare global {
  interface Window {
    roamPowerThemes?: PublicApi;
  }
}

export function installPublicApi(
  version: string,
  store: SettingsStore,
  engine: ThemeEngine,
  scheme: () => "light" | "dark",
  lifecycle: Lifecycle,
): void {
  const api: PublicApi = {
    version,
    themes: () => THEMES.map(({ id, name, category }) => ({ id, name, category })),
    current: () => ({ theme: engine.currentTheme.id, appearance: store.get("appearance"), scheme: scheme(), active: engine.isActive }),
    select: (id) => {
      if (!THEMES.some((theme) => theme.id === id)) return false;
      selectTheme(store, id);
      return true;
    },
    setAppearance: (mode) => {
      if (!(APPEARANCES as readonly string[]).includes(mode)) return false;
      store.set("appearance", mode);
      return true;
    },
  };
  window.roamPowerThemes = api;
  lifecycle.track("public api", () => {
    if (window.roamPowerThemes === api) delete window.roamPowerThemes;
  });
}
