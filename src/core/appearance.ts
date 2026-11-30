/**
 * Auto / Light / Dark. The resolved scheme is a class on <html> (`rpt-light` or
 * `rpt-dark`) that the theme stylesheets read through `color-scheme`, so every
 * `light-dark()` token follows it. While dark, `bp3-dark` is added as well, so
 * Roam's own Blueprint menus and dialogs turn dark too; the extension only ever
 * removes a `bp3-dark` it added itself.
 */
import type { Appearance } from "../settings/schema";

export type Scheme = "light" | "dark";

export const CLASS_LIGHT = "rpt-light";
export const CLASS_DARK = "rpt-dark";
export const CLASS_BP_DARK = "bp3-dark";

export const NEXT_APPEARANCE: Record<Appearance, Appearance> = { auto: "light", light: "dark", dark: "auto" };

export function resolveScheme(appearance: Appearance, systemPrefersDark: boolean): Scheme {
  if (appearance === "auto") return systemPrefersDark ? "dark" : "light";
  return appearance;
}

export class AppearanceController {
  private media: MediaQueryList | null = null;
  private ownsBpDark = false;
  private active = false;
  private readonly onMediaChange = () => this.render();

  constructor(private readonly getAppearance: () => Appearance) {}

  start(): void {
    this.media = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    this.media?.addEventListener?.("change", this.onMediaChange);
  }

  get scheme(): Scheme {
    return resolveScheme(this.getAppearance(), this.media?.matches ?? false);
  }

  /** While inactive (yielded to another theme extension) nothing is set on <html>. */
  setActive(active: boolean): void {
    this.active = active;
    this.render();
  }

  render(): void {
    const root = document.documentElement;
    if (!this.active) {
      this.clear();
      return;
    }
    const dark = this.scheme === "dark";
    root.classList.toggle(CLASS_DARK, dark);
    root.classList.toggle(CLASS_LIGHT, !dark);
    if (dark && !root.classList.contains(CLASS_BP_DARK)) {
      root.classList.add(CLASS_BP_DARK);
      this.ownsBpDark = true;
    } else if (!dark && this.ownsBpDark) {
      root.classList.remove(CLASS_BP_DARK);
      this.ownsBpDark = false;
    }
  }

  clear(): void {
    const root = document.documentElement;
    root.classList.remove(CLASS_DARK, CLASS_LIGHT);
    if (this.ownsBpDark) root.classList.remove(CLASS_BP_DARK);
    this.ownsBpDark = false;
  }

  stop(): void {
    this.media?.removeEventListener?.("change", this.onMediaChange);
    this.media = null;
    this.active = false;
    this.clear();
  }
}
