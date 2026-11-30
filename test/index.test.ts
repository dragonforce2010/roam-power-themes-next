import { afterEach, describe, expect, it } from "vitest";
import extension, { ABOUT_COMMAND_LABEL } from "../src/index";
import type { OnloadArgs } from "../src/types";

function stubArgs() {
  const commands = new Set<string>();
  const args: OnloadArgs = {
    extensionAPI: {
      settings: { get: () => null, set: () => undefined },
      ui: {
        commandPalette: {
          addCommand: ({ label }) => void commands.add(label),
          removeCommand: ({ label }) => void commands.delete(label),
        },
      },
    },
  };
  return { args, commands };
}

afterEach(() => extension.onunload());

describe("skeleton lifecycle", () => {
  it("registers the about command once, even when loaded twice", () => {
    const { args, commands } = stubArgs();
    extension.onload(args);
    extension.onload(args);
    expect([...commands]).toEqual([ABOUT_COMMAND_LABEL]);
  });

  it("removes the command on unload", () => {
    const { args, commands } = stubArgs();
    extension.onload(args);
    extension.onunload();
    expect(commands.size).toBe(0);
  });

  it("tolerates unload without load", () => {
    expect(() => extension.onunload()).not.toThrow();
  });
});
