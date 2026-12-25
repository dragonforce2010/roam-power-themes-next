/**
 * Coexistence with other theme extensions (ADR 0002, 0004). Two theme extensions
 * styling Roam at the same time mix into a look neither intended, so while a rival
 * runs, Power Themes 2.0 yields: it removes its theme (keeping its UI) and lets the
 * user choose. A rival's own DOM and styles are never touched; switching over pauses
 * it through Roam Depot's API, only after the user clicks.
 */
import type { CoexistenceView } from "../ui/context";
import type { SettingsStore } from "./settings-store";

export interface Rival {
  id: string;
  name: string;
  inDom: (doc?: Document) => boolean;
}

/** Roam Studio leaves these marks while it runs (v2 rebuild and earlier versions). */
export function roamStudioInDom(doc: Document = document): boolean {
  if ([...doc.documentElement.classList].some((name) => /^(rs-|roamstudio-)/.test(name))) return true;
  return doc.querySelector('[id^="roamstudio"], .roamstudio-dm-toggle') !== null;
}

/** The original Roam Power Themes (v1/v2) puts the active theme's key on <body>. */
const LEGACY_THEME_CLASSES = [
  "bear-gotham", "bear-panic", "bubblegum-dark", "bubblegum-light", "caesar-light", "darkage", "dracula", "float",
  "gambler", "hipster1", "hipster2", "leyendarker", "leyendecker", "lilac-dark", "lilac-light", "magazine",
  "mermaid-dark", "mermaid-light", "night-owlish", "rails-orange", "rails-purple", "tokiwa", "zenithdecker",
];

export function legacyPowerThemesInDom(doc: Document = document): boolean {
  return LEGACY_THEME_CLASSES.some((name) => doc.body?.classList.contains(name));
}

export const RIVALS: readonly Rival[] = [
  { id: "rcvd+RoamStudio", name: "Roam Studio", inDom: roamStudioInDom },
  { id: "dragonforce2010+roam-power-themes", name: "Roam Power Themes", inDom: legacyPowerThemesInDom },
];

const POLL_MS = 5000;
const RECHECK_MS = 800;
const SETTLED_MS = 2500;

export class Coexistence implements CoexistenceView {
  private running: Rival | null = null;
  private installed: Rival[] = [];
  private observer: MutationObserver | null = null;
  private recheck: number | null = null;
  private settled: number | null = null;
  /** Set on unload, so a depot call still in flight cannot bring the theme back. */
  private stopped = false;
  private poll: number | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly store: SettingsStore,
    private readonly onChange: (yielded: boolean) => void,
    private readonly rivals: readonly Rival[] = RIVALS,
  ) {}

  start(): void {
    this.stopped = false;
    this.running = this.rivals.find((rival) => rival.inDom()) ?? null;
    this.observer = new MutationObserver(() => this.refreshFromDom());
    this.observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (document.body) this.observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    this.observer.observe(document.head, { childList: true });
    void this.refreshFromDepot();
  }

  stop(): void {
    this.stopped = true;
    this.observer?.disconnect();
    this.observer = null;
    if (this.recheck !== null) window.clearTimeout(this.recheck);
    if (this.settled !== null) window.clearTimeout(this.settled);
    this.recheck = this.settled = null;
    if (this.poll !== null) window.clearInterval(this.poll);
    this.poll = null;
    this.listeners.clear();
  }

  yielded(): boolean {
    return this.running !== null;
  }

  /** The rival the banner talks about: the running one, else one installed that can be turned back on. */
  rivalName(): string | null {
    return (this.running ?? this.installed[0])?.name ?? null;
  }

  rivalInstalled(): boolean {
    return this.installed.length > 0;
  }

  choice() {
    return this.store.get("coexistence");
  }

  async usePowerThemes(): Promise<void> {
    const running = this.running ? [this.running] : [];
    for (const rival of running) await window.roamAlphaAPI?.depot?.extension?.disable?.({ id: rival.id });
    if (this.stopped) return;
    this.store.set("coexistence", "power-themes");
    this.setRunning(null);
    await this.refreshFromDepot();
  }

  keepRival(): void {
    this.store.set("coexistence", "rival");
    this.emit();
  }

  async restoreRival(): Promise<void> {
    const rival = this.installed[0];
    if (!rival) return;
    await window.roamAlphaAPI?.depot?.extension?.enable?.({ id: rival.id });
    if (this.stopped) return;
    this.store.set("coexistence", null);
    await this.refreshFromDepot();
    if (this.stopped) return;
    this.setRunning(rival);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private inDom(): Rival | null {
    return this.rivals.find((rival) => rival.inDom()) ?? null;
  }

  private refreshFromDom(): void {
    // The depot API is authoritative when present; DOM marks only prompt a re-check.
    if (window.roamAlphaAPI?.depot?.getInstalledExtensions) {
      // Roam updates `running` only after an extension finished (un)loading, and some
      // rivals leave their class behind when switched off, so check again shortly.
      this.scheduleDepotChecks();
      return;
    }
    const inDom = this.inDom();
    if (inDom !== this.running) this.setRunning(inDom);
  }

  /** One check now, at most one per RECHECK_MS while changes keep coming, and one after they settle. */
  private scheduleDepotChecks(): void {
    if (this.recheck === null) {
      if (this.settled === null) void this.refreshFromDepot();
      this.recheck = window.setTimeout(() => {
        this.recheck = null;
        void this.refreshFromDepot();
      }, RECHECK_MS);
    }
    if (this.settled !== null) window.clearTimeout(this.settled);
    this.settled = window.setTimeout(() => {
      this.settled = null;
      void this.refreshFromDepot();
    }, SETTLED_MS);
  }

  private async refreshFromDepot(): Promise<void> {
    try {
      const all = await window.roamAlphaAPI?.depot?.getInstalledExtensions?.();
      if (this.stopped) return;
      if (!all) throw new Error("no depot");
      this.installed = this.rivals.filter((rival) => all[rival.id]);
      this.updatePoll();
      const running = this.rivals.find((rival) => all[rival.id]?.running) ?? null;
      if (running !== this.running) this.setRunning(running);
      else this.emit();
    } catch {
      // Older Roam without the depot API: the DOM marks are the only signal.
    }
  }

  /** While a rival is installed, a cheap periodic check catches changes made in Roam Depot. */
  private updatePoll(): void {
    const any = this.installed.length > 0;
    if (any && this.poll === null && this.observer) this.poll = window.setInterval(() => void this.refreshFromDepot(), POLL_MS);
    if (!any && this.poll !== null) {
      window.clearInterval(this.poll);
      this.poll = null;
    }
  }

  private setRunning(running: Rival | null): void {
    this.running = running;
    this.onChange(running !== null);
    this.emit();
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }
}
