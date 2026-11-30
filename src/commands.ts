import type { Lifecycle } from "./core/lifecycle";
import type { ExtensionAPI } from "./types";

export interface Command {
  label: string;
  run: () => void;
}

/** Registers palette commands and tracks their removal. */
export function registerCommands(api: ExtensionAPI, lifecycle: Lifecycle, commands: Command[]): void {
  const palette = api.ui?.commandPalette;
  if (!palette) return;
  for (const command of commands) {
    void palette.addCommand({ label: command.label, callback: command.run });
    lifecycle.track(`command ${command.label}`, () => void palette.removeCommand({ label: command.label }));
  }
}
