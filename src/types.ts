/** The subset of Roam's extension API this extension uses. */
export interface CommandPaletteCommand {
  label: string;
  callback: () => void;
}

export interface ExtensionAPI {
  settings: {
    get: (key: string) => unknown;
    set: (key: string, value: unknown) => Promise<void> | void;
  };
  ui?: {
    commandPalette?: {
      addCommand: (command: CommandPaletteCommand) => Promise<void> | void;
      removeCommand: (command: Pick<CommandPaletteCommand, "label">) => Promise<void> | void;
    };
  };
}

export interface OnloadArgs {
  extensionAPI: ExtensionAPI;
}
