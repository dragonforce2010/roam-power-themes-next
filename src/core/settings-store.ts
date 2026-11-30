/**
 * Typed access to Roam's extension settings with change notifications.
 *
 * Roam may store a value only after `settings.set` resolves, so a read right after a
 * write can still return the old value. The store remembers what it wrote until
 * Roam returns the same value, and reads that first.
 */
import { SETTINGS, type SettingName, type SettingValue } from "../settings/schema";
import type { ExtensionAPI } from "../types";

export type Listener = (key: string) => void;

export class SettingsStore {
  private readonly pending = new Map<string, unknown>();
  private readonly listeners = new Set<Listener>();

  /** `fallbacks` replace defaults for settings never stored (v2 migration). */
  constructor(
    private readonly api: ExtensionAPI,
    private readonly fallbacks: { [N in SettingName]?: SettingValue<N> } = {},
  ) {}

  /** The stored value under any key, `null` when nothing is stored. */
  raw(key: string): unknown {
    const stored = this.api.settings.get(key) ?? null;
    if (!this.pending.has(key)) return stored;
    const written = this.pending.get(key);
    if (sameValue(stored, written)) this.pending.delete(key);
    return written;
  }

  get<N extends SettingName>(name: N): SettingValue<N> {
    const setting = SETTINGS[name];
    const value = this.raw(setting.key);
    if (setting.isValid(value)) return value;
    const fallback = this.fallbacks[name];
    return fallback !== undefined && setting.isValid(fallback) ? fallback : setting.defaultValue;
  }

  set<N extends SettingName>(name: N, value: SettingValue<N> | null): void {
    this.setRaw(SETTINGS[name].key, value);
  }

  /** Writes any key (`null` clears it) and notifies listeners. */
  setRaw(key: string, value: unknown): void {
    const stored = value ?? null;
    this.pending.set(key, stored);
    void Promise.resolve(this.api.settings.set(key, stored)).catch((error) =>
      console.warn(`Power Themes: could not save setting "${key}": ${String(error)}`),
    );
    this.notify(key);
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(key: string): void {
    for (const listener of [...this.listeners]) {
      try {
        listener(key);
      } catch (error) {
        console.warn(`Power Themes: settings listener failed for "${key}": ${String(error)}`);
      }
    }
  }
}

function sameValue(a: unknown, b: unknown): boolean {
  return a === b || JSON.stringify(a) === JSON.stringify(b);
}
