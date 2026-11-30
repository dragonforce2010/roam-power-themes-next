import React, { createContext, useContext, useEffect, useState } from "react";
import type { Scheme } from "../core/appearance";
import { resolveLanguage, strings, type Strings } from "../core/i18n";
import type { SettingsStore } from "../core/settings-store";
import type { ThemeEngine } from "../themes/engine";

export type DialogName = "gallery" | "customize" | "transfer";

/** Which dialog is open; shared by the top bar, commands and the settings tab. */
export class UiController {
  private current: DialogName | null = null;
  private readonly listeners = new Set<() => void>();

  get open(): DialogName | null {
    return this.current;
  }

  show(name: DialogName): void {
    this.current = name;
    this.emit();
  }

  hide(): void {
    this.current = null;
    this.emit();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export interface CoexistenceView {
  /** True while Roam Studio is running and Power Themes is paused for it. */
  yielded: () => boolean;
  roamStudioRunning: () => boolean;
  roamStudioInstalled: () => boolean;
  choice: () => "ask" | "roam-studio" | "power-themes";
  usePowerThemes: () => Promise<void>;
  keepRoamStudio: () => void;
  restoreRoamStudio: () => Promise<void>;
  subscribe: (listener: () => void) => () => void;
}

export interface Services {
  store: SettingsStore;
  engine: ThemeEngine;
  ui: UiController;
  scheme: () => Scheme;
  coexistence?: CoexistenceView;
  modules: readonly { id: string; label: string; labelZh: string; description: string; descriptionZh: string }[];
}

const ServicesContext = createContext<Services | null>(null);

export const ServicesProvider = ({ services, children }: { services: Services; children: React.ReactNode }) => (
  <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>
);

export function useServices(): Services {
  const services = useContext(ServicesContext);
  if (!services) throw new Error("Power Themes UI rendered outside its provider");
  return services;
}

/** Re-renders on every settings, dialog or coexistence change. */
export function useLive(): Services {
  const services = useServices();
  const [, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((tick) => tick + 1);
    const offs = [services.store.subscribe(bump), services.ui.subscribe(bump), services.coexistence?.subscribe(bump)];
    return () => offs.forEach((off) => off?.());
  }, [services]);
  return services;
}

export function useStrings(): { t: Strings; zh: boolean } {
  const { store } = useServices();
  const language = resolveLanguage(store.get("language"));
  return { t: strings(language), zh: language === "zh" };
}
