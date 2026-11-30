/**
 * Applies the stored theme: fills the base, theme, fonts and overrides slots and
 * marks <html> with `rpt-on` and `data-rpt-theme`. While inactive (yielding to
 * another theme extension) every slot and mark is removed.
 */
import type { AppearanceController } from "../core/appearance";
import type { SettingsStore } from "../core/settings-store";
import { removeSlot, setSlot } from "../core/style-slots";
import { MODULES } from "../modules";
import { overrideFontUrls, overridesCss } from "../settings/customize";
import { moduleKey } from "../settings/schema";
import baseCss from "./base.css";
import { fontsCss, themeCss } from "./compile";
import { themeOrDefault } from "./registry";
import type { Theme } from "./tokens";

export const CLASS_ON = "rpt-on";
const THEME_SLOTS = ["fonts", "base", "theme", "overrides"] as const;

export class ThemeEngine {
  private active = false;
  private previewId: string | null = null;

  constructor(
    private readonly store: SettingsStore,
    private readonly appearance: AppearanceController,
  ) {}

  get isActive(): boolean {
    return this.active;
  }

  get currentTheme(): Theme {
    return themeOrDefault(this.previewId ?? this.store.get("theme"));
  }

  setActive(active: boolean): void {
    this.active = active;
    this.render();
  }

  /** Shows another theme without saving it; `null` returns to the stored theme. */
  preview(id: string | null): void {
    if (this.previewId === id) return;
    this.previewId = id;
    this.render();
  }

  render(): void {
    const root = document.documentElement;
    if (!this.active) {
      this.clear();
      return;
    }
    const theme = this.currentTheme;
    const get = (key: string) => this.store.raw(key);
    const customFonts = overrideFontUrls(get).map((url) => `@import url("${url}");`);
    setSlot("fonts", [fontsCss(theme), ...customFonts].filter(Boolean).join("\n"));
    setSlot("base", baseCss);
    setSlot("theme", themeCss(theme));
    setSlot("overrides", overridesCss(get));
    for (const module of MODULES) setSlot(`module-${module.id}`, get(moduleKey(module.id)) === true ? module.css : "");
    root.dataset.rptTheme = theme.id;
    root.classList.add(CLASS_ON);
    this.appearance.setActive(true);
  }

  clear(): void {
    const root = document.documentElement;
    root.classList.remove(CLASS_ON);
    delete root.dataset.rptTheme;
    for (const slot of THEME_SLOTS) removeSlot(slot);
    for (const module of MODULES) removeSlot(`module-${module.id}`);
    this.appearance.setActive(false);
  }
}
