/**
 * Roam Power Themes entry point (Roam Depot `{ onload, onunload }` module).
 */
import { randomTheme, stepTheme } from "./actions";
import { registerCommands } from "./commands";
import { removeUnusedStylePages } from "./format/cleanup";
import { formatCss } from "./format/format-css";
import { AppearanceController, NEXT_APPEARANCE } from "./core/appearance";
import { Coexistence } from "./core/coexistence";
import { startInstance, stopInstance } from "./core/lifecycle";
import { SettingsStore } from "./core/settings-store";
import { removeAllSlots, setSlot } from "./core/style-slots";
import { MODULES } from "./modules";
import { installPublicApi } from "./public-api";
import { legacyChoice } from "./settings/migrate-v2";
import { KEYS } from "./settings/schema";
import { ThemeEngine } from "./themes/engine";
import type { OnloadArgs } from "./types";
import { UiController, type Services } from "./ui/context";
import { mountUi } from "./ui/mount";
import uiCss from "./ui/ui.css";

export const VERSION = "3.0.0-dev";

function onload({ extensionAPI }: OnloadArgs) {
  const lifecycle = startInstance();
  lifecycle.track("style slots", removeAllSlots);
  const legacy = legacyChoice((key) => extensionAPI.settings.get(key));
  const store = new SettingsStore(extensionAPI, legacy ? { theme: legacy.theme, ...(legacy.appearance ? { appearance: legacy.appearance } : {}) } : {});

  const appearance = new AppearanceController(() => store.get("appearance"));
  appearance.start();
  lifecycle.track("appearance", () => appearance.stop());

  const engine = new ThemeEngine(store, appearance);
  lifecycle.track("theme engine", () => engine.clear());

  const coexistence = new Coexistence(store, (yielded) => engine.setActive(!yielded));
  coexistence.start();
  lifecycle.track("coexistence", () => coexistence.stop());
  engine.setActive(!coexistence.yielded());

  lifecycle.track(
    "settings listener",
    store.subscribe((key) => {
      if (key === KEYS.appearance) appearance.render();
      else if (key === KEYS.theme || key.startsWith(KEYS.customPrefix) || key.startsWith(KEYS.modulePrefix)) engine.render();
    }),
  );

  installPublicApi(VERSION, store, engine, () => appearance.scheme, lifecycle);

  const ui = new UiController();
  const services: Services = { store, engine, ui, coexistence, scheme: () => appearance.scheme, modules: MODULES };
  setSlot("ui", uiCss);
  setSlot("format", formatCss());
  mountUi(services, extensionAPI, lifecycle);

  registerCommands(extensionAPI, lifecycle, [
    { label: "Power Themes: Cycle appearance (Auto / Light / Dark)", run: () => store.set("appearance", NEXT_APPEARANCE[store.get("appearance")]) },
    { label: "Power Themes: Open theme gallery", run: () => ui.show("gallery") },
    { label: "Power Themes: Customize", run: () => ui.show("customize") },
    { label: "Power Themes: Import / export", run: () => ui.show("transfer") },
    { label: "Power Themes: Next theme", run: () => stepTheme(store, 1) },
    { label: "Power Themes: Previous theme", run: () => stepTheme(store, -1) },
    { label: "Power Themes: Random theme", run: () => randomTheme(store) },
    {
      label: "Power Themes: Remove unused style tags",
      run: () => {
        const roam = window.roamAlphaAPI;
        if (!roam?.q || !roam.deletePage) return;
        const { q, deletePage } = roam;
        void removeUnusedStylePages({ q, deletePage }).then((count) => console.info(`Power Themes: removed ${count} unused style tag page(s)`));
      },
    },
    { label: "Power Themes: About", run: () => console.info(`Roam Power Themes ${VERSION}`) },
  ]);
}

function onunload() {
  stopInstance();
}

export default { onload, onunload };
