/**
 * Roam Power Themes entry point (Roam Depot `{ onload, onunload }` module).
 */
import { registerCommands } from "./commands";
import { AppearanceController, NEXT_APPEARANCE } from "./core/appearance";
import { startInstance, stopInstance } from "./core/lifecycle";
import { SettingsStore } from "./core/settings-store";
import { KEYS } from "./settings/schema";
import type { OnloadArgs } from "./types";

export const VERSION = "3.0.0-dev";

function onload({ extensionAPI }: OnloadArgs) {
  const lifecycle = startInstance();
  const store = new SettingsStore(extensionAPI);

  const appearance = new AppearanceController(() => store.get("appearance"));
  appearance.start();
  lifecycle.track("appearance", () => appearance.stop());
  appearance.setActive(true);

  lifecycle.track(
    "settings listener",
    store.subscribe((key) => {
      if (key === KEYS.appearance) appearance.render();
    }),
  );

  registerCommands(extensionAPI, lifecycle, [
    {
      label: "Power Themes: Cycle appearance (Auto / Light / Dark)",
      run: () => store.set("appearance", NEXT_APPEARANCE[store.get("appearance")]),
    },
    { label: "Power Themes: About", run: () => console.info(`Roam Power Themes ${VERSION}`) },
  ]);
}

function onunload() {
  stopInstance();
}

export default { onload, onunload };
