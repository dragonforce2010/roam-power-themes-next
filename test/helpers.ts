import type { ExtensionAPI, OnloadArgs, PanelConfig } from "../src/types";

export interface FakeRoam {
  args: OnloadArgs;
  api: ExtensionAPI;
  stored: Map<string, unknown>;
  commands: Map<string, () => void>;
  panels: PanelConfig[];
}

/** A fake Roam extension API that stores settings asynchronously, like Roam does. */
export function fakeRoam(initial: Record<string, unknown> = {}): FakeRoam {
  const stored = new Map<string, unknown>(Object.entries(initial));
  const commands = new Map<string, () => void>();
  const panels: PanelConfig[] = [];
  const api: ExtensionAPI = {
    settings: {
      panel: { create: (config) => void panels.push(config) },
      get: (key) => stored.get(key) ?? null,
      set: (key, value) =>
        Promise.resolve().then(() => {
          if (value === null) stored.delete(key);
          else stored.set(key, value);
        }),
    },
    ui: {
      commandPalette: {
        addCommand: ({ label, callback }) => void commands.set(label, callback),
        removeCommand: ({ label }) => void commands.delete(label),
      },
    },
  };
  return { args: { extensionAPI: api }, api, stored, commands, panels };
}

export function resetDom(): void {
  document.head.innerHTML = "";
  document.body.innerHTML = "";
  document.documentElement.className = "";
  document.body.className = "";
}

/** jsdom has no matchMedia; install one with a controllable dark preference. */
export function installMatchMedia(prefersDark = false) {
  const listeners = new Set<() => void>();
  const media = {
    get matches() {
      return state.dark;
    },
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
  };
  const state = { dark: prefersDark };
  window.matchMedia = (() => media) as unknown as typeof window.matchMedia;
  return {
    setDark(dark: boolean) {
      state.dark = dark;
      listeners.forEach((fn) => fn());
    },
    listenerCount: () => listeners.size,
  };
}
