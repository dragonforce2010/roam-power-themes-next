/**
 * Coexistence with Roam Studio (ADR 0002). Two theme extensions styling Roam at the
 * same time mix into a look neither intended, so while Roam Studio runs, Power
 * Themes yields: it removes its theme (keeping its UI) and lets the user choose.
 * Roam Studio's own DOM and styles are never touched; switching over pauses it
 * through Roam Depot's API, only after the user clicks.
 */
import type { CoexistenceView } from "../ui/context";
import type { SettingsStore } from "./settings-store";

export const ROAM_STUDIO_ID = "rcvd+RoamStudio";
const POLL_MS = 5000;

/** Roam Studio leaves these marks while it runs (v2 rebuild and earlier versions). */
export function roamStudioInDom(doc: Document = document): boolean {
  if ([...doc.documentElement.classList].some((name) => /^(rs-|roamstudio-)/.test(name))) return true;
  return doc.querySelector('[id^="roamstudio"], .roamstudio-dm-toggle') !== null;
}

export class Coexistence implements CoexistenceView {
  private running = false;
  private installed = false;
  private observer: MutationObserver | null = null;
  private timers: number[] = [];
  private poll: number | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly store: SettingsStore,
    private readonly onChange: (yielded: boolean) => void,
  ) {}

  start(): void {
    this.running = roamStudioInDom();
    this.observer = new MutationObserver(() => this.refreshFromDom());
    this.observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    this.observer.observe(document.head, { childList: true });
    void this.refreshFromDepot();
  }

  stop(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.timers.forEach((timer) => window.clearTimeout(timer));
    this.timers = [];
    if (this.poll !== null) window.clearInterval(this.poll);
    this.poll = null;
    this.listeners.clear();
  }

  yielded(): boolean {
    return this.running;
  }

  roamStudioRunning(): boolean {
    return this.running;
  }

  roamStudioInstalled(): boolean {
    return this.installed;
  }

  choice() {
    return this.store.get("coexistence");
  }

  async usePowerThemes(): Promise<void> {
    await window.roamAlphaAPI?.depot?.extension?.disable?.({ id: ROAM_STUDIO_ID });
    this.store.set("coexistence", "power-themes");
    this.setRunning(false);
    await this.refreshFromDepot();
  }

  keepRoamStudio(): void {
    this.store.set("coexistence", "roam-studio");
    this.emit();
  }

  async restoreRoamStudio(): Promise<void> {
    await window.roamAlphaAPI?.depot?.extension?.enable?.({ id: ROAM_STUDIO_ID });
    this.store.set("coexistence", null);
    await this.refreshFromDepot();
    this.setRunning(true);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private refreshFromDom(): void {
    // The depot API is authoritative when present; DOM marks only prompt a re-check.
    if (window.roamAlphaAPI?.depot?.getInstalledExtensions) {
      // Roam updates `running` only after an extension finished (un)loading, and an
      // older Roam Studio leaves its <html> class behind, so check again shortly.
      void this.refreshFromDepot();
      this.timers.push(window.setTimeout(() => void this.refreshFromDepot(), 800), window.setTimeout(() => void this.refreshFromDepot(), 2500));
      return;
    }
    const inDom = roamStudioInDom();
    if (inDom !== this.running) this.setRunning(inDom);
  }

  private async refreshFromDepot(): Promise<void> {
    try {
      const info = (await window.roamAlphaAPI?.depot?.getInstalledExtensions?.())?.[ROAM_STUDIO_ID];
      this.installed = Boolean(info);
      this.updatePoll();
      const running = info ? info.running : roamStudioInDom();
      if (running !== this.running) this.setRunning(running);
      else this.emit();
    } catch {
      // Older Roam without the depot API: the DOM marks are the only signal.
    }
  }

  /** While Roam Studio is installed, a cheap periodic check catches changes made in Roam Depot. */
  private updatePoll(): void {
    if (this.installed && this.poll === null && this.observer) this.poll = window.setInterval(() => void this.refreshFromDepot(), POLL_MS);
    if (!this.installed && this.poll !== null) {
      window.clearInterval(this.poll);
      this.poll = null;
    }
  }

  private setRunning(running: boolean): void {
    this.running = running;
    this.onChange(running);
    this.emit();
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }
}
