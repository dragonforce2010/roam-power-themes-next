import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Icons verified to render with the Blueprint build Roam ships (probed in Roam on
 * 2026-11-30). `color-fill` and `brush` render nothing there, which once left an
 * empty top-bar button; any new icon must be probed and added here.
 */
const RENDERS_IN_ROAM = new Set([
  "style", "tint", "widget", "layout-grid", "media", "contrast", "flash", "moon", "pause", "exchange", "settings", "cog",
  "star", "star-empty", "reset", "swap-horizontal", "clipboard", "tick", "info-sign", "search", "chevron-down",
  "chevron-right", "highlight", "presentation", "lightbulb", "heatmap", "graph", "import", "export", "refresh", "properties", "edit",
]);

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? sources(join(dir, entry.name)) : entry.name.endsWith(".tsx") || entry.name.endsWith(".ts") ? [join(dir, entry.name)] : [],
  );
}

describe("Blueprint icons", () => {
  it("only uses icons that render in Roam", () => {
    const used = new Set<string>();
    for (const file of sources(join(import.meta.dirname, "../src"))) {
      const text = readFileSync(file, "utf8");
      for (const match of text.matchAll(/icon(?:=|:\s*)\{?\s*"([a-z-]+)"/g)) used.add(match[1]);
      for (const match of text.matchAll(/(?:auto|light|dark): "([a-z-]+)"/g)) if (/APPEARANCE_ICON/.test(text)) used.add(match[1]);
      for (const match of text.matchAll(/icon=\{[^}]*?\? "([a-z-]+)" : "([a-z-]+)"\}/g)) [match[1], match[2]].forEach((name) => used.add(name));
    }
    const unknown = [...used].filter((name) => !RENDERS_IN_ROAM.has(name));
    expect(unknown).toEqual([]);
    expect(used.size).toBeGreaterThan(5);
  });
});
