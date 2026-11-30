/**
 * Roam Power Themes v3 entry point (Roam Depot `{ onload, onunload }` module).
 *
 * Phase 0 skeleton: registers one command so loading and unloading can be verified
 * in Roam. The lifecycle registry, themes and UI arrive in later phases.
 */
import type { ExtensionAPI, OnloadArgs } from "./types";

export const VERSION = "3.0.0-dev";
export const ABOUT_COMMAND_LABEL = "Power Themes: About";

let api: ExtensionAPI | null = null;

function onload({ extensionAPI }: OnloadArgs) {
  if (api) onunload();
  api = extensionAPI;
  void extensionAPI.ui?.commandPalette?.addCommand({
    label: ABOUT_COMMAND_LABEL,
    callback: () => console.info(`Roam Power Themes ${VERSION}`),
  });
}

function onunload() {
  void api?.ui?.commandPalette?.removeCommand({ label: ABOUT_COMMAND_LABEL });
  api = null;
}

export default { onload, onunload };
